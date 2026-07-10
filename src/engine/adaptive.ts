import type { Difficulty, Interaction, InteractionType } from "../content/types";

/**
 * In-session adaptive engine. Pure functions over in-memory state only.
 * Hard constraints (see CLAUDE.md): no localStorage, no cookies, no network
 * calls, no per-student identifiers. State dies with the page — intentional.
 */

export interface InteractionResult {
  interactionId: string;
  type: InteractionType;
  wrongAttempts: number;
  hintUsed: boolean;
  durationMs: number;
}

export interface SessionState {
  results: InteractionResult[];
  difficulty: Difficulty;
  autoHint: boolean;
}

const LONG_DURATION_MS = 90_000;
const RECENT_WINDOW = 2;
const STRUGGLE_THRESHOLD = 2;

/** How much multi-step reasoning each interaction type demands. */
const COMPLEXITY: Record<InteractionType, number> = {
  "drag-order": 1,
  sort: 1,
  "image-match": 2,
  "cause-effect": 3,
};

export function createSession(): SessionState {
  return { results: [], difficulty: 2, autoHint: false };
}

function struggleScore(r: InteractionResult): number {
  return (
    r.wrongAttempts * 2 +
    (r.hintUsed ? 1 : 0) +
    (r.durationMs > LONG_DURATION_MS ? 1 : 0)
  );
}

function recentStruggle(results: InteractionResult[]): number {
  const recent = results.slice(-RECENT_WINDOW);
  if (recent.length === 0) return 0;
  const total = recent.reduce((sum, r) => sum + struggleScore(r), 0);
  return total / recent.length;
}

/**
 * Record a finished interaction and recompute difficulty + auto-hint.
 * Difficulty drops (and hints are auto-offered) when the recent window shows
 * struggle; it only rises after two clean results in a row.
 */
export function recordResult(
  state: SessionState,
  result: InteractionResult,
): SessionState {
  const results = [...state.results, result];
  const struggle = recentStruggle(results);
  let difficulty: Difficulty = 2;
  if (struggle >= STRUGGLE_THRESHOLD) {
    difficulty = 1;
  } else if (struggle === 0 && results.length >= RECENT_WINDOW) {
    difficulty = 3;
  }
  return { results, difficulty, autoHint: struggle >= STRUGGLE_THRESHOLD };
}

function observedTypeStruggle(
  results: InteractionResult[],
  type: InteractionType,
): number | undefined {
  const ofType = results.filter((r) => r.type === type);
  if (ofType.length === 0) return undefined;
  const total = ofType.reduce((sum, r) => sum + struggleScore(r), 0);
  return total / ofType.length;
}

/**
 * Pick the next interaction. While the student is doing fine we keep the
 * authored teaching sequence. When they are struggling we offer the simplest
 * remaining task instead — single-step types before multi-step reasoning,
 * weighted by how they have actually fared on each type this session.
 */
export function chooseNext(
  state: SessionState,
  remaining: readonly Interaction[],
): Interaction | undefined {
  if (remaining.length === 0) return undefined;
  if (recentStruggle(state.results) < STRUGGLE_THRESHOLD) return remaining[0];
  const cost = (type: InteractionType): number =>
    COMPLEXITY[type] + (observedTypeStruggle(state.results, type) ?? 0);
  return [...remaining].sort((a, b) => cost(a.type) - cost(b.type))[0];
}
