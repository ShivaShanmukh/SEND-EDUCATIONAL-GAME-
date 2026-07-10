# fading-map — Execution Plan (Browser Deployment)

**For:** Claude Code, using Fable 5 or Opus 4.8
**Scope:** Browser-based MVP only. Native app packaging is a possible future
phase (see Addendum) — not part of this plan.
**Reference spec:** `docs/mvp-build-brief.md` (content + mechanics),
`CLAUDE.md` (architecture + conventions)

---

## Phase 1: Build the Core Loop

Give Claude Code this prompt to scaffold the project:

> **Prompt:** "Set up a new Vite + React + TypeScript project called
> fading-map. Add the file structure described in CLAUDE.md: content/zones/,
> content/schema.json, src/engine/adaptive.ts, src/components/MapView.tsx,
> src/components/ZoneView.tsx, src/components/interactions/. Read
> docs/mvp-build-brief.md Sections 4 and 5 and create the two zone JSON
> files (river-system.json, tudor-everyday-life.json) with all the content
> from those sections, structured according to content/schema.json. Build
> the four interaction types described in the brief as separate components.
> Do not add any timer, score display, or persistent storage — these are
> hard constraints, not missing features."

**Do not skip:** once this is scaffolded, manually check that no interaction
has a countdown, score number, or "lives remaining" — these are easy for an
AI coding assistant to add by default since they're common game patterns,
and they directly contradict this project's core design constraint.

---

## Phase 2: End-to-End Testing (in-browser, before anything is "done")

Test the same way you would test any real classroom tool — as a first-time
student would experience it, not as a developer clicking through happy paths.

**2.1 Run it locally and test every flow**
- Complete both zones start to finish
- Deliberately get answers wrong — confirm the correct answer is always
  shown, with no fail-state, penalty, or reset
- Refresh the page mid-zone — confirm this is treated as a fresh session
  (no broken half-state), since there's intentionally no persistence
- Try the app with only a keyboard (no mouse) — many SEND students use
  assistive input devices; keyboard navigation isn't optional
- Try it at a small screen size (a shared classroom Chromebook is not a
  wide monitor)

**2.2 Ask Claude Code to test it for you, if browser tools are available**

> **Prompt:** "Start the dev server and open the app in the browser. Click
> through both zones end to end, including deliberately choosing wrong
> answers on each interaction type. Report anything that looks broken,
> anything that resembles a timer, score, or fail-state, and anything that
> doesn't reset cleanly after a page refresh."

**2.3 Fix everything found before moving to Phase 3.** A SEND classroom
context makes broken flows and confusing UI a bigger problem than usual —
this is the equivalent of "Apple reviewers will reject you for crashes,"
except here the cost of a bad first impression is a teacher deciding not to
try it again.

---

## Phase 3: Prepare for Production

This phase is the web equivalent of app.json/eas.json cleanup — getting
config and assets production-ready before deploying anywhere.

> **Prompt:** "Review this project for production readiness. Check for:
> hardcoded localhost URLs, missing favicon, missing page title/meta
> description, unoptimized images (the faded/restored zone illustrations),
> console.log statements left in, and any TODO comments. Confirm
> content/schema.json validation runs cleanly against both zone files. Fix
> anything that's wrong."

**3.1 Accessibility pass (this replaces Apple's permission-string checks —
your equivalent compliance gate)**
- Alt text on every illustration
- Color contrast sufficient for the faded and restored states (don't rely
  on color alone to signal "restored" — pair it with a visual change)
- All interactions operable via keyboard, not just mouse/touch

**3.2 Performance check**
- Does the app load in a few seconds on a typical school Chromebook, not
  just your development machine?
- Do zone illustrations load quickly, or do they need compressing?

---

## Phase 4: Build for Production

```
npm run build
```

Unlike the Expo/EAS flow, there's no signing certificate, no Apple account,
and no build server queue — this produces a static `dist/` folder you can
deploy anywhere. Verify it by running a local preview server
(`npm run preview`) and testing the production build exactly as you tested
the dev build in Phase 2.

