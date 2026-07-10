import { describe, expect, it } from "vitest";
import {
  chooseNext,
  createSession,
  recordResult,
} from "../src/engine/adaptive";
import type { InteractionResult, SessionState } from "../src/engine/adaptive";
import type { Interaction, InteractionType } from "../src/content/types";

function result(overrides: Partial<InteractionResult>): InteractionResult {
  return {
    interactionId: "x",
    type: "drag-order",
    wrongAttempts: 0,
    hintUsed: false,
    durationMs: 20_000,
    ...overrides,
  };
}

function stub(id: string, type: InteractionType): Interaction {
  return {
    id,
    type,
    title: id,
    teaching: "t",
    prompt: "p",
    hint: "h",
    illustration: "i",
    illustrationAlt: "a",
    items: [],
    buckets: [],
    options: [],
    steps: [],
  } as unknown as Interaction;
}

describe("createSession", () => {
  it("starts at standard difficulty with no auto-hint and no results", () => {
    const s = createSession();
    expect(s.difficulty).toBe(2);
    expect(s.autoHint).toBe(false);
    expect(s.results).toHaveLength(0);
  });
});

describe("recordResult", () => {
  it("does not mutate the previous state", () => {
    const s = createSession();
    recordResult(s, result({ wrongAttempts: 3 }));
    expect(s.results).toHaveLength(0);
    expect(s.difficulty).toBe(2);
  });

  it("drops difficulty and auto-offers hints when the student struggles", () => {
    const s = recordResult(createSession(), result({ wrongAttempts: 2 }));
    expect(s.difficulty).toBe(1);
    expect(s.autoHint).toBe(true);
  });

  it("treats hints and long durations as mild struggle signals", () => {
    const s = recordResult(
      createSession(),
      result({ hintUsed: true, durationMs: 120_000 }),
    );
    expect(s.difficulty).toBe(1);
    expect(s.autoHint).toBe(true);
  });

  it("stays at standard difficulty after one clean result", () => {
    const s = recordResult(createSession(), result({}));
    expect(s.difficulty).toBe(2);
    expect(s.autoHint).toBe(false);
  });

  it("raises difficulty after two clean results in a row", () => {
    let s: SessionState = createSession();
    s = recordResult(s, result({}));
    s = recordResult(s, result({}));
    expect(s.difficulty).toBe(3);
    expect(s.autoHint).toBe(false);
  });

  it("recovers back down from struggle once recent results are clean", () => {
    let s: SessionState = createSession();
    s = recordResult(s, result({ wrongAttempts: 3 }));
    expect(s.difficulty).toBe(1);
    s = recordResult(s, result({}));
    s = recordResult(s, result({}));
    expect(s.difficulty).toBe(3);
  });
});

describe("chooseNext", () => {
  const remaining = [
    stub("puzzle", "cause-effect"),
    stub("match", "image-match"),
    stub("order", "drag-order"),
  ];

  it("returns undefined when nothing remains", () => {
    expect(chooseNext(createSession(), [])).toBeUndefined();
  });

  it("keeps the authored sequence while the student is doing fine", () => {
    expect(chooseNext(createSession(), remaining)?.id).toBe("puzzle");
  });

  it("offers the simplest remaining type when the student is struggling", () => {
    // Struggle observed on a type that is not in the remaining list, so the
    // pick is driven purely by task complexity.
    const s = recordResult(
      createSession(),
      result({ type: "sort", wrongAttempts: 3 }),
    );
    expect(chooseNext(s, remaining)?.id).toBe("order");
  });

  it("weights in observed per-type struggle from this session", () => {
    let s: SessionState = createSession();
    // Drag-order went badly earlier; image-match should now win over it.
    s = recordResult(s, result({ type: "drag-order", wrongAttempts: 3 }));
    s = recordResult(s, result({ type: "cause-effect", wrongAttempts: 2 }));
    const next = chooseNext(s, remaining);
    expect(next?.id).toBe("match");
  });
});
