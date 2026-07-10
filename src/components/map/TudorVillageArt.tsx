import type { ReactElement } from "react";

const TIMBER = "#3A3128";
const PLASTER = "#F7F1E4";
const THATCH = "#D9B36C";
const CLAY = "#C97B5A";

interface Props {
  progress: number;
}

/**
 * A Tudor village that comes to life piece by piece: cottage, market stall,
 * church, then people. Local coordinates: roughly x −42..42, y −34..0
 * (origin at ground level, centre). Layers only ever appear, never vanish.
 */
export function TudorVillageArt({ progress }: Props): ReactElement {
  return (
    <g className="zone-scene">
      <g className={`map-layer${progress >= 1 ? " on" : ""}`}>
        <rect x="-40" y="-12" width="20" height="12" fill={PLASTER} stroke={TIMBER} strokeWidth="1" />
        <path d="M-42 -12 L-30 -22 L-18 -12 Z" fill={TIMBER} />
        <path d="M-34 -12 v12 M-26 -12 v12" stroke={TIMBER} strokeWidth="1" />
      </g>
      <g className={`map-layer${progress >= 2 ? " on" : ""}`}>
        <path d="M-8 -14 h18 l-2 4 h-14 Z" fill={CLAY} />
        <path d="M-6 -10 v10 M8 -10 v10" stroke={TIMBER} strokeWidth="1.5" />
        <rect x="-5" y="-5" width="12" height="3" fill={THATCH} />
      </g>
      <g className={`map-layer${progress >= 3 ? " on" : ""}`}>
        <rect x="22" y="-24" width="12" height="24" fill={PLASTER} stroke={TIMBER} strokeWidth="1" />
        <path d="M20 -24 L28 -32 L36 -24 Z" fill={TIMBER} />
        <path d="M28 -32 v-4 M26 -34 h4" stroke={TIMBER} strokeWidth="1" />
        <rect x="26" y="-8" width="4" height="8" fill={TIMBER} />
      </g>
      <g className={`map-layer${progress >= 4 ? " on" : ""}`}>
        <circle cx="-14" cy="-4" r="1.8" fill={TIMBER} />
        <path d="M-14 -2 v4" stroke={TIMBER} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="14" cy="-4" r="1.8" fill={CLAY} />
        <path d="M14 -2 v4" stroke={CLAY} strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="0" cy="-3" r="1.5" fill={TIMBER} />
        <path d="M0 -1.5 v3.5" stroke={TIMBER} strokeWidth="1.4" strokeLinecap="round" />
      </g>
    </g>
  );
}
