import type { ReactElement } from "react";

// Flat, calm illustrations for the Coasts zone.
// Palette: docs/design-system.md (teal #2F7B6F, ink #3A3128, amber #E3A857).
const SKY = "#EFE6D6";
const SEA = "#9FC4CE";
const SEA_DEEP = "#7FAAB6";
const ROCK = "#B8A88F";
const ROCK_DARK = "#8F8066";
const SAND = "#E8D9A8";
const INK = "#3A3128";
const TIMBER = "#6B5B44";

const WAVES = (
  <path
    d="M0 108 q10 -5 20 0 q10 5 20 0 q10 -5 20 0 q10 5 20 0 q10 -5 20 0 q10 5 20 0 q10 -5 20 0 q10 5 20 0 q10 -5 20 0 q10 5 20 0"
    stroke={SEA_DEEP}
    strokeWidth="3"
    fill="none"
  />
);

export const COAST_ART: Record<string, ReactElement> = {
  "headland-sequence": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="90" width="200" height="50" fill={SEA} />
      {WAVES}
      <path d="M0 90 L0 30 L70 30 L88 60 L74 90 Z" fill={ROCK} />
      <path d="M30 90 q10 -22 22 0 Z" fill={INK} opacity="0.7" />
      <path d="M108 46 q16 -18 32 0 l0 44 l-9 0 l0 -34 q-7 -9 -14 0 l0 34 l-9 0 Z" fill={ROCK} />
      <path d="M168 52 l14 4 l-3 34 l-12 0 Z" fill={ROCK_DARK} />
    </g>
  ),
  "sea-wall": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="96" width="110" height="44" fill={SEA} />
      {WAVES}
      <path d="M110 140 L110 60 q22 4 22 26 L132 140 Z" fill={ROCK_DARK} />
      <path d="M112 74 h14 M112 92 h18 M112 110 h20" stroke={SKY} strokeWidth="2" />
      <rect x="138" y="96" width="62" height="44" fill={SAND} />
      <rect x="148" y="72" width="20" height="24" fill="#F7F1E4" stroke={INK} strokeWidth="2" />
      <path d="M144 74 L158 62 L172 74 Z" fill={INK} />
      <rect x="176" y="80" width="16" height="16" fill="#F7F1E4" stroke={INK} strokeWidth="2" />
    </g>
  ),
  "groynes-beach": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="76" width="200" height="64" fill={SEA} />
      {WAVES}
      <path d="M0 140 L200 140 L200 118 Q100 96 0 130 Z" fill={SAND} />
      <path d="M0 122 Q40 108 60 116 L60 140 L0 140 Z" fill={SAND} />
      <rect x="58" y="92" width="6" height="48" fill={TIMBER} />
      <rect x="122" y="96" width="6" height="44" fill={TIMBER} />
      <rect x="182" y="100" width="6" height="40" fill={TIMBER} />
      <path d="M6 118 q22 -10 44 -4" stroke={ROCK_DARK} strokeWidth="2" fill="none" />
    </g>
  ),
  "coast-headland": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="92" width="200" height="48" fill={SEA} />
      {WAVES}
      <path d="M40 92 L52 34 L120 26 L166 58 L150 92 Z" fill={ROCK} />
      <path d="M52 34 L120 26 L166 58 L120 52 Z" fill={ROCK_DARK} opacity="0.5" />
      <path d="M20 100 q8 -6 16 0 M164 102 q8 -6 16 0" stroke="#F7F1E4" strokeWidth="3" fill="none" />
    </g>
  ),
  "coast-cave": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="96" width="200" height="44" fill={SEA} />
      {WAVES}
      <path d="M30 96 L44 22 L170 22 L184 96 Z" fill={ROCK} />
      <path d="M84 96 q22 -44 44 0 Z" fill={INK} />
      <path d="M92 96 q14 -30 28 0" stroke={SEA_DEEP} strokeWidth="3" fill="none" />
    </g>
  ),
  "coast-arch": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="94" width="200" height="46" fill={SEA} />
      {WAVES}
      <path d="M36 94 L48 30 L152 30 L168 94 L128 94 q-4 -40 -28 -40 q-24 0 -28 40 Z" fill={ROCK} />
      <path d="M78 94 q4 -34 22 -34 q18 0 22 34" fill={SEA} />
      <path d="M48 30 L152 30 L146 44 L56 44 Z" fill={ROCK_DARK} opacity="0.4" />
    </g>
  ),
  "coast-stack": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="94" width="200" height="46" fill={SEA} />
      {WAVES}
      <path d="M0 94 L0 36 L52 30 L64 94 Z" fill={ROCK} />
      <path d="M116 94 L124 34 q10 -8 20 0 L152 94 Z" fill={ROCK} />
      <path d="M124 34 q10 -8 20 0 l-2 10 q-8 -6 -16 0 Z" fill={ROCK_DARK} opacity="0.5" />
      <path d="M96 102 q8 -6 16 0 M158 104 q8 -6 16 0" stroke="#F7F1E4" strokeWidth="3" fill="none" />
    </g>
  ),
};
