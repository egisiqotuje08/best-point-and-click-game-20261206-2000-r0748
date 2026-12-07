// main.js — game loop and input routing for The Museum of Unsent
// Things: click-to-walk (double-click runs), hotspot triggering,
// dialogue and inventory wiring, scene changes, the ending tableau,
// and the deterministic ?shot= poses the screenshots are taken from.

import { createGameState, interact, useItemOn, choose, verbFor, ITEM_NAMES } from './puzzles.js';
import { endingRecapLines, odoEndingLine, endingTitle } from './npc-memory.js';
import { paintQueueHall, QUEUE_HALL_HOTSPOTS } from './scene-queue-hall.js';
import { paintConservatory, CONSERVATORY_HOTSPOTS } from './scene-conservatory.js';
import { paintBellArchive, BELL_ARCHIVE_HOTSPOTS } from './scene-bell-archive.js';
import { drawNera, drawOdo } from './characters.js';
import { DialogueBar } from './dialogue.js';
import { drawInventoryStrip, drawCursorChip, inventorySlotAt } from './inventory.js';
import { drawHotspotGlow, drawLabelPill, drawEnvelope } from './paint-kit.js';
import { ArchiveAudio } from './audio.js';

const W = 960, H = 540, GROUND_Y = 392;
const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');
const audio = new ArchiveAudio();
const dialogue = new DialogueBar();

let state = createGameState();
let player = { x: 330, targetX: 330, phase: 0, facing: 1, speed: 230, pending: null };
let mouse = null;
let hoveredHotspot = null;
let hoveredItem = null;
let lastClickAt = 0;
let lastTime = performance.now();
let stepSoundAt = 0;

const params = new URLSearchParams(location.search);
const shotMode = params.get('shot');
const shotTick = 2400;

const SCENES = {
  hall: { paint: paintQueueHall, hotspots: QUEUE_HALL_HOTSPOTS, odoX: 676, name: 'Queue Hall' },
  conservatory: { paint: paintConservatory, hotspots: CONSERVATORY_HOTSPOTS, odoX: 238, name: 'Paper Conservatory' },
  archive: { paint: paintBellArchive, hotspots: BELL_ARCHIVE_HOTSPOTS, odoX: 150, name: 'Bell Archive' },
};

function currentHotspots() {
  return SCENES[state.scene].hotspots.filter(h => {
    if (h.id === 'paperCrane' && state.flags.craneTaken) return false;
    return true;
  });
}

function hotspotAt(x, y) {
  for (const h of currentHotspots()) {
    const dx = (x - h.x) / h.rx, dy = (y - h.y) / h.ry;
    if (dx * dx + dy * dy <= 1) return h;
  }
  return null;
}

function applyEffects(effects) {
  if (!effects) return;
  if (effects.sound) audio.play(effects.sound);
  if (effects.goto) {
    player.x = effects.goto === 'hall' ? 820 : 120;
    player.targetX = player.x; player.pending = null;
  }
  const finish = () => {
    if (state.ended) showEndingDialogue();
  };
  if (effects.choice) {
    dialogue.start(effects.say, effects.choice, (optionId) => {
      const next = choose(state, effects.choice.id, optionId);
      applyEffects(next);
      finish();
    });
  } else if (effects.say && effects.say.length) {
    dialogue.start(effects.say, null, null);
    const watcher = setInterval(() => {
      if (!dialogue.active) { clearInterval(watcher); finish(); }
    }, 120);
  } else finish();
  updateStatus();
}

function showEndingDialogue() {
  dialogue.start([{ who: 'Odo', text: odoEndingLine(state.memory) }], null, null);
}

function triggerHotspot(hotspot) {
  if (state.ended) return;
  if (state.selected) {
    const item = state.selected;
    const effects = useItemOn(state, item, hotspot.id);
    if (state.inv.includes(item)) state.selected = item; // failed use keeps the hold
    applyEffects(effects);
  } else {
    applyEffects(interact(state, hotspot.id));
  }
}

function walkToHotspot(hotspot, run) {
  const near = Math.abs(player.x - hotspot.walkX) < 56;
  if (near) { triggerHotspot(hotspot); return; }
  player.targetX = hotspot.walkX;
  player.speed = run ? 470 : 230;
  player.pending = hotspot;
}

function objectiveText() {
  const f = state.flags;
  if (state.ended) return 'The letter’s fate is decided. Press R to play again.';
  if (!f.metOdo) return 'Talk to Odo, the archivist.';
  if (!f.tookHand && !f.readLedger) return 'Find the filing time and a way to turn it: the ledger, the stopped clock.';
  if (!f.tookHand) return 'The stopped clock keeps a loose brass hand. Take it.';
  if (!f.readLedger) return 'Read the accession ledger for the filing time.';
  if (!f.sawTear) return 'Read the torn signature in the Paper Conservatory.';
  if (!f.tookThread && !f.threadOnSeam && !f.threadOnBell) return 'Take blue thread from the paper tree.';
  if (!f.cabinetOpen) return 'Open the cabinet: mend the name + set 4:17 — or loop the thread and move the silent bell.';
  return 'Decide the letter’s fate at the open cabinet.';
}

