// inventory.js — the inventory strip along the bottom: click an object
// to hold it, then click a hotspot to use it. Also the verb cursor chip
// that always names what will answer back.

import { ITEM_NAMES } from './puzzles.js';
import { drawPaperCraneShape } from './scene-conservatory.js';

export const STRIP_Y = 482;
export const SLOT_W = 150;
export const SLOT_X0 = 16;

export function inventorySlotAt(state, x, y) {
  if (y < STRIP_Y || y > 540) return null;
  const i = Math.floor((x - SLOT_X0) / SLOT_W);
  if (i < 0 || i >= state.inv.length) return null;
  return state.inv[i];
}

export function drawInventoryStrip(ctx, state, hoveredItem) {
  ctx.save();
  ctx.fillStyle = '#10122e';
  ctx.fillRect(0, STRIP_Y, 960, 58);
  ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(0, STRIP_Y); ctx.lineTo(960, STRIP_Y); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
  ctx.fillText('POCKETS — click an object, then click where to use it', SLOT_X0, STRIP_Y + 4);
  state.inv.forEach((item, i) => {
    const x = SLOT_X0 + i * SLOT_W, y = STRIP_Y + 19;
    const selected = state.selected === item;
    ctx.fillStyle = selected ? '#ffb84d' : (hoveredItem === item ? '#2a2f63' : '#1b2150');
    ctx.strokeStyle = selected ? '#7a3c00' : '#c9a44e';
    ctx.lineWidth = selected ? 3.5 : 2;
    ctx.beginPath(); ctx.roundRect(x, y, SLOT_W - 10, 36, 8); ctx.fill(); ctx.stroke();
    if (selected) {
      ctx.fillStyle = '#7a3c00';
      ctx.font = 'bold 10px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText('HELD', x + 8, y + 3);
    }
    drawItemIcon(ctx, item, x + 25, y + 19, 1.95);
    ctx.fillStyle = selected ? '#2a1500' : '#ffeec2';
    ctx.font = 'bold 15.5px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(ITEM_NAMES[item], x + 58, y + 19, SLOT_W - 66);
  });
  if (state.inv.length === 0) {
    ctx.fillStyle = 'rgba(255,238,194,0.55)';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.fillText(state.ended ? '(empty — the letter is on its way)' : '(empty — the stopped clock keeps a loose brass hand)', SLOT_X0, STRIP_Y + 36);
  }
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('4:17 — the held minute', 946, STRIP_Y + 6);
  ctx.fillStyle = 'rgba(255,238,194,0.65)';
  ctx.font = '11px Georgia, serif';
  ctx.fillText('click walk · double-click run · Space talk/use', 946, STRIP_Y + 27);
  ctx.restore();
}

export function drawItemIcon(ctx, item, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  if (item === 'hand') {
    ctx.strokeStyle = '#e8b64e'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(9, -12); ctx.stroke();
    ctx.fillStyle = '#e8b64e';
    ctx.beginPath(); ctx.arc(0, 10, 4.4, 0, Math.PI * 2); ctx.fill();
  } else if (item === 'thread') {
    ctx.fillStyle = '#3f6fd1';
    ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#bcd4ff'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 7, 0.4, 4.6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, 6); ctx.quadraticCurveTo(16, 12, 12, 16); ctx.stroke();
  } else if (item === 'crane') {
    drawPaperCraneShape(ctx, 0, 2, 0.62);
  }
  ctx.restore();
}

export function drawCursorChip(ctx, mouse, verbText) {
  if (!mouse || !verbText) return;
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(verbText).width + 22;
  let x = mouse.x + 16, y = mouse.y - 34;
  if (x + w > 952) x = mouse.x - w - 10;
  if (y < 6) y = mouse.y + 16;
  ctx.fillStyle = '#ffb84d';
  ctx.strokeStyle = '#7a3c00'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x, y, w, 27, 13); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#2a1500'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(verbText, x + w / 2, y + 14);
  ctx.restore();
}
