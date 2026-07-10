# "Fading Map" — MVP Build Brief
**For:** UK secondary SEND geography/history game
**Build tool:** Claude Code (Fable 5)
**Status:** Ready to build — no placeholder content

---

## 1. Product Summary

A 2D, browser-based game for UK secondary SEND students. The world map starts grey and faded. Students restore regions by completing short, varied, low-stakes interactions tied to real geography and history content. There are no timers, no fail-states, no competitive scoring, and no scores compared between students. Wrong answers show the correct answer gently and let the student continue.

An AI system runs invisibly in the background during a single session, adjusting which interaction type, difficulty level, and hint frequency a student sees next, based on how they're doing in that sitting. It never talks to the student directly and does not retain data between sessions.

**Two starter zones for this MVP:**
- **Geography:** The River System (physical geography, drainage basin to river management)
- **History:** Everyday Life in Tudor Britain (1485–1603)

---

## 2. Core Loop

1. Student opens the map. Both zones appear as grey, faded outlines.
2. Selecting a zone opens a short sequence of 2–4 interactions (see content below).
3. Completing an interaction restores a small piece of that zone's visuals — color, detail, a small scene illustration.
4. Getting an answer wrong: the game shows the correct answer plainly, with a short "here's why" explanation, and lets the student continue immediately. No penalty, no reset, no lost progress.
5. Once all interactions in a zone are complete, that zone is fully restored and stays that way.
6. The AI engine watches performance signals within the session (time taken, number of retries, hint requests) and adjusts: which interaction type appears next, difficulty of the next question, and whether a hint is auto-offered.

---

## 3. SEND Design Principles Applied

- **Chunking:** each interaction covers one small idea, never a wall of text.
- **Visual support:** every concept is paired with a simple diagram or illustration, not text alone.
- **Language scaffolding:** short sentences, plain vocabulary, key terms bolded and defined in place.
- **No time pressure:** nothing is timed.
- **No public comparison:** no leaderboards, no visible scores versus other students.
- **Predictability:** the same interaction pattern (question → answer → gentle feedback → next) repeats consistently, so students always know what to expect.
- **Multisensory cues:** color and illustration change as reward, not just text confirmation.

---

## 4. Zone A — Geography: The River System

### Content (original writing, grounded in standard KS3 river geography)

**4.1 Where a river's journey begins and ends**
A river is a channel of flowing water. Every river starts somewhere and ends somewhere. The **source** is the exact point where a river begins — often a spring, a lake, or melting snow high up in hills or mountains. From there, the river flows downhill, joined along the way by smaller streams called **tributaries**. The point where a tributary joins a bigger river is called a **confluence**. Eventually, the river reaches the sea or ocean — this final point is called the **mouth**. All the land that drains rainwater into one river system is called the **drainage basin** — think of it as the river's entire catchment area, not just the river itself.

**4.2 How water gets into a river in the first place**
Water is always moving between the sea, the sky, and the land — this cycle explains how a river gets its water:
- **Evaporation:** the sun heats water in the sea or lakes, turning it into vapour that rises into the air.
- **Transpiration:** plants and trees also release water vapour from their leaves.
- **Condensation:** as that vapour rises and cools, it turns into tiny droplets that form clouds.
- **Precipitation:** when clouds hold too much water, it falls as rain, snow, sleet, or hail.
- **Surface run-off:** some of that rain runs straight across the ground into rivers.
- **Groundwater flow:** the rest soaks into the soil and rock, then slowly seeps into rivers underground.

**4.3 How a river shapes the land — erosion**
A river doesn't just carry water — it wears away and reshapes the land it flows through. This wearing-away process is called **erosion**, and it happens in four main ways:
- **Hydraulic action:** the sheer force of fast-moving water smashing against the riverbank and bed, knocking material loose.
- **Abrasion:** sediment being carried by the river scrapes and grinds against the riverbed like sandpaper.
- **Corrosion:** certain chemicals in the water slowly dissolve some types of rock (limestone is a good example).
- **Attrition:** rocks and stones being carried by the river knock into each other, gradually becoming smaller and smoother — which is why rocks near a river's source tend to be large and jagged, while rocks near the mouth are small and round.

**4.4 How a river carries and drops material**
Once material is worn loose, the river carries it downstream — this is **transportation** — in four ways depending on size and water speed:
- **Traction:** large, heavy rocks are rolled along the riverbed.
- **Saltation:** medium-sized pebbles bounce along the bed in short hops.
- **Suspension:** small particles like silt and clay are carried along, floating within the water itself.
- **Solution:** some materials are fully dissolved in the water and carried invisibly.

When a river slows down and no longer has enough energy to keep carrying its load, it drops that material — this is called **deposition**.

**4.5 Landforms — the waterfall and the gorge**
Erosion and deposition create distinctive shapes in the landscape over time:
- A **waterfall** forms where a layer of hard rock sits on top of softer rock. The soft rock erodes faster, undercutting the hard rock above it and creating an overhang. Eventually the overhang collapses under its own weight, and this process repeats over and over — which means, over thousands of years, a waterfall actually moves upstream.
- A **gorge** is the narrow, steep-sided valley left behind downstream of a retreating waterfall, carved out by that same repeated collapse-and-retreat process.

