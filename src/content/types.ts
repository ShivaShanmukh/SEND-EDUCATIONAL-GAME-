export type InteractionType =
  | "drag-order"
  | "sort"
  | "image-match"
  | "cause-effect";

export type Difficulty = 1 | 2 | 3;

interface InteractionBase {
  id: string;
  title: string;
  /** One small chunk of teaching text shown before the task. Never a wall of text. */
  teaching: string;
  prompt: string;
  hint: string;
  illustration: string;
  illustrationAlt: string;
}

export interface OrderItem {
  id: string;
  label: string;
  /** Shown when the student places this item wrongly — plain "here's why". */
  why: string;
}

export interface DragOrderInteraction extends InteractionBase {
  type: "drag-order";
  /** Items listed in the correct order; the UI shuffles them for play. */
  items: OrderItem[];
}

export interface SortBucket {
  id: string;
  label: string;
}

export interface SortItem {
  id: string;
  label: string;
  bucket: string;
  why: string;
}

export interface SortInteraction extends InteractionBase {
  type: "sort";
  buckets: SortBucket[];
  items: SortItem[];
}

export interface MatchOption {
  id: string;
  label: string;
}

export interface MatchItem {
  id: string;
  illustration: string;
  illustrationAlt: string;
  answer: string;
  why: string;
}

export interface ImageMatchInteraction extends InteractionBase {
  type: "image-match";
  options: MatchOption[];
  items: MatchItem[];
}

export interface CauseEffectOption {
  id: string;
  label: string;
  correct: boolean;
  why: string;
}

export interface CauseEffectStep {
  id: string;
  scenario: string;
  question: string;
  options: CauseEffectOption[];
}

export interface CauseEffectInteraction extends InteractionBase {
  type: "cause-effect";
  steps: CauseEffectStep[];
}

export type Interaction =
  | DragOrderInteraction
  | SortInteraction
  | ImageMatchInteraction
  | CauseEffectInteraction;

export interface ZoneContent {
  id: string;
  subject: "geography" | "history";
  title: string;
  /** Short label used on the front-page map marker. */
  shortTitle?: string;
  tagline: string;
  reviewed: boolean;
  _sourceNotes?: string;
  interactions: Interaction[];
}
