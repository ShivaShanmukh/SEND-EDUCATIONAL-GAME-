import type { ReactElement } from "react";

// Flat, calm illustrations for the roman-britain zone.
const SKY = "#EFE6D6";
const GRASS = "#9AA97A";
const STONE = "#B8AE9C";
const STONE_DARK = "#8E8574";
const ROOF = "#C97B5A";
const PLASTER = "#F7F1E4";
const WATER = "#5E8F87";
const WOOD = "#8A5A33";
const THATCH = "#D9B36C";

export const ROMAN_ART: Record<string, ReactElement> = {
  "roman-road": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="0" y="70" width="200" height="70" fill={GRASS} />
      <path d="M88 70 L74 140 H126 L112 70 Z" fill={STONE} />
      <path d="M100 70 L98 140 h4 L102 70 Z" fill={STONE_DARK} />
      <path d="M84 90 h32 M80 110 h40 M76 130 h48" stroke={STONE_DARK} strokeWidth="2" />
      <circle cx="40" cy="52" r="10" fill={GRASS} />
      <rect x="38" y="58" width="4" height="14" fill={WOOD} />
      <circle cx="164" cy="48" r="12" fill={GRASS} />
      <rect x="162" y="56" width="4" height="16" fill={WOOD} />
    </g>
  ),
  "roman-villa": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="0" y="112" width="200" height="28" fill={GRASS} />
      <rect x="40" y="60" width="120" height="54" fill={PLASTER} stroke={STONE_DARK} strokeWidth="2" />
      <path d="M32 62 L100 30 L168 62 Z" fill={ROOF} />
      <rect x="60" y="76" width="10" height="38" fill={STONE} />
      <rect x="84" y="76" width="10" height="38" fill={STONE} />
      <rect x="108" y="76" width="10" height="38" fill={STONE} />
      <rect x="132" y="76" width="10" height="38" fill={STONE} />
      <rect x="94" y="90" width="16" height="24" fill={STONE_DARK} />
    </g>
  ),
  bathhouse: (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="30" y="46" width="140" height="12" fill={STONE} />
      <path d="M24 48 L100 22 L176 48 Z" fill={ROOF} />
      <rect x="40" y="58" width="10" height="44" fill={STONE} />
      <rect x="72" y="58" width="10" height="44" fill={STONE} />
      <rect x="118" y="58" width="10" height="44" fill={STONE} />
      <rect x="150" y="58" width="10" height="44" fill={STONE} />
      <rect x="34" y="102" width="132" height="10" fill={STONE_DARK} />
      <rect x="52" y="112" width="96" height="16" fill={WATER} />
      <path d="M84 92 q4 -8 0 -14 M100 94 q4 -8 0 -14 M116 92 q4 -8 0 -14" stroke={PLASTER} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
  roundhouse: (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="0" y="114" width="200" height="26" fill={GRASS} />
      <path d="M52 78 L100 26 L148 78 Z" fill={THATCH} />
      <path d="M100 26 L100 12" stroke={WOOD} strokeWidth="3" />
      <path d="M56 78 h88 v36 H56 Z" fill={WOOD} />
      <path d="M64 78 v36 M80 78 v36 M120 78 v36 M136 78 v36" stroke={STONE_DARK} strokeWidth="2" />
      <rect x="92" y="86" width="16" height="28" fill={STONE_DARK} />
    </g>
  ),
  "scattered-huts": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <rect x="0" y="70" width="200" height="70" fill={GRASS} />
      <path d="M28 84 L46 66 L64 84 Z" fill={THATCH} />
      <rect x="32" y="84" width="28" height="16" fill={WOOD} />
      <path d="M120 62 L136 46 L152 62 Z" fill={THATCH} />
      <rect x="124" y="62" width="24" height="14" fill={WOOD} />
      <path d="M78 116 L96 98 L114 116 Z" fill={THATCH} />
      <rect x="82" y="116" width="28" height="16" fill={WOOD} />
      <path d="M160 102 L174 88 L188 102 Z" fill={THATCH} />
      <rect x="163" y="102" width="22" height="13" fill={WOOD} />
    </g>
  ),
  "hadrians-wall": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 140 V96 Q50 80 100 90 T200 84 V140 Z" fill={GRASS} />
      <path d="M0 92 Q50 76 100 86 T200 80 L200 66 Q150 72 100 72 Q50 72 0 78 Z" fill={STONE} />
      <path d="M0 78 h12 v-8 h12 v8 h12 v-8 h12 v8 h12 v-8 h12 v8 h12 v-7 h12 v7 h12 v-8 h12 v8 h12 v-8 h12 v8 h12 v-8 h12 v8 h12 v-8 h12 v8"
        fill="none" stroke={STONE} strokeWidth="8" />
      <path d="M0 84 h200 M40 76 v14 M90 74 v14 M140 72 v13" stroke={STONE_DARK} strokeWidth="2" />
      <rect x="86" y="52" width="28" height="26" fill={STONE_DARK} />
      <path d="M86 52 h6 v-5 h5 v5 h6 v-5 h5 v5 h6" fill="none" stroke={STONE_DARK} strokeWidth="4" />
    </g>
  ),
};