function updateStatus() {
  if (statusEl) statusEl.textContent = `${SCENES[state.scene].name}. ${objectiveText()} Inventory: ${state.inv.map(i => ITEM_NAMES[i]).join(', ') || 'empty'}.`;
}

function updatePlayer(dtMs) {
  const dx = player.targetX - player.x;
  if (Math.abs(dx) > 3) {
    const step = Math.sign(dx) * player.speed * (dtMs / 1000);
    player.x += Math.abs(step) > Math.abs(dx) ? dx : step;
    player.facing = dx > 0 ? 1 : -1;
    player.phase += dtMs * 0.011 * (player.speed > 300 ? 1.5 : 1);
    if (performance.now() - stepSoundAt > 260) { audio.play('step'); stepSoundAt = performance.now(); }
  } else if (player.pending) {
    const hotspot = player.pending;
    player.pending = null;
    triggerHotspot(hotspot);
  }
  player.x = Math.max(40, Math.min(920, player.x));
}

function drawEndingTableau(tick) {
  ctx.save();
  ctx.fillStyle = 'rgba(10,10,28,0.55)';
  ctx.fillRect(0, 0, W, 404);
  const x = 208, y = 32, w = 544, h = 334;
  ctx.fillStyle = '#f6ead0';
  ctx.strokeStyle = '#b98a2e'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 12); ctx.fill(); ctx.stroke();
  drawEnvelope(ctx, x + w / 2 - 30, y + 18, 60, 38, '#fff6e0', '#e8cf9e');
  ctx.fillStyle = '#a83226';
  ctx.beginPath(); ctx.arc(x + w / 2, y + 38, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a2c10'; ctx.textAlign = 'center';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText(endingTitle(state.memory), x + w / 2, y + 92);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#7a5a16';
  ctx.fillText('— WHAT ODO REMEMBERS —', x + w / 2, y + 118);
  ctx.fillStyle = '#2c2414';
  ctx.font = '15px Georgia, serif';
  const lines = endingRecapLines(state.memory);
  let lineY = y + 142;
  for (const line of lines) {
    lineY += wrapCentered(ctx, line, x + w / 2, lineY, w - 64) + 9;
  }
  ctx.fillStyle = '#7a5a16';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('Press R to play again — try the other road', x + w / 2, y + h - 16);
  ctx.restore();
}

function wrapCentered(c, text, cx, y, maxWidth) {
  const words = text.split(' ');
  let line = '', dy = 0;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (c.measureText(test).width > maxWidth && line) {
      c.fillText(line, cx, y + dy); dy += 20; line = word;
    } else line = test;
  }
  if (line) { c.fillText(line, cx, y + dy); dy += 20; }
  return dy;
}

