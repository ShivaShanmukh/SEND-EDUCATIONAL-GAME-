import type { ReactElement } from "react";

interface Props {
  /** Points in the parent SVG's coordinate space, source first. */
  points: readonly { x: number; y: number }[];
  progress: number;
  total: number;
  strokeWidth?: number;
  /** Extra class to restyle the stroke (e.g. rail-draw, trail-draw). */
  variant?: string;
}

/**
 * A river that draws itself along its real course, one segment per completed
 * interaction. Progress-driven, never time-based: `pathLength=100` normalises
 * the path so stroke-dashoffset maps directly to fraction complete.
 */
export function RiverDrawPath({
  points,
  progress,
  total,
  strokeWidth = 3,
  variant,
}: Props): ReactElement {
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join("");
  const fraction = total === 0 ? 0 : Math.min(progress / total, 1);
  return (
    <path
      className={variant === undefined ? "river-draw" : `river-draw ${variant}`}
      d={d}
      pathLength={100}
      strokeDasharray={100}
      strokeDashoffset={100 - fraction * 100}
      strokeWidth={strokeWidth}
      fill="none"
      // At zero progress a round cap still paints a dot at the source after
      // the dashoffset transition lands on 100 — use a butt cap until drawn.
      strokeLinecap={fraction === 0 ? "butt" : "round"}
      strokeLinejoin="round"
    />
  );
}
