// scene-queue-hall.js — Scene 1, the Queue Hall: a giant stopped clock
// over paper arches, the accession ledger desk, and the sealed letter
// cabinet in its alcove. This is the cover scene.

import { paintVerticalGradient, paintLamplightGlow, paintPaperGrain, paintDustMotes, drawEnvelope, drawFloorBoards } from './paint-kit.js';
import { drawPaperMoth } from './characters.js';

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
  paintLamplightGlow(ctx, 480, 140, 360, 'rgba(255,196,92,0.42)');
  paintLamplightGlow(ctx, 800, 300, 220, 'rgba(255,176,72,0.34)');
  paintLamplightGlow(ctx, 250, 110, 190, 'rgba(255,196,92,0.26)');
  paintLamplightGlow(ctx, 128, 260, 150, 'rgba(255,186,84,0.24)');
  drawEnvelopeGarland(ctx, tick);
  drawPigeonholeWall(ctx);
  drawArchiveShelves(ctx);
  drawArchiveLadder(ctx);
  drawHangingEnvelopes(ctx, tick);
  drawHangingParcels(ctx, tick);
  drawGiantStoppedClock(ctx, state.flags.tookHand);
  drawCabinetAlcove(ctx, state.flags.cabinetOpen);
  drawLedgerDesk(ctx);
  drawConservatoryDoor(ctx);
  drawParcelStack(ctx);
  drawLetterBundles(ctx);
  drawHallLantern(ctx, 614, 88);
  drawHallLantern(ctx, 306, 120);
  drawFloorBoards(ctx, 368, 960, '#5a3a52', 'rgba(24,12,34,0.5)');
  drawWarmFloorPools(ctx);
  drawHallRug(ctx);
  drawPaperMoth(ctx, 232, 196, tick);
  paintDustMotes(ctx, 960, 400, 11, tick);
  paintPaperGrain(ctx, 960, 400, 7, 0.05);
}

function drawGiantStoppedClock(ctx, handTaken) {
  const cx = 480, cy = 136, r = 99;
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
    ctx.strokeStyle = 'rgba(190,130,30,0.8)'; ctx.lineWidth = 5; ctx.setLineDash([7, 4]);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(minA) * 68, cy - Math.cos(minA) * 68); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = '#b98a2e';
  ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#5e4512';
  ctx.font = 'bold 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('4:17', cx, cy + 62);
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

function drawEnvelopeGarland(ctx, tick) {
  ctx.save();
  ctx.strokeStyle = 'rgba(240,225,190,0.65)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, 26); ctx.quadraticCurveTo(480, 74, 960, 22); ctx.stroke();
  const colors = ['#c93b2e', '#ffb84d', '#7fd4ae', '#4d7dd1', '#e8cf9e'];
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = t * 960;
    const y = 26 + Math.sin(t * Math.PI) * 26 + (1 - t) * 0;
    const sway = Math.sin(tick * 0.0013 + i * 1.8) * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(x - 13, y + sway); ctx.lineTo(x + 13, y + sway); ctx.lineTo(x, y + 24 + sway);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function drawPigeonholeWall(ctx) {
  ctx.save();
  ctx.fillStyle = '#3a2c14'; ctx.fillRect(36, 56, 196, 88);
  ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 3; ctx.strokeRect(36, 56, 196, 88);
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 5; c++) {
      const x = 44 + c * 38, y = 64 + r * 28;
      ctx.fillStyle = '#241a0c'; ctx.fillRect(x, y, 30, 20);
      if ((r * 5 + c) % 3 !== 2) drawEnvelope(ctx, x + 3, y + 4, 24, 13, '#f3e5c3', '#e8cf9e');
    }
  }
  ctx.restore();
}

function drawArchiveShelves(ctx) {
  ctx.save();
  ctx.fillStyle = '#5e3c1e';
  ctx.fillRect(700, 128, 196, 8); ctx.fillRect(700, 178, 196, 8);
  const jars = [[712, '#7fd4ae'], [740, '#ffb84d'], [768, '#4d7dd1']];
  for (const [x, color] of jars) {
    ctx.fillStyle = color; ctx.globalAlpha = 0.75;
    ctx.fillRect(x, 104, 20, 24); ctx.globalAlpha = 1;
    ctx.fillStyle = '#3a2c14'; ctx.fillRect(x + 3, 98, 14, 6);
  }
  const books = ['#a83226', '#2a6b52', '#c9a44e', '#4d7dd1', '#7a2e22'];
  books.forEach((color, i) => {
    ctx.fillStyle = color; ctx.fillRect(806 + i * 16, 102, 12, 26);
  });
  books.forEach((color, i) => {
    ctx.fillStyle = color; ctx.fillRect(716 + i * 15, 152, 11, 26);
  });
  drawEnvelope(ctx, 806, 150, 40, 26, '#f6ead0', '#dcc491');
  drawEnvelope(ctx, 850, 152, 34, 22, '#e9dcc0', '#dcc491');
  ctx.restore();
}

