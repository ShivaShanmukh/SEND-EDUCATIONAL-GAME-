// Generates src/map/ukOutline.generated.ts from ONS Open Geography boundary
// data (Countries December 2024, ultra-generalised, EPSG:4326).
//
// Source: Office for National Statistics licensed under the Open Government
// Licence v3.0. Contains OS data © Crown copyright and database right 2024.
//
// Usage: node scripts/build-uk-outline.mjs <path-to-uk-countries.geojson>
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const inputPath = process.argv[2];
if (!inputPath) {
  console.error("Usage: node scripts/build-uk-outline.mjs <geojson>");
  process.exit(1);
}
const geo = JSON.parse(readFileSync(inputPath, "utf8"));

// --- collect outer rings from every country's MultiPolygon ---
const rings = [];
for (const feature of geo.features) {
  const g = feature.geometry;
  const polys = g.type === "MultiPolygon" ? g.coordinates : [g.coordinates];
  for (const poly of polys) rings.push(poly[0]); // outer ring only
}

// --- ring area in "degree² at this latitude" (shoelace, lon scaled) ---
function ringArea(ring) {
  const midLat = ring.reduce((s, p) => s + p[1], 0) / ring.length;
  const cos = Math.cos((midLat * Math.PI) / 180);
  let area = 0;
  for (let i = 0; i < ring.length - 1; i++) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[i + 1];
    area += x1 * cos * y2 - x2 * cos * y1;
  }
  return Math.abs(area / 2);
}

// Keep the landmasses that read as "the UK" at a glance; drop tiny islets.
// Shetland (lat > 59.6) is left off, as many stylized UK maps do, to keep
// the map compact for a classroom screen.
const MIN_AREA = 0.03;
const kept = rings.filter((r) => {
  const centroidLat = r.reduce((s, p) => s + p[1], 0) / r.length;
  return ringArea(r) >= MIN_AREA && centroidLat <= 59.6;
});

// --- Douglas–Peucker simplification (tolerance in degrees) ---
function perpDist(p, a, b) {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len2 = dx * dx + dy * dy;
  if (len2 === 0) return Math.hypot(p[0] - a[0], p[1] - a[1]);
  const t = Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / len2));
  return Math.hypot(p[0] - (a[0] + t * dx), p[1] - (a[1] + t * dy));
}

function simplify(points, tol) {
  if (points.length <= 2) return points;
  let maxD = 0;
  let maxI = 0;
  for (let i = 1; i < points.length - 1; i++) {
    const d = perpDist(points[i], points[0], points[points.length - 1]);
    if (d > maxD) {
      maxD = d;
      maxI = i;
    }
  }
  if (maxD <= tol) return [points[0], points[points.length - 1]];
  const left = simplify(points.slice(0, maxI + 1), tol);
  const right = simplify(points.slice(maxI), tol);
  return left.slice(0, -1).concat(right);
}

const TOLERANCE = 0.025;
const simplified = kept.map((r) => simplify(r, TOLERANCE));

// --- equirectangular projection fitted to an SVG viewBox ---
let minLon = Infinity;
let maxLon = -Infinity;
let minLat = Infinity;
let maxLat = -Infinity;
for (const ring of simplified) {
  for (const [lon, lat] of ring) {
    minLon = Math.min(minLon, lon);
    maxLon = Math.max(maxLon, lon);
    minLat = Math.min(minLat, lat);
    maxLat = Math.max(maxLat, lat);
  }
}
const midLat = (minLat + maxLat) / 2;
const COS = Math.cos((midLat * Math.PI) / 180);
const WIDTH = 420;
const K = WIDTH / ((maxLon - minLon) * COS);
const HEIGHT = Math.ceil((maxLat - minLat) * K);

const px = (lon) => ((lon - minLon) * COS * K).toFixed(1);
const py = (lat) => ((maxLat - lat) * K).toFixed(1);

const paths = simplified.map((ring) => {
  const cmds = ring.map(([lon, lat], i) => `${i === 0 ? "M" : "L"}${px(lon)} ${py(lat)}`);
  return `${cmds.join("")}Z`;
});

const totalPoints = simplified.reduce((s, r) => s + r.length, 0);
const out = `// GENERATED FILE — do not edit by hand.
// Rebuild with: node scripts/build-uk-outline.mjs <ons-countries-geojson>
//
// UK coastline traced from ONS Open Geography boundary data
// (Countries, December 2024, ultra-generalised), simplified for a stylized
// classroom map. Source: Office for National Statistics licensed under the
// Open Government Licence v3.0. Contains OS data © Crown copyright and
// database right 2024.

export const UK_WIDTH = ${WIDTH};
export const UK_HEIGHT = ${HEIGHT};
export const UK_VIEWBOX = "0 0 ${WIDTH} ${HEIGHT}";

/** Projects WGS84 lon/lat into this map's SVG coordinate space. */
export function projectLonLat(lon: number, lat: number): { x: number; y: number } {
  return {
    x: (lon - ${minLon}) * ${COS} * ${K},
    y: (${maxLat} - lat) * ${K},
  };
}

/** One path per landmass (${simplified.length} landmasses, ${totalPoints} points). */
export const UK_PATHS: readonly string[] = [
${paths.map((p) => `  "${p}",`).join("\n")}
];
`;

mkdirSync(join(root, "src", "map"), { recursive: true });
writeFileSync(join(root, "src", "map", "ukOutline.generated.ts"), out);
console.log(
  `Wrote src/map/ukOutline.generated.ts — ${simplified.length} landmasses, ${totalPoints} points, viewBox 0 0 ${WIDTH} ${HEIGHT}`,
);
