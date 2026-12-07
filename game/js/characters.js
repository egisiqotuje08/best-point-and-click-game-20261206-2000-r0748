// characters.js — Nera the courier and Odo the archivist, drawn to read
// by silhouette: Nera's envelope coat and red scarf, Odo's tall stooped
// ink-blue coat, white bun, and round spectacles.

export function drawNera(ctx, x, groundY, walkPhase, facing, tick, scale = 1.32) {
  const bob = Math.abs(Math.sin(walkPhase)) * 3;
  const legSwing = Math.sin(walkPhase) * 11;
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(facing * scale, scale);
  // shadow
  ctx.fillStyle = 'rgba(8,8,24,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 3, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
  // legs with amber courier shoes that read against the dark floor
  ctx.strokeStyle = '#3d4c7e'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-6, -34); ctx.lineTo(-6 + legSwing, -2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7, -34); ctx.lineTo(7 - legSwing, -2); ctx.stroke();
  ctx.fillStyle = '#e8a33d';
  ctx.beginPath(); ctx.ellipse(-6 + legSwing + 2, -1, 6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(7 - legSwing + 2, -1, 6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  // envelope coat: wide trapezoid body
  const top = -96 - bob;
  ctx.fillStyle = '#f3e5c3';
  ctx.strokeStyle = '#4a3418'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-17, top); ctx.lineTo(17, top); ctx.lineTo(27, -30); ctx.lineTo(-27, -30);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // envelope flap triangle on the chest
  ctx.fillStyle = '#e8cf9e';
  ctx.beginPath();
  ctx.moveTo(-17, top); ctx.lineTo(17, top); ctx.lineTo(0, top + 30);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // satchel strap + bag
  ctx.strokeStyle = '#8a5a24'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-14, top + 6); ctx.lineTo(20, -38); ctx.stroke();
  ctx.fillStyle = '#a86f2c';
  ctx.fillRect(12, -46, 20, 15);
  ctx.strokeStyle = '#5e3c12'; ctx.lineWidth = 2; ctx.strokeRect(12, -46, 20, 15);
  // arm swinging with the walk
  ctx.strokeStyle = '#d9c08a'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(14, top + 12); ctx.lineTo(24, top + 34 + legSwing * 0.4); ctx.stroke();
  // head with dark bob hair, a face that reads at thumbnail size
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(0, top - 13, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b2135';
  ctx.beginPath(); ctx.arc(0, top - 16, 13, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillRect(-13, top - 18, 5, 14); ctx.fillRect(8, top - 18, 5, 14);
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(4.5, top - 13, 1.7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a4a2a'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(4, top - 9, 3.4, 0.3, 2.4); ctx.stroke();
  ctx.fillStyle = 'rgba(232,120,90,0.55)';
  ctx.beginPath(); ctx.arc(8.5, top - 10, 2.6, 0, Math.PI * 2); ctx.fill();
  // red scarf knot — her silhouette marker
  ctx.fillStyle = '#c93b2e';
  ctx.beginPath(); ctx.arc(3, top + 2, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6, top + 4); ctx.lineTo(16, top + 20 + Math.sin(tick * 0.006) * 2); ctx.lineTo(9, top + 22); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawOdo(ctx, x, groundY, tick, holdingLedger, scale = 1.28) {
  const sway = Math.sin(tick * 0.0016) * 1.6;
  ctx.save();
  ctx.translate(x, groundY);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(8,8,24,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 3, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  // tall stooped ink-blue coat
  ctx.fillStyle = '#232c52';
  ctx.strokeStyle = '#0e1330'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-14, -118 + sway); ctx.lineTo(12, -120 + sway);
  ctx.lineTo(19, -4); ctx.lineTo(-19, -4);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // coat buttons
  ctx.fillStyle = '#c9a44e';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(1, -96 + i * 22, 2.4, 0, Math.PI * 2); ctx.fill(); }
  // arm: holds the ledger to his chest, or rests on a cane
  ctx.strokeStyle = '#1b2342'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  if (holdingLedger) {
    ctx.beginPath(); ctx.moveTo(-12, -104); ctx.lineTo(6, -78); ctx.stroke();
    ctx.fillStyle = '#7a2e22';
    ctx.fillRect(-4, -92, 26, 34);
    ctx.strokeStyle = '#3d140c'; ctx.lineWidth = 2; ctx.strokeRect(-4, -92, 26, 34);
    ctx.fillStyle = '#f3e5c3'; ctx.fillRect(0, -88, 18, 4);
  } else {
    ctx.beginPath(); ctx.moveTo(12, -104); ctx.lineTo(22, -70); ctx.stroke();
    ctx.strokeStyle = '#8a5a24'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(23, -72); ctx.lineTo(25, -2); ctx.stroke();
  }
  // head: white bun, spectacles, long nose — reads at thumbnail size
  ctx.fillStyle = '#eec39f';
  ctx.beginPath(); ctx.arc(-1, -132 + sway, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4f1e6';
  ctx.beginPath(); ctx.arc(4, -144 + sway, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-1, -138 + sway, 11, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(-6, -131 + sway, 4.6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(4, -131 + sway, 4.6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-12, -128 + sway); ctx.lineTo(-16, -124 + sway); ctx.stroke();
  // kind eyes behind the spectacles, a small smile, a white beard point
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(-6, -131 + sway, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(4, -131 + sway, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4f1e6';
  ctx.beginPath(); ctx.moveTo(-7, -122 + sway); ctx.lineTo(5, -122 + sway); ctx.lineTo(-1, -110 + sway); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a4a2a'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(-1, -124 + sway, 3, 0.4, 2.7); ctx.stroke();
  ctx.restore();
}
