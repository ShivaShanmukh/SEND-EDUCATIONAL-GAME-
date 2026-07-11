import type { ReactElement } from "react";

// Flat, calm illustrations for the WWII Home Front zone.
// Deliberately domestic: gardens, books, curtains — never combat imagery.
const SKY = "#EFE6D6";
const NIGHT = "#4A4438";
const INK = "#3A3128";
const PLASTER = "#F7F1E4";
const BUFF = "#D9B36C";
const CLAY = "#C97B5A";
const GOLD = "#E3A857";
const GREEN = "#8FAE8B";
const IRON = "#6B6156";

export const WWII_ART: Record<string, ReactElement> = {
  "ration-book": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="30" y="30" width="80" height="56" rx="3" fill={BUFF} stroke={INK} strokeWidth="2" />
      <path d="M38 44 h64 M38 56 h64 M38 68 h44" stroke={INK} strokeWidth="2" />
      <rect x="88" y="62" width="14" height="14" fill={PLASTER} stroke={INK} strokeWidth="1.5" />
      <rect x="34" y="96" width="34" height="18" rx="2" fill={GOLD} stroke={INK} strokeWidth="2" />
      <rect x="80" y="98" width="26" height="16" rx="2" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <circle cx="150" cy="72" r="26" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M150 54 v18 l12 8" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </g>
  ),
  "homefront-day": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="108" width="200" height="32" fill={GREEN} />
      <rect x="24" y="58" width="52" height="50" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M18 60 L50 34 L82 60 Z" fill={CLAY} />
      <rect x="34" y="70" width="14" height="14" fill={NIGHT} stroke={INK} strokeWidth="1.5" />
      <rect x="56" y="70" width="14" height="14" fill={NIGHT} stroke={INK} strokeWidth="1.5" />
      <rect x="42" y="90" width="12" height="18" fill={INK} />
      <path d="M96 120 h14 M114 120 h14 M132 120 h14 M96 128 h14 M114 128 h14 M132 128 h14" stroke={INK} strokeWidth="2" />
      <path d="M102 120 q2 -8 5 0 M120 120 q2 -8 5 0 M138 120 q2 -8 5 0" stroke={GREEN} strokeWidth="2.5" fill="none" />
      <path d="M88 52 h72" stroke={INK} strokeWidth="1.5" />
      <path d="M96 52 v10 h10 v-10 M118 52 v12 h10 v-12 M142 52 v9 h9 v-9" stroke={INK} strokeWidth="1.5" fill={PLASTER} />
      <circle cx="172" cy="34" r="12" fill={GOLD} />
    </g>
  ),
  "blackout-street": (
    <g>
      <rect width="200" height="140" fill={NIGHT} />
      <rect y="112" width="200" height="28" fill={INK} />
      <rect x="14" y="62" width="44" height="50" fill={IRON} stroke={INK} strokeWidth="2" />
      <path d="M10 64 L36 42 L62 64 Z" fill={INK} />
      <rect x="22" y="72" width="12" height="14" fill={INK} />
      <rect x="42" y="72" width="12" height="14" fill={INK} />
      <rect x="78" y="58" width="44" height="54" fill={IRON} stroke={INK} strokeWidth="2" />
      <path d="M74 60 L100 38 L126 60 Z" fill={INK} />
      <rect x="86" y="70" width="12" height="14" fill={INK} />
      <rect x="106" y="70" width="12" height="14" fill={INK} />
      <rect x="142" y="62" width="44" height="50" fill={IRON} stroke={INK} strokeWidth="2" />
      <path d="M138 64 L164 42 L190 64 Z" fill={INK} />
      <rect x="150" y="72" width="12" height="14" fill={INK} />
      <rect x="170" y="72" width="12" height="14" fill={INK} />
      <circle cx="176" cy="20" r="9" fill={PLASTER} opacity="0.9" />
      <circle cx="172" cy="17" r="8" fill={NIGHT} />
    </g>
  ),
  "ww2-ration-book": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="46" y="26" width="108" height="72" rx="4" fill={BUFF} stroke={INK} strokeWidth="2.5" />
      <path d="M58 42 h84 M58 54 h84" stroke={INK} strokeWidth="2.5" />
      <path d="M58 70 h20 M58 82 h20 M86 70 h20 M86 82 h20 M114 70 h20 M114 82 h20" stroke={INK} strokeWidth="2" />
      <rect x="58" y="64" width="20" height="24" fill="none" stroke={INK} strokeWidth="1.5" strokeDasharray="3 3" />
      <rect x="62" y="106" width="40" height="14" rx="2" fill={GOLD} stroke={INK} strokeWidth="2" />
      <rect x="112" y="108" width="28" height="12" rx="2" fill={PLASTER} stroke={INK} strokeWidth="2" />
    </g>
  ),
  "ww2-anderson": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="104" width="200" height="36" fill={GREEN} />
      <path d="M50 112 L50 66 q50 -40 100 0 L150 112 Z" fill={IRON} stroke={INK} strokeWidth="2" />
      <path d="M64 112 V60 M80 112 V52 M100 112 V48 M120 112 V52 M136 112 V60" stroke={INK} strokeWidth="2" />
      <path d="M86 112 v-26 q14 -12 28 0 l0 26 Z" fill={INK} />
      <path d="M46 66 q54 -44 108 0" stroke={GREEN} strokeWidth="6" fill="none" />
      <path d="M70 58 q3 -8 6 0 M96 46 q3 -8 6 0 M124 52 q3 -8 6 0" stroke={GREEN} strokeWidth="2.5" fill="none" />
      <path d="M20 122 h18 M164 124 h18" stroke={INK} strokeWidth="2" />
    </g>
  ),
  "ww2-blackout-window": (
    <g>
      <rect width="200" height="140" fill={NIGHT} />
      <rect x="54" y="20" width="92" height="102" rx="3" fill={INK} stroke={IRON} strokeWidth="4" />
      <path d="M60 26 q40 14 80 0 L140 116 q-40 -12 -80 0 Z" fill={NIGHT} />
      <path d="M70 30 q8 40 0 84 M100 34 q6 38 0 80 M130 30 q-8 40 0 84" stroke={INK} strokeWidth="2.5" fill="none" />
      <rect x="46" y="118" width="108" height="8" fill={IRON} />
      <circle cx="176" cy="20" r="8" fill={PLASTER} opacity="0.9" />
      <circle cx="173" cy="17" r="7" fill={NIGHT} />
    </g>
  ),
  "ww2-suitcase": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="46" y="52" width="108" height="62" rx="6" fill={CLAY} stroke={INK} strokeWidth="2.5" />
      <path d="M46 78 h108" stroke={INK} strokeWidth="2" />
      <path d="M86 52 v-8 q14 -10 28 0 v8" stroke={INK} strokeWidth="3" fill="none" />
      <rect x="92" y="72" width="16" height="12" rx="2" fill={GOLD} stroke={INK} strokeWidth="2" />
      <path d="M108 60 q22 -18 30 -6 l-8 12 Z" fill={PLASTER} stroke={INK} strokeWidth="1.5" />
      <path d="M116 58 q10 -8 16 -4" stroke={INK} strokeWidth="1" fill="none" />
      <path d="M108 60 q-2 -8 4 -12" stroke={INK} strokeWidth="1.5" fill="none" />
    </g>
  ),
};
