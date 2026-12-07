// scene-queue-hall.js — Scene 1, the Queue Hall: a giant stopped clock
// over paper arches, the accession ledger desk, and the sealed letter
// cabinet in its alcove. This is the cover scene.

import { paintVerticalGradient, paintLamplightGlow, paintPaperGrain, paintDustMotes, drawEnvelope, drawFloorBoards } from './paint-kit.js';

export const QUEUE_HALL_HOTSPOTS = [
  { id: 'odo', label: 'Talk to Odo', x: 676, y: 300, rx: 52, ry: 78, walkX: 604 },
  { id: 'clock', label: 'Stopped Clock', x: 480, y: 132, rx: 96, ry: 96, walkX: 480 },
  { id: 'ledger', label: 'Accession Ledger', x: 800, y: 330, rx: 70, ry: 34, walkX: 700 },
  { id: 'cabinetAlcove', label: 'Sealed Letter', x: 128, y: 252, rx: 58, ry: 84, walkX: 210 },
  { id: 'doorConservatory', label: 'Paper Conservatory', x: 910, y: 258, rx: 40, ry: 96, walkX: 856 },
  { id: 'envelopes', label: 'Hanging Envelopes', x: 300, y: 96, rx: 86, ry: 40, walkX: 300 },
];

export function paintQueueHall(ctx, state, tick) {
  paintVerticalGradient(ctx, 0, 0, 960, 400, [[0, '#1b2150'], [0.55, '#2a2f63'], [1, '#3a3568']]);
  // paper arches
  ctx.fillStyle = 'rgba(243,229,195,0.10)';
  for (const ax of [70, 330, 590]) {
    ctx.beginPath();
    ctx.moveTo(ax, 400); ctx.lineTo(ax, 150); ctx.quadraticCurveTo(ax + 110, 40, ax + 220, 150); ctx.lineTo(ax + 220, 400);
    ctx.closePath(); ctx.fill();
  }
  paintLamplightGlow(ctx, 480, 140, 330, 'rgba(255,196,92,0.30)');
  paintLamplightGlow(ctx, 800, 300, 200, 'rgba(255,176,72,0.22)');
  drawHangingEnvelopes(ctx, tick);
  drawGiantStoppedClock(ctx, state.flags.tookHand);
  drawCabinetAlcove(ctx, state.flags.cabinetOpen);
  drawLedgerDesk(ctx);
  drawConservatoryDoor(ctx);
  drawFloorBoards(ctx, 368, 960, '#4a3560', 'rgba(20,14,40,0.5)');
  paintDustMotes(ctx, 960, 400, 11, tick);
  paintPaperGrain(ctx, 960, 400, 7, 0.05);
}

