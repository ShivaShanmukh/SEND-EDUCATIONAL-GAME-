import type { ReactElement } from "react";

// Flat, calm illustrations for the mountains-highlands zone.
const SKY = "#E7EFEA";
const ROCK = "#8E8574";
const ROCK_DARK = "#6F6753";
const GRASS = "#9AA97A";
const WATER = "#2F7B6F";
const SNOW = "#F7F4EC";
const CLOUD = "#CBD4D9";

export const HIGHLAND_ART: Record<string, ReactElement> = {
  corrie: (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 140 L55 30 L90 60 L120 45 L200 140 Z" fill={ROCK} />
      <path d="M62 52 Q92 44 112 58 Q116 80 96 90 Q72 88 62 70 Z" fill={ROCK_DARK} />
      <ellipse cx="88" cy="82" rx="18" ry="7" fill={WATER} />
      <path d="M50 36 L62 26 L70 38 Z" fill={SNOW} />
      <path d="M0 140 Q40 120 90 128 T200 132 V140 H0 Z" fill={GRASS} />
    </g>
  ),
  "u-shaped-valley": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 0 H62 Q40 70 70 110 Q90 128 100 130 L0 130 Z" fill={ROCK} />
      <path d="M200 0 H138 Q160 70 130 110 Q110 128 100 130 L200 130 Z" fill={ROCK_DARK} />
      <rect x="0" y="126" width="200" height="14" fill={GRASS} />
      <path d="M96 130 q4 -3 8 0" stroke={WATER} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M30 20 L44 8 L52 22 Z" fill={SNOW} />
      <path d="M150 22 L162 10 L170 24 Z" fill={SNOW} />
    </g>
  ),
  "ribbon-lake": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 90 L45 25 L85 80 L120 35 L165 82 L200 45 V140 H0 Z" fill={ROCK} />
      <path d="M0 140 V96 Q50 88 100 94 T200 96 V140 Z" fill={GRASS} />
      <path d="M14 108 Q100 98 186 108 Q100 122 14 108 Z" fill={WATER} />
    </g>
  ),
  "upland-uses": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 140 L60 40 L110 100 L150 55 L200 140 Z" fill={ROCK} />
      <path d="M0 140 Q60 116 120 124 T200 128 V140 H0 Z" fill={GRASS} />
      <rect x="128" y="84" width="34" height="10" rx="3" fill={ROCK_DARK} />
      <path d="M130 94 Q145 104 160 94" fill={WATER} />
      <ellipse cx="52" cy="112" rx="9" ry="6" fill={SNOW} />
      <circle cx="60" cy="109" r="3.5" fill={ROCK_DARK} />
      <ellipse cx="80" cy="120" rx="9" ry="6" fill={SNOW} />
      <circle cx="88" cy="117" r="3.5" fill={ROCK_DARK} />
      <path d="M170 112 v14 M164 118 h12" stroke={ROCK_DARK} strokeWidth="3" strokeLinecap="round" />
      <circle cx="170" cy="108" r="4" fill={ROCK_DARK} />
    </g>
  ),
  "orographic-rain": (
    <g>
      <rect width="200" height="140" fill={SKY} />
      <path d="M0 140 L90 35 L150 85 L200 60 V140 Z" fill={ROCK} />
      <path d="M84 30 L92 22 L100 34 Z" fill={SNOW} />
      <ellipse cx="60" cy="34" rx="26" ry="12" fill={CLOUD} />
      <ellipse cx="96" cy="22" rx="20" ry="10" fill={CLOUD} />
      <g stroke="#8FA6B0" strokeWidth="2.5" strokeLinecap="round">
        <path d="M48 48 l-4 10 M62 50 l-4 10 M76 46 l-4 10 M92 36 l-4 10" />
      </g>
      <path d="M8 96 q10 -6 20 0 q10 6 20 0" stroke={CLOUD} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  ),
};
