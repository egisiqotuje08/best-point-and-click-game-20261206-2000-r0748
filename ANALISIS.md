# ANALISIS — Point & Click v2 (r0748)

Competition: best-point-and-click-game-20261206-2000 — 1st prize $20, total paid $100,
50 places (20/11/7/5/3/2x9/1x36), deadline 8 Dec 03:00 WIB, 4 blind rounds.
Judge: z-ai/glm-5.3-flash, pairwise, margin 1–5, both orders. Judge view: one contact
sheet (cover large on top) + source outline, 1,536 tokens. Author model for concepts:
openai-gpt6-astra (Multos :18091). Builder session: this one. Judge model: z-ai/glm-5.3-flash.

Judge criteria (most important first):
1. Complete game shown in screenshots: painted scene + character + 3 usable hotspots +
   dialogue line + inventory strip with 2 objects. Non-playable loses to playable.
2. Fun/depth: story-solved puzzles, NPC who remembers, scene worth re-reading.
3. Feel/polish: instant walk/use, verb cursor naming what answers, no waiting.
4. Look/originality: clear focal point, silhouette-readable characters, own art voice.
5. Structure: one-job files named for what they do.

Rival weakness to beat: the old board leader is one static room. Depth = multi-scene,
a remembering NPC, and two story routes — visible in screenshots 2–4 and in the outline.

## 8 concepts (author: openai-gpt6-astra), scored 1–5 per judge criterion

| # | Concept | C1 Complete | C2 Depth | C3 Feel | C4 Look | C5 Struct | Total |
|---|---------|:-:|:-:|:-:|:-:|:-:|:-:|
| 1 | The Museum of Unsent Things — courier Nera (envelope coat) in an archive of never-sent letters; archivist Odo remembers truth-vs-privacy stance; sealed cabinet opens by restoring a name (4:17 + thread-mended signature) OR by silent witness bell | 5 | 5 | 5 | 5 | 5 | 25 |
| 2 | Paper Moon Laundry — night washer Ivo, moon-print coat; presser Sella remembers shame-vs-history; steam-press vs condensation reveal | 5 | 4 | 5 | 5 | 5 | 24 |
| 3 | Orchard of Echoes — tiny keeper Tavi, forked-branch hat; grandmother Nima remembers preserved memory; wake tree by old rhythm or new rhythm | 5 | 5 | 4 | 5 | 4 | 23 |
| 4 | The Last Snow in the Teacup — seller Miri, stacked-cup hat; weather-maker Jun; seal snowflake vs melt into cloud-seed | 5 | 4 | 4 | 5 | 4 | 22 |
| 5 | Understudy for a Volcano — stagehand Pell, mountain cape; impresario remembers laughs-vs-grief; staged eruption vs quiet farewell | 4 | 5 | 4 | 5 | 4 | 22 |
| 6 | The Mapmaker's Borrowed Face — Sori, folded-map mantle; faceless cartographer Venn; surveyed landmarks vs imperfect memories | 4 | 5 | 4 | 5 | 4 | 22 |
| 7 | Night Bus for the Moon — driver Ada, route-sign halo; passenger Bo remembers schedule-vs-detours; timetable vs constellations | 5 | 4 | 4 | 5 | 4 | 22 |
| 8 | The Glasshouse That Hums — seed keeper Ren, bell hood; gardener Edda; restore growth-song vs teach new song | 5 | 4 | 4 | 5 | 4 | 22 |

## Top 3, polished

1. **Museum of Unsent Things (25)** — clearest cover (giant stopped clock = focal point,
   two silhouettes, cabinet), a real moral choice the NPC remembers, and a key puzzle
   whose two routes use the SAME two items differently, so it can never read as
   combine-everything. Polish added: a paper-crane keepsake choice (give to Odo or keep)
   and first-clue memory (clock-first vs ledger-first) so the ending recap can name
   four remembered facts; Odo physically follows between scenes so memory is visible.
2. **Paper Moon Laundry (24)** — gorgeous moon-sheet focal point, but the press puzzle
   risks reading as one-object-one-machine; memory choice is softer.
3. **Orchard of Echoes (23)** — strong rhythm puzzle, but rhythm input is hard to prove
   in still screenshots; criterion 1 suffers.

## Winner: The Museum of Unsent Things

