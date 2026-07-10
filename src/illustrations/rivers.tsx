import type { ReactElement } from "react";

// Flat, calm illustrations for the river-system zone.
// Palette: docs/design-system.md (teal #2F7B6F, ink #3A3128, amber #E3A857).
const SKY = "#E7EFEA";
const LAND = "#D8CDB4";
const HILL = "#C9BD9E";
const WATER = "#2F7B6F";
const WATER_LIGHT = "#7FAFA6";
const ROCK = "#8E8574";

export const RIVER_ART: Record<string, ReactElement> = {
  "river-journey": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 60 Q40 20 80 45 T200 40 V140 H0 Z" fill={HILL} />
      <path d="M0 95 Q60 75 120 90 T200 85 V140 H0 Z" fill={LAND} />
      <rect x="0" y="118" width="200" height="22" fill={WATER_LIGHT} />
      <path d="M38 38 Q50 70 70 90 Q90 110 100 122" stroke={WATER} strokeWidth="7" fill="none" strokeLinecap="round" />
      <path d="M92 55 Q85 75 74 87" stroke={WATER} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="38" cy="36" r="6" fill={WATER} />
      <circle cx="100" cy="122" r="6" fill={WATER} />
    </g>
  ),
  "erosion-river": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 45 H85 Q95 45 98 60 L102 140 H0 Z" fill={LAND} />
      <path d="M200 45 H140 Q130 45 128 62 L124 140 H200 Z" fill={HILL} />
      <path d="M98 45 Q113 70 110 140 H120 Q118 70 130 45 Z" fill={WATER} />
      <circle cx="112" cy="95" r="5" fill={ROCK} />
      <circle cx="108" cy="118" r="4" fill={ROCK} />
      <circle cx="117" cy="72" r="6" fill={ROCK} />
      <path d="M90 60 q6 4 0 9 M126 84 q-6 4 0 9" stroke={WATER_LIGHT} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  waterfall: (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 30 H95 V95 H200 V140 H0 Z" fill={ROCK} />
      <rect x="0" y="22" width="95" height="12" rx="4" fill={HILL} />
      <path d="M78 28 Q90 26 95 30 L95 95 Q88 92 80 95 Z" fill={WATER} />
      <ellipse cx="110" cy="102" rx="34" ry="9" fill={WATER} />
      <circle cx="96" cy="90" r="3" fill={WATER_LIGHT} />
      <circle cx="104" cy="96" r="3" fill={WATER_LIGHT} />
      <circle cx="88" cy="96" r="2.5" fill={WATER_LIGHT} />
    </g>
  ),
  gorge: (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 0 H78 L94 140 H0 Z" fill={ROCK} />
      <path d="M200 0 H122 L106 140 H200 Z" fill={ROCK} />
      <path d="M78 0 H70 L86 140 H94 Z" fill={HILL} />
      <path d="M122 0 H130 L114 140 H106 Z" fill={HILL} />
      <path d="M94 140 L96 108 Q100 100 104 108 L106 140 Z" fill={WATER} />
      <rect x="94" y="128" width="12" height="12" fill={WATER} />
    </g>
  ),
  meander: (
    <g>
      <rect width="200" height="140" fill={LAND} />
      <path d="M0 20 Q70 20 60 55 Q52 85 110 78 Q170 70 150 105 Q140 125 200 120" stroke={WATER} strokeWidth="13" fill="none" strokeLinecap="round" />
      <circle cx="35" cy="80" r="5" fill={HILL} />
      <circle cx="150" cy="40" r="6" fill={HILL} />
      <circle cx="80" cy="115" r="5" fill={HILL} />
    </g>
  ),
  "oxbow-lake": (
    <g>
      <rect width="200" height="140" fill={LAND} />
      <path d="M0 55 Q100 45 200 55" stroke={WATER} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M60 90 Q55 125 100 122 Q145 120 140 90" stroke={WATER_LIGHT} strokeWidth="11" fill="none" strokeLinecap="round" />
      <circle cx="168" cy="95" r="5" fill={HILL} />
      <circle cx="30" cy="105" r="5" fill={HILL} />
    </g>
  ),
  "flood-scene": (
    <g>
      <rect width="200" height="140" fill="#CBD4D9" />
      <path d="M0 70 Q50 60 100 68 T200 66 V140 H0 Z" fill={WATER_LIGHT} />
      <path d="M0 90 Q60 82 120 90 T200 88 V140 H0 Z" fill={WATER} />
      <rect x="30" y="42" width="26" height="24" fill={LAND} />
      <path d="M26 44 L43 30 L60 44 Z" fill="#A0522D" opacity="0.85" />
      <g stroke="#8FA6B0" strokeWidth="2.5" strokeLinecap="round">
        <path d="M120 20 l-5 12 M145 14 l-5 12 M170 24 l-5 12 M95 16 l-5 12" />
      </g>
    </g>
  ),
};
