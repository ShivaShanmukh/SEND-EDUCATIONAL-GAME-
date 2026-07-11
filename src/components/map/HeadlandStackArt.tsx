import type { ReactElement } from "react";

const ROCK = "#B8A88F";
const ROCK_DARK = "#8F8066";
const SEA = "#7FAAB6";
const INK = "#3A3128";

interface Props {
  progress: number;
}

/**
 * The Jurassic Coast coming to life as the real geological sequence:
 * headland, then cave, then arch, then a finished sea stack — the zone's
 * content drawn at its real place. Local coords: x −40..40, y −26..4
 * (origin at sea level, centre). Layers only ever appear, never vanish.
 */
export function HeadlandStackArt({ progress }: Props): ReactElement {
  return (
    <g className="zone-scene">
      <g className={`map-layer${progress >= 1 ? " on" : ""}`}>
        <path d="M-40 2 h80" stroke={SEA} strokeWidth="3" strokeLinecap="round" />
        <path d="M-38 2 L-34 -20 L-12 -22 L-6 2 Z" fill={ROCK} />
      </g>
      <g className={`map-layer${progress >= 2 ? " on" : ""}`}>
        <path d="M-26 2 q6 -12 12 0 Z" fill={INK} />
      </g>
      <g className={`map-layer${progress >= 3 ? " on" : ""}`}>
        <path d="M2 -16 q9 -9 18 0 l0 18 l-5 0 l0 -12 q-4 -5 -8 0 l0 12 l-5 0 Z" fill={ROCK} />
      </g>
      <g className={`map-layer${progress >= 4 ? " on" : ""}`}>
        <path d="M30 2 L33 -18 q4 -4 8 0 L38 2 Z" fill={ROCK_DARK} />
      </g>
    </g>
  );
}
