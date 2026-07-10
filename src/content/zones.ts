import mountainsHighlands from "../../content/zones/mountains-highlands.json";
import riverSystem from "../../content/zones/river-system.json";
import romanBritain from "../../content/zones/roman-britain.json";
import tudorEverydayLife from "../../content/zones/tudor-everyday-life.json";
import type { ZoneContent } from "./types";

/**
 * Zone JSON is validated against content/schema.json by
 * `npm run content:validate` (also enforced in tests and in `npm run build`).
 * The cast narrows the JSON module's widened string types to our unions.
 */
export const ZONES: readonly ZoneContent[] = [
  riverSystem as unknown as ZoneContent,
  tudorEverydayLife as unknown as ZoneContent,
  mountainsHighlands as unknown as ZoneContent,
  romanBritain as unknown as ZoneContent,
];

export function getZone(zoneId: string): ZoneContent | undefined {
  return ZONES.find((z) => z.id === zoneId);
}
