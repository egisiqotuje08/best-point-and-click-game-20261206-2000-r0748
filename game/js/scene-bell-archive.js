// scene-bell-archive.js — Scene 3, the Bell Archive: the sealed letter
// cabinet, the brass time wheel, the silent witness bell, and the
// outbound chute. Both puzzle routes and the ending choice live here.

import { paintVerticalGradient, paintLamplightGlow, paintPaperGrain, paintDustMotes, drawEnvelope, drawFloorBoards } from './paint-kit.js';

export const BELL_ARCHIVE_HOTSPOTS = [
  { id: 'odo', label: 'Talk to Odo', x: 150, y: 300, rx: 50, ry: 78, walkX: 226 },
  { id: 'timeWheel', label: 'Time Wheel', x: 322, y: 238, rx: 78, ry: 78, walkX: 322 },
  { id: 'cabinet', label: 'Letter Cabinet', x: 520, y: 240, rx: 86, ry: 110, walkX: 520 },
  { id: 'witnessBell', label: 'Witness Bell', x: 742, y: 196, rx: 76, ry: 92, walkX: 742 },
  { id: 'chute', label: 'Outbound Chute', x: 884, y: 300, rx: 44, ry: 62, walkX: 830 },
  { id: 'doorConservatory', label: 'Paper Conservatory', x: 42, y: 258, rx: 32, ry: 96, walkX: 98 },
];

