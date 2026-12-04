import { useState, useMemo, useEffect } from "react";
import type { Question } from "./types";
import { SUBJECTS, SUBJECT_META, SYSTEM_COLORS, DEFAULT_SYSTEM_COLOR } from "./data/meta";
import { SUBJECT_COUNTS, SYSTEMS_BY_SUBJECT, TOTAL_QUESTIONS } from "./data/bankMeta.generated";
import { useQuestionBank, getQuestionById, ALL_QUESTION_IDS } from "./data/bank";
import { shuffle, shuffleOptions } from "./utils/shuffle";
import {
  initAnalytics,
  trackStudied,
  trackQuizLimitHit,
  trackQuizLimitSigninClick,
  trackStudyLimitHit,
  trackStudyLimitSigninClick,
  trackSubjectPick,
} from "./lib/analytics";
import { recordAnswer, getMissedQuestions, getSystemStats, getOverallStats, resetProgress } from "./lib/progress";
import { syncProgressOnSignIn, pushProgressEntries, clearServerProgress } from "./lib/progressSync";
import { fetchMe, signOut as authSignOut, type AuthState } from "./lib/auth";
import {
  hasUsedFreeQuiz,
  markFreeQuizUsed,
  FREE_QUIZ_COUNT,
  saveFreeQuizState,
  loadFreeQuizState,
  clearFreeQuizState,
  FREE_STUDY_LIMIT,
  getFreeStudySeenIds,
  recordFreeStudyQuestionSeen,
} from "./lib/freeTier";
import { getBookmarkedIds, toggleBookmark } from "./lib/bookmarks";
import {
  EXAM_LENGTH_OPTIONS,
  EXAM_PASS_THRESHOLD,
  EXAM_SECONDS_PER_QUESTION,
  OFFICIAL_EXAM_FORMATS,
  officialFormatAvailable,
  type OfficialExamFormat,
} from "./lib/exam";
import AccountBar from "./components/AccountBar";
import SignInModal from "./components/SignInModal";
import AccountGate from "./components/AccountGate";
import ScoreBadge from "./components/ScoreBadge";
import SystemFilter from "./components/SystemFilter";
import SearchBox from "./components/SearchBox";
import QuestionCard from "./components/QuestionCard";
import SubjectSidebar from "./components/SubjectSidebar";
import ModeToggle, { type Mode } from "./components/ModeToggle";
import QuizSetup from "./components/QuizSetup";
import ResultsScreen from "./components/ResultsScreen";
import ExamSetup from "./components/ExamSetup";
import ExamQuestionCard from "./components/ExamQuestionCard";
import ExamResults from "./components/ExamResults";
import ProgressView from "./components/ProgressView";
import SectionNav, { type Section } from "./components/SectionNav";
import InterviewPrepView from "./components/InterviewPrepView";
import SharedMaterialView from "./components/SharedMaterialView";
import LicensingView from "./components/LicensingView";
import CommunityView from "./components/CommunityView";
import WelcomePicker from "./components/WelcomePicker";
import avbuddyLogo from "./assets/avbuddy-logo.png";
import "./styles/app.css";

// Remembered exam/subject choice (per browser). Brand-new visitors have
// none, which is what shows them the "what are you studying for?" welcome.
const SUBJECT_KEY = "avbuddy_subject";

function loadSavedSubject(): string | null {
  try {
    const s = localStorage.getItem(SUBJECT_KEY);
    return s && SUBJECTS.includes(s) ? s : null;
  } catch {
    return null;
  }
}

function saveSubject(subject: string): void {
  try {
    localStorage.setItem(SUBJECT_KEY, subject);
  } catch {
    // Best-effort only.
  }
}

function poolFor(
  subject: string,
  system: string,
  ids: number[],
  missedOnly: boolean,
  missedIds: Set<number>,
  bookmarkedOnly: boolean,
  bookmarkedIds: Set<number>,
  searchQuery: string
): Question[] {
  // Missed/bookmarked review is cross-subject by design: "STUDY MISSED"
  // from the Progress tab should surface everything you've missed, not
  // just whichever subject happens to be selected right now. Only when
  // neither filter is active do we scope the pool down to the current
  // subject before applying the system filter.
  //
  // `ids` covers the whole bank, but subjects load lazily (src/data/bank.ts),
  // so any id whose subject hasn't arrived yet is simply skipped for now.
  let questions: Question[] = [];
  for (const id of ids) {
    const q = getQuestionById(id);
    if (!q) continue;
    if (!missedOnly && !bookmarkedOnly && q.subject !== subject) continue;
    if (system !== "All" && q.system !== system) continue;
    if (missedOnly && !missedIds.has(id)) continue;
    if (bookmarkedOnly && !bookmarkedIds.has(id)) continue;
    questions.push(q);
  }
  const query = searchQuery.trim().toLowerCase();
  if (query) {
    questions = questions.filter(
      (q) =>
        q.q.toLowerCase().includes(query) ||
        q.explain.toLowerCase().includes(query) ||
        q.options.some((opt) => opt.toLowerCase().includes(query))
    );
  }
  return questions;
}

