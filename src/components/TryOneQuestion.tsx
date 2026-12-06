import { useState } from "react";
import AnswerOption from "./AnswerOption";
import { SAMPLE_QUESTIONS } from "../data/sampleQuestions";
import { trackSampleAnswered } from "../lib/analytics";

// One real question on the first-visit welcome screen, answerable with a
// single tap before the visitor has to choose an exam. Most first-time
// visitors used to leave without answering anything (admin: "First visits
// -- did they answer a question?"); this tests whether one tap of the
// actual product gets more of them started. Answering here counts as
// "studied" in the usage stats and is also recorded separately
// (answered_sample) so the effect can be measured.

function randomIndex(exclude = -1): number {
  if (SAMPLE_QUESTIONS.length < 2) return 0;
  let i = exclude;
  while (i === exclude) i = Math.floor(Math.random() * SAMPLE_QUESTIONS.length);
  return i;
}

export default function TryOneQuestion({ onAnswered }: { onAnswered?: () => void }) {
  const [index, setIndex] = useState(() => randomIndex());
  const [picked, setPicked] = useState<number | null>(null);
  const q = SAMPLE_QUESTIONS[index];
  const revealed = picked !== null;
  const correct = picked === q.answer;

  const pick = (i: number) => {
    if (revealed) return;
    setPicked(i);
    trackSampleAnswered();
    onAnswered?.();
  };

  return (
    <div className="try-one">
      <div className="try-one__label">Try one now, no sign-up</div>
      <div className="card__question try-one__question">{q.q}</div>
      <div className="options">
        {q.options.map((opt, i) => (
          <AnswerOption
            key={`${index}-${i}`}
            text={opt}
            index={i}
            isAnswer={i === q.answer}
            isWrong={revealed && i === picked && !correct}
            revealed={revealed}
            onPick={pick}
          />
        ))}
      </div>
      {revealed && (
        <div className="explain try-one__explain">
          <strong>{correct ? "Correct. " : "Not quite. "}</strong>
          {q.explain}
          <div className="try-one__actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setIndex(randomIndex(index));
                setPicked(null);
              }}
            >
              Try another
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