**4.6 Landforms — the meander and the oxbow lake**
Rivers rarely flow in a straight line — they bend, and those bends can eventually reshape themselves entirely:
- A **meander** is a bend in a river's course. Water on the outside of the bend moves faster and erodes the bank, while water on the inside moves slower and deposits material. Over time this makes the bend more and more pronounced.
- Eventually, a meander's loop can become so tight that the narrow neck of land between two parts of the bend gets worn through. The river then takes the new, more direct route, and cuts off the old loop entirely — leaving behind a curved, U-shaped **oxbow lake**, no longer connected to the main river.

**4.7 Why rivers flood, and a real example**
A river flood happens when a river receives more water than its channel can hold, so the water overflows onto the surrounding land. Several conditions make flooding more likely: steep slopes around a river (water reaches the river quickly rather than soaking in gradually), heavy or prolonged rainfall, impermeable rock or ground surfaces such as concrete and tarmac (which stop water soaking away), and the loss of trees and vegetation (since tree canopies and roots normally slow down and absorb a lot of rainfall before it reaches the ground).

A well-documented real example is the **flooding of Somerset, England, in the winter of 2013–2014**. Somerset is a very flat, low-lying area. That winter, the region experienced an unusually wet spell of weather, and the ground and rivers simply couldn't cope with the volume of water arriving from the surrounding higher ground. Large areas were flooded for weeks, homes were evacuated, farmland was affected, and transport links were disrupted — a good real-world example of how the flood risk factors above combine in practice.

**4.8 Managing flood risk**
Different strategies exist to reduce flood risk, each with trade-offs:
- **Embankments** — raised banks built alongside a river to contain higher water levels. Strong and effective, but expensive to build and can still be overtopped in extreme storms.
- **Flood relief channels** — extra, purpose-built channels that divert excess water away from high-value land during high water levels. Effective at protecting the main channel, but expensive and disruptive to build.
- **Afforestation** — deliberately planting trees in a drainage basin so their roots and canopy absorb and slow rainfall before it reaches the river. Good for wildlife and the landscape, but less powerful on its own than engineered defences, and it takes land out of other uses like farming.
- **Land use zoning** — planning rules that keep housing and industry away from land closest to a river (which floods most often), reserving that land for lower-risk uses like parks or playing fields instead.
- **Preparation** — helping communities get ready in advance (moving valuables upstairs, using flood gates or sandbags). Cheap and doesn't prevent flooding, but reduces the damage when it happens.

### Interactions for Zone A
1. **Sequence-the-journey (drag-and-drop):** place source, tributary, confluence, and mouth in the correct order along a simple river diagram.
2. **Sort-the-process (drag-and-drop):** sort erosion terms (hydraulic action, abrasion, corrosion, attrition) against short plain-language descriptions.
3. **Spot-the-landform (image match):** match a simple illustration (waterfall, gorge, meander, oxbow lake) to its one-line description.
4. **Cause-and-effect mini-puzzle:** given a scenario ("heavy rain + steep slopes + concrete car parks"), select the correct outcome (flooding) and one sensible management strategy from a short list.

---

## 5. Zone B — History: Everyday Life in Tudor Britain (1485–1603)

### Content (original writing, grounded in standard KS3 Tudor history)

