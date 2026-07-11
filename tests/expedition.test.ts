import { describe, expect, it } from "vitest";
import { ZONES } from "../src/content/zones";
import {
  EXPEDITION_UNLOCK_COUNT,
  expeditionStops,
  expeditionUnlocked,
  restoredZones,
  stopChallenge,
} from "../src/engine/expedition";
import { MARKERS } from "../src/map/zoneGeography";

function fullProgress(zoneIds: string[]): Record<string, string[]> {
  const progress: Record<string, string[]> = {};
  for (const id of zoneIds) {
    const zone = ZONES.find((z) => z.id === id);
    progress[id] = (zone?.interactions ?? []).map((i) => i.id);
  }
  return progress;
}

const southness = (id: string): number => MARKERS[id]?.y ?? 0;

describe("expedition unlock", () => {
  it("stays locked until three zones are fully restored", () => {
    expect(expeditionUnlocked(ZONES, {})).toBe(false);
    const two = fullProgress(["river-system", "coasts"]);
    expect(expeditionUnlocked(ZONES, two)).toBe(false);
    const three = fullProgress(["river-system", "coasts", "roman-britain"]);
    expect(expeditionUnlocked(ZONES, three)).toBe(true);
    expect(EXPEDITION_UNLOCK_COUNT).toBe(3);
  });

  it("does not count partially restored zones", () => {
    const partial = { "river-system": ["river-journey-order"] };
    expect(restoredZones(ZONES, partial)).toHaveLength(0);
  });
});

describe("expedition stops", () => {
  it("orders the journey south to north", () => {
    const progress = fullProgress([
      "mountains-highlands",
      "coasts",
      "roman-britain",
    ]);
    const stops = expeditionStops(ZONES, progress, southness);
    expect(stops.map((s) => s.id)).toEqual([
      "coasts",
      "roman-britain",
      "mountains-highlands",
    ]);
  });
});

describe("stop challenge", () => {
  it("picks a short set preferring multi-step interaction types", () => {
    const zone = ZONES.find((z) => z.id === "river-system");
    if (zone === undefined) throw new Error("river-system missing");
    const set = stopChallenge(zone);
    expect(set).toHaveLength(2);
    expect(set[0].type).toBe("cause-effect");
    expect(set[1].type).toBe("image-match");
  });

  it("never invents interactions that are not in the zone", () => {
    for (const zone of ZONES) {
      const ids = new Set(zone.interactions.map((i) => i.id));
      for (const task of stopChallenge(zone)) {
        expect(ids).toContain(task.id);
      }
    }
  });
});
