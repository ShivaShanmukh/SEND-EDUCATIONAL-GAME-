# Fading Map

A calm, browser-based geography and history game for UK secondary SEND
students. The map starts grey and faded; students restore it piece by piece
by completing short, low-stakes tasks. No timers, no scores, no fail-states —
wrong answers gently show the correct answer and the game carries on.

An in-session adaptive engine quietly adjusts difficulty, task order, and
hint offering based on how the student is doing *in this sitting only*.
Nothing is stored: no accounts, no cookies, no localStorage, no network
calls. Closing the tab erases everything — by design.

## Zones (MVP)

- **The River System** — geography: source to mouth, erosion, landforms, flooding
- **Everyday Life in Tudor Britain** — history: monarchs, rich and poor households, the Poor Law, the Armada

## Getting started

```
npm install
npm run dev              # local dev server
npm test                 # unit tests (adaptive engine, content, rendering)
npm run content:validate # validate zone JSON against content/schema.json
npm run build            # production build → dist/
```

## Where things live

- `content/zones/*.json` — all student-facing subject content (one file per zone)
- `content/schema.json` — schema every zone must validate against
- `src/engine/adaptive.ts` — the in-session adaptive engine (pure, no persistence)
- `src/components/interactions/` — one component per interaction type
- `docs/mvp-build-brief.md` — canonical content + mechanics spec
- `docs/send-design-checklist.md` — check every new interaction against this

Both zone files carry `"reviewed": false` until a subject teacher or SENDCO
has read the content — see `CLAUDE.md` for the full conventions.
