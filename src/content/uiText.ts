/**
 * All generic UI chrome text lives here — one place to review reading level.
 * Subject content never lives here; it belongs in content/zones/*.json.
 */
export const UI_TEXT = {
  appTitle: "Fading Map",
  appIntro:
    "The map has faded to grey. Choose a place to explore — every task you finish brings a piece of it back to life.",
  chooseZone: "Choose a place to explore",
  backToMap: "Back to map",
  hint: "Hint",
  start: "Start",
  next: "Next",
  carryOn: "Carry on",
  notQuite: "Not quite.",
  wellDone: "That's right.",
  whichComesFirst: "Which comes first?",
  whichComesNext: "Which comes next?",
  pieceRestored: "You brought a piece of the map back to life.",
  nextPiece: "Next piece",
  zoneCompleteHint: "This place will stay bright for the rest of your visit.",
  fullyRestored: "Fully restored",
  notStarted: "Faded — waiting to be explored",
  piecesRestored: (done: number, total: number): string =>
    `${done} of ${total} pieces restored`,
  zoneComplete: (title: string): string => `${title} is fully restored.`,
} as const;