---

## Phase 5: Hosting and Domain

**5.1 Pick a host.** For a static React app with no backend, low-friction
options include Vercel, Netlify, or Cloudflare Pages — all have generous
free tiers suitable for an MVP being tested with one school. Ask Claude
Code to help configure whichever you choose:

> **Prompt:** "Set up deployment configuration for this project on
> [Vercel/Netlify/Cloudflare Pages]. Add any necessary config file, confirm
> the build command and output directory are correct, and walk me through
> connecting this repo for automatic deploys."

**5.2 Domain.** A subdomain from your chosen host (e.g.,
`fading-map.vercel.app`) is enough for MVP testing with a single school —
a custom domain can wait until you're ready to distribute more widely.

**5.3 School network check.** Before your test session, confirm the
school's network doesn't block your chosen hosting provider's domain —
some school IT filtering is stricter than home networks. Worth a quick
check with your school contact ahead of time rather than discovering it
mid-session.

---

## Phase 6: Privacy and Compliance (school-appropriate, not app-store-appropriate)

You don't need Apple's App Privacy questionnaire or Google's Data Safety
form for a browser MVP — but a school will still reasonably expect basic
transparency, especially given this involves children.

> **Prompt:** "Scan this codebase and list every piece of data this app
> collects, stores, or sends anywhere — including anything the adaptive
> engine tracks in-session. Confirm whether any of it persists after a
> page refresh or session end. Format this as a short table."

Given the design constraint we set earlier (single-session-only, no
persistence, no network calls from the adaptive engine), this should come
back close to "nothing is stored or transmitted" — which is genuinely a
strong, simple thing to tell a school: **no student data is collected or
retained.** Put this in a short one-page plain-English note for your school
contact, not a formal legal privacy policy — a full policy becomes
necessary once there's real data collection to describe, not before.

---

## Phase 7: Test With Your School Contact

This is your actual "app review" phase — the equivalent of Apple's
reviewers, except more important, because this is the audience whose
reaction determines whether you build further at all.

- Share the hosted URL directly — no install, no account creation needed
- Sit in (or get feedback from) an actual session with real students, not
  just the teacher clicking through alone
- Ask specifically: did any student get stuck, confused, or disengaged at a
  particular point? Did the "no fail-state" design actually feel supportive,
  or did any student find it unclear whether they were "doing well"?
- Common early feedback risks worth watching for, based on this project's
  own design choices: pacing (too slow / too fast for a real lesson slot),
  clarity of instructions without a teacher narrating, and whether the
  "restored map" reward genuinely motivates continued engagement or goes
  unnoticed

---

## Phase 8: Post-Launch (within the test group)

- Collect informal feedback after each session rather than waiting for a
  single end-of-term verdict
- Track this feedback separately from code — a simple `docs/feedback-log.md`
  is enough for MVP stage, no formal system needed yet
- Decide, based on real reactions rather than assumption, whether to expand
  to more zones, adjust the adaptive engine's behavior, or revisit any
  mechanic before doing either

---

## Addendum: If You Later Want an Installable App

If real school feedback justifies going further, wrapping this same React
codebase for app stores becomes a genuinely smaller lift than starting over
in Expo/React Native from scratch, because you're already in React — but
it is still real, non-trivial work, not a checkbox. At that point:

- Tools like Capacitor can wrap an existing web app into a native
  iOS/Android shell without a full rewrite — worth investigating specifically
  at that time, since tooling in this space changes and I'd want to verify
  current best practice rather than assume it hasn't shifted
- You would then face the same considerations your uploaded Expo/App Store
  guide describes: Apple Developer Program enrollment ($99/year), Google
  Play Console ($25 one-time), app store review, and — importantly — the
  original reason we ruled this out: **school-managed devices often don't
  allow app installs**, so a native app would likely need to coexist
  alongside the browser version for schools with install restrictions,
  rather than replace it
- This is a decision to revisit with real evidence of demand, not a default
  next step — same logic as everything else in this build so far
