import type { ReactElement, ReactNode } from "react";
import { UI_TEXT } from "../../content/uiText";

/** Renders content strings, turning **term** into <strong>term</strong>. */
export function RichText({ text }: { text: string }): ReactElement {
  const parts = text.split("**");
  const nodes: ReactNode[] = parts.map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part,
  );
  return <span>{nodes}</span>;
}

export type FeedbackTone = "correct" | "gentle";

interface FeedbackPanelProps {
  tone: FeedbackTone;
  why: string;
  continueLabel: string;
  onContinue: () => void;
}

/**
 * The one feedback pattern used everywhere: what the answer is, why, and a
 * single button to carry on. Wrong answers never loop, reset, or penalise.
 */
export function FeedbackPanel({
  tone,
  why,
  continueLabel,
  onContinue,
}: FeedbackPanelProps): ReactElement {
  return (
    <div
      className={`feedback-panel feedback-${tone}`}
      role="status"
      aria-live="polite"
    >
      <p className="feedback-lead">
        {tone === "correct" ? UI_TEXT.wellDone : UI_TEXT.notQuite}
      </p>
      <p className="feedback-why">
        <RichText text={why} />
      </p>
      <button type="button" className="btn btn-primary" onClick={onContinue} autoFocus>
        {continueLabel}
      </button>
    </div>
  );
}

/** Fisher–Yates shuffle; returns a new array. */
export function shuffle<T>(input: readonly T[]): T[] {
  const out = [...input];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * At difficulty 1 the choice set shrinks to the correct answer plus one
 * distractor, so struggling students face a simpler decision.
 */
export function trimChoices<T extends { id: string }>(
  all: readonly T[],
  correctId: string,
  difficulty: number,
): T[] {
  if (difficulty > 1 || all.length <= 2) return [...all];
  const correct = all.filter((c) => c.id === correctId);
  const distractor = shuffle(all.filter((c) => c.id !== correctId)).slice(0, 1);
  return shuffle([...correct, ...distractor]);
}