function draw(tick) {
  const scene = SCENES[state.scene];
  scene.paint(ctx, state, tick);
  // hotspot glows + labels (hidden once the ending tableau is up)
  const hotspots = state.ended ? [] : currentHotspots();
  for (const h of hotspots) {
    const active = hoveredHotspot && hoveredHotspot.id === h.id;
    drawHotspotGlow(ctx, h.x, h.y, h.rx, h.ry, tick, active);
  }
  drawOdo(ctx, scene.odoX, GROUND_Y, tick, state.scene === 'hall');
  const walking = Math.abs(player.targetX - player.x) > 3;
  drawNera(ctx, player.x, GROUND_Y, walking ? player.phase : 0.4, player.facing, tick, 1.6, state.selected === 'thread');
  for (const h of hotspots) {
    const active = hoveredHotspot && hoveredHotspot.id === h.id;
    const near = Math.abs(player.x - h.walkX) < 120;
    const shotLabeled = shotMode && SHOT_LABELS[shotMode] && SHOT_LABELS[shotMode].includes(h.id);
    if (shotLabeled || (!shotMode && (active || near))) {
      const aboveY = h.y - h.ry - 34;
      let labelY = aboveY < 72 ? h.y + h.ry + 10 : aboveY;
      let labelX = h.x;
      // Odo's pill sits beside his shoulder, never over his face
      if (h.id === 'odo') { labelX = h.x - 100; labelY = h.y - 40; }
      // shot labels always show the base verb; the cover's third verb is
      // the live cursor chip at the sealed letter (drawn below)
      const labelState = shotMode ? { ...state, selected: null } : state;
      drawLabelPill(ctx, labelX, labelY, verbFor(labelState, h.id), active || (shotMode && h.id === shotHighlight()));
    }
  }
  if (shotMode === 'cover' && !state.ended) {
    // verb-cursor proof in frame: thread selected, chip on the letter
    const alcove = hotspots.find(h => h.id === 'cabinetAlcove');
    if (alcove) {
      drawCursorChip(ctx, { x: alcove.x + 52, y: alcove.y + 58 }, verbFor(state, 'cabinetAlcove'));
      ctx.save();
      ctx.fillStyle = '#fff6e0'; ctx.strokeStyle = '#2a1500'; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(alcove.x + 52, alcove.y + 58);
      ctx.lineTo(alcove.x + 52, alcove.y + 76);
      ctx.lineTo(alcove.x + 59, alcove.y + 70);
      ctx.lineTo(alcove.x + 63, alcove.y + 78);
      ctx.lineTo(alcove.x + 67, alcove.y + 76);
      ctx.lineTo(alcove.x + 63, alcove.y + 68);
      ctx.lineTo(alcove.x + 70, alcove.y + 68);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }
  // title + objective + progress checklist (one ticked item proves the
  // story has already moved before this frame)
  ctx.save();
  ctx.fillStyle = 'rgba(12,14,38,0.86)';
  ctx.beginPath(); ctx.roundRect(12, 8, 448, state.ended ? 46 : 66, 8); ctx.fill();
  ctx.fillStyle = '#ffd98a'; ctx.font = 'bold 16px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText('THE MUSEUM OF UNSENT THINGS', 22, 12);
  ctx.fillStyle = '#f6ead0'; ctx.font = '12px Georgia, serif';
  ctx.fillText(`${scene.name} — ${objectiveText()}`, 22, 32, 428);
  if (!state.ended) {
    const f = state.flags;
    ctx.font = 'bold 12.5px Georgia, serif';
    let cx = 22;
    const check = (done, label) => {
      ctx.fillStyle = done ? '#7fd4ae' : 'rgba(246,234,208,0.55)';
      const text = `${done ? '☑' : '☐'} ${label}`;
      ctx.fillText(text, cx, 50);
      cx += ctx.measureText(text).width + 16;
    };
    check(f.readLedger, 'Filed 4:17');
    check(f.sawTear, 'Torn signature read');
    check(f.cabinetOpen, 'Cabinet: a name — or a witness');
  }
  ctx.restore();
  if (state.ended) drawEndingTableau(tick);
  dialogue.draw(ctx);
  drawInventoryStrip(ctx, state, hoveredItem);
  if (!shotMode && mouse && mouse.y < 482) {
    const verb = hoveredHotspot ? verbFor(state, hoveredHotspot.id)
      : state.selected ? `Use ${ITEM_NAMES[state.selected]} on…`
      : 'Walk';
    drawCursorChip(ctx, mouse, verb);
  }
}

function shotHighlight() {
  return { cover: 'odo', conservatory: 'dryingRack', bell: 'witnessBell', end: 'cabinet' }[shotMode] || null;
}

// Exactly three verb texts per screenshot — the cover frame stays clean
// and readable when shrunk, while every hotspot still glows as usable.
// On the cover the third verb text is the cursor chip at the sealed
// letter ("Use Blue Paper-Thread on Sealed Letter"), not a pill.
const SHOT_LABELS = {
  cover: ['odo', 'ledger'],
  conservatory: ['dryingRack', 'paperTree', 'odo'],
  bell: ['witnessBell', 'cabinet', 'timeWheel'],
  end: [],
};

function frame(now) {
  const dt = Math.min(50, now - lastTime);
  lastTime = now;
  if (!shotMode) {
    updatePlayer(dt);
    dialogue.update(dt);
  }
  draw(shotMode ? shotTick : now);
  requestAnimationFrame(frame);
}

function canvasPos(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (W / rect.width),
    y: (event.clientY - rect.top) * (H / rect.height),
  };
}

canvas.addEventListener('mousemove', (event) => {
  mouse = canvasPos(event);
  hoveredHotspot = mouse.y < 482 ? hotspotAt(mouse.x, mouse.y) : null;
  hoveredItem = inventorySlotAt(state, mouse.x, mouse.y);
  canvas.style.cursor = hoveredHotspot || hoveredItem ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  audio.ensure();
  const pos = canvasPos(event);
  const now = performance.now();
  const run = now - lastClickAt < 320;
  lastClickAt = now;
  if (dialogue.awaitingChoice && dialogue.clickChoice(pos.x, pos.y)) return;
  if (dialogue.active) { dialogue.advance(); return; }
  if (state.ended) return;
  const item = inventorySlotAt(state, pos.x, pos.y);
  if (item) {
    state.selected = state.selected === item ? null : item;
    audio.play('paper');
    return;
  }
  if (pos.y >= 482) return;
  const hotspot = hotspotAt(pos.x, pos.y);
  if (hotspot) { walkToHotspot(hotspot, run); return; }
  player.targetX = Math.max(40, Math.min(920, pos.x));
  player.speed = run ? 470 : 230;
  player.pending = null;
});

