# The Museum of Unsent Things

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/egisiqotuje08/best-point-and-click-game-20261206-2000-r0748/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/egisiqotuje08/best-point-and-click-game-20261206-2000-r0748/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete point-and-click adventure in the browser. You are **Nera**, night courier
to the Museum of Unsent Things — an archive of letters nobody could bring themselves
to send. One letter has waited forty years behind two locks. Its archivist, **Odo**,
remembers everything you do.

## How to play

- **Click** the ground to walk; **double-click** to run. Click a glowing hotspot to
  talk, take, read or try.
- The cursor chip always names what will answer back ("Talk to Odo",
  "Mend Torn Signature with Blue Thread").
- **Click an inventory object**, then click a hotspot to use it.
- Keyboard: arrow keys walk, Space/Enter talks and advances dialogue, 1–3 hold
  inventory objects, R restarts after an ending.

## The story puzzles

1. Talk to Odo and take a side: **names belong on the record**, or **some things
   deserve privacy**. He remembers. It never locks a road — it changes how he speaks.
2. Find the filing time and a way to turn it: read the **accession ledger** (4:17)
   and take the **brass minute-hand** from the stopped clock. Whichever you find
   first, Odo notices.
3. In the Paper Conservatory, read the **torn signature** on the drying rack. The
   archive's rule: *a name, or a witness.* Take **blue paper-thread** from the paper
   tree — and maybe the paper crane on the sill.
4. The letter cabinet in the Bell Archive opens **two ways**, with the same two objects:
   - **Restore the name:** mend the torn signature with blue thread (it reads
     *ODO VALE*), fit the brass hand on the time wheel, set **4:17**.
   - **Stand witness:** loop the thread through the silent bell's mute slot, use the
     brass hand as its lever, and move the bell without a sound.
   Wrong pairings answer in-story, never with a dead end — and you can unpick the
   thread and change roads.
5. Decide the letter's fate: **send it**, **keep it private**, or **reseal it**.
   Odo's reaction combines your stance, your road, the crane, and your first clue —
   and the ending recap says what he remembers, in sentences.

## Run it

Static files, no build step, no network requests:

```
node serve.ts   # then open http://localhost:8080
```

Screenshots are deterministic renders of the game itself (`?shot=cover`,
`?shot=conservatory`, `?shot=bell`, `?shot=end`). The puzzle chain is verified
headlessly by `node test-chain.mjs` (both routes, three endings, memory branches).

## Structure

One job per file under `game/js/`: `paint-kit.js` (painting primitives),
`scene-queue-hall.js` / `scene-conservatory.js` / `scene-bell-archive.js` (one
painted scene each), `characters.js` (Nera and Odo), `dialogue.js` (typewriter
dialogue + choices), `npc-memory.js` (what Odo remembers), `puzzles.js` (the
story puzzle chain), `inventory.js` (inventory strip + verb cursor), `audio.js`
(WebAudio sound), `main.js` (loop, input, screenshot poses).

MIT licensed. An original game: its own story, art, names and sounds.
