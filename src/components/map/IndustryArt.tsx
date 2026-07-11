import type { ReactElement } from "react";
import { RiverDrawPath } from "./RiverDrawPath";

const INK = "#3A3128";
const BRICK = "#C97B5A";
const BRICK_DARK = "#A65D40";
const STEAM = "#D9D2C4";

const CANAL_POINTS = [
  { x: 0, y: 0 },
  { x: -18, y: 5 },
  { x: -34, y: 2 },
  { x: -44, y: 7 },
];

const RAIL_POINTS = [
  { x: 2, y: -1 },
  { x: 20, y: -6 },
  { x: 34, y: -3 },
  { x: 46, y: -8 },
];

interface Props {
  progress: number;
}

/**
 * Manchester's transport network growing outward: the canal draws first,
 * then the mill rises, then the railway draws, then Cottonopolis steams —
 * the same path-draw technique as the Thames, for infrastructure.
 * Local coords: x −44..46, y −24..8.
 */
export function IndustryArt({ progress }: Props): ReactElement {
  return (
    <g className="zone-scene">
      <RiverDrawPath
        points={CANAL_POINTS}
        progress={progress >= 1 ? 1 : 0}
        total={1}
        strokeWidth={2.5}
      />
      <g className={`map-layer${progress >= 2 ? " on" : ""}`}>
        <rect x="-8" y="-12" width="16" height="12" fill={BRICK} stroke={INK} strokeWidth="1" />
        <path d="M-5 -9 h4 M1 -9 h4 M-5 -5 h4 M1 -5 h4" stroke="#F7F1E4" strokeWidth="1.2" />
        <rect x="9" y="-20" width="3.5" height="20" fill={BRICK_DARK} />
      </g>
      <RiverDrawPath
        points={RAIL_POINTS}
        progress={progress >= 3 ? 1 : 0}
        total={1}
        strokeWidth={2}
        variant="rail-draw"
      />
      <g className={`map-layer${progress >= 4 ? " on" : ""}`}>
        <rect x="-24" y="-9" width="10" height="9" fill={BRICK_DARK} stroke={INK} strokeWidth="1" />
        <rect x="-18" y="-16" width="3" height="7" fill={BRICK_DARK} />
        <ellipse cx="10.5" cy="-23" rx="3.5" ry="2" fill={STEAM} />
        <ellipse cx="-16.5" cy="-19" rx="3" ry="1.8" fill={STEAM} />
      </g>
    </g>
  );
}
