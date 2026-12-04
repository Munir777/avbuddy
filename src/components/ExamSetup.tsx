import {
  EXAM_LENGTH_OPTIONS,
  EXAM_PASS_THRESHOLD,
  EXAM_SECONDS_PER_QUESTION,
  formatClock,
  type OfficialExamFormat,
} from "../lib/exam";

interface ExamSetupProps {
  systems: string[];
  system: string;
  onSystemChange: (system: string) => void;
  availableCount: number;
  length: number;
  onLengthChange: (length: number) => void;
  onStart: () => void;
  // Set when the current subject has a regulator-format exam (see
  // OFFICIAL_EXAM_FORMATS). officialAvailable is false if the bank doesn't
  // yet have enough questions in every section to fill it.
  officialFormat?: OfficialExamFormat;
  officialAvailable?: boolean;
  official?: boolean;
  onOfficialChange?: (official: boolean) => void;
}

export default function ExamSetup({
  systems,
  system,
  onSystemChange,
  availableCount,
  length,
  onLengthChange,
  onStart,
  officialFormat,
  officialAvailable = false,
  official = false,
  onOfficialChange,
}: ExamSetupProps) {
  const effectiveLength = Math.min(length, Math.max(availableCount, 1));
  const timeBudget = effectiveLength * EXAM_SECONDS_PER_QUESTION;
  const showOfficial = !!officialFormat && official && officialAvailable;

  return (
    <div className="card">
      {officialFormat && (
        <>
          <div className="setup__label">FORMAT</div>
          <div className="filters" style={{ marginBottom: 20 }}>
            <button
              onClick={() => onOfficialChange?.(true)}
              className={
                "filter-chip" +
                (showOfficial ? " filter-chip--active" : "") +
                (!officialAvailable ? " filter-chip--disabled" : "")
              }
              disabled={!officialAvailable}
            >
              {officialFormat.code} (REAL EXAM FORMAT)
            </button>
            <button
              onClick={() => onOfficialChange?.(false)}
              className={"filter-chip" + (!showOfficial ? " filter-chip--active" : "")}
            >
              CUSTOM PRACTICE
            </button>
          </div>
        </>
      )}

      {showOfficial && officialFormat ? (
        <>
          <p className="gate__text" style={{ margin: "0 0 16px", textAlign: "left", maxWidth: "none" }}>
            <strong>{officialFormat.title}.</strong> {officialFormat.description} No answer feedback until it's
            over.
          </p>
          <div className="setup__label">SECTIONS</div>
          <div className="exam-sections" style={{ marginBottom: 12 }}>
            {officialFormat.sections.map((s) => (
              <div key={s.system} className="exam-sections__row">
                <span>{s.label}</span>
                <span className="exam-sections__count">{s.count} questions</span>
              </div>
            ))}
          </div>
          {officialFormat.splitNote && (
            <div className="footer-note" style={{ marginBottom: 16, textAlign: "left" }}>
              {officialFormat.splitNote}
            </div>
          )}
          <div className="footer-note" style={{ marginBottom: 16 }}>
            {officialFormat.sections.reduce((n, s) => n + s.count, 0)} questions ·{" "}
            {formatClock(officialFormat.timeLimitSeconds)} time limit · pass mark {officialFormat.passPct}% overall and{" "}
            {officialFormat.sectionPassPct}% per section
          </div>
          <button className="btn-primary" style={{ width: "100%", padding: "12px" }} onClick={onStart}>
            START {officialFormat.code} PRACTICE EXAM →
          </button>
        </>
      ) : (
        <>
          <p className="gate__text" style={{ margin: "0 0 20px", textAlign: "left", maxWidth: "none" }}>
            Fixed-length, single-shot, timed — no retries and no answer feedback until it's over, like the real
            thing. Score {Math.round(EXAM_PASS_THRESHOLD * 100)}% or higher to pass.
          </p>

          <div className="setup__label">CATEGORY</div>
          <div className="filters" style={{ marginBottom: 20 }}>
            {systems.map((s) => (
              <button
                key={s}
                onClick={() => onSystemChange(s)}
                className={"filter-chip" + (s === system ? " filter-chip--active" : "")}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="setup__label">LENGTH</div>
          <div className="filters" style={{ marginBottom: 20 }}>
            {EXAM_LENGTH_OPTIONS.filter((c) => c <= availableCount).map((c) => (
              <button
                key={c}
                onClick={() => onLengthChange(c)}
                className={"filter-chip" + (c === length ? " filter-chip--active" : "")}
              >
                {c}
              </button>
            ))}
            <button
              onClick={() => onLengthChange(availableCount)}
              className={
                "filter-chip" +
                (length === availableCount ? " filter-chip--active" : "") +
                (availableCount === 0 ? " filter-chip--disabled" : "")
              }
            >
              ALL ({availableCount})
            </button>
          </div>

          {availableCount === 0 ? (
            <div className="progress__empty">No questions available in this category.</div>
          ) : (
            <>
              <div className="footer-note" style={{ marginBottom: 16 }}>
                {effectiveLength} questions · {formatClock(timeBudget)} time limit
              </div>
              <button className="btn-primary" style={{ width: "100%", padding: "12px" }} onClick={onStart}>
                START EXAM →
              </button>
            </>
          )}
        </>
      )}
    </div>
  );
}
