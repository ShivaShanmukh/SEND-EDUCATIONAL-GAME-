import type { ReactElement } from "react";

// Flat, calm illustrations for the Industrial Revolution zone.
const SKY = "#EFE6D6";
const INK = "#3A3128";
const BRICK = "#C97B5A";
const BRICK_DARK = "#A65D40";
const PLASTER = "#F7F1E4";
const WATER = "#9FC4CE";
const GREEN = "#8FAE8B";
const STEAM = "#D9D2C4";
const IRON = "#6B6156";

export const INDUSTRIAL_ART: Record<string, ReactElement> = {
  "mill-chimneys": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="116" width="200" height="24" fill={IRON} />
      <rect x="16" y="66" width="70" height="50" fill={BRICK} stroke={INK} strokeWidth="2" />
      <path d="M22 74 h14 M42 74 h14 M62 74 h14 M22 90 h14 M42 90 h14 M62 90 h14" stroke={PLASTER} strokeWidth="3" />
      <rect x="92" y="36" width="10" height="80" fill={BRICK_DARK} />
      <rect x="120" y="76" width="60" height="40" fill={BRICK} stroke={INK} strokeWidth="2" />
      <path d="M126 84 h12 M146 84 h12 M166 84 h10 M126 98 h12 M146 98 h12 M166 98 h10" stroke={PLASTER} strokeWidth="3" />
      <rect x="150" y="46" width="9" height="30" fill={BRICK_DARK} />
      <ellipse cx="97" cy="28" rx="9" ry="5" fill={STEAM} />
      <ellipse cx="108" cy="20" rx="7" ry="4" fill={STEAM} />
      <ellipse cx="155" cy="38" rx="8" ry="4" fill={STEAM} />
    </g>
  ),
  "field-and-factory": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="104" width="100" height="36" fill={GREEN} />
      <rect x="100" y="104" width="100" height="36" fill={IRON} />
      <path d="M8 116 h30 M8 124 h30 M8 132 h30" stroke={INK} strokeWidth="2" />
      <rect x="48" y="80" width="26" height="24" fill={PLASTER} stroke={INK} strokeWidth="2" />
      <path d="M44 82 Q61 64 78 82 Z" fill="#D9B36C" />
      <rect x="112" y="66" width="52" height="38" fill={BRICK} stroke={INK} strokeWidth="2" />
      <path d="M118 76 h10 M134 76 h10 M150 76 h10 M118 90 h10 M134 90 h10 M150 90 h10" stroke={PLASTER} strokeWidth="3" />
      <rect x="170" y="40" width="8" height="64" fill={BRICK_DARK} />
      <ellipse cx="174" cy="32" rx="8" ry="4" fill={STEAM} />
      <path d="M100 104 v36" stroke={SKY} strokeWidth="3" strokeDasharray="6 6" />
    </g>
  ),
  "canal-barge": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="100" width="200" height="40" fill={WATER} />
      <path d="M0 96 h200 v4 h-200 Z" fill={GREEN} />
      <path d="M28 112 h96 q10 0 12 -10 l-116 0 q4 10 8 10 Z" fill={INK} />
      <rect x="40" y="92" width="52" height="10" fill={BRICK} stroke={INK} strokeWidth="1.5" />
      <path d="M100 92 l14 0 l0 10 l-14 0 Z" fill={IRON} />
      <rect x="146" y="52" width="40" height="44" fill={BRICK} stroke={INK} strokeWidth="2" />
      <rect x="176" y="30" width="7" height="22" fill={BRICK_DARK} />
      <path d="M152 62 h8 M166 62 h8 M152 76 h8 M166 76 h8" stroke={PLASTER} strokeWidth="3" />
      <path d="M6 124 q10 -4 20 0 q10 4 20 0 M120 128 q10 -4 20 0 q10 4 20 0" stroke="#7FAAB6" strokeWidth="2.5" fill="none" />
    </g>
  ),
  "ind-canal": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="98" width="200" height="42" fill={WATER} />
      <path d="M0 92 h200 v6 h-200 Z" fill={GREEN} />
      <path d="M36 114 h100 q12 0 14 -12 l-124 0 q5 12 10 12 Z" fill={INK} />
      <rect x="50" y="92" width="56" height="10" fill={BRICK} stroke={INK} strokeWidth="1.5" />
      <circle cx="150" cy="88" r="2.5" fill={INK} />
      <path d="M150 90 v6 M150 92 l-6 4 M150 92 l6 4" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M8 126 q10 -4 20 0 q10 4 20 0 M140 128 q10 -4 20 0 q10 4 20 0" stroke="#7FAAB6" strokeWidth="2.5" fill="none" />
    </g>
  ),
  "ind-railway": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="112" width="200" height="28" fill={GREEN} />
      <path d="M0 118 h200" stroke={IRON} strokeWidth="4" />
      <path d="M8 122 v6 M28 122 v6 M48 122 v6 M68 122 v6 M88 122 v6 M108 122 v6 M128 122 v6 M148 122 v6 M168 122 v6 M188 122 v6" stroke={INK} strokeWidth="3" />
      <rect x="22" y="76" width="44" height="34" rx="4" fill={IRON} stroke={INK} strokeWidth="2" />
      <rect x="30" y="58" width="12" height="20" fill={INK} />
      <circle cx="34" cy="114" r="7" fill={INK} />
      <circle cx="54" cy="114" r="7" fill={INK} />
      <rect x="76" y="86" width="40" height="24" fill={BRICK} stroke={INK} strokeWidth="2" />
      <circle cx="86" cy="114" r="5" fill={INK} />
      <circle cx="106" cy="114" r="5" fill={INK} />
      <rect x="124" y="86" width="40" height="24" fill={BRICK_DARK} stroke={INK} strokeWidth="2" />
      <circle cx="134" cy="114" r="5" fill={INK} />
      <circle cx="154" cy="114" r="5" fill={INK} />
      <ellipse cx="42" cy="46" rx="10" ry="5" fill={STEAM} />
      <ellipse cx="58" cy="36" rx="8" ry="4" fill={STEAM} />
    </g>
  ),
  "ind-mill": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect y="118" width="200" height="22" fill={IRON} />
      <rect x="34" y="46" width="110" height="72" fill={BRICK} stroke={INK} strokeWidth="2" />
      <path d="M42 56 h14 M64 56 h14 M86 56 h14 M108 56 h14 M42 74 h14 M64 74 h14 M86 74 h14 M108 74 h14 M42 92 h14 M64 92 h14 M86 92 h14 M108 92 h14" stroke={PLASTER} strokeWidth="3.5" />
      <rect x="80" y="102" width="18" height="16" fill={INK} />
      <rect x="152" y="26" width="11" height="92" fill={BRICK_DARK} />
      <ellipse cx="158" cy="18" rx="9" ry="5" fill={STEAM} />
      <ellipse cx="172" cy="10" rx="7" ry="4" fill={STEAM} />
    </g>
  ),
};
