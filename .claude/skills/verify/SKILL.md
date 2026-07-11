---
name: verify
description: Build, run, and drive the Fading Map app in a real browser to verify UI changes end-to-end.
---

# Verifying Fading Map changes

## Launch
- `npm run dev` (background) → http://localhost:5173. No env vars needed.
- `npm run build` runs content validation + tsc + vite; good final gate but not a verification by itself.

## Drive it (browser)
- Playwright is NOT a dependency of this repo. Install `playwright-core` in the
  session scratchpad (not the repo) and launch the cached Chromium directly:
  `chromium.launch({ executablePath: process.env.LOCALAPPDATA + "/ms-playwright/chromium-<build>/chrome-win64/chrome.exe" })`
  (check `ls $LOCALAPPDATA/ms-playwright/` for available builds).
- Everything is real buttons — no native drag. Useful selectors:
  `.subject-panel`, `.subject-btn[aria-pressed="true"]`, `.zone-card`,
  `.zone-card-status`, `.choice-list .btn-choice`, `.river-draw`.

## Flows worth driving
- Complete one interaction without knowing answers: click any
  `.choice-list .btn-choice`, then "Carry on" — wrong answers still advance
  (by design, no fail-state). Loop until
  "You brought a piece of the map back to life." appears.
- Reset: "Start again" → confirm question → "Yes, start again"; check all
  `.zone-card-status` return to "Faded — waiting to be explored".
- Always screenshot at 1280w and 480w (classroom Chromebook check —
  no horizontal scroll allowed).

## Gotchas
- Map SVG art (river, wall, village) is progress-driven with CSS transitions;
  wait ~1s after state changes before screenshotting.
- Fresh-load vs post-reset renders should be identical — diff them when
  touching map art or session state.
