import type { ReactElement } from "react";

// Flat, calm illustrations for the Tudor zone.
// Palette: docs/design-system.md (clay #C97B5A, ink #3A3128, amber #E3A857).
const SKY = "#EFE6D6";
const TIMBER = "#3A3128";
const PLASTER = "#F7F1E4";
const THATCH = "#D9B36C";
const CLAY = "#C97B5A";
const GOLD = "#E3A857";
const GROUND = "#CBB78F";

export const TUDOR_ART: Record<string, ReactElement> = {
  "tudor-crown": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M60 62 L70 34 L88 54 L100 28 L112 54 L130 34 L140 62 Z" fill={GOLD} />
      <rect x="58" y="60" width="84" height="14" rx="5" fill={GOLD} />
      <circle cx="70" cy="34" r="4" fill={CLAY} />
      <circle cx="100" cy="27" r="4" fill={CLAY} />
      <circle cx="130" cy="34" r="4" fill={CLAY} />
      <circle cx="100" cy="103" r="18" fill={CLAY} />
      <circle cx="100" cy="103" r="10" fill={PLASTER} />
      <circle cx="100" cy="103" r="4" fill={GOLD} />
    </g>
  ),
  "tudor-homes": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="0" y="112" width="200" height="28" fill={GROUND} />
      <rect x="14" y="52" width="76" height="62" fill={PLASTER} stroke={TIMBER} strokeWidth="3" />
      <path d="M8 54 L52 24 L96 54 Z" fill={TIMBER} />
      <path d="M30 52 v62 M52 52 v62 M74 52 v62 M14 82 h76" stroke={TIMBER} strokeWidth="3" />
      <rect x="36" y="60" width="12" height="14" fill="#9FC4CE" stroke={TIMBER} strokeWidth="2" />
      <rect x="58" y="60" width="12" height="14" fill="#9FC4CE" stroke={TIMBER} strokeWidth="2" />
      <rect x="124" y="76" width="56" height="38" fill={PLASTER} stroke={TIMBER} strokeWidth="3" />
      <path d="M118 78 Q152 46 186 78 Z" fill={THATCH} />
      <rect x="152" y="88" width="14" height="26" fill={TIMBER} />
      <rect x="132" y="86" width="12" height="12" fill={TIMBER} />
    </g>
  ),
  "glass-window": (
    <g>
      <rect width="200" height="140" fill={PLASTER} />
      <rect x="60" y="20" width="80" height="100" rx="4" fill="#9FC4CE" stroke={TIMBER} strokeWidth="5" />
      <path d="M60 45 l80 50 M60 70 l60 50 M60 95 l30 25 M85 20 l55 35 M110 20 l30 20 M140 45 l-80 50 M140 70 l-60 50 M140 95 l-30 25 M115 20 l-55 35 M90 20 l-30 20" stroke={PLASTER} strokeWidth="2.5" />
      <rect x="52" y="116" width="96" height="8" fill={TIMBER} />
    </g>
  ),
  "thatched-cottage": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="0" y="112" width="200" height="28" fill={GROUND} />
      <rect x="48" y="70" width="104" height="44" fill={PLASTER} stroke={TIMBER} strokeWidth="3" />
      <path d="M36 74 Q100 26 164 74 L156 80 Q100 40 44 80 Z" fill={THATCH} />
      <path d="M44 78 Q100 38 156 78 Z" fill={THATCH} />
      <rect x="90" y="84" width="18" height="30" fill={TIMBER} />
      <rect x="60" y="82" width="14" height="14" fill={TIMBER} />
      <rect x="126" y="82" width="14" height="14" fill={TIMBER} />
      <path d="M60 82 h14 M60 89 h14" stroke={GROUND} strokeWidth="2" />
    </g>
  ),
  "feast-table": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="20" y="78" width="160" height="12" rx="3" fill={TIMBER} />
      <rect x="34" y="90" width="10" height="36" fill={TIMBER} />
      <rect x="156" y="90" width="10" height="36" fill={TIMBER} />
      <ellipse cx="70" cy="72" rx="24" ry="8" fill={PLASTER} />
      <ellipse cx="70" cy="66" rx="15" ry="9" fill={CLAY} />
      <rect x="112" y="60" width="30" height="14" rx="6" fill={THATCH} />
      <circle cx="160" cy="68" r="8" fill={GOLD} />
      <path d="M66 52 q4 -8 8 0" stroke={TIMBER} strokeWidth="2" fill="none" />
    </g>
  ),
  "pottage-pot": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M64 96 q10 16 36 16 q26 0 36 -16 l-4 -26 h-64 Z" fill={TIMBER} />
      <ellipse cx="100" cy="70" rx="36" ry="9" fill={TIMBER} />
      <ellipse cx="100" cy="70" rx="28" ry="6" fill="#7A8450" />
      <path d="M62 68 Q100 30 138 68" stroke={TIMBER} strokeWidth="4" fill="none" />
      <path d="M78 122 h44 M84 130 h32" stroke="#8A5A33" strokeWidth="5" strokeLinecap="round" />
      <path d="M92 118 q-6 -8 2 -14 M108 118 q6 -8 -2 -14" stroke={GOLD} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  "armada-ship": (
    <g>
      <rect width="200" height="140" fill="#DCE5E3" />
      <path d="M0 104 Q25 96 50 104 T100 104 T150 104 T200 104 V140 H0 Z" fill="#5E8F87" />
      <path d="M52 104 L64 78 h74 l10 26 q-24 8 -48 8 t-48 -8 Z" fill="#8A5A33" />
      <rect x="98" y="24" width="5" height="58" fill={TIMBER} />
      <path d="M103 30 q26 8 0 22 Z" fill={PLASTER} />
      <path d="M103 56 q30 9 0 24 Z" fill={PLASTER} />
      <path d="M98 26 l-12 6 12 6 Z" fill={CLAY} />
      <path d="M60 82 h84" stroke={TIMBER} strokeWidth="3" />
    </g>
  ),
};
