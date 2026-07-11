import type { ReactElement } from "react";

const INK = "#3A3128";
const PLASTER = "#F7F1E4";
const CLAY = "#C97B5A";
const BLOCK = "#B8A88F";
const RIVER = "#7FAAB6";
const GREEN = "#8FAE8B";

interface Props {
  progress: number;
}

/**
 * Birmingham growing from a river crossing into a small skyline, one stage
 * per restored piece — the settlement-growth content drawn in place.
 * Local coords: x −40..40, y −30..2. Layers only ever appear, never vanish.
 */
export function CitySkylineArt({ progress }: Props): ReactElement {
  return (
    <g className="zone-scene">
      <g className={`map-layer${progress >= 1 ? " on" : ""}`}>
        <path d="M-40 0 q40 -6 80 0" stroke={RIVER} strokeWidth="2.5" fill="none" />
        <path d="M-8 -3 h16 v2 h-16 Z" fill={INK} />
        <path d="M-5 -1 v3 M5 -1 v3" stroke={INK} strokeWidth="1.5" />
      </g>
      <g className={`map-layer${progress >= 2 ? " on" : ""}`}>
        <rect x="-34" y="-12" width="12" height="9" fill={PLASTER} stroke={INK} strokeWidth="1" />
        <path d="M-36 -12 L-28 -18 L-20 -12 Z" fill={CLAY} />
        <rect x="-16" y="-11" width="10" height="8" fill={PLASTER} stroke={INK} strokeWidth="1" />
        <path d="M-18 -11 L-11 -16 L-4 -11 Z" fill={CLAY} />
      </g>
      <g className={`map-layer${progress >= 3 ? " on" : ""}`}>
        <rect x="4" y="-20" width="9" height="17" fill={BLOCK} stroke={INK} strokeWidth="1" />
        <rect x="16" y="-16" width="9" height="13" fill={PLASTER} stroke={INK} strokeWidth="1" />
      </g>
      <g className={`map-layer${progress >= 4 ? " on" : ""}`}>
        <rect x="28" y="-26" width="10" height="23" fill={PLASTER} stroke={INK} strokeWidth="1" />
        <path d="M30 -22 h6 M30 -17 h6 M30 -12 h6" stroke={INK} strokeWidth="1" />
        <circle cx="-24" cy="-4" r="3" fill={GREEN} />
      </g>
    </g>
  );
}