Hero: **Nera**, night courier — oversized envelope-shaped coat (trapezoid body, flap
triangle on the chest), long satchel strap, red scarf knot: readable at thumbnail size.
NPC: **Odo Vale**, archivist — tall, stooped, white bun, round spectacles, long ink-blue
coat. He wrote the unsent letter himself; the player learns this only on the truth route.

Scenes (3 + ending tableau):
1. **Queue Hall** — giant stopped clock (focal, hands at 4:17), accession ledger desk,
   letter-cabinet alcove, door to conservatory. Odo waits here.
2. **Paper Conservatory** — paper tree with blue thread fruit, drying rack holding a torn
   signature strip, folded paper crane on a sill. Odo follows.
3. **Bell Archive** — sealed letter cabinet, time wheel, silent witness bell, outbound
   chute. Both routes resolve here; ending choice here.

Inventory (3 objects): Brass Minute-Hand (from the stopped clock), Blue Paper-Thread
(from the paper tree), Paper Crane (keepsake choice). Cover shows Minute-Hand + Thread.

Puzzle chain (story-driven, no combine-everything):
1. Talk to Odo → stance choice: "Names belong on the record" vs "Some things deserve
   privacy" (remembered; never locks a route).
2. Read the accession ledger → letter filed at **4:17** (first-clue memory: ledger-first).
   Inspect the stopped clock → take the loose Brass Minute-Hand (clock-first memory).
   Either order works; Odo comments on whichever you did first.
3. Conservatory: take Blue Paper-Thread from the paper tree; inspect the drying rack →
   torn signature + the rule: "The archive accepts a name — or a witness."
   Optional: take the Paper Crane; give it to Odo or keep it (remembered).
4. Bell Archive — KEY PUZZLE, two routes, same two items:
   - **Truth route:** Minute-Hand on the time wheel, set to 4:17 (click wheel to turn;
     wrong times answer in-story), then Thread on the torn signature seam → mended strip
     reads "Odo Vale" → name lock opens. Odo admits he wrote it.
   - **Mercy route:** Thread through the witness bell's mute slot, Minute-Hand as its
     lever → bell moves in silence → cabinet accepts Nera as witness, name stays sealed.
   Trying one route's half-step inside the other answers in-story, never a dead "no".
5. Ending choice at the open cabinet: **Send it** / **Keep it private** / **Reseal it**.
   Odo's reaction combines stance × route × crane × first-clue. Ending recap panel lists
   what Odo remembers, in sentences: stance, route, crane, first clue. 3 endings ×
   route/stance variants.

Feel: click-to-walk (double-click runs), hotspot glow + floating verb label, cursor chip
always names the verb ("Talk to Odo", "Use Blue Thread on Torn Signature"), dialogue
typewriter with click/Space to advance, inventory click-then-use, arrows + Space/Enter,
WebAudio paper/bell/clock ticks, no waiting anywhere.

Look: dusty gouache — archival indigo + amber lamplight, paper architecture (arches,
hanging envelopes), giant clock focal point in scene 1, glass-dome light in scene 2,
bell silhouette in scene 3. Painted on canvas with layered shapes and grain.

Cover shot (screenshot 1, designed first): Queue Hall — Nera center-left mid-stride,
Odo right at the ledger desk, giant 4:17 clock above; three glowing labeled hotspots
("Talk to Odo", "Stopped Clock", "Accession Ledger"); Odo dialogue line in the dialogue
bar; inventory strip with Brass Minute-Hand + Blue Paper-Thread. One frame proves
criterion 1 completely. Screenshots 2–4: conservatory clue moment, bell-archive route
moment, ending recap.

Structure (criterion 5, one job per file):
- game/js/paint-kit.js — canvas painting primitives (grain, glow, paper shapes)
- game/js/scene-queue-hall.js / scene-conservatory.js / scene-bell-archive.js — one painted scene each
- game/js/characters.js — Nera and Odo drawing + walk animation
- game/js/dialogue.js — typewriter dialogue + choice buttons
- game/js/npc-memory.js — Odo's remembered facts + recap sentences
- game/js/puzzles.js — puzzle chain, both routes, in-story failure answers
- game/js/inventory.js — inventory strip, click-then-use, verb cursor chip
- game/js/audio.js — WebAudio ticks, paper, bell, chime
- game/js/main.js — game loop, input routing, shot modes, ending tableau
