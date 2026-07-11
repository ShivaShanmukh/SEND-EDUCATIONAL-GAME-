# fading-map — Subject Panel, New Lessons, and Challenge Expedition

Design spec provided 2026-07-11. Source of truth for the subject panel
redesign, the four new zones below, and the Expedition capstone mode.

---

## 1. Subject Panel (shortcut navigation, not a replacement for the map)

A slim panel on the right edge of the screen, present alongside the living
map at all times — never a separate screen or a gate you have to pass
through to start playing.

- **Two dropdowns:** Subject (Geography / History), then Lesson (the zones
  under that subject, showing which are restored/in-progress/not started).
- Selecting a lesson jumps straight into that zone's interactions — useful
  for a teacher targeting one topic in a lesson slot, or a student picking
  up where they left off.
- **Visual treatment:** quiet and secondary — same Aged Paper background,
  Ink Brown text, no competing color or motion. This is a utility, not a
  second "main menu"; the map stays the primary, default experience.
- No new mechanic here — it's pure navigation, so no interactions or
  content decisions needed beyond listing the zones correctly.

---

## 2. Four New Lessons (original content, no placeholders)

| Zone | Subject | UK location on map |
|---|---|---|
| Coasts | Geography | Jurassic Coast, South West England |
| Towns & Cities | Geography | Birmingham, West Midlands |
| The Industrial Revolution | History | Manchester, North West England |
| Britain in World War II | History | London |

### 2.1 Geography — Coasts

**How waves shape a coastline** — Waves constantly wear away at coastlines
through the same erosion processes as rivers — hydraulic action, abrasion,
corrosion, and attrition — but acting on cliffs and beaches. Different rock
types erode at different speeds: softer rock wears away faster, leaving
harder rock jutting out.

**From headland to stack** — A **headland** is a section of harder rock
that juts out into the sea after softer rock around it has eroded. Waves
attack weaknesses, wearing a crack into a **cave**, then through into an
**arch**. The arch's roof collapses, leaving an isolated pillar called a
**stack**.

**Beaches and deposition** — Waves also deposit sand and shingle, building
beaches. Where the sea moves material sideways (**longshore drift**),
people build **groynes** to trap sand.

**Managing a coastline** — Hard defences (sea walls, groynes) are strong
but expensive and can starve beaches further along the coast; softer
approaches (beach nourishment) work with natural processes but need
repeating. Some stretches are left to erode naturally ("managed retreat").

Interactions: sequence-the-formation (headland → cave → arch → stack),
sort hard vs soft defence, spot-the-landform (match illustration to term),
cause-and-effect (coastal management scenario → likely outcome).

Progress metaphor: a headland scene progresses cave → arch → stack.

### 2.2 Geography — Towns & Cities

**Why settlements grow where they do** — Most cities grew from an original
advantage: a river crossing, fertile farmland, a harbour, or a trade
route. Birmingham grew rapidly partly through its central location and
access to coal and iron.

**Land use zones** — A central business district with shops, offices, and
the oldest buildings; inner-city older housing; suburbs further out with
newer housing and more green space. Industrial areas sit near transport
links — canals and railways historically, motorways more recently.

**Why people move to cities** — **Urbanisation**: better jobs, healthcare,
education, or following family. It continues today.

**Challenges of growth** — Pressure on housing, congestion, and the need
for schools, hospitals, and green space to keep up.

Interactions: sort-the-zone (land uses → city zone), cause-and-effect
(reason for moving → likely challenge), image match (city scenes),
drag-order (settlement growth stages).

Progress metaphor: a skyline grows building by building from a river
crossing.

### 2.3 History — The Industrial Revolution

**What changed, and why Manchester matters** — From the mid-1700s Britain
shifted from hand production to factories powered by water, then steam.
Manchester became world-famous for cotton textiles — "Cottonopolis".

**Factories and working life** — Long fixed hours, repetitive tasks tied
to machine speed rather than daylight or season, and child labour in often
dangerous conditions — a stark contrast to household-based work patterns
of earlier centuries (including the Tudor period covered elsewhere).

**Canals, railways, and moving goods** — Canals first, moving heavy loads
by barge; railways from the early 1800s, faster, reshaping which towns
grew.

**Growing cities and their problems** — Housing struggled to keep up;
cramped conditions with limited clean water and sanitation led to public
health reforms later in the 1800s.

Interactions: timeline-order (canals → early factories → railways →
public health reforms), sort-by-era (Tudor household vs factory worker),
cause-and-effect (transport innovation → town growth), image match
(industrial scenes).

Progress metaphor: canal then railway lines extend from Manchester
outward (path-draw technique), factory chimneys appear as it grows.

### 2.4 History — Britain in World War II (Home Front)

**Tone:** deliberately home-front daily life — how ordinary people
adapted — never combat, casualties, or graphic imagery.

**Evacuation** — Large numbers of children in cities were evacuated to the
countryside, staying with host families they'd never met, sometimes for
months or years.

**Rationing** — Limits on foods like sugar, meat, and butter, using ration
books; households grew vegetables ("Dig for Victory").

**The blackout** — All light blocked after dark: thick curtains, no
streetlights; wardens patrolled to make sure no light showed.

**Shelters and community life** — Anderson shelters in gardens or public
shelters during air raid warnings; strong community spirit.

Interactions: sort-the-ration (rationed vs not), cause-and-effect
(blackout scenario → outcome), sequence-the-day (adapted daily routine),
image match (home-front objects).

Progress metaphor: a blacked-out street where warm light returns to
windows one by one — a hopeful payoff, nothing distressing.

---

## 3. Challenge Expedition

No battle/combat system — win/lose combat would reintroduce the pressure
and fail-state risk designed out from day one.

- Unlocks once at least **three zones are fully restored**: the
  **Expedition** — one longer journey travelling across the map, stopping
  at each restored zone in turn, framed as one continuous adventure.
- Short narrative frame ("Help the expedition team travel the length of
  Britain, using everything you've discovered along the way").
- At each stop: a short, slightly tougher mixed set of questions pulled
  from that zone's existing content (recall across the whole zone).
- **No lose state, ever.** Hints increase and pace slows when struggling;
  the expedition never restarts or fails.
- Completing a stop draws the next leg of a route line across the map —
  a single continuous trail connecting every restored zone.

## 4. Technical Notes

- Four new zone JSONs under `content/zones/`, each `"reviewed": false`.
- Subject panel reads the same zone list already used by the map.
- Expedition reuses each zone's existing interactions (a subset).
- Map route line reuses the SVG path-draw technique from River System.

## 5. Build order

1. Zones + subject panel first.
2. WWII zone needs teacher review before students see it (tone).
3. Expedition last — it depends on restored-zone data.
