import { describe, expect, it } from "vitest";
import Ajv from "ajv";
import schema from "../content/schema.json";
import { ZONES } from "../src/content/zones";
import { hasIllustration } from "../src/illustrations";

const ajv = new Ajv({ allErrors: true, strict: false });
const validate = ajv.compile(schema);

describe.each(ZONES.map((z) => [z.id, z] as const))("zone %s", (_id, zone) => {
  it("validates against content/schema.json", () => {
    const ok = validate(zone);
    expect(validate.errors ?? []).toEqual([]);
    expect(ok).toBe(true);
  });

  it("has a reviewed flag (subject-teacher sign-off tracking)", () => {
    expect(typeof zone.reviewed).toBe("boolean");
  });

  it("references only answers, buckets and options that exist", () => {
    for (const interaction of zone.interactions) {
      if (interaction.type === "sort") {
        const buckets = new Set(interaction.buckets.map((b) => b.id));
        for (const item of interaction.items) {
          expect(buckets).toContain(item.bucket);
        }
      }
      if (interaction.type === "image-match") {
        const options = new Set(interaction.options.map((o) => o.id));
        for (const item of interaction.items) {
          expect(options).toContain(item.answer);
        }
      }
      if (interaction.type === "cause-effect") {
        for (const step of interaction.steps) {
          expect(step.options.filter((o) => o.correct)).toHaveLength(1);
        }
      }
    }
  });

  it("references only illustrations that exist in the registry", () => {
    for (const interaction of zone.interactions) {
      expect(hasIllustration(interaction.illustration)).toBe(true);
      if (interaction.type === "image-match") {
        for (const item of interaction.items) {
          expect(hasIllustration(item.illustration)).toBe(true);
        }
      }
    }
  });

  it("contains no timer, score, or lives fields (hard design constraint)", () => {
    const flat = JSON.stringify(zone);
    for (const banned of ['"timer"', '"score"', '"points"', '"lives"', '"countdown"']) {
      expect(flat).not.toContain(banned);
    }
  });
});
