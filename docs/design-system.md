# fading-map — Visual Design System

**Status:** Design decisions made autonomously, reasoned below. Discarding
the "premium SaaS agency" playbook and the generic commercial defaults from
`ui-ux-pro-max` — both are built for adult buyers and conversion, not
secondary SEND students in a calm learning context. Keeping what's genuinely
useful (motion/density restraint as *concepts*, not their commercial defaults)
and building the rest from this project's actual audience and subject.

---

## Design Reasoning (why these choices, not others)

**Because** the audience is secondary SEND students, **and** the established
constraints are no time pressure, no competitive scoring, and low sensory
load, **then** the visual language needs to be calm and predictable first,
"impressive" second — impressiveness here should come from craft and
warmth, not from the scroll-animation-heavy, dark-mode, conversion-focused
style that document and tool both defaulted toward. That style is optimized
to grab attention and persuade fast; this product needs the opposite —
sustained, comfortable attention without overstimulation.

**Because** the product's core mechanic is literally "a faded thing becomes
vivid," **then** that transformation should be the single signature moment
of the entire design — restrained everywhere else, so the one moment that
matters (restoring a region) actually reads as meaningful rather than being
lost among constant background motion.

---

## Color Palette

| Name | Hex | Role |
|---|---|---|
| Aged Paper | `#F2EBDD` | Base background — warm, soft, paper-like. Not stark white (harsher for sensory sensitivity), not dark theme (dark themes are a SaaS-marketing default, not a calm-learning default). |
| Fog Grey | `#B8BCC2` | Unrestored map regions — muted, quiet, clearly "not yet." |
| Restored Teal | `#2F7B6F` | Geography zone restored state — natural, water/land-associated, calm rather than neon. |
| Restored Clay | `#C97B5A` | History zone restored state — warm, earthy, artefact-associated. Distinct from teal so the two subjects are visually distinguishable at a glance, not just decoratively different. |
| Ink Brown | `#3A3128` | Body text — softer than pure black, easier on sustained reading, still meets contrast requirements against Aged Paper. |
| Soft Amber | `#E3A857` | Interactive elements — buttons, focus rings, hint prompts. One accent, used consistently, so "this is something I can act on" is always signaled the same way. |

Only one accent color per functional role — color should tell a student
something (restored vs. not, geography vs. history, interactive vs. static),
never be decorative for its own sake.

## Typography

**One typeface family throughout: Atkinson Hyperlegible** (a free, openly
licensed typeface designed specifically for readability, including for
readers with low vision — I'm confident this is a real, verifiable typeface
from the Braille Institute, but worth a quick check of the current license
terms yourself before shipping). Vary only weight and size across headings,
body text, and labels — not multiple font families.

This is a deliberate deviation from typical "distinctive design" advice,
which usually pairs 2+ typefaces for personality. For this specific
audience, minimizing typeface variety reduces visual complexity and
supports students who find inconsistent letterforms harder to parse — the
distinctiveness here comes from color, illustration, and the restoration
mechanic, not from typographic flourish.

## Layout Principles
- Generous whitespace — never more than one interaction's worth of content
  on screen at a time.
- Large, consistent touch/click targets — accounts for fine motor
  differences (dyspraxia), not just visual clarity.
- Fixed, predictable control placement across both zones — a "next," "hint,"
  and "back to map" control always appear in the same place, every zone,
  every interaction type.
- No more than one illustration, one prompt, and one interaction control
  visible at once — avoids competing visual claims on attention.

## Motion — the one place restraint matters most
- **The signature moment:** when a region is restored, Fog Grey crossfades
  into Restored Teal or Restored Clay over roughly 500–600ms, with a subtle
  brightness bloom — this is the one moment allowed to feel rewarding.
- **Correct-answer feedback:** a soft, brief glow or gentle scale-pulse on
  the correct element — never confetti, screen shake, sound bursts, or
  celebratory overlays, which read as loud and can overwhelm rather than
  reward.
- **Everything else:** no scroll-triggered reveals, no stagger animations,
  no hover-triggered motion on static content, no ambient background motion.
  If it doesn't communicate progress or feedback, it doesn't move.
- **`prefers-reduced-motion` is respected everywhere**, not just the
  restoration crossfade — when set, transitions become instant state
  changes rather than skipped entirely (the change still needs to be
  visible, just not animated).

## What I deliberately discarded, and why
- **Dark theme, "premium SaaS" framing** (from the blueprint document) —
  built for adult software buyers, wrong emotional register entirely for
  this audience.
- **Scroll-stagger reveals, hover micro-interactions, conversion-focused
  CTA psychology** (same document) — solves a problem this product doesn't
  have (persuading someone to buy) and actively conflicts with the one it
  does have (sustained, comfortable engagement).
- **`ui-ux-pro-max`'s default design-system generator output** — its
  underlying product categories (SaaS, fintech, dashboards, agency, spa)
  don't include anything resembling this audience, so accepting its
  defaults uncritically would have re-imported the same commercial-style
  mismatch. Its `--motion`/`--density` *concept* of tunable restraint is
  echoed above, just tuned by hand for this specific brief rather than run
  through the tool.

## Optional later step
Once real UI exists, the `ui-ux-pro-max` skill's `--domain ux` accessibility
search could be run as a **validation pass** (its own docs describe this
use) — checking things like focus order and loading states — as a second
opinion, not as the design authority. Not needed to start building.
