import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import type { Difficulty, ImageMatchInteraction } from "../../content/types";
import { UI_TEXT } from "../../content/uiText";
import { Illustration } from "../../illustrations";
import { FeedbackPanel, RichText, shuffle, trimChoices } from "./shared";
import type { FeedbackTone } from "./shared";

interface Props {
  interaction: ImageMatchInteraction;
  difficulty: Difficulty;
  onWrong: () => void;
  onComplete: () => void;
}

/**
 * Image match, one picture at a time: look at the illustration, choose the
 * description that fits. At difficulty 1 only two choices are shown.
 */
export function ImageMatch({
  interaction,
  difficulty,
  onWrong,
  onComplete,
}: Props): ReactElement {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<{
    tone: FeedbackTone;
    why: string;
  } | null>(null);
  const items = useMemo(() => shuffle(interaction.items), [interaction]);
  const item = items[index];
  const optionChoices = useMemo(
    () => trimChoices(interaction.options, item.answer, difficulty),
    [interaction, item, difficulty],
  );

  const pick = (optionId: string): void => {
    if (optionId === item.answer) {
      setFeedback({ tone: "correct", why: item.why });
    } else {
      onWrong();
      setFeedback({ tone: "gentle", why: item.why });
    }
  };

  const carryOn = (): void => {
    setFeedback(null);
    if (index + 1 === items.length) {
      onComplete();
    } else {
      setIndex(index + 1);
    }
  };

  return (
    <div className="interaction">
      <p className="prompt">
        <RichText text={interaction.prompt} />
      </p>
      <Illustration
        id={item.illustration}
        alt={item.illustrationAlt}
        className="illustration illustration-match"
      />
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
