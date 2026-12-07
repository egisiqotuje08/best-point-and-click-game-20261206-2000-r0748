# BUILD — The Museum of Unsent Things (r0748, Submit ke-3 candidate)

Competition: best-point-and-click-game-20261206-2000 (1st $20, total paid $100,
50 places). Judge: z-ai/glm-5.3-flash, pairwise. Concept author model:
openai-gpt6-astra (Multos :18091) — 8 concepts in ANALISIS.md, winner built here.
Kit anchor: makefun anchor eb0de18730071b05b1f2af59b6ce0fef61a9de9d round 34601406.

## What was built

Three painted scenes (Queue Hall with a giant stopped 4:17 clock, Paper
Conservatory with a thread-bearing paper tree, Bell Archive with the sealed
cabinet and silent witness bell), silhouette-readable courier Nera and
archivist Odo, click-to-walk with double-click run, verb cursor chip naming
every hotspot, typewriter dialogue with choices, click-then-use inventory
(Brass Minute-Hand, Blue Paper-Thread, Paper Crane), WebAudio sound, keyboard
arrows + Space/Enter + 1–3.

Story depth: a stance choice Odo remembers (truth vs privacy), first-clue
memory (clock-first vs ledger-first), a paper-crane gift choice, and a key
puzzle with two story routes using the same two objects — mend the torn
signature + set the time wheel to 4:17 (name route), or loop the thread
through the witness bell's mute slot + brass lever (witness route). Routes
can be switched by unpicking the thread. Three endings (Sent / One Reader /
Resealed) with a recap panel naming what Odo remembers. Seven in-story
failure answers; no combine-everything dead ends.

## Verification (7 Dec 2026, WIB)

- `node test-chain.mjs`: 54 passed, 0 failed — both routes end-to-end, route
  switching, all three endings, memory branches, failure answers, verb labels.
- Headless Chromium (Playwright chromium-1255) renders of `?shot=cover`,
  `?shot=conservatory`, `?shot=bell`, `?shot=end`: no JS errors; status line
  updates per scene. Screenshots visually inspected and revised twice for
  glance readability (label placement/clamping, ending recap spacing).
- `MAKEFUN_OUTPUT_DIR=out node main.ts`: dossier.json builds clean
  (13 source files, 83,397 bytes; 4 screenshots ≤ 256 KiB each).
- Cover frame check: painted scene + Nera and Odo + six labeled glowing
  hotspots + Odo dialogue line + inventory strip with two objects — all in
  screenshot 1.

## Revision r2 — cover frame vs the strongest rival (7 Dec, ~09:30 WIB)

Compared the cover against the harvested board leader (@adnyana's clockmaker
room: big faced characters, dense props, exactly three verb labels, avatar
dialogue, POCKETS inventory). Revised so the cover frame alone carries
criterion 1: characters scaled up with readable faces (Nera's eye/smile/
amber shoes, Odo's spectacles/beard), Queue Hall densified (pigeonhole wall,
archive shelves, envelope garland, lanterns, parcels, rug), exactly three
verb labels per screenshot (Talk to Odo / Read Accession Ledger / Look at
Sealed Letter) with all hotspots still glowing, speaker medallion in the
dialogue bar, POCKETS strip with larger icons and a "4:17 — the held
minute" flavour clock, compact title/objective panel. Re-verified: 54/54
chain test, dossier rebuilds clean (13 files, 90,765 bytes), screenshots
re-inspected side-by-side with the rival at judge cover size (768×432).
Theme stays non-lighthouse (the field is saturated with lighthouse entries),
keeping the criterion-4 originality edge.

## Files

game/index.html, game/style.css, game/js/{paint-kit, characters,
scene-queue-hall, scene-conservatory, scene-bell-archive, dialogue,
npc-memory, puzzles, inventory, audio, main}.js — one job per file.
main.ts / serve.ts / vendor/makefun-game.ts from the competition kit.
shots.json drives the four deterministic screenshots in screenshots/.
