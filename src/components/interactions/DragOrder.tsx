import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import type { Difficulty, DragOrderInteraction } from "../../content/types";
import { UI_TEXT } from "../../content/uiText";
import { FeedbackPanel, RichText, shuffle } from "./shared";
import type { FeedbackTone } from "./shared";

interface Props {
  interaction: DragOrderInteraction;
  difficulty: Difficulty;
  onWrong: () => void;
  onComplete: () => void;
}

/**
 * Ordering task, played as select-and-place: the student picks which item
 * comes next. Buttons (not native drag) so it works with keyboard, switch
 * access, and touch alike.
 */
export function DragOrder({
  interaction,
  difficulty,
  onWrong,
  onComplete,
}: Props): ReactElement {
  // At difficulty 1 the first item starts already placed.
  const [placed, setPlaced] = useState(difficulty === 1 ? 1 : 0);
  const [feedback, setFeedback] = useState<{
    tone: FeedbackTone;
    why: string;
  } | null>(null);
  const displayOrder = useMemo(() => shuffle(interaction.items), [interaction]);

  const items = interaction.items;
  const remaining = displayOrder.filter((item) => items.indexOf(item) >= placed);

  const pick = (itemId: string): void => {
    const correct = items[placed];
    if (itemId === correct.id) {
      setFeedback({ tone: "correct", why: correct.why });
    } else {
      onWrong();
      setFeedback({ tone: "gentle", why: correct.why });
    }
  };

  const carryOn = (): void => {
    const nextPlaced = placed + 1;
    setFeedback(null);
    setPlaced(nextPlaced);
    if (nextPlaced === items.length) onComplete();
  };

  return (
    <div className="interaction">
      <p className="prompt">
        <RichText text={interaction.prompt} />
      </p>
      {placed > 0 && (
        <ol className="placed-list">
          {items.slice(0, placed).map((item) => (
            <li key={item.id} className="placed-item">
              <RichText text={item.label} />
            </li>
          ))}
        </ol>
      )}
      {feedback ? (
        <FeedbackPanel
          tone={feedback.tone}
          why={feedback.why}
          continueLabel={UI_TEXT.carryOn}
          onContinue={carryOn}
        />
      ) : (
        <>
          <p className="subprompt">
            {placed === 0 ? UI_TEXT.whichComesFirst : UI_TEXT.whichComesNext}
          </p>
          <div className="choice-list">
            {remaining.map((item) => (
              <button
                key={item.id}
                type="button"
                className="btn btn-choice"
                onClick={() => pick(item.id)}
              >
                <RichText text={item.label} />
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
