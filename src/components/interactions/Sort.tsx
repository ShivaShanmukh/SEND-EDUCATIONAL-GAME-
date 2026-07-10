import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import type { Difficulty, SortInteraction } from "../../content/types";
import { UI_TEXT } from "../../content/uiText";
import { FeedbackPanel, RichText, shuffle, trimChoices } from "./shared";
import type { FeedbackTone } from "./shared";

interface Props {
  interaction: SortInteraction;
  difficulty: Difficulty;
  onWrong: () => void;
  onComplete: () => void;
}

/**
 * Sorting task, one item at a time: read the card, choose its category.
 * At difficulty 1 only two category choices are shown.
 */
export function Sort({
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
  const bucketChoices = useMemo(
    () => trimChoices(interaction.buckets, item.bucket, difficulty),
    [interaction, item, difficulty],
  );

  const pick = (bucketId: string): void => {
    if (bucketId === item.bucket) {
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
      <div className="sort-card">
        <RichText text={item.label} />
      </div>
      {feedback ? (
        <FeedbackPanel
          tone={feedback.tone}
          why={feedback.why}
          continueLabel={UI_TEXT.carryOn}
          onContinue={carryOn}
        />
      ) : (
        <div className="choice-list">
          {bucketChoices.map((bucket) => (
            <button
              key={bucket.id}
              type="button"
              className="btn btn-choice"
              onClick={() => pick(bucket.id)}
            >
              {bucket.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
