// scene-conservatory.js — Scene 2, the Paper Conservatory: a paper tree
// bearing blue thread, a drying rack with a torn signature strip, and a
// folded paper crane on the sill. The clue scene.

import { paintVerticalGradient, paintLamplightGlow, paintPaperGrain, paintDustMotes, drawFloorBoards } from './paint-kit.js';

export const CONSERVATORY_HOTSPOTS = [
  { id: 'odo', label: 'Talk to Odo', x: 238, y: 300, rx: 50, ry: 78, walkX: 314 },
  { id: 'paperTree', label: 'Paper Tree', x: 470, y: 210, rx: 110, ry: 130, walkX: 470 },
  { id: 'dryingRack', label: 'Torn Signature', x: 752, y: 224, rx: 96, ry: 84, walkX: 752 },
  { id: 'paperCrane', label: 'Paper Crane', x: 120, y: 322, rx: 44, ry: 30, walkX: 170 },
  { id: 'doorHall', label: 'Queue Hall', x: 40, y: 258, rx: 34, ry: 96, walkX: 96 },
  { id: 'doorArchive', label: 'Bell Archive', x: 916, y: 258, rx: 38, ry: 96, walkX: 862 },
];

export function paintConservatory(ctx, state, tick) {
  paintVerticalGradient(ctx, 0, 0, 960, 400, [[0, '#123a3a'], [0.5, '#1d5a4c'], [1, '#2a6b52']]);
  drawGlassDome(ctx);
  paintLamplightGlow(ctx, 470, 170, 320, 'rgba(170,255,205,0.20)');
  paintLamplightGlow(ctx, 752, 220, 190, 'rgba(255,205,110,0.16)');
  drawPaperTree(ctx, state.flags.tookThread, tick);
  drawDryingRack(ctx, state.flags.sawTear);
  drawSillCrane(ctx, state.flags.crane === 'taken' || state.flags.crane === 'given' || state.flags.crane === 'kept');
  drawSideDoor(ctx, 8, 'QUEUE', 'HALL');
  drawSideDoor(ctx, 884, 'BELL', 'ARCHIVE');
  drawFloorBoards(ctx, 368, 960, '#2c4a3a', 'rgba(8,30,20,0.5)');
  ctx.save();
  ctx.fillStyle = 'rgba(38,110,84,0.55)';
  ctx.beginPath(); ctx.ellipse(470, 386, 230, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(190,255,225,0.5)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(470, 386, 205, 11, 0, 0, Math.PI * 2); ctx.stroke();
  // potted paper plants along the floor line
  for (const px of [300, 640]) {
    ctx.fillStyle = '#a8542e'; ctx.fillRect(px - 14, 344, 28, 24);
    ctx.strokeStyle = '#7fd4ae'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(px, 344); ctx.lineTo(px - 12, 322); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px, 344); ctx.lineTo(px + 2, 318); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px, 344); ctx.lineTo(px + 14, 324); ctx.stroke();
  }
  ctx.restore();
  paintDustMotes(ctx, 960, 400, 23, tick);
  paintPaperGrain(ctx, 960, 400, 19, 0.05);
}

function drawGlassDome(ctx) {
  ctx.save();
  ctx.strokeStyle = 'rgba(190,255,225,0.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    ctx.moveTo(60 + i * 30, 400);
    ctx.quadraticCurveTo(480, -190 + i * 8, 900 - i * 30, 400);
    ctx.stroke();
  }
  ctx.fillStyle = 'rgba(190,255,225,0.07)';
  ctx.beginPath(); ctx.moveTo(60, 400); ctx.quadraticCurveTo(480, -190, 900, 400); ctx.closePath(); ctx.fill();
  // light shafts
  ctx.fillStyle = 'rgba(220,255,230,0.08)';
  ctx.beginPath(); ctx.moveTo(380, 30); ctx.lineTo(480, 30); ctx.lineTo(580, 400); ctx.lineTo(440, 400); ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawPaperTree(ctx, threadTaken, tick) {
  ctx.save();
  // trunk of stacked paper
  ctx.fillStyle = '#e9dcc0';
  ctx.beginPath();
  ctx.moveTo(448, 368); ctx.lineTo(462, 220); ctx.lineTo(478, 220); ctx.lineTo(494, 368); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#a08c5e'; ctx.lineWidth = 2;
  for (let y = 250; y < 360; y += 22) { ctx.beginPath(); ctx.moveTo(452, y); ctx.lineTo(490, y - 6); ctx.stroke(); }
  // branches
  ctx.strokeStyle = '#d9c08a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(470, 230); ctx.lineTo(392, 160); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(470, 224); ctx.lineTo(556, 152); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(470, 218); ctx.lineTo(474, 120); ctx.stroke();
  // paper leaves: pale pages with ink lines
  const leaves = [[392, 140], [556, 132], [474, 100], [430, 168], [520, 176], [470, 150]];
  leaves.forEach(([x, y], i) => {
    const sway = Math.sin(tick * 0.0014 + i * 1.9) * 2.4;
    ctx.save(); ctx.translate(x + sway, y); ctx.rotate((i % 3 - 1) * 0.16);
    ctx.fillStyle = '#f6ead0'; ctx.fillRect(-24, -17, 48, 34);
    ctx.strokeStyle = '#a08c5e'; ctx.strokeRect(-24, -17, 48, 34);
    ctx.strokeStyle = '#7a6a44'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-17, -6); ctx.lineTo(17, -6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-17, 2); ctx.lineTo(12, 2); ctx.stroke();
    ctx.restore();
  });
  // blue thread fruit: glowing blue spools hanging from branches
  if (!threadTaken) {
    const fruits = [[416, 196], [528, 188], [474, 140]];
    fruits.forEach(([x, y], i) => {
      const sway = Math.sin(tick * 0.0018 + i * 2.4) * 3;
      ctx.strokeStyle = '#4d7dd1'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.lineTo(x + sway, y); ctx.stroke();
      ctx.fillStyle = '#3f6fd1';
      ctx.beginPath(); ctx.arc(x + sway, y + 8, 10, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#bcd4ff'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(x + sway, y + 8, 6, 0.4, 4.4); ctx.stroke();
    });
  }
  ctx.fillStyle = '#dffce9'; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('THE PAPER TREE', 470, 392);
  ctx.restore();
}

