import type { ReactElement } from "react";

const ROCK = "#8E8574";
const ROCK_DARK = "#6F6753";
const ROCK_DEEP = "#5A5343";
const SNOW = "#F7F4EC";
const HEATHER = "#9A7BA6";

interface Props {
  progress: number;
}

/**
 * Terrain that rises with understanding: low hills grow into full peaks
 * with snow caps and heather. Local coordinates: x −45..45, y −40..0
 * (origin at ground level, centre). Layers only ever appear.
 */
export function HighlandRiseArt({ progress }: Props): ReactElement {
  return (
    <g className="zone-scene">
      <g className={`map-layer${progress >= 1 ? " on" : ""}`}>
        <path d="M-45 0 Q-25 -12 -5 -4 Q15 -12 45 0 Z" fill={ROCK} />
      </g>
      <g className={`map-layer${progress >= 2 ? " on" : ""}`}>
        <path d="M-38 0 L-18 -22 L0 -6 L14 -18 L34 0 Z" fill={ROCK_DARK} />
      </g>
      <g className={`map-layer${progress >= 3 ? " on" : ""}`}>
        <path d="M-24 0 L-4 -36 L10 -14 L24 -30 L42 0 Z" fill={ROCK_DEEP} />
      </g>
      <g className={`map-layer${progress >= 4 ? " on" : ""}`}>
        <path d="M-9 -27 L-4 -36 L2 -27 L-2 -24 Z" fill={SNOW} />
        <path d="M20 -25 L24 -30 L29 -22 L24 -21 Z" fill={SNOW} />
        <circle cx="-30" cy="-3" r="1.6" fill={HEATHER} />
        <circle cx="-12" cy="-2" r="1.6" fill={HEATHER} />
        <circle cx="32" cy="-3" r="1.6" fill={HEATHER} />
      </g>
    </g>
  );
}
