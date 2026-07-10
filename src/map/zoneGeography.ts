import { projectLonLat } from "./ukOutline.generated";

/**
 * Where each zone lives on the real map, in SVG coordinates.
 * Presentation-only data — zone *content* stays in content/zones/.
 */

type Point = { x: number; y: number };

// The Thames's approximate real course: source near Kemble, past Oxford,
// Reading and London, out to the estuary mouth.
const THAMES_LONLAT: readonly (readonly [number, number])[] = [
  [-2.03, 51.69],
  [-1.5, 51.72],
  [-1.26, 51.75],
  [-1.0, 51.6],
  [-0.95, 51.46],
  [-0.55, 51.49],
  [-0.12, 51.51],
  [0.3, 51.47],
  [0.72, 51.53],
];

export const THAMES_POINTS: readonly Point[] = THAMES_LONLAT.map(([lon, lat]) =>
  projectLonLat(lon, lat),
);

/** Southern England, anchored inland of London (Tudor court country). */
export const TUDOR_ANCHOR: Point = projectLonLat(-1.6, 51.15);

/** The Scottish Highlands. */
export const HIGHLANDS_ANCHOR: Point = projectLonLat(-4.9, 57.15);

/** Hadrian's Wall: Solway Firth across to the Tyne, along ~55°N. */
export const WALL_START: Point = projectLonLat(-3.25, 55.0);
export const WALL_END: Point = projectLonLat(-1.55, 55.0);

/** Label positions, placed clear of each zone's artwork. */
export const LABELS: Readonly<Record<string, Point>> = {
  "river-system": projectLonLat(-0.4, 51.2),
  "tudor-everyday-life": projectLonLat(-1.6, 50.8),
  "mountains-highlands": projectLonLat(-4.9, 56.55),
  "roman-britain": projectLonLat(-2.4, 54.55),
};

/** Where a faded "not yet explored" marker sits for each zone. */
export const MARKERS: Readonly<Record<string, Point>> = {
  "river-system": projectLonLat(-0.95, 51.5),
  "tudor-everyday-life": TUDOR_ANCHOR,
  "mountains-highlands": HIGHLANDS_ANCHOR,
  "roman-britain": projectLonLat(-2.4, 55.0),
};
