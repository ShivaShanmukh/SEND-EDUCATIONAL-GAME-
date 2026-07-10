import { describe, expect, it } from "vitest";
import { renderToString } from "react-dom/server";
import { UKMap } from "../src/components/map/UKMap";
import { RomanWallArt } from "../src/components/map/RomanWallArt";
import { RiverDrawPath } from "../src/components/map/RiverDrawPath";
import { ZONES } from "../src/content/zones";
import { UK_PATHS } from "../src/map/ukOutline.generated";

function countOn(html: string): number {
  return html.split("map-layer on").length - 1;
}

describe("UKMap", () => {
  it("draws the real coastline and labels all four zones", () => {
    const html = renderToString(<UKMap zones={ZONES} progress={{}} />);
    expect(UK_PATHS.length).toBeGreaterThan(0);
    for (const zone of ZONES) {
      expect(html).toContain(zone.shortTitle ?? zone.title);
    }
  });

  it("keeps every zone visual hidden before any progress", () => {
    const html = renderToString(<UKMap zones={ZONES} progress={{}} />);
    expect(countOn(html)).toBe(0);
    // River fully undrawn: dashoffset stays at the full path length.
    expect(html).toContain('stroke-dashoffset="100"');
  });

  it("reveals layers at each zone's location as progress grows", () => {
    const progress = {
      "river-system": ["a", "b"],
      "roman-britain": ["a", "b", "c"],
      "mountains-highlands": ["a"],
      "tudor-everyday-life": ["a", "b", "c", "d"],
    };
    const html = renderToString(<UKMap zones={ZONES} progress={progress} />);
    // 3 wall segments + 1 highland layer + 4 village layers = 8 layers on.
    expect(countOn(html)).toBe(8);
    // River half drawn.
    expect(html).toContain('stroke-dashoffset="50"');
  });
});

describe("RomanWallArt", () => {
  it("lays exactly one stone segment per completed interaction", () => {
    const html = renderToString(
      <svg>
        <RomanWallArt length={160} progress={2} total={4} />
      </svg>,
    );
    expect(countOn(html)).toBe(2);
    expect(html.split("map-layer").length - 1).toBe(4);
  });
});

describe("RiverDrawPath", () => {
  it("is fully drawn at complete progress and never overshoots", () => {
    const points = [
      { x: 0, y: 0 },
      { x: 10, y: 10 },
    ];
    const html = renderToString(
      <svg>
        <RiverDrawPath points={points} progress={6} total={4} />
      </svg>,
    );
    expect(html).toContain('stroke-dashoffset="0"');
  });
});
