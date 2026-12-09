// Timed exam simulation -- fixed-length, single-shot, pass/fail. Meant to
// simulate real test pressure (a checkride oral, an interview knowledge
// screen) rather than open-ended drilling: no question-by-question feedback,
// no retries, and a hard clock. You find out how you did at the end, not as
// you go, same as the real thing.

export const EXAM_PASS_THRESHOLD = 0.8; // 80% -- a typical type-rating / interview knowledge-test bar
export const EXAM_SECONDS_PER_QUESTION = 90; // ~1.5 min/question: tight enough to feel like real pressure
export const EXAM_LENGTH_OPTIONS = [25, 40, 60];

export function formatClock(totalSeconds: number): string {
  const s = Math.max(0, Math.round(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  // Long exams (e.g. the 3-hour TC PPL format) read better as h:mm:ss.
  if (h > 0) return `${h}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}

// ---- Official-format exams ----
// Some subjects mirror a real regulator's written exam closely enough to
// simulate it end to end: fixed question count, fixed time, and the
// regulator's own grading rules (e.g. Transport Canada requires 60% overall
// AND 60% in each mandatory section). Keyed by subject name.

export interface OfficialExamSection {
  system: string; // must match Question.system for this subject
  label: string; // short name shown in results
  count: number;
}

export interface OfficialExamFormat {
  title: string;
  code: string;
  timeLimitSeconds: number;
  passPct: number; // overall pass mark
  sectionPassPct: number; // pass mark required in every section
  sections: OfficialExamSection[];
  description: string;
  splitNote?: string;
}

export const OFFICIAL_EXAM_FORMATS: Record<string, OfficialExamFormat> = {
  // TP 12880 (6th ed., May 2025): PPAER is 100 questions, 3 hours, 60%
  // overall plus 60% in each of the four mandatory subject areas. TC does
  // not publish how the 100 questions are split between sections; the
  // supplementary exams for each section are 20/20/30/30 questions, which
  // add up to exactly 100, so that split is used here.
  "Canada TC PPL": {
    title: "TC PPL written exam (PPAER) format",
    code: "PPAER",
    timeLimitSeconds: 3 * 60 * 60,
    passPct: 60,
    sectionPassPct: 60,
    sections: [
      { system: "Air Law and Procedures", label: "Air Law", count: 20 },
      { system: "Navigation and Radio Aids", label: "Navigation", count: 20 },
      { system: "Meteorology", label: "Meteorology", count: 30 },
      { system: "Aeronautics - General Knowledge", label: "Aeronautics - General Knowledge", count: 30 },
    ],
    description:
      "100 questions, 3 hours. To pass you need 60% overall and 60% in each of the four sections, the same rules Transport Canada applies.",
    splitNote:
      "Transport Canada doesn't publish the per-section split; this uses the supplementary exam sizes (20/20/30/30), which total 100.",
  },
  // TP 12881 (6th ed., rev. 02/2018): CPAER is 100 questions, 3.5 hours, 60%
  // overall plus 60% in each of the four mandatory subject areas. The
  // supplementary exams are 20/25/25/35 questions (105 total, not 100), so
  // the split below is those sizes scaled to 100: 19/24/24/33.
  "Canada TC CPL": {
    title: "TC CPL written exam (CPAER) format",
    code: "CPAER",
    timeLimitSeconds: 3.5 * 60 * 60,
    passPct: 60,
    sectionPassPct: 60,
    sections: [
      { system: "Air Law and Procedures", label: "Air Law", count: 19 },
      { system: "Navigation and Radio Aids", label: "Navigation", count: 24 },
      { system: "Meteorology", label: "Meteorology", count: 24 },
      { system: "Aeronautics - General Knowledge", label: "Aeronautics - General Knowledge", count: 33 },
    ],
    description:
      "100 questions, 3.5 hours. To pass you need 60% overall and 60% in each of the four sections, the same rules Transport Canada applies.",
    splitNote:
      "Transport Canada doesn't publish the per-section split; this scales the supplementary exam sizes (20/25/25/35) to 100.",
  },
};

export function officialFormatAvailable(format: OfficialExamFormat, countBySystem: Record<string, number>): boolean {
  return format.sections.every((s) => (countBySystem[s.system] ?? 0) >= s.count);
}

export interface SectionResult {
  section: OfficialExamSection;
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
}

export type OfficialVerdict = "pass" | "partial" | "fail";

export interface OfficialGrade {
  overallPct: number;
  correct: number;
  total: number;
  sections: SectionResult[];
  verdict: OfficialVerdict;
}

export function gradeOfficialExam(
  format: OfficialExamFormat,
  items: { system: string; correct: boolean }[]
): OfficialGrade {
  const total = items.length;
  const correct = items.filter((i) => i.correct).length;
  const overallPct = total === 0 ? 0 : Math.round((correct / total) * 100);
  const sections = format.sections.map((section) => {
    const mine = items.filter((i) => i.system === section.system);
    const c = mine.filter((i) => i.correct).length;
    const pct = mine.length === 0 ? 0 : Math.round((c / mine.length) * 100);
    return { section, correct: c, total: mine.length, pct, passed: pct >= format.sectionPassPct };
  });
  // TC rule: below the overall mark means rewriting the whole exam; at or
  // above it with any section below its mark is a partial pass that needs
  // a supplementary exam for each failed section.
  const verdict: OfficialVerdict =
    overallPct < format.passPct ? "fail" : sections.every((s) => s.passed) ? "pass" : "partial";
  return { overallPct, correct, total, sections, verdict };
}
