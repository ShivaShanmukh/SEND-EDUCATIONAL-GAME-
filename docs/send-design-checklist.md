# SEND Design Checklist

Check every new interaction and zone against this list before merging.
Derived from docs/mvp-build-brief.md Section 3 and docs/design-system.md.

## Content
- [ ] Each interaction covers **one small idea** — never a wall of text
- [ ] Sentences are short; vocabulary is plain; key terms are **bolded** and defined in place
- [ ] Every concept is paired with an illustration, not text alone
- [ ] All facts are original writing, fact-checked against a real source noted in `_sourceNotes`
- [ ] `"reviewed": false` until a subject teacher / SENDCO has read it

## Interaction mechanics
- [ ] No timer, countdown, or visible score anywhere
- [ ] No fail-state: a wrong answer shows the correct answer plus a short "here's why", then continues
- [ ] The pattern is predictable: teaching chunk → task → gentle feedback → next, every time
- [ ] A hint is always available from the same button in the same place
- [ ] Progress is shown as restoration ("pieces restored"), never as marks or comparison

## Visual and motor
- [ ] Touch/click targets at least 48px tall
- [ ] Controls (back to map, hint, continue) appear in the same place in every zone
- [ ] No more than one illustration + one prompt + one control group on screen at once
- [ ] Colour never carries meaning alone — restored state also changes the status text
- [ ] Only one accent colour (amber) signals "you can act on this"

## Accessibility
- [ ] Every illustration has meaningful alt text (from `illustrationAlt` in zone JSON)
- [ ] Fully operable by keyboard alone — all inputs are real buttons, no drag-only interactions
- [ ] Focus is visible (amber ring) and moves sensibly after each answer
- [ ] `prefers-reduced-motion` swaps animation for instant state changes — the change stays visible
- [ ] Text contrast meets WCAG AA against Aged Paper background
- [ ] Works at small screen sizes (classroom Chromebook, not a wide monitor)

## Data and privacy
- [ ] No localStorage, cookies, network calls, or per-student identifiers
- [ ] All session state dies on page reload — by design, do not "fix"
