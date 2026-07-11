import type { ReactElement } from "react";

// Flat, calm illustrations for the Towns & Cities zone.
const SKY = "#EFE6D6";
const INK = "#3A3128";
const PLASTER = "#F7F1E4";
const CLAY = "#C97B5A";
const GOLD = "#E3A857";
const GROUND = "#CBB78F";
const GREEN = "#8FAE8B";
const RIVER = "#9FC4CE";
const BLOCK = "#B8A88F";

export const CITY_ART: Record<string, ReactElement> = {
  "settlement-river": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="104" width="200" height="36" fill={GREEN} />
      <path d="M0 118 Q100 96 200 122 L200 140 L0 140 Z" fill={RIVER} />
      <path d="M62 116 h76 v6 h-76 Z M70 122 v10 M96 120 v14 M124 121 v12" fill={INK} stroke={INK} strokeWidth="3" />
      <rect x="26" y="84" width="22" height="20" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M22 86 L37 72 L52 86 Z" fill={CLAY} />
      <rect x="152" y="86" width="22" height="18" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M148 88 L163 74 L178 88 Z" fill={CLAY} />
      <path d="M96 96 a7 7 0 1 1 0.1 0 M96 103 v8" stroke={INK} strokeWidth="2" fill="none" />
    </g>
  ),
  "city-zones": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="116" width="200" height="24" fill={GROUND} />
      <rect x="82" y="40" width="14" height="76" fill={BLOCK} stroke={INK} strokeWidth="2" />
      <rect x="100" y="54" width="14" height="62" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <rect x="118" y="46" width="12" height="70" fill={BLOCK} stroke={INK} strokeWidth="2" />
      <rect x="24" y="88" width="18" height="28" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M20 90 L33 78 L46 90 Z" fill={CLAY} />
      <rect x="50" y="92" width="16" height="24" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M47 94 L58 83 L69 94 Z" fill={CLAY} />
      <circle cx="36" cy="76" r="6" fill={GREEN} />
      <rect x="146" y="92" width="40" height="24" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <rect x="170" y="66" width="7" height="26" fill={CLAY} />
      <path d="M0 128 h200" stroke={INK} strokeWidth="2" strokeDasharray="8 6" />
    </g>
  ),
  "busy-street": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="108" width="200" height="32" fill={BLOCK} />
      <rect x="10" y="34" width="34" height="74" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <rect x="52" y="48" width="30" height="60" fill={BLOCK} stroke={INK} strokeWidth="2" />
      <rect x="120" y="42" width="34" height="66" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M16 42 h22 M16 56 h22 M58 56 h18 M126 50 h22 M126 64 h22" stroke={INK} strokeWidth="2" />
      <rect x="86" y="84" width="44" height="24" rx="4" fill={GOLD} stroke={INK} strokeWidth="2" />
      <circle cx="96" cy="110" r="5" fill={INK} />
      <circle cx="120" cy="110" r="5" fill={INK} />
      <circle cx="26" cy="116" r="2.5" fill={INK} />
      <path d="M26 118 v7" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="166" cy="115" r="2.5" fill={CLAY} />
      <path d="M166 117 v8" stroke={CLAY} strokeWidth="2" strokeLinecap="round" />
      <circle cx="180" cy="116" r="2.2" fill={INK} />
      <path d="M180 118 v7" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    </g>
  ),
  "city-centre": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="120" width="200" height="20" fill={BLOCK} />
      <rect x="26" y="30" width="26" height="90" fill={BLOCK} stroke={INK} strokeWidth="2" />
      <rect x="58" y="48" width="24" height="72" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <rect x="88" y="18" width="28" height="102" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <rect x="122" y="40" width="24" height="80" fill={BLOCK} stroke={INK} strokeWidth="2" />
      <rect x="152" y="58" width="24" height="62" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M32 42 h14 M32 58 h14 M32 74 h14 M64 60 h12 M64 76 h12 M94 30 h16 M94 46 h16 M94 62 h16 M94 78 h16 M128 52 h12 M128 68 h12 M158 70 h12 M158 86 h12" stroke={INK} strokeWidth="2" />
    </g>
  ),
  "city-suburb": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="112" width="200" height="28" fill={GREEN} />
      <rect x="18" y="76" width="34" height="36" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M12 78 L35 58 L58 78 Z" fill={CLAY} />
      <rect x="30" y="94" width="10" height="18" fill={INK} />
      <rect x="84" y="76" width="34" height="36" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M78 78 L101 58 L124 78 Z" fill={CLAY} />
      <rect x="96" y="94" width="10" height="18" fill={INK} />
      <rect x="150" y="76" width="34" height="36" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M144 78 L167 58 L190 78 Z" fill={CLAY} />
      <rect x="162" y="94" width="10" height="18" fill={INK} />
      <circle cx="68" cy="86" r="10" fill={GREEN} />
      <rect x="66.5" y="94" width="3" height="16" fill={INK} />
      <circle cx="136" cy="88" r="9" fill={GREEN} />
      <rect x="134.5" y="95" width="3" height="15" fill={INK} />
    </g>
  ),
  "city-industrial": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="112" width="200" height="28" fill={BLOCK} />
      <rect x="14" y="72" width="76" height="40" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M14 72 L33 58 L52 72 L71 58 L90 72" fill="none" stroke={INK} strokeWidth="2" />
      <rect x="24" y="84" width="20" height="16" fill={INK} />
      <rect x="56" y="84" width="20" height="16" fill={INK} />
      <rect x="104" y="66" width="60" height="46" fill={BLOCK} stroke={INK} strokeWidth="2" />
      <rect x="112" y="80" width="44" height="10" fill={SKY} stroke={INK} strokeWidth="1.5" />
      <rect x="170" y="46" width="9" height="66" fill={CLAY} />
      <rect x="30" y="118" width="34" height="14" rx="3" fill={GOLD} stroke={INK} strokeWidth="2" />
      <circle cx="38" cy="132" r="4" fill={INK} />
      <circle cx="56" cy="132" r="4" fill={INK} />
      <path d="M0 124 h200" stroke={SKY} strokeWidth="2" strokeDasharray="10 8" />
    </g>
  ),
};