window.addEventListener('keydown', (event) => {
  audio.ensure();
  if (event.key === 'r' || event.key === 'R') {
    if (state.ended) { state = createGameState(); player = { x: 330, targetX: 330, phase: 0, facing: 1, speed: 230, pending: null }; dialogue.active = false; updateStatus(); }
    return;
  }
  if (event.key === 'Escape') { state.selected = null; return; }
  if (['1', '2', '3'].includes(event.key)) {
    const item = state.inv[Number(event.key) - 1];
    if (item) state.selected = state.selected === item ? null : item;
    return;
  }
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    if (dialogue.active) return;
    const dir = event.key === 'ArrowLeft' ? -1 : 1;
    player.targetX = Math.max(40, Math.min(920, player.x + dir * 120));
    player.speed = event.shiftKey ? 470 : 230;
    player.pending = null;
    event.preventDefault();
    return;
  }
  if (event.key === ' ' || event.key === 'Enter') {
    event.preventDefault();
    if (dialogue.awaitingChoice) {
      const first = dialogue.choiceRects[0];
      if (first) dialogue.clickChoice(first.x + 4, first.y + 4);
      return;
    }
    if (dialogue.active) { dialogue.advance(); return; }
    if (state.ended) return;
    let best = null, bestDist = 180;
    for (const h of currentHotspots()) {
      const d = Math.abs(player.x - h.walkX);
      if (d < bestDist) { bestDist = d; best = h; }
    }
    if (best) triggerHotspot(best);
  }
});

// --- deterministic screenshot poses (?shot=cover|conservatory|bell|end) ---
function applyShotPreset() {
  if (!shotMode) return;
  const f = state.flags, m = state.memory;
  if (shotMode === 'cover') {
    f.metOdo = true; m.stance = 'privacy'; m.firstClue = 'ledger'; m.talkedTwice = true;
    f.readLedger = true; f.tookHand = true; f.tookThread = true; f.sawTear = true;
    state.inv = ['hand', 'thread'];
    state.selected = 'thread';
    player.x = 378; player.targetX = 378; player.phase = 0.4; player.facing = 1;
    dialogue.start([{ who: 'Odo', text: 'You came back with the blue thread, Nera — you read the torn signature. A name, or a witness: the cabinet is still waiting.' }], null, null);
    dialogue.showFullLine();
  } else if (shotMode === 'conservatory') {
    state.scene = 'conservatory';
    f.metOdo = true; m.stance = 'truth'; f.readLedger = true; f.tookHand = true; f.sawTear = true;
    state.inv = ['hand'];
    player.x = 648; player.targetX = 752; player.phase = 0.9; player.facing = 1;
    dialogue.start([{ who: 'Nera', text: 'A torn signature, and the archive’s rule: “The archive accepts a name — or a witness.”' }], null, null);
    dialogue.showFullLine();
  } else if (shotMode === 'bell') {
    state.scene = 'archive';
    f.metOdo = true; m.stance = 'privacy'; f.readLedger = true; f.tookHand = true; f.tookThread = true; f.sawTear = true;
    f.threadOnBell = true; f.handAsLever = true; f.bellMoved = true; f.craneTaken = true;
    state.inv = ['crane'];
    player.x = 628; player.targetX = 742; player.phase = 0.7; player.facing = 1;
    dialogue.start([{ who: 'Odo', text: 'There. Witnessed. Try the cabinet now, Nera — it knows your name, even if it never learns mine.' }], null, null);
    dialogue.showFullLine();
  } else if (shotMode === 'end') {
    state.scene = 'archive';
    f.metOdo = true; m.stance = 'privacy'; m.firstClue = 'ledger'; m.route = 'witness'; m.crane = 'given'; m.talkedTwice = true;
    f.readLedger = true; f.tookHand = true; f.tookThread = true; f.sawTear = true;
    f.threadOnBell = true; f.handAsLever = true; f.bellMoved = true; f.cabinetOpen = true;
    f.ending = 'sent'; m.ending = 'sent'; state.ended = true;
    state.inv = [];
    player.x = 818; player.targetX = 818; player.phase = 0.4; player.facing = -1;
    dialogue.start([{ who: 'Odo', text: odoEndingLine(m) }], null, null);
    dialogue.showFullLine();
  }
  updateStatus();
}

applyShotPreset();
updateStatus();
window.__museum = { get state() { return state; }, interact, useItemOn, choose, verbFor, dialogue };
requestAnimationFrame(frame);
