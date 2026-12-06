// Minimal, privacy-light usage tracking: no PII, just an anonymous
// per-browser id (localStorage) and a per-tab session id (sessionStorage),
// used to answer three questions — how many people use the site, how
// long, and whether they actually engage with quiz/study mode or just browse.

const VISITOR_KEY = "avbuddy_visitor_id";
const SESSION_KEY = "avbuddy_session_id";
const HEARTBEAT_MS = 20_000;
// Set by the admin panel on a successful unlock -- marks this browser as
// the site owner's, so its visits are excluded from usage stats.
export const INTERNAL_KEY = "avbuddy_internal";

function isInternal(): boolean {
  try {
    return localStorage.getItem(INTERNAL_KEY) === "1";
  } catch {
    return false;
  }
}

type TrackEvent =
  | "start"
  | "heartbeat"
  | "studied"
  | "quiz_limit_hit"
  | "quiz_limit_signin_click"
  | "study_limit_hit"
  | "study_limit_signin_click"
  | "subject_pick"
  | "sample_answered";

function randomId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function getVisitorId(): string {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = randomId();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return randomId();
  }
}

function getSessionId(): string {
  try {
    let id = sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = randomId();
      sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return randomId();
  }
}

function send(event: TrackEvent, extra?: Record<string, string | boolean>) {
  const visitorId = getVisitorId();
  const sessionId = getSessionId();
  fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ visitorId, sessionId, event, ...extra }),
    keepalive: true,
  }).catch(() => {
    // Analytics is best-effort; never let a network hiccup affect the app.
  });
}

let initialized = false;
let studiedSent = false;
let quizLimitHitSent = false;
let quizLimitSigninClickSent = false;
let studyLimitHitSent = false;
let studyLimitSigninClickSent = false;

// Where the visit came from: an explicit ?utm_source=... wins (survives
// social/in-app browsers that strip the referrer header), falling back to
// document.referrer, then blank ("direct" is inferred server-side from that).
function getTrafficSource(): string {
  try {
    const utmSource = new URLSearchParams(window.location.search).get("utm_source");
    if (utmSource) return utmSource.slice(0, 200);
    if (document.referrer) return document.referrer.slice(0, 500);
  } catch {
    // Fall through to blank (treated as direct traffic).
  }
  return "";
}

export function initAnalytics(): void {
  if (initialized || typeof window === "undefined") return;
  initialized = true;

  send("start", { referrer: getTrafficSource(), internal: isInternal() });

  const timer = window.setInterval(() => {
    if (document.visibilityState === "visible") {
      send("heartbeat");
    }
  }, HEARTBEAT_MS);

  window.addEventListener("beforeunload", () => {
    window.clearInterval(timer);
  });
}

// Answered the "try one" question on the first-visit welcome screen. Also
// counts as having studied (it's a real answered question).
let sampleAnsweredSent = false;
export function trackSampleAnswered(): void {
  if (!sampleAnsweredSent) {
    sampleAnsweredSent = true;
    send("sample_answered");
  }
  trackStudied();
}

export function trackStudied(): void {
  if (studiedSent) return;
  studiedSent = true;
  send("studied");
}

// Free-tier limit funnel (see api/track.ts / api/stats.ts): "hit" fires the
// moment the gate actually shows; "signin click" fires only for a click on
// that specific gate's Sign In button, not sign-ins from elsewhere -- so
// the two together answer "did hitting this wall make them try to sign in,
// or did they just bounce."
export function trackQuizLimitHit(): void {
  if (quizLimitHitSent) return;
  quizLimitHitSent = true;
  send("quiz_limit_hit");
}

export function trackQuizLimitSigninClick(): void {
  if (quizLimitSigninClickSent) return;
  quizLimitSigninClickSent = true;
  send("quiz_limit_signin_click");
}

export function trackStudyLimitHit(): void {
  if (studyLimitHitSent) return;
  studyLimitHitSent = true;
  send("study_limit_hit");
}

// Which exam a brand-new visitor says they're studying for (first-visit
// welcome picker) -- tells us what content people actually come for.
export function trackSubjectPick(subject: string): void {
  send("subject_pick", { subject });
}

export function trackStudyLimitSigninClick(): void {
  if (studyLimitSigninClickSent) return;
  studyLimitSigninClickSent = true;
  send("study_limit_signin_click");
}