**5.1 Who ruled, and when**
The Tudor period ran from 1485 to 1603, under five monarchs in turn: **Henry VII** (who founded the Tudor dynasty after winning the Wars of the Roses), **Henry VIII** (famous for his six wives and for breaking away from the Catholic Church in Rome), **Edward VI** (Henry VIII's young son, who ruled only briefly as a child), **Mary I** (who tried to restore Catholicism and became known for executing Protestants), and finally **Elizabeth I** (whose long reign is often remembered for stability, exploration, and conflict with Spain).

**5.2 Why religion mattered so much**
Under Henry VIII, England broke away from the Catholic Church in Rome, largely because the Pope wouldn't grant Henry a divorce he wanted. Henry made himself head of a new **Church of England** instead. As part of this change, many monasteries — religious communities that had owned huge amounts of land and wealth — were shut down and their land and money taken by the crown, in what's known as the **dissolution of the monasteries**. Religion kept swinging back and forth after Henry: Edward VI's government pushed England further toward Protestantism, Mary I tried to reverse that and restore Catholicism by force, and Elizabeth I eventually settled on a middle-ground Protestant Church of England. This back-and-forth mattered hugely to ordinary Tudor people, since being on the "wrong" side of religion under a particular monarch could be genuinely dangerous.

**5.3 A rich Tudor household**
Wealth made an enormous difference to daily life. A rich Tudor family lived in a large timber-framed house, often with glass windows (a real luxury at the time) and multiple rooms for different purposes. Wealthy people wore clothes made from fine fabrics like silk and velvet, often decorated with lace, and were expected to dress according to strict rules about what each social rank was allowed to wear. Their diet included large amounts of meat, white bread (made from finely sieved flour), imported spices, and sugar — all expensive items that showed off status. Wealthy children were often educated by private tutors at home, and boys from rich families might go on to grammar school or university.

**5.4 A poor Tudor household**
Most people in Tudor England were far poorer than this. A poor family typically lived in a small, simple one- or two-room cottage, often with a thatched roof, a mud floor, and no glass in the windows (just wooden shutters). Clothing was plain, rough wool, reused and repaired rather than replaced. Food was much simpler — coarse brown bread, pottage (a thick vegetable stew, sometimes with small amounts of meat when available), and whatever vegetables a family could grow themselves. Few poor children received any formal schooling at all; instead, children typically began working from a young age, helping with farming, spinning wool, or a trade.

**5.5 The Tudor Poor Law**
As the Tudor population grew and some people lost their land or work, poverty and homelessness became a serious problem, especially in growing towns. The **Poor Law** was the Tudor government's attempt to deal with this: local parishes became responsible for supporting the "deserving poor" — people unable to work through age, illness, or disability — usually through basic food or shelter. However, those seen as capable of work but unwilling to find it, sometimes called "vagrants," were treated very harshly, and could be punished, whipped, or forced into work. This reflects a broader Tudor attitude: poverty caused by circumstances beyond someone's control was treated very differently from poverty seen as a personal failing, even though in reality the line between the two was often far blurrier than Tudor law assumed.

**5.6 The Spanish Armada and exploration**
Tudor England, especially under Elizabeth I, became increasingly involved in exploring and trading across the Atlantic, including early attempts to establish colonies in what Europeans called the "New World." This activity, along with religious conflict and rivalry over trade and territory, led to serious tension with Catholic Spain — at the time one of the most powerful nations in Europe. In 1588, Spain sent a huge fleet of ships, known as the **Spanish Armada**, intending to invade England. The Armada was defeated, helped by a combination of English naval tactics and severe storms that scattered the Spanish ships — a famous English victory that's still widely remembered today.

### Interactions for Zone B
1. **Timeline-order (drag-and-drop):** place the five Tudor monarchs in correct reign order.
2. **Sort-by-household (drag-and-drop):** sort items (foods, clothing, housing features) into "rich household" vs. "poor household" categories.
3. **Spot-the-difference (visual comparison):** compare a rich Tudor home scene and a poor Tudor home scene, identifying differences in the illustration.
4. **Cause-and-effect mini-puzzle:** given a short scenario about the Poor Law or the Armada, select the correct outcome from a short list of options.

---

## 6. AI System Spec (Background Adaptive Engine)

**What it does:**
- Tracks, within the current session only: time taken per interaction, number of incorrect attempts, and whether a hint was requested.
- Based on these signals, adjusts in real time: which interaction type is offered next (e.g., favouring drag-and-drop over cause-and-effect if a student is visibly struggling with multi-step reasoning), difficulty of the next question within that interaction type, and whether a hint is proactively offered before the student asks.

**What it explicitly does not do:**
- No open-ended chat or conversation with the student.
- No persistent memory of a student between sessions (resets when the session ends).
- No visible AI character or persona — entirely invisible to the student.

**Why this matters for school adoption:** removing persistent data storage and open-ended child-AI conversation avoids the most significant GDPR, safeguarding, and procurement objections a school or SENDCO would otherwise raise. This can be revisited once there's real demand and a proper data governance plan.

---

## 7. Suggested Technical Structure (for Claude Code)

- **Frontend:** browser-based, single-page app. A 2D map view (SVG or Canvas-based) showing two zone icons in a "faded" visual state.
- **Zone view:** a simple sequential interaction screen (question/prompt → student input → feedback → next), reused across both zones with different content data.
- **Content data:** structured as JSON per zone (each interaction as an object: type, prompt text, correct answer, distractors, feedback text, associated illustration), so content can be edited or expanded without touching game logic.
- **Adaptive engine:** a lightweight in-session state tracker (no backend/database needed for MVP) adjusting a simple difficulty variable and next-interaction-type choice based on running performance stats.
- **Visual restoration:** each completed interaction swaps a "faded" image layer for a "restored" image layer for that zone segment (can start as simple CSS opacity/color transitions rather than custom art, to keep MVP scope realistic).

---

## 8. What's Still Needed Before Real Testing
1. Original illustrations or at minimum placeholder-but-not-fake visuals for the faded/restored states (art is not content, so this is a separate task from the writing above).
2. A quick read-through of Sections 4 and 5 by your school contact or a subject teacher, to confirm accuracy and appropriate reading level before students see it — I've written this carefully but I'm not a certified UK geography/history teacher, and a second check is worth doing before real classroom use.
3. Confirmation from you on visual style direction (palette, illustration style) so the "faded to vivid" transition has a defined look before Claude Code starts building UI.

---

## 9. Next 1–3 Actions
1. Hand this document to Claude Code as the build spec for the MVP — content, mechanics, and structure are all defined and ready.
2. Decide on visual style direction (Section 8, point 3) so art/UI has a starting point.
3. Once a playable version exists, get it in front of your school contact for first reactions — that's the real test of whether the core loop works, not just whether it builds.
