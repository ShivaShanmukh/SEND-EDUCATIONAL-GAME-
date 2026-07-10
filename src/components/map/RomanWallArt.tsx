import type { ReactElement } from "react";

const STONE = "#B8AE9C";
const STONE_DARK = "#8E8574";

interface Props {
  /** Total wall length in local units; the wall grows from x=0 towards +x. */
  length: number;
  progress: number;
  total: number;
  /** Wall height in local units. */
  height?: number;
}

/**
 * Hadrian's Wall laid stone segment by stone segment, left to right — one
 * segment per completed interaction. Segments only ever appear.
 */
export function RomanWallArt({
  length,
  progress,
  total,
  height = 7,
}: Props): ReactElement {
  const count = Math.max(total, 1);
  const segment = length / count;
  const merlon = height * 0.45;
  return (
    <g className="zone-scene">
      {Array.from({ length: count }, (_, i) => {
        const x = i * segment;
        return (
          <g key={i} className={`map-layer${progress >= i + 1 ? " on" : ""}`}>
            <rect x={x} y={-height} width={segment} height={height} fill={STONE} stroke={STONE_DARK} strokeWidth="0.8" />
            <rect x={x + segment * 0.1} y={-height - merlon} width={segment * 0.22} height={merlon} fill={STONE} />
            <rect x={x + segment * 0.55} y={-height - merlon} width={segment * 0.22} height={merlon} fill={STONE} />
            <path d={`M${x} ${-height / 2} h${segment}`} stroke={STONE_DARK} strokeWidth="0.6" />
          </g>
        );
      })}
    </g>
  );
}