export function paintBellArchive(ctx, state, tick) {
  const f = state.flags;
  paintVerticalGradient(ctx, 0, 0, 960, 400, [[0, '#141126'], [0.55, '#241c42'], [1, '#33265a']]);
  paintLamplightGlow(ctx, 520, 210, 300, 'rgba(255,196,92,0.20)');
  paintLamplightGlow(ctx, 884, 290, 150, 'rgba(255,230,170,0.20)');
  drawVaultArches(ctx);
  drawTimeWheel(ctx, f);
  drawLetterCabinet(ctx, f, tick);
  drawWitnessBell(ctx, f, tick);
  drawOutboundChute(ctx, f);
  drawBackDoor(ctx);
  drawFloorBoards(ctx, 368, 960, '#453058', 'rgba(14,8,32,0.5)');
  ctx.save();
  ctx.fillStyle = 'rgba(168,50,38,0.45)';
  ctx.beginPath(); ctx.ellipse(520, 386, 240, 15, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(255,205,110,0.55)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(520, 386, 214, 11, 0, 0, Math.PI * 2); ctx.stroke();
  // hanging lantern, left of the wheel
  ctx.strokeStyle = '#6e4c0e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(210, 0); ctx.lineTo(210, 74); ctx.stroke();
  ctx.fillStyle = '#ffb84d'; ctx.fillRect(196, 74, 28, 36);
  ctx.strokeStyle = '#7a3c00'; ctx.strokeRect(196, 74, 28, 36);
  ctx.restore();
  paintLamplightGlow(ctx, 210, 92, 130, 'rgba(255,196,92,0.22)');
  paintDustMotes(ctx, 960, 400, 31, tick);
  paintPaperGrain(ctx, 960, 400, 29, 0.05);
}

function drawVaultArches(ctx) {
  ctx.fillStyle = 'rgba(243,229,195,0.07)';
  for (const ax of [230, 440, 650]) {
    ctx.beginPath();
    ctx.moveTo(ax, 400); ctx.lineTo(ax, 140); ctx.quadraticCurveTo(ax + 95, 30, ax + 190, 140); ctx.lineTo(ax + 190, 400);
    ctx.closePath(); ctx.fill();
  }
}

function drawTimeWheel(ctx, f) {
  const cx = 322, cy = 238, r = 66;
  ctx.save();
  ctx.fillStyle = '#8a5f16';
  ctx.beginPath(); ctx.arc(cx, cy, r + 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a44e';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6e4c0e'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(cx, cy, r - 12, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#4a3408';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.save(); ctx.translate(cx + Math.sin(a) * (r - 22), cy - Math.cos(a) * (r - 22));
    ctx.fillRect(-2, -6, 4, 12); ctx.restore();
  }
  // the wheel shows its set time; the minute-hand slot waits at the hub
  const mins = f.wheelMinutes ?? 0;
  const a = (mins / 60) * Math.PI * 2;
  if (f.handOnWheel) {
    ctx.strokeStyle = '#2a1e08'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * 46, cy - Math.cos(a) * 46); ctx.stroke();
  } else {
    ctx.strokeStyle = 'rgba(42,30,8,0.5)'; ctx.lineWidth = 3; ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(a) * 46, cy - Math.cos(a) * 46); ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.fillStyle = '#6e4c0e';
  ctx.beginPath(); ctx.arc(cx, cy, 9, 0, Math.PI * 2); ctx.fill();
  const hh = Math.floor((f.wheelMinutes ?? 0) / 60) % 12 || 12;
  const mm = String((f.wheelMinutes ?? 0) % 60).padStart(2, '0');
  ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 19px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(f.handOnWheel ? `${hh}:${mm}` : 'no hand', cx, cy + r + 34);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillText('TIME WHEEL', cx, cy + r + 54);
  ctx.restore();
}

function drawLetterCabinet(ctx, f, tick) {
  const x = 446, y = 118, w = 148, h = 232;
  ctx.save();
  ctx.fillStyle = '#2a2148'; ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 4; ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('A NAME, OR A WITNESS', 520, y + 36);
  if (f.cabinetOpen) {
    // open doors, the letter glowing inside
    ctx.fillStyle = '#171233'; ctx.fillRect(x + 14, y + 40, w - 28, h - 60);
    paintLamplightGlow(ctx, 520, 240, 90, 'rgba(255,214,120,0.4)');
    drawEnvelope(ctx, 484, 216, 72, 48, '#fff6e0', '#e8cf9e');
    ctx.fillStyle = '#a83226'; ctx.beginPath(); ctx.arc(520, 242, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 14px Georgia, serif';
    ctx.fillText('THE LETTER', 520, y + h - 14);
  } else {
    ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(520, y + 36); ctx.lineTo(520, y + h - 10); ctx.stroke();
    drawEnvelope(ctx, 484, 196, 72, 48, '#e9dcc0', '#dcc491');
    // name plate: blank until the truth route mends the signature
    ctx.fillStyle = '#171233'; ctx.fillRect(472, 262, 96, 26);
    ctx.strokeStyle = '#c9a44e'; ctx.strokeRect(472, 262, 96, 26);
    ctx.fillStyle = f.nameRevealed ? '#ffd98a' : 'rgba(255,238,194,0.45)';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillText(f.nameRevealed ? 'ODO VALE' : '— — —', 520, 280);
    if (f.threadOnSeam) {
      ctx.strokeStyle = '#4d7dd1'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(478, 268); ctx.lineTo(562, 282); ctx.stroke();
    }
    ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 13px Georgia, serif';
    ctx.fillText('SEALED', 520, y + h - 14);
  }
  ctx.restore();
}

function drawWitnessBell(ctx, f, tick) {
  const cx = 742;
  const swing = f.bellMoved ? Math.sin(tick * 0.004) * 0.06 : 0;
  ctx.save();
  ctx.translate(cx, 96); ctx.rotate(swing);
  ctx.strokeStyle = '#6e4c0e'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(70, 0); ctx.stroke();
  // bell body
  ctx.fillStyle = '#c9a44e'; ctx.strokeStyle = '#6e4c0e'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-16, 6); ctx.quadraticCurveTo(-44, 40, -48, 92); ctx.lineTo(-58, 108); ctx.lineTo(58, 108); ctx.lineTo(48, 92);
  ctx.quadraticCurveTo(44, 40, 16, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#8a5f16';
  ctx.beginPath(); ctx.arc(0, 118, 11, 0, Math.PI * 2); ctx.fill();
  // mute slot with blue thread, once looped
  ctx.fillStyle = '#171233'; ctx.fillRect(-20, 62, 40, 9);
  if (f.threadOnBell) {
    ctx.strokeStyle = '#4d7dd1'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-20, 66); ctx.quadraticCurveTo(0, 84, 20, 66); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 72); ctx.lineTo(30, 104); ctx.stroke();
  }
  if (f.handAsLever) {
    ctx.strokeStyle = '#a8741a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 118); ctx.lineTo(34, 146); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('WITNESS BELL', cx, 262);
  ctx.font = '12px Georgia, serif';
  ctx.fillText(f.bellMoved ? 'it moved — silently' : 'it makes no sound', cx, 280);
}

function drawOutboundChute(ctx, f) {
  ctx.save();
  ctx.fillStyle = '#241c42'; ctx.fillRect(846, 238, 76, 112);
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 3; ctx.strokeRect(846, 238, 76, 112);
  ctx.fillStyle = '#fff3cf'; ctx.fillRect(856, 252, 56, 10);
  ctx.fillStyle = '#ffeec2'; ctx.font = 'bold 12px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('OUTBOUND', 884, 292);
  ctx.fillText('CHUTE', 884, 308);
  if (f.ending === 'sent') drawEnvelope(ctx, 862, 316, 44, 28, '#fff6e0', '#e8cf9e');
  ctx.restore();
}

function drawBackDoor(ctx) {
  ctx.save();
  ctx.fillStyle = '#14342a'; ctx.fillRect(10, 162, 64, 206);
  ctx.strokeStyle = '#7fd4ae'; ctx.lineWidth = 3; ctx.strokeRect(10, 162, 64, 206);
  ctx.fillStyle = '#dffce9'; ctx.font = 'bold 11px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('PAPER', 42, 318); ctx.fillText('GARDEN', 42, 332);
  ctx.restore();
}