function drawParcelStack(ctx) {
  ctx.save();
  ctx.fillStyle = '#8a5f2e'; ctx.fillRect(228, 330, 54, 38);
  ctx.fillStyle = '#a8743a'; ctx.fillRect(240, 300, 42, 32);
  ctx.strokeStyle = '#5e3c12'; ctx.lineWidth = 2;
  ctx.strokeRect(228, 330, 54, 38); ctx.strokeRect(240, 300, 42, 32);
  ctx.beginPath(); ctx.moveTo(255, 330); ctx.lineTo(255, 368); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(240, 316); ctx.lineTo(282, 316); ctx.stroke();
  ctx.fillStyle = '#f3e5c3'; ctx.fillRect(246, 338, 18, 11);
  ctx.restore();
}

function drawHallLantern(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#6e4c0e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = '#ffb84d'; ctx.fillRect(x - 13, y, 26, 34);
  ctx.strokeStyle = '#7a3c00'; ctx.lineWidth = 2; ctx.strokeRect(x - 13, y, 26, 34);
  ctx.fillStyle = '#fff3cf'; ctx.fillRect(x - 7, y + 8, 14, 18);
  ctx.restore();
  paintLamplightGlow(ctx, x, y + 17, 120, 'rgba(255,196,92,0.20)');
}

function drawHallRug(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(168,50,38,0.5)';
  ctx.beginPath(); ctx.ellipse(480, 386, 230, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,205,110,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(480, 386, 205, 11, 0, 0, Math.PI * 2); ctx.stroke();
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

function drawLetterBundles(ctx) {
  ctx.save();
  const bundle = (x, y, w) => {
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 ? '#e9dcc0' : '#f6ead0';
      ctx.fillRect(x + (i % 2) * 3, y - i * 7, w, 8);
      ctx.strokeStyle = 'rgba(30,24,60,0.45)'; ctx.lineWidth = 1.4;
      ctx.strokeRect(x + (i % 2) * 3, y - i * 7, w, 8);
    }
    ctx.strokeStyle = '#a83226'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + w / 2, y - 26); ctx.lineTo(x + w / 2, y + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x, y - 9); ctx.lineTo(x + w + 3, y - 9); ctx.stroke();
  };
  bundle(206, 356, 52);
  bundle(288, 362, 44);
  bundle(700, 360, 50);
  ctx.restore();
}

function drawArchiveLadder(ctx) {
  ctx.save();
  ctx.strokeStyle = '#a8743a'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(252, 368); ctx.lineTo(270, 152); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(282, 368); ctx.lineTo(300, 152); ctx.stroke();
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    ctx.beginPath();
    ctx.moveTo(256 + t * 16, 340 - t * 172);
    ctx.lineTo(286 + t * 16, 340 - t * 172);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHangingParcels(ctx, tick) {
  ctx.save();
  ctx.strokeStyle = 'rgba(220,210,180,0.55)'; ctx.lineWidth = 1.8;
  const spots = [[756, 44, 34, 26], [816, 30, 28, 22], [420, 30, 30, 23]];
  spots.forEach(([x, y, w, h], i) => {
    const sway = Math.sin(tick * 0.0011 + i * 2.6) * 2.5;
    ctx.beginPath(); ctx.moveTo(x + w / 2, 0); ctx.lineTo(x + w / 2 + sway, y); ctx.stroke();
    ctx.fillStyle = '#a8743a'; ctx.fillRect(x + sway, y, w, h);
    ctx.strokeStyle = '#5e3c12'; ctx.lineWidth = 2; ctx.strokeRect(x + sway, y, w, h);
    ctx.beginPath(); ctx.moveTo(x + sway + w / 2, y); ctx.lineTo(x + sway + w / 2, y + h); ctx.stroke();
    ctx.fillStyle = '#f3e5c3'; ctx.fillRect(x + sway + 6, y + 6, 12, 8);
  });
  ctx.restore();
}

function drawWarmFloorPools(ctx) {
  ctx.save();
  for (const [x, rx] of [[250, 150], [480, 190], [800, 160]]) {
    const g = ctx.createRadialGradient(x, 392, 4, x, 392, rx);
    g.addColorStop(0, 'rgba(255,196,92,0.28)');
    g.addColorStop(1, 'rgba(255,196,92,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(x, 392, rx, 26, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
