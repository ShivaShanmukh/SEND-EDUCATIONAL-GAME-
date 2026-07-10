import type { ReactElement } from "react";

interface Props {
  /** Points in the parent SVG's coordinate space, source first. */
  points: readonly { x: number; y: number }[];
  progress: number;
  total: number;
  strokeWidth?: number;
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
}: Props): ReactElement {
  const d = points
    .map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join("");
  const fraction = total === 0 ? 0 : Math.min(progress / total, 1);
  return (
    <path
      className="river-draw"
      d={d}
      pathLength={100}
      strokeDasharray={100}
      strokeDashoffset={100 - fraction * 100}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}
