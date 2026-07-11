import type { ReactElement } from "react";

const DARK = "#4A4438";
const INK = "#3A3128";
const AMBER = "#E3A857";

interface Props {
  progress: number;
}

/**
 * A London street under blackout where warm light returns to the windows
 * one piece at a time — a calm, hopeful payoff (ordinary life resuming),
 * deliberately free of any war imagery. Local coords: x −36..36, y −22..0.
 * The dark street arrives first; windows then only ever light up.
 */
export function BlackoutStreetArt({ progress }: Props): ReactElement {
  const houses = [-34, -10, 14] as const;
  return (
    <g className="zone-scene">
      <g className={`map-layer${progress >= 1 ? " on" : ""}`}>
        {houses.map((x) => (
          <g key={x}>
            <rect x={x} y="-14" width="20" height="14" fill={DARK} stroke={INK} strokeWidth="1" />
            <path d={`M${x - 2} -14 L${x + 10} -21 L${x + 22} -14 Z`} fill={INK} />
          </g>
        ))}
        <path d="M-36 0 h72" stroke={INK} strokeWidth="1.5" />
      </g>
      <g className={`map-layer${progress >= 2 ? " on" : ""}`}>
        <rect x="-30" y="-11" width="4.5" height="5" fill={AMBER} />
      </g>
      <g className={`map-layer${progress >= 3 ? " on" : ""}`}>
        <rect x="-21" y="-11" width="4.5" height="5" fill={AMBER} />
        <rect x="-6" y="-11" width="4.5" height="5" fill={AMBER} />
      </g>
      <g className={`map-layer${progress >= 4 ? " on" : ""}`}>
        <rect x="3" y="-11" width="4.5" height="5" fill={AMBER} />
        <rect x="18" y="-11" width="4.5" height="5" fill={AMBER} />
        <rect x="27" y="-11" width="4.5" height="5" fill={AMBER} />
      </g>
    </g>
  );
}
