import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import type { CauseEffectInteraction, Difficulty } from "../../content/types";
import { UI_TEXT } from "../../content/uiText";
import { FeedbackPanel, RichText, trimChoices } from "./shared";
import type { FeedbackTone } from "./shared";

interface Props {
  interaction: CauseEffectInteraction;
  difficulty: Difficulty;
  onWrong: () => void;
  onComplete: () => void;
}

/**
 * Cause-and-effect mini puzzle: read a short scenario, choose what happens.
 * Each wrong option's "why" restates the correct outcome, so a wrong pick
 * always resolves to the right answer. Difficulty 1 shows two choices only.
 */
export function CauseEffect({
  interaction,
  difficulty,
  onWrong,
  onComplete,
}: Props): ReactElement {
  const [stepIndex, setStepIndex] = useState(0);
  const [feedback, setFeedback] = useState<{
    tone: FeedbackTone;
    why: string;
  } | null>(null);
  const step = interaction.steps[stepIndex];
  const correctId = step.options.find((o) => o.correct)?.id ?? "";
  const optionChoices = useMemo(
    () => trimChoices(step.options, correctId, difficulty),
    [step, correctId, difficulty],
  );

  const pick = (optionId: string): void => {
    const option = step.options.find((o) => o.id === optionId);
    if (option === undefined) return;
    if (option.correct) {
      setFeedback({ tone: "correct", why: option.why });
    } else {
      onWrong();
      setFeedback({ tone: "gentle", why: option.why });
    }
  };

  const carryOn = (): void => {
    setFeedback(null);
    if (stepIndex + 1 === interaction.steps.length) {
      onComplete();
    } else {
      setStepIndex(stepIndex + 1);
    }
  };

  return (
    <div className="interaction">
      <p className="scenario">
        <RichText text={step.scenario} />
      </p>
      <p className="prompt">
        <RichText text={step.question} />
      </p>
      {feedback ? (
        <FeedbackPanel
          tone={feedback.tone}
          why={feedback.why}
          continueLabel={UI_TEXT.carryOn}
          onContinue={carryOn}
        />
      ) : (
        <div className="choice-list">
          {optionChoices.map((option) => (
            <button
              key={option.id}
              type="button"
              className="btn btn-choice"
              onClick={() => pick(option.id)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