function drawDryingRack(ctx, sawTear) {
  ctx.save();
  ctx.strokeStyle = '#6e4a22'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(672, 330); ctx.lineTo(672, 150); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(836, 330); ctx.lineTo(836, 150); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(664, 158); ctx.lineTo(844, 158); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(664, 238); ctx.lineTo(844, 238); ctx.stroke();
  // pinned strips
  const strips = [[692, 166, 56, 62], [764, 166, 56, 62], [692, 246, 56, 62]];
  for (const [x, y, w, h] of strips) {
    ctx.fillStyle = '#f6ead0'; ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#a08c5e'; ctx.lineWidth = 1.6; ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#c93b2e'; ctx.fillRect(x + w / 2 - 3, y - 4, 6, 8);
    ctx.strokeStyle = '#7a6a44';
    ctx.beginPath(); ctx.moveTo(x + 8, y + 16); ctx.lineTo(x + w - 8, y + 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 8, y + 26); ctx.lineTo(x + w - 14, y + 26); ctx.stroke();
  }
  // the torn signature strip, larger, with a jagged tear
  ctx.fillStyle = '#fff6e0'; ctx.fillRect(764, 246, 62, 66);
  ctx.strokeStyle = sawTear ? '#ffb84d' : '#a08c5e'; ctx.lineWidth = sawTear ? 3 : 1.6;
  ctx.strokeRect(764, 246, 62, 66);
  ctx.fillStyle = '#c93b2e'; ctx.fillRect(792, 242, 6, 8);
  ctx.strokeStyle = '#3a2c10'; ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(770, 288); ctx.lineTo(786, 280); ctx.lineTo(796, 290); ctx.lineTo(808, 281); ctx.lineTo(820, 289);
  ctx.stroke();
  ctx.fillStyle = '#5e4512'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('…Vale', 795, 306);
  ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('TORN SIGNATURE', 754, 342);
  ctx.restore();
}

function drawSillCrane(ctx, craneGone) {
  ctx.save();
  ctx.fillStyle = '#3a5a48'; ctx.fillRect(66, 330, 116, 12);
  if (!craneGone) drawPaperCraneShape(ctx, 124, 322, 1);
  ctx.fillStyle = '#dffce9'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('PAPER CRANE', 124, 358);
  ctx.restore();
}

export function drawPaperCraneShape(ctx, x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#ffffff'; ctx.strokeStyle = '#8a94a8'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(0, -8); ctx.lineTo(16, 4); ctx.lineTo(0, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(-22, -16); ctx.lineTo(-6, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -8); ctx.lineTo(20, -18); ctx.lineTo(6, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, 2); ctx.lineTo(24, -4); ctx.lineTo(12, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

function drawSideDoor(ctx, x, line1, line2) {
  ctx.save();
  ctx.fillStyle = '#14342a'; ctx.fillRect(x, 162, 68, 206);
  ctx.strokeStyle = '#7fd4ae'; ctx.lineWidth = 3; ctx.strokeRect(x, 162, 68, 206);
  ctx.fillStyle = '#dffce9'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(line1, x + 34, 318); ctx.fillText(line2, x + 34, 332);
  ctx.restore();
}