function drawGiantStoppedClock(ctx, handTaken) {
  const cx = 480, cy = 132, r = 92;
  ctx.save();
  ctx.fillStyle = '#f6ead0';
  ctx.strokeStyle = '#b98a2e'; ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = '#5e4512'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r - 10, 0, Math.PI * 2); ctx.stroke();
  // hour ticks
  ctx.fillStyle = '#3a2c10';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save(); ctx.translate(cx + Math.sin(a) * (r - 22), cy - Math.cos(a) * (r - 22));
    ctx.fillRect(-2.4, -7, 4.8, 14); ctx.restore();
  }
  // hour hand at 4, minute hand at 17 minutes (unless taken)
  const hourA = ((4 + 17 / 60) / 12) * Math.PI * 2;
  ctx.strokeStyle = '#2a1e08'; ctx.lineCap = 'round'; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(hourA) * 46, cy - Math.cos(hourA) * 46); ctx.stroke();
  const minA = (17 / 60) * Math.PI * 2;
  if (!handTaken) {
    ctx.strokeStyle = '#a8741a'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(minA) * 68, cy - Math.cos(minA) * 68); ctx.stroke();
  } else {
    // ghost outline where the taken minute-hand used to point
    ctx.strokeStyle = 'rgba(168,116,26,0.45)'; ctx.lineWidth = 4; ctx.setLineDash([6, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(minA) * 68, cy - Math.cos(minA) * 68); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = '#b98a2e';
  ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5e4512';
  ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('4:17', cx, cy + 56);
  ctx.restore();
}

function drawCabinetAlcove(ctx, cabinetOpen) {
  ctx.save();
  ctx.fillStyle = '#141838';
  ctx.fillRect(62, 158, 132, 210);
  ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 4; ctx.strokeRect(62, 158, 132, 210);
  ctx.fillStyle = '#232c52'; ctx.fillRect(76, 174, 104, 178);
  drawEnvelope(ctx, 92, 232, 72, 48, '#f3e5c3', '#e8cf9e');
  ctx.fillStyle = '#a83226';
  ctx.beginPath(); ctx.arc(128, 258, 9, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffeec2';
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(cabinetOpen ? 'OPEN' : 'SEALED', 128, 198);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('never sent', 128, 214);
  // glass shine
  ctx.fillStyle = 'rgba(190,220,255,0.14)';
  ctx.beginPath(); ctx.moveTo(80, 352); ctx.lineTo(128, 174); ctx.lineTo(156, 174); ctx.lineTo(108, 352); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawLedgerDesk(ctx) {
  ctx.save();
  ctx.fillStyle = '#5e3c1e'; ctx.fillRect(716, 322, 168, 46);
  ctx.fillStyle = '#7a4e26'; ctx.fillRect(708, 312, 184, 14);
  // open ledger
  ctx.fillStyle = '#f6ead0';
  ctx.beginPath(); ctx.moveTo(748, 314); ctx.lineTo(798, 306); ctx.lineTo(798, 326); ctx.lineTo(748, 332); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(798, 306); ctx.lineTo(848, 314); ctx.lineTo(848, 332); ctx.lineTo(798, 326); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a7a52'; ctx.lineWidth = 1.6;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath(); ctx.moveTo(756, 316 + i * 5); ctx.lineTo(790, 312 + i * 5); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(806, 312 + i * 5); ctx.lineTo(840, 316 + i * 5); ctx.stroke();
  }
  // desk lamp
  ctx.strokeStyle = '#2a2a33'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(872, 312); ctx.lineTo(862, 272); ctx.stroke();
  ctx.fillStyle = '#ffb84d';
  ctx.beginPath(); ctx.moveTo(844, 272); ctx.lineTo(880, 272); ctx.lineTo(872, 254); ctx.lineTo(852, 254); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawConservatoryDoor(ctx) {
  ctx.save();
  ctx.fillStyle = '#173d33'; ctx.fillRect(876, 162, 68, 206);
  ctx.strokeStyle = '#7fd4ae'; ctx.lineWidth = 3; ctx.strokeRect(876, 162, 68, 206);
  ctx.fillStyle = 'rgba(160,255,205,0.20)'; ctx.fillRect(886, 178, 48, 120);
  ctx.fillStyle = '#dffce9'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('PAPER', 910, 318); ctx.fillText('GARDEN', 910, 332);
  ctx.fillStyle = '#c9a44e'; ctx.beginPath(); ctx.arc(892, 272, 5, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function drawHangingEnvelopes(ctx, tick) {
  ctx.save();
  ctx.strokeStyle = 'rgba(220,210,180,0.5)'; ctx.lineWidth = 1.6;
  const spots = [[238, 58], [292, 84], [348, 54], [640, 66], [694, 92]];
  spots.forEach(([x, y], i) => {
    const sway = Math.sin(tick * 0.0012 + i * 2.1) * 3;
    ctx.beginPath(); ctx.moveTo(x + 20, 0); ctx.lineTo(x + 20 + sway, y); ctx.stroke();
    drawEnvelope(ctx, x + sway, y, 40, 27, i % 2 ? '#e9dcc0' : '#f6ead0', '#dcc491');
  });
  ctx.restore();
}
