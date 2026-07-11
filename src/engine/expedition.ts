import type { Interaction, InteractionType, ZoneContent } from "../content/types";

/**
 * Expedition logic. Pure functions over in-memory state only — same hard
 * constraints as the adaptive engine (no storage, no network, no ids).
 * The expedition is a capstone journey across fully restored zones; the
 * extra challenge comes from mixed recall, never from a lose state.
 */

export const EXPEDITION_UNLOCK_COUNT = 3;

/** Multi-step reasoning first — that is where the "slightly tougher" lives. */
const CHALLENGE_PREFERENCE: Record<InteractionType, number> = {
  "cause-effect": 0,
  "image-match": 1,
  sort: 2,
  "drag-order": 3,
};

export function restoredZones(
  zones: readonly ZoneContent[],
  progress: Readonly<Record<string, readonly string[]>>,
): ZoneContent[] {
  return zones.filter(
    (zone) => (progress[zone.id] ?? []).length >= zone.interactions.length,
  );
}

export function expeditionUnlocked(
  zones: readonly ZoneContent[],
  progress: Readonly<Record<string, readonly string[]>>,
): boolean {
  return restoredZones(zones, progress).length >= EXPEDITION_UNLOCK_COUNT;
}

/**
 * The journey's stops: every restored zone, ordered south to north so the
 * trail reads as one continuous travel across Britain. `southness` maps a
 * zone id to how far south it sits (larger = further south) — injected so
 * this engine never depends on map presentation data.
 */
export function expeditionStops(
  zones: readonly ZoneContent[],
  progress: Readonly<Record<string, readonly string[]>>,
  southness: (zoneId: string) => number,
): ZoneContent[] {
  return restoredZones(zones, progress).sort(
    (a, b) => southness(b.id) - southness(a.id),
  );
}

/** A short mixed set for one stop, most multi-step interaction types first. */
export function stopChallenge(zone: ZoneContent, count = 2): Interaction[] {
  return [...zone.interactions]
    .sort((a, b) => CHALLENGE_PREFERENCE[a.type] - CHALLENGE_PREFERENCE[b.type])
    .slice(0, count);
}
