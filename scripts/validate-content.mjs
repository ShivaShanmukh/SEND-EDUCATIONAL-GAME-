// Validates every zone file in content/zones/ against content/schema.json,
// plus cross-reference checks the schema alone can't express.
import { readFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import Ajv from "ajv";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const schema = JSON.parse(readFileSync(join(root, "content", "schema.json"), "utf8"));
const zonesDir = join(root, "content", "zones");

const ajv = new Ajv({ allErrors: true });
const validate = ajv.compile(schema);

// Fields that must never appear anywhere in zone content (hard design constraints).
const FORBIDDEN_KEYS = ["timer", "timeLimit", "countdown", "score", "points", "lives"];

function findForbiddenKeys(value, path = "") {
  if (Array.isArray(value)) {
    return value.flatMap((v, i) => findForbiddenKeys(v, `${path}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => {
      const hits = FORBIDDEN_KEYS.includes(k) ? [`${path}.${k}`] : [];
      return hits.concat(findForbiddenKeys(v, `${path}.${k}`));
    });
  }
  return [];
}

function crossChecks(zone) {
  const errors = [];
  for (const interaction of zone.interactions) {
    const at = `interaction "${interaction.id}"`;
    if (interaction.type === "sort") {
      const bucketIds = new Set(interaction.buckets.map((b) => b.id));
      for (const item of interaction.items) {
        if (!bucketIds.has(item.bucket)) {
          errors.push(`${at}: item "${item.id}" points to unknown bucket "${item.bucket}"`);
        }
      }
    }
    if (interaction.type === "image-match") {
      const optionIds = new Set(interaction.options.map((o) => o.id));
      for (const item of interaction.items) {
        if (!optionIds.has(item.answer)) {
          errors.push(`${at}: item "${item.id}" points to unknown option "${item.answer}"`);
        }
      }
    }
    if (interaction.type === "cause-effect") {
      for (const step of interaction.steps) {
        const correctCount = step.options.filter((o) => o.correct).length;
        if (correctCount !== 1) {
          errors.push(`${at}: step "${step.id}" has ${correctCount} correct options (needs exactly 1)`);
        }
      }
    }
  }
  return errors;
}

let failed = false;
const files = readdirSync(zonesDir).filter((f) => f.endsWith(".json"));
if (files.length === 0) {
  console.error("No zone files found in content/zones/");
  process.exit(1);
}

for (const file of files) {
  const zone = JSON.parse(readFileSync(join(zonesDir, file), "utf8"));
  const problems = [];

  if (!validate(zone)) {
    problems.push(...validate.errors.map((e) => `${e.instancePath || "(root)"} ${e.message}`));
  }
  problems.push(...findForbiddenKeys(zone).map((p) => `forbidden field: ${p}`));
  problems.push(...crossChecks(zone));

  if (problems.length > 0) {
    failed = true;
    console.error(`FAIL ${file}`);
    for (const p of problems) console.error(`  - ${p}`);
  } else {
    const note = zone.reviewed ? "" : " (reviewed: false — needs subject-teacher sign-off)";
    console.log(`OK   ${file}${note}`);
  }
}

process.exit(failed ? 1 : 0);
