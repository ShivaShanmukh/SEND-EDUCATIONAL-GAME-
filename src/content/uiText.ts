/**
 * All generic UI chrome text lives here — one place to review reading level.
 * Subject content never lives here; it belongs in content/zones/*.json.
 */
export const UI_TEXT = {
  appTitle: "Fading Map",
  appIntro:
    "The map of Britain has faded to grey. Choose a place to explore — every task you finish brings a piece of it back to life, right where it really belongs.",
  chooseZone: "Choose a place to explore",
  panelTitle: "Find a lesson",
  subjectLabel: "Subject",
  lessonLabel: "Lesson",
  lessonPlaceholder: "Choose a lesson…",
  subjectGeography: "Geography",
  subjectHistory: "History",
  statusNotStarted: "not started",
  statusInProgress: "in progress",
  statusRestored: "restored",
  resetButton: "Start again",
  resetQuestion:
    "This will fade the whole map again, so you can restore it from the start. Are you sure?",
  resetConfirm: "Yes, start again",
  resetCancel: "No, keep my map",
  mapAttribution:
    "Map outline from ONS Open Geography boundary data, Open Government Licence v3.0. Contains OS data © Crown copyright and database right 2024.",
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
  expeditionTitle: "The Expedition",
  expeditionTagline: "One long journey across every place you have restored.",
  expeditionLocked:
    "Restore three places, and a bigger journey will open up here.",
  expeditionIntro:
    "Help the expedition team travel the length of Britain, using everything you have discovered along the way.",
  expeditionBegin: "Begin the journey",
  expeditionTaskIntro: "Show the team what you remember about this place.",
  expeditionStopDone: "Stop complete — the trail grows across the map.",
  expeditionNextStop: "On to the next stop",
  expeditionFinished:
    "The expedition has crossed Britain. Every restored place is joined by one golden trail.",
  expeditionNewStatus: "A new journey awaits",
  expeditionTrailComplete: "The trail is complete",
  expeditionStopHeading: (n: number, total: number, title: string): string =>
    `Stop ${n} of ${total}: ${title}`,
  expeditionStopsProgress: (done: number, total: number): string =>
    `${done} of ${total} stops complete`,
} as const;
