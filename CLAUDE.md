# fading-map — Project Brain

## What This Project Is
A browser-based 2D educational game for UK secondary SEND students. Students
restore a faded world map by completing short, low-stakes interactions tied
to real geography and history content. No timers, no fail-states, no
competitive scoring. An in-session AI engine adjusts difficulty and
interaction choice invisibly in the background — it never talks to the
student and never persists data between sessions. Built with Claude Code.

Full content and mechanics spec: see `docs/mvp-build-brief.md`.

## Stack
- TypeScript + Vite (single-page browser app, no backend for MVP)
- React (UI shell, zone views, map view)
- SVG or Canvas (map rendering, faded/restored visual states)
- JSON (all zone content — facts, prompts, answers, feedback text)
- Vitest (unit tests for adaptive engine logic)
- No database, no server-side storage — all session state is in-memory only

## Key Commands
```
npm install              # install dependencies
npm run dev              # start local dev server
npm run build             # production build
npm test                  # run unit tests (adaptive engine, content loader)
npm run lint               # lint + type-check
npm run content:validate   # validate zone JSON against schema before build
```

## File Structure — Sources of Truth

| File / folder | Purpose |
|---|---|
| `docs/mvp-build-brief.md` | Canonical content + mechanics spec — read before adding any zone |
| `content/zones/*.json` | One file per zone (e.g. `river-system.json`, `tudor-everyday-life.json`) — all student-facing facts, prompts, answers, feedback text |
| `content/schema.json` | JSON schema every zone file must validate against |
| `src/engine/adaptive.ts` | In-session difficulty/interaction-choice logic — no persistence, no network calls |
| `src/components/MapView.tsx` | Top-level faded/restored map, zone selection |
| `src/components/ZoneView.tsx` | Generic interaction runner, shared across all zones |
| `src/components/interactions/` | One component per interaction type (drag-order, sort, image-match, cause-effect) |
| `docs/send-design-checklist.md` | SEND design principles checklist — check every new interaction against this before merging |
| `tests/` | Unit tests for engine + content validation |

## Conventions

### Content Layer Rules (CRITICAL)
- **Content layer** (`content/zones/*.json`) — all facts, prompts, and
  feedback text live here. NEVER hardcode student-facing text inside
  component files.
- **Engine layer** (`src/engine/`, `src/components/`) — game logic and
  rendering only. NEVER put subject-matter content here, even as a
  "temporary" placeholder.
- **Rule: new topics always go into a new file under `content/zones/`,
  validated against `content/schema.json` — never inline in code.**

### Content Sourcing Rule (CRITICAL)
- All zone content must be original writing grounded in real, verifiable
  facts — never copied or closely paraphrased from a specific textbook,
  worksheet, or knowledge organiser, even an internal/school one.
- If a source document is used for accuracy-checking, note the source in a
  `_sourceNotes` field in that zone's JSON — do not copy its structure or
  wording.
- Every new zone's content must be reviewed by a subject teacher or SENDCO
  contact before it reaches real students. Track this in
  `content/zones/{zone}.json` via a `"reviewed": false` flag until confirmed.

### Interaction Rules
- No interaction may include a timer, countdown, or scoring visible to the
  student.
- Wrong answers always show the correct answer plus a short explanation —
  never a "try again" loop with no resolution.
- Every new interaction type must be added to
  `src/components/interactions/` as its own component and referenced by
  `type` in the zone JSON — never special-cased inline in `ZoneView.tsx`.

### Adaptive Engine Rules
- `src/engine/adaptive.ts` may only read in-memory session state — no
  `localStorage`, no cookies, no network calls, no per-student identifiers.
- State resets fully on page reload / new session. This is intentional —
  do not "fix" this by adding persistence without an explicit product
  decision and a data-governance review first.

## Onboarding Checklist (run silently on session start)
1. Does `content/schema.json` exist? → if not, this repo isn't initialised yet — ask before proceeding
2. Do both starter zones exist under `content/zones/`? → if not, check `docs/mvp-build-brief.md` Sections 4–5 for the content to add
3. Run `npm run content:validate` silently → flag any zone file that fails schema validation
4. Check each zone JSON for `"reviewed": false` → surface this to the user as an open item, not a blocker
5. If all clear, confirm ready and suggest: run `npm run dev` to view the current build
