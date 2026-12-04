import type { Question } from "../types";
import { gradeOfficialExam, type OfficialExamFormat } from "../lib/exam";

interface ExamResultItem {
  question: Question;
  selected: number | null;
  correct: boolean;
}

interface ExamResultsProps {
  items: ExamResultItem[];
  passThresholdPct: number;
  onNewExam: () => void;
  // When set, the exam was taken in a regulator's format and is graded by
  // its rules (overall mark plus a mark per section).
  official?: OfficialExamFormat | null;
}

export default function ExamResults({ items, passThresholdPct, onNewExam, official }: ExamResultsProps) {
  const total = items.length;
  const correctCount = items.filter((i) => i.correct).length;
  const pct = total === 0 ? 0 : Math.round((correctCount / total) * 100);
  const grade = official
    ? gradeOfficialExam(
        official,
        items.map((i) => ({ system: i.question.system, correct: i.correct }))
      )
    : null;
  const passed = grade ? grade.verdict === "pass" : pct >= passThresholdPct;
  const verdictLabel = grade
    ? grade.verdict === "pass"
      ? "PASS"
      : grade.verdict === "partial"
        ? "PARTIAL PASS"
        : "FAIL"
    : passed
      ? "PASS"
      : "FAIL";
  const failedSections = grade ? grade.sections.filter((s) => !s.passed) : [];
  const missed = items.filter((i) => !i.correct);

  return (
    <div className="card results">
      <div className={"exam-verdict" + (passed ? " exam-verdict--pass" : " exam-verdict--fail")}>
        {verdictLabel}
      </div>
      <div className="results__pct">{pct}%</div>
      <div className="results__score">
        {correctCount} / {total} correct · pass mark {grade ? official!.passPct : passThresholdPct}%
        {grade && <> overall and {official!.sectionPassPct}% per section</>}
      </div>

      {grade && official && (
        <div className="exam-sections exam-sections--results">
          {grade.sections.map((s) => (
            <div key={s.section.system} className="exam-sections__result">
              <div className="progress__row-top">
                <span>{s.section.label}</span>
                <span className={"progress__row-count" + (s.passed ? "" : " exam-sections__fail")}>
                  {s.correct}/{s.total} · {s.pct}% {s.passed ? "✓" : "✗"}
                </span>
              </div>
              <div className="progress__bar">
                <div
                  className="progress__bar-fill"
                  style={{
                    width: `${s.pct}%`,
                    background: s.passed ? "var(--accent)" : "var(--danger)",
                  }}
                />
              </div>
            </div>
          ))}
          <p className="exam-sections__verdict">
            {grade.verdict === "pass" &&
              "You met the overall mark and every section mark. On the real exam, that's a pass."}
            {grade.verdict === "partial" &&
              `Overall mark met, but ${failedSections
                .map((s) => s.section.label)
                .join(" and ")} came in under ${official.sectionPassPct}%. On the real exam that's a partial pass: you'd write a supplementary exam for ${
                failedSections.length === 1 ? "that section" : "those sections"
              }.`}
            {grade.verdict === "fail" &&
              `Under ${official.passPct}% overall. On the real exam you'd have to rewrite the whole exam. Focus on the weakest sections below first.`}
          </p>
        </div>
      )}

      <div className="card__actions" style={{ marginTop: 24, justifyContent: "center" }}>
        <button className="btn-primary" onClick={onNewExam}>
          NEW EXAM
        </button>
      </div>

      {missed.length > 0 && (
        <div className="exam-review">
          <div className="setup__label" style={{ textAlign: "left", marginTop: 28, marginBottom: 10 }}>
            REVIEW MISSED ({missed.length})
          </div>
          {missed.map(({ question, selected }) => {
            // A question whose options are pictures (optionImages set) has
            // nothing useful in options[i] itself beyond alt text -- show
            // the actual image in the review instead of that placeholder.
            const renderChoice = (i: number | null) => {
              if (i === null) return "(skipped — time ran out)";
              const img = question.optionImages?.[i];
              return img ? (
                <img src={img} alt={question.options[i]} className="exam-review__image" />
              ) : (
                question.options[i]
              );
            };
            return (
              <div key={question.id} className="exam-review__item">
                <div className="exam-review__q">{question.q}</div>
                {question.diagram && (
                  <div className="card__diagram">
                    <img src={question.diagram} alt="" />
                  </div>
                )}
                <div className="exam-review__a exam-review__a--wrong">
                  Your answer: {renderChoice(selected)}
                </div>
                <div className="exam-review__a exam-review__a--correct">
                  Correct: {renderChoice(question.answer)}
                </div>
                {question.explain && (
                  <div className="exam-review__explain">
                    {question.explain}
                    {question.reference && <div className="reference">Ref: {question.reference}</div>}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