export default function App() {
  // Quiz is the default landing mode: it's the only thing a signed-out
  // visitor can use without an account, so it's what they should land on
  // rather than immediately hitting the Study-mode sign-in gate.
  const [section, setSection] = useState<Section>("technical");

  const [mode, setMode] = useState<Mode>("quiz");

  useEffect(() => {
    initAnalytics();
  }, []);

  // ---- Subject state (top-level grouping above `system`, e.g. A320
  // Systems vs ATPL General Knowledge) ----
  const [subject, setSubject] = useState<string>(() => loadSavedSubject() ?? SUBJECTS[0]);
  // Has this browser ever picked an exam? (Or already has a free quiz in
  // progress / used, from before the picker existed -- don't interrupt them.)
  const [examChosen, setExamChosen] = useState<boolean>(
    () => loadSavedSubject() !== null || hasUsedFreeQuiz() || loadFreeQuizState() !== null
  );
  // Questions load per subject, on demand -- the selected subject first,
  // the rest in the background (see src/data/bank.ts).
  const bank = useQuestionBank(subject);
  const QUESTIONS = bank.questions;
  const subjectReady = bank.isLoaded(subject);
  const subjectQuestions = useMemo(
    () => QUESTIONS.filter((q) => q.subject === subject),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [subject, bank.version]
  );
  const subjectCounts = SUBJECT_COUNTS;

  // ---- Account state ----
  const [auth, setAuth] = useState<AuthState>({ signedIn: false, email: null });
  const [authReady, setAuthReady] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  useEffect(() => {
    fetchMe().then((state) => {
      setAuth(state);
      setAuthReady(true);
    });
  }, []);

  // One-time reconcile the moment we learn this visitor is signed in (fresh
  // sign-in, or a returning session found on page load): pull the account's
  // server-side progress, merge it with whatever this device already has
  // locally, and push the merged result back up. See progressSync.ts for
  // why this needs to be a merge rather than a one-directional copy -- a
  // device can have local (pre-sign-in / guest) progress of its own.
  useEffect(() => {
    if (authReady && auth.signedIn) {
      syncProgressOnSignIn().then(() => setProgressTick((t) => t + 1));
      // A real account now covers this device's progress -- the anonymous
      // free-quiz resume state (if any) no longer serves a purpose.
      clearFreeQuizState();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, auth.signedIn]);

  async function handleSignOut() {
    await authSignOut();
    setAuth({ signedIn: false, email: null });
  }

  // Anonymous visitors: one free 30-question quiz, drawn from every system.
  // Re-render tracked via a tick so the gate flips the instant it's used,
  // without needing a page reload.
  const [freeQuizUsedTick, setFreeQuizUsedTick] = useState(0);
  const freeQuizUsed = useMemo(() => hasUsedFreeQuiz(), [freeQuizUsedTick]);

  // Anonymous visitors: Study mode too, capped at FREE_STUDY_LIMIT distinct
  // questions ever unlocked for this browser. Same tick pattern as above.
  const [freeStudySeenTick, setFreeStudySeenTick] = useState(0);
  const freeStudySeenIds = useMemo(() => getFreeStudySeenIds(), [freeStudySeenTick]);

  // Manual "revisit this" bookmarks -- independent of the auto-tracked missed
  // list. Same localStorage + tick pattern as the rest of this file's derived state.
  const [bookmarkTick, setBookmarkTick] = useState(0);
  const bookmarkedIds = useMemo(() => getBookmarkedIds(), [bookmarkTick]);

  function handleToggleBookmark(id: number) {
    toggleBookmark(id);
    setBookmarkTick((t) => t + 1);
  }

  // Bumped on every recorded answer / progress reset so the missed-question
  // set and weak-areas stats (both derived from localStorage) recompute.
  const [progressTick, setProgressTick] = useState(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const missedQuestions = useMemo(() => getMissedQuestions(QUESTIONS), [progressTick, bank.version]);
  const missedIds = useMemo(() => new Set(missedQuestions.map((q) => q.id)), [missedQuestions]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const systemStats = useMemo(() => getSystemStats(QUESTIONS), [progressTick, bank.version]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const overallStats = useMemo(() => getOverallStats(QUESTIONS), [progressTick, bank.version]);

  // Missed/bookmarked counts scoped to the current subject, for the chip
  // labels in SystemFilter/QuizSetup (the underlying missed/bookmarked
  // *pools* stay cross-subject when actually toggled on -- see poolFor).
  const missedCountInSubject = useMemo(
    () => missedQuestions.filter((q) => q.subject === subject).length,
    [missedQuestions, subject]
  );
  const bookmarkedCountInSubject = useMemo(() => {
    let count = 0;
    for (const q of subjectQuestions) {
      if (bookmarkedIds.has(q.id)) count++;
    }
    return count;
  }, [subjectQuestions, bookmarkedIds]);

  // ---- Study mode state (infinite loop, running score) ----
  const [studySystem, setStudySystem] = useState<string>("All");
  const [studyMissedOnly, setStudyMissedOnly] = useState(false);
  const [studyBookmarkedOnly, setStudyBookmarkedOnly] = useState(false);
  const [studySearchQuery, setStudySearchQuery] = useState("");
  const [studyOrder, setStudyOrder] = useState<number[]>(() => shuffle(ALL_QUESTION_IDS));
  const [studyIndex, setStudyIndex] = useState(0);
  // Options tried on the current question and found wrong — study mode lets
  // you keep trying until you pick the right one (revealed only flips true
  // then), unlike quiz mode's single shot.
  const [studyWrongIndices, setStudyWrongIndices] = useState<Set<number>>(new Set());
  const [studyRevealed, setStudyRevealed] = useState(false);
  const [studyScore, setStudyScore] = useState({ correct: 0, seen: 0 });

  const studyPool = useMemo(
    () =>
      poolFor(
        subject,
        studySystem,
        studyOrder,
        studyMissedOnly,
        missedIds,
        studyBookmarkedOnly,
        bookmarkedIds,
        studySearchQuery
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      bank.version,
      subject,
      studySystem,
      studyOrder,
      studyMissedOnly,
      missedIds,
      studyBookmarkedOnly,
      bookmarkedIds,
      studySearchQuery,
    ]
  );
  // Shuffled once per question shown (memoized on the raw pool entry, not
  // re-run on every render) so a reveal/progress-tick re-render doesn't
  // reorder the options out from under whoever is looking at them -- see
  // shuffleOptions() for why this needs to happen at all.
  const studyCurrentRaw = studyPool.length > 0 ? studyPool[studyIndex % studyPool.length] : undefined;
  const studyCurrent = useMemo(
    () => (studyCurrentRaw ? shuffleOptions(studyCurrentRaw) : undefined),
    [studyCurrentRaw]
  );
  const studyColor = studyCurrent
    ? SYSTEM_COLORS[studyCurrent.system] ?? DEFAULT_SYSTEM_COLOR
    : DEFAULT_SYSTEM_COLOR;

  // True only when a signed-out visitor has already unlocked their
  // FREE_STUDY_LIMIT free questions AND the one currently up isn't one of
  // those already-unlocked ones -- so they can keep revisiting the ones
  // they've earned (via search/missed/bookmarked filters), but reaching a
  // new, never-seen question requires signing in.
  // Only meaningful while actually in Study mode -- see the effects below.
  const freeStudyLimitReached =
    mode === "study" &&
    !auth.signedIn &&
    !!studyCurrent &&
    freeStudySeenIds.size >= FREE_STUDY_LIMIT &&
    !freeStudySeenIds.has(studyCurrent.id);

  useEffect(() => {
    if (freeStudyLimitReached) trackStudyLimitHit();
  }, [freeStudyLimitReached]);

  // Unlock the current question into the free-study set the moment it's
  // shown to a signed-out visitor (no-ops once the cap is hit or it's
  // already unlocked).
  useEffect(() => {
    // Study mode only: studyCurrent exists in every mode (it's derived from
    // the shuffled order), so without this check every page load and subject
    // switch in Quiz mode silently used up one of the visitor's free study
    // questions -- and fired the "hit study limit" event while they were
    // never in Study mode at all.
    if (mode !== "study" || auth.signedIn || !studyCurrent) return;
    if (freeStudySeenIds.has(studyCurrent.id) || freeStudySeenIds.size >= FREE_STUDY_LIMIT) return;
    recordFreeStudyQuestionSeen(studyCurrent.id);
    setFreeStudySeenTick((t) => t + 1);
  }, [mode, auth.signedIn, studyCurrent, freeStudySeenIds]);

  function studyPick(i: number) {
    if (studyRevealed || !studyCurrent || studyWrongIndices.has(i)) return;
    trackStudied();
    const correct = i === studyCurrent.answer;
    // Every attempt is recorded, including retries — if it took two tries to
    // land on the right answer, that question genuinely is a weak spot, and
    // this is what lets "missed questions" pick that up.
    const { key, stat } = recordAnswer(studyCurrent, correct);
    setProgressTick((t) => t + 1);
    // Study mode is only reachable signed-in, so this is always a real sync
    // push, not a wasted call for an anonymous visitor.
    if (auth.signedIn) void pushProgressEntries([{ key, stat }]);

    if (correct) {
      // Session score only credits a first-try correct — getting there after
      // a wrong guess still locks the card in, but shouldn't count as a win.
      const firstTry = studyWrongIndices.size === 0;
      setStudyRevealed(true);
      setStudyScore((s) => ({
        correct: s.correct + (firstTry ? 1 : 0),
        seen: s.seen + 1,
      }));
    } else {
      setStudyWrongIndices((prev) => new Set(prev).add(i));
    }
  }

  function studyNext() {
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
    setStudyIndex((i) => (i + 1) % Math.max(studyPool.length, 1));
  }

  function studyChangeSystem(s: string) {
    setStudySystem(s);
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
  }

  function studyChangeMissedOnly(v: boolean) {
    setStudyMissedOnly(v);
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
  }

  function studyChangeBookmarkedOnly(v: boolean) {
    setStudyBookmarkedOnly(v);
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
  }

  function studyChangeSearch(q: string) {
    setStudySearchQuery(q);
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
  }

  function studyReshuffle() {
    setStudyOrder(shuffle(ALL_QUESTION_IDS));
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
    setStudyScore({ correct: 0, seen: 0 });
  }

  // ---- Quiz mode state (bounded set, results screen) ----
  type QuizPhase = "setup" | "active" | "results";
  const [quizPhase, setQuizPhase] = useState<QuizPhase>("setup");
  const [quizSystem, setQuizSystem] = useState<string>("All");
  const [quizMissedOnly, setQuizMissedOnly] = useState(false);
  const [quizCount, setQuizCount] = useState(10);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizRevealed, setQuizRevealed] = useState(false);
  const [quizResults, setQuizResults] = useState<{ questionId: number; correct: boolean }[]>([]);

  const quizCandidatePool = useMemo(() => {
    // Missed-only is cross-subject by design (see poolFor), so it draws
    // from every subject's questions rather than just the selected one.
    const base = quizMissedOnly ? QUESTIONS : subjectQuestions;
    const bySystem = quizSystem === "All" ? base : base.filter((q) => q.system === quizSystem);
    return quizMissedOnly ? bySystem.filter((q) => missedIds.has(q.id)) : bySystem;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subjectQuestions, quizSystem, quizMissedOnly, missedIds, bank.version]);

  const quizAvailableCount = quizCandidatePool.length;

  const quizCurrent = quizQuestions[quizIndex];
  const quizColor = quizCurrent
    ? SYSTEM_COLORS[quizCurrent.system] ?? DEFAULT_SYSTEM_COLOR
    : DEFAULT_SYSTEM_COLOR;
  // Quiz mode is still single-shot: the only "wrong" option is whatever was
  // picked, if it wasn't the answer.
  const quizWrongIndices = useMemo(() => {
    if (quizSelected !== null && quizCurrent && quizSelected !== quizCurrent.answer) {
      return new Set([quizSelected]);
    }
    return new Set<number>();
  }, [quizSelected, quizCurrent]);

  function startQuiz() {
    const drawn = shuffle(quizCandidatePool).slice(0, Math.min(quizCount, quizCandidatePool.length));
    setQuizQuestions(drawn.map(shuffleOptions));
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizRevealed(false);
    setQuizResults([]);
    setQuizPhase("active");
  }

  // Anonymous free quiz: always 30 questions drawn from the full pool of
  // the currently selected subject, ignoring whatever category/count the
  // (hidden, for anon users) setup controls are currently set to.
  function startFreeQuiz() {
    const drawn = shuffle(subjectQuestions).slice(0, Math.min(FREE_QUIZ_COUNT, subjectQuestions.length));
    setQuizQuestions(drawn.map(shuffleOptions));
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizRevealed(false);
    setQuizResults([]);
    setQuizPhase("active");
    // Not marked as used yet -- that happens on the first answer (see
    // quizPick). Until then a visitor can switch subjects and the free quiz
    // simply restarts in the subject they actually came for.
  }

  // Signed-out visitors who still have their free quiz available shouldn't
  // have to click through an offer screen -- drop them straight into the
  // first question the moment we know they're signed out and unused. If
  // they've already used it but a refresh (accidental or not) wiped the
  // in-memory quiz state, resume exactly where they left off from the
  // saved copy instead of just showing them the "sign in" gate -- an
  // accidental reload shouldn't burn their one free quiz.
  useEffect(() => {
    if (mode !== "quiz" || quizPhase !== "setup" || !authReady || auth.signedIn) return;
    // Brand-new visitor: wait until they've said which exam they're here for.
    if (!examChosen) return;
    // Don't draw the free quiz from a subject that hasn't downloaded yet --
    // that would start (and burn) it with zero questions.
    if (!subjectReady) return;
    if (!freeQuizUsed) {
      startFreeQuiz();
      return;
    }
    const saved = loadFreeQuizState();
    if (saved) {
      setQuizQuestions(saved.questions);
      setQuizIndex(saved.index);
      setQuizSelected(saved.selected);
      setQuizRevealed(saved.revealed);
      setQuizResults(saved.results);
      setQuizPhase(saved.phase);
    } else {
      // Nothing to resume -- this is the genuine "hit the wall" case, the
      // sign-in gate is what's about to render. Fired here rather than a
      // separate effect watching the same condition, since that would also
      // fire (incorrectly) on the resume branch above for one render before
      // quizPhase catches up.
      trackQuizLimitHit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, quizPhase, authReady, auth.signedIn, freeQuizUsed, subjectReady, examChosen]);

  // Keep the free quiz's progress persisted after every answer/advance so
  // an accidental refresh resumes it instead of silently losing it.
  useEffect(() => {
    if (auth.signedIn) return;
    if (mode !== "quiz") return;
    if (quizPhase !== "active" && quizPhase !== "results") return;
    if (quizQuestions.length === 0) return;
    saveFreeQuizState({
      phase: quizPhase,
      questions: quizQuestions,
      index: quizIndex,
      selected: quizSelected,
      revealed: quizRevealed,
      results: quizResults,
    });
  }, [auth.signedIn, mode, quizPhase, quizQuestions, quizIndex, quizSelected, quizRevealed, quizResults]);

  function quizPick(i: number) {
    if (quizRevealed || !quizCurrent) return;
    trackStudied();
    const correct = i === quizCurrent.answer;
    // The anonymous free quiz counts as used from the first answer, not from
    // the moment it auto-started -- otherwise someone who landed on A320 and
    // tapped "FAA ATP" was stuck with the A320 quiz they never chose.
    if (!auth.signedIn && !freeQuizUsed) {
      markFreeQuizUsed();
      setFreeQuizUsedTick((t) => t + 1);
    }
    const { key, stat } = recordAnswer(quizCurrent, correct);
    setProgressTick((t) => t + 1);
    // Quiz mode is reachable signed-out (the free quiz), so this only syncs
    // when there's actually an account behind it.
    if (auth.signedIn) void pushProgressEntries([{ key, stat }]);
    setQuizSelected(i);
    setQuizRevealed(true);
    setQuizResults((r) => [...r, { questionId: quizCurrent.id, correct }]);
  }

  function quizNext() {
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizPhase("results");
      return;
    }
    setQuizSelected(null);
    setQuizRevealed(false);
    setQuizIndex((i) => i + 1);
  }

  function quizRetrySameSet() {
    setQuizQuestions((qs) => shuffle(qs).map(shuffleOptions));
    setQuizIndex(0);
    setQuizSelected(null);
    setQuizRevealed(false);
    setQuizResults([]);
    setQuizPhase("active");
  }

  function quizNewQuiz() {
    if (!auth.signedIn) clearFreeQuizState();
    setQuizPhase("setup");
  }

  function quizChangeMissedOnly(v: boolean) {
    setQuizMissedOnly(v);
    setQuizCount(10);
  }

  // ---- Exam mode state (fixed-length, single-shot, timed, pass/fail) ----
  type ExamPhase = "setup" | "active" | "results";
  const [examPhase, setExamPhase] = useState<ExamPhase>("setup");
  const [examSystem, setExamSystem] = useState<string>("All");
  const [examLength, setExamLength] = useState(EXAM_LENGTH_OPTIONS[0]);
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [examIndex, setExamIndex] = useState(0);
  const [examSelected, setExamSelected] = useState<number | null>(null);
  // One slot per question in the exam; null until answered, stays null if
  // time runs out before it's reached -- a skipped question counts as wrong,
  // same as a real test.
  const [examAnswers, setExamAnswers] = useState<(number | null)[]>([]);
  const [examSecondsRemaining, setExamSecondsRemaining] = useState(0);
  // Regulator-format exam (e.g. TC PPL "PPAER"): on by default for subjects
  // that have one. examRunFormat records the format the running/finished
  // exam actually used, so results are graded by the right rules.
  const [examOfficial, setExamOfficial] = useState(true);
  const [examRunFormat, setExamRunFormat] = useState<OfficialExamFormat | null>(null);
  const officialFormat: OfficialExamFormat | undefined = OFFICIAL_EXAM_FORMATS[subject];
  const officialAvailable = useMemo(() => {
    if (!officialFormat) return false;
    const counts: Record<string, number> = {};
    for (const q of subjectQuestions) counts[q.system] = (counts[q.system] ?? 0) + 1;
    return officialFormatAvailable(officialFormat, counts);
  }, [officialFormat, subjectQuestions]);
  const useOfficial = !!officialFormat && officialAvailable && examOfficial;

  const examCandidatePool = useMemo(
    () => (examSystem === "All" ? subjectQuestions : subjectQuestions.filter((q) => q.system === examSystem)),
    [subjectQuestions, examSystem]
  );
  const examAvailableCount = examCandidatePool.length;
  const examCurrent = examQuestions[examIndex];
  const examColor = examCurrent
    ? SYSTEM_COLORS[examCurrent.system] ?? DEFAULT_SYSTEM_COLOR
    : DEFAULT_SYSTEM_COLOR;

  const examResultItems = useMemo(
    () =>
      examQuestions.map((q, i) => ({
        question: q,
        selected: examAnswers[i] ?? null,
        correct: examAnswers[i] === q.answer,
      })),
    [examQuestions, examAnswers]
  );

  function startExam() {
    if (useOfficial && officialFormat) {
      // Draw each section's quota at random, keeping sections in the
      // official order (as on the real paper).
      const drawn = officialFormat.sections.flatMap((sec) =>
        shuffle(subjectQuestions.filter((q) => q.system === sec.system)).slice(0, sec.count)
      );
      setExamRunFormat(officialFormat);
      setExamQuestions(drawn.map(shuffleOptions));
      setExamIndex(0);
      setExamSelected(null);
      setExamAnswers(new Array(drawn.length).fill(null));
      setExamSecondsRemaining(officialFormat.timeLimitSeconds);
      setExamPhase("active");
      return;
    }
    setExamRunFormat(null);
    const len = Math.min(examLength, examCandidatePool.length);
    const drawn = shuffle(examCandidatePool).slice(0, len);
    setExamQuestions(drawn.map(shuffleOptions));
    setExamIndex(0);
    setExamSelected(null);
    setExamAnswers(new Array(drawn.length).fill(null));
    setExamSecondsRemaining(drawn.length * EXAM_SECONDS_PER_QUESTION);
    setExamPhase("active");
  }

  function examPick(i: number) {
    if (examSelected !== null || !examCurrent) return;
    setExamSelected(i);
    setExamAnswers((prev) => {
      const next = [...prev];
      next[examIndex] = i;
      return next;
    });
  }

  function examFinish() {
    setExamPhase("results");
  }

  function examNext() {
    if (examIndex + 1 >= examQuestions.length) {
      examFinish();
      return;
    }
    setExamIndex((i) => i + 1);
    setExamSelected(null);
  }

  function examNewExam() {
    setExamPhase("setup");
  }

  // Countdown timer: ticks once a second while an exam is active, and
  // auto-finishes when it hits zero (unanswered questions were already
  // recorded as null, which scores as wrong).
  useEffect(() => {
    if (mode !== "exam" || examPhase !== "active") return;
    if (examSecondsRemaining <= 0) {
      examFinish();
      return;
    }
    const t = setTimeout(() => setExamSecondsRemaining((s) => s - 1), 1000);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, examPhase, examSecondsRemaining]);

  // ---- Progress mode actions ----
  function goStudyMissed() {
    setMode("study");
    setStudySystem("All");
    setStudyMissedOnly(true);
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
  }

  function goQuizMissed() {
    setMode("quiz");
    setQuizSystem("All");
    setQuizMissedOnly(true);
    setQuizCount((c) => Math.min(c, Math.max(missedQuestions.length, 1)));
    setQuizPhase("setup");
  }

  function handleResetProgress() {
    resetProgress();
    setProgressTick((t) => t + 1);
    // Otherwise the next sign-in (or the next answer's push) would just
    // pull the old server copy straight back into the freshly-cleared
    // local one.
    if (auth.signedIn) void clearServerProgress();
  }

  // ---- Subject switching ----
  // Resets every mode's setup/in-progress state so switching subjects never
  // leaves a stale system filter, an in-progress quiz/exam, or a study
  // streak bleeding over from the subject you just left.
  function changeSubject(s: string) {
    setSubject(s);
    saveSubject(s);

    setStudySystem("All");
    setStudyMissedOnly(false);
    setStudyBookmarkedOnly(false);
    setStudySearchQuery("");
    setStudyOrder(shuffle(ALL_QUESTION_IDS));
    setStudyIndex(0);
    setStudyWrongIndices(new Set());
    setStudyRevealed(false);
    setStudyScore({ correct: 0, seen: 0 });

    setQuizSystem("All");
    setQuizMissedOnly(false);
    setQuizCount(10);
    setQuizPhase("setup");

    setExamSystem("All");
    setExamPhase("setup");
  }

  function handlePickExam(s: string) {
    trackSubjectPick(s);
    changeSubject(s);
    setMode("quiz");
    setExamChosen(true);
    window.scrollTo({ top: 0 });
  }

  const showWelcome = authReady && !auth.signedIn && !examChosen;

  // ---- Keyboard shortcuts: 1-4 to pick an answer, Enter to advance ----
  // Ignored while typing in any input/textarea (search box, sign-in email
  // field, etc.) so shortcuts never steal a keystroke from actual typing.
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;

      if (mode === "study" && !freeStudyLimitReached && studyCurrent) {
        if (!studyRevealed && ["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < studyCurrent.options.length) studyPick(idx);
        } else if (studyRevealed && e.key === "Enter") {
          studyNext();
        }
        return;
      }

      if (mode === "quiz" && quizPhase === "active" && quizCurrent) {
        if (!quizRevealed && ["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < quizCurrent.options.length) quizPick(idx);
        } else if (quizRevealed && e.key === "Enter") {
          quizNext();
        }
        return;
      }

      if (mode === "exam" && examPhase === "active" && examCurrent) {
        if (examSelected === null && ["1", "2", "3", "4"].includes(e.key)) {
          const idx = Number(e.key) - 1;
          if (idx < examCurrent.options.length) examPick(idx);
        } else if (examSelected !== null && e.key === "Enter") {
          examNext();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    mode,
    auth.signedIn,
    freeStudyLimitReached,
    studyCurrent,
    studyRevealed,
    quizPhase,
    quizCurrent,
    quizRevealed,
    examPhase,
    examCurrent,
    examSelected,
  ]);

  return (
    <div className="app">
      <div className="container">
        <AccountBar
          auth={auth}
          authReady={authReady}
          onSignOut={handleSignOut}
          onOpenSignIn={() => setSignInOpen(true)}
        />
        {signInOpen && <SignInModal onClose={() => setSignInOpen(false)} />}

        <div className="brand-bar">
          <button
            type="button"
            className="brand-bar__link"
            onClick={() => setSection("technical")}
            aria-label="Go to AvBuddy home"
          >
            <img src={avbuddyLogo} alt="AvBuddy" className="brand-bar__logo" />
          </button>
        </div>

        <SectionNav section={section} onChange={setSection} />

        {section === "interview" && <InterviewPrepView />}
        {section === "shared" && <SharedMaterialView />}
        {section === "licensing" && (
          <LicensingView
            onStudySubject={(subj) => {
              changeSubject(subj);
              setExamChosen(true);
              setSection("technical");
            }}
          />
        )}
        {section === "community" && <CommunityView />}

        {section === "technical" && showWelcome && (
          <WelcomePicker
            subjects={SUBJECTS}
            subjectMeta={SUBJECT_META}
            countBySubject={subjectCounts}
            totalQuestions={TOTAL_QUESTIONS}
            onPick={handlePickExam}
          />
        )}

        {section === "technical" && !showWelcome && (
        <div className="subject-layout">
          <SubjectSidebar
            subjects={SUBJECTS}
            subjectMeta={SUBJECT_META}
            active={subject}
            onChange={changeSubject}
            countBySubject={subjectCounts}
          />
          <div className="subject-main">
        <div className="header">
          <div>
            <div className="header__eyebrow">{SUBJECT_META[subject].label.toUpperCase()} TRAINER</div>
            <div className="header__title">
              {mode === "study"
                ? "Study mode"
                : mode === "quiz"
                ? "Quiz mode"
                : mode === "exam"
                ? "Exam mode"
                : "Progress"}
            </div>
          </div>
          {mode === "study" && <ScoreBadge correct={studyScore.correct} seen={studyScore.seen} />}
        </div>

        <ModeToggle mode={mode} onChange={setMode} />

        {bank.error && !subjectReady && (
          <div className="card">
            <div className="progress__empty">
              Couldn't load questions — check your connection.{" "}
              <button type="button" className="btn-secondary" onClick={() => window.location.reload()}>
                Retry
              </button>
            </div>
          </div>
        )}

        {!bank.error && (!subjectReady || (mode === "progress" && auth.signedIn && !bank.allLoaded)) && (
          <div className="card">
            <div className="progress__empty">Loading questions…</div>
          </div>
        )}

        {mode === "study" && authReady && subjectReady && freeStudyLimitReached && (
          <AccountGate
            message={`You've used your ${FREE_STUDY_LIMIT} free study questions. Sign in for unlimited Study mode with spaced repetition and progress tracking that syncs across your devices.`}
            onSignIn={() => {
              trackStudyLimitSigninClick();
              setSignInOpen(true);
            }}
          />
        )}

        {mode === "study" && authReady && subjectReady && !freeStudyLimitReached && (
          <>
            <SearchBox value={studySearchQuery} onChange={studyChangeSearch} />
            <SystemFilter
              systems={SYSTEMS_BY_SUBJECT[subject]}
              active={studySystem}
              onChange={studyChangeSystem}
              missedOnly={studyMissedOnly}
              onMissedOnlyChange={studyChangeMissedOnly}
              missedCount={missedCountInSubject}
              bookmarkedOnly={studyBookmarkedOnly}
              onBookmarkedOnlyChange={studyChangeBookmarkedOnly}
              bookmarkedCount={bookmarkedCountInSubject}
            />
            {studyCurrent ? (
              <QuestionCard
                key={studyCurrent.id}
                question={studyCurrent}
                color={studyColor}
                wrongIndices={studyWrongIndices}
                revealed={studyRevealed}
                onPick={studyPick}
                onNext={studyNext}
                onReset={studyReshuffle}
                resetLabel="RESHUFFLE / RESET"
                progressLabel={`${studyPool.length} question${studyPool.length === 1 ? "" : "s"} in this set · question ${
                  (studyIndex % studyPool.length) + 1
                } of ${studyPool.length}`}
                bookmarked={bookmarkedIds.has(studyCurrent.id)}
                onToggleBookmark={() => handleToggleBookmark(studyCurrent.id)}
              />
            ) : (
              <div className="card">
                <div className="progress__empty">
                  {studySearchQuery.trim()
                    ? `No questions match "${studySearchQuery.trim()}" in this category.`
                    : studyBookmarkedOnly
                    ? "No bookmarked questions in this category yet."
                    : 'No missed questions in this category yet — nice work. Try a different category or turn off "missed only".'}
                </div>
              </div>
            )}
          </>
        )}

        {mode === "quiz" && quizPhase === "setup" && authReady && subjectReady && auth.signedIn && (
          <QuizSetup
            systems={SYSTEMS_BY_SUBJECT[subject]}
            system={quizSystem}
            onSystemChange={(s) => {
              setQuizSystem(s);
              setQuizCount(10);
            }}
            availableCount={quizAvailableCount}
            count={Math.min(quizCount, Math.max(quizAvailableCount, 1))}
            onCountChange={setQuizCount}
            onStart={startQuiz}
            missedOnly={quizMissedOnly}
            onMissedOnlyChange={quizChangeMissedOnly}
            missedCount={missedCountInSubject}
          />
        )}

        {mode === "quiz" && quizPhase === "setup" && authReady && !auth.signedIn && freeQuizUsed && (
          <AccountGate
            message="You've used your free quiz. Sign in for unlimited quizzes, Study mode, and progress tracking."
            onSignIn={() => {
              trackQuizLimitSigninClick();
              setSignInOpen(true);
            }}
          />
        )}

        {mode === "quiz" && quizPhase === "active" && quizCurrent && (
          <QuestionCard
            key={quizCurrent.id}
            question={quizCurrent}
            color={quizColor}
            wrongIndices={quizWrongIndices}
            revealed={quizRevealed}
            onPick={quizPick}
            onNext={quizNext}
            onReset={quizNewQuiz}
            resetLabel="ABANDON QUIZ"
            progressLabel={`Question ${quizIndex + 1} of ${quizQuestions.length}`}
            bookmarked={bookmarkedIds.has(quizCurrent.id)}
            onToggleBookmark={() => handleToggleBookmark(quizCurrent.id)}
          />
        )}

        {mode === "quiz" && quizPhase === "results" && (
          <ResultsScreen
            results={quizResults}
            onRetry={quizRetrySameSet}
            onNewQuiz={quizNewQuiz}
            signedIn={auth.signedIn}
            onSignIn={() => setSignInOpen(true)}
          />
        )}

        {mode === "exam" && authReady && !auth.signedIn && (
          <AccountGate
            message="Exam mode is a full-access feature — sign in to unlock timed, pass/fail practice exams."
            onSignIn={() => setSignInOpen(true)}
          />
        )}

        {mode === "exam" && authReady && subjectReady && auth.signedIn && examPhase === "setup" && (
          <ExamSetup
            systems={SYSTEMS_BY_SUBJECT[subject]}
            system={examSystem}
            onSystemChange={(s) => {
              setExamSystem(s);
              const count =
                s === "All" ? subjectQuestions.length : subjectQuestions.filter((q) => q.system === s).length;
              setExamLength((l) => Math.min(l, Math.max(count, 1)));
            }}
            availableCount={examAvailableCount}
            length={Math.min(examLength, Math.max(examAvailableCount, 1))}
            onLengthChange={setExamLength}
            onStart={startExam}
            officialFormat={officialFormat}
            officialAvailable={officialAvailable}
            official={examOfficial}
            onOfficialChange={setExamOfficial}
          />
        )}

        {mode === "exam" && authReady && auth.signedIn && examPhase === "active" && examCurrent && (
          <ExamQuestionCard
            key={examCurrent.id}
            question={examCurrent}
            color={examColor}
            index={examIndex}
            total={examQuestions.length}
            selected={examSelected}
            onPick={examPick}
            onNext={examNext}
            remainingSeconds={examSecondsRemaining}
            bookmarked={bookmarkedIds.has(examCurrent.id)}
            onToggleBookmark={() => handleToggleBookmark(examCurrent.id)}
          />
        )}

        {mode === "exam" && authReady && auth.signedIn && examPhase === "results" && (
          <ExamResults
            items={examResultItems}
            passThresholdPct={Math.round(EXAM_PASS_THRESHOLD * 100)}
            onNewExam={examNewExam}
            official={examRunFormat}
          />
        )}

        {mode === "progress" && authReady && !auth.signedIn && (
          <AccountGate
            message="Progress tracking syncs your weak areas across devices — sign in to see your stats."
            onSignIn={() => setSignInOpen(true)}
          />
        )}

        {mode === "progress" && authReady && auth.signedIn && bank.allLoaded && (
          <ProgressView
            overall={overallStats}
            systemStats={systemStats}
            systemColors={SYSTEM_COLORS}
            defaultColor={DEFAULT_SYSTEM_COLOR}
            onStudyMissed={goStudyMissed}
            onQuizMissed={goQuizMissed}
            onReset={handleResetProgress}
          />
        )}
          </div>
        </div>
        )}

        <div className="app-footer">
          <a href="/library" className="app-footer__link">
            Browse the free Study Library — sample questions, no sign-in needed
          </a>
        </div>
      </div>
    </div>
  );
}
