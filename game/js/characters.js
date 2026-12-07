// characters.js — Nera the courier and Odo the archivist, drawn to read
// by silhouette: Nera's envelope coat and red scarf, Odo's tall stooped
// ink-blue coat, white bun, and round spectacles.

export function drawNera(ctx, x, groundY, walkPhase, facing, tick, scale = 1.6, holdingThread = false) {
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
  // arm: raised high holding the blue thread spool when it is selected,
  // otherwise swinging with the walk — the gesture reads at thumbnail size
  ctx.strokeStyle = '#d9c08a'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  if (holdingThread) {
    ctx.beginPath(); ctx.moveTo(14, top + 12); ctx.lineTo(30, top - 16); ctx.stroke();
    ctx.fillStyle = '#3f6fd1';
    ctx.beginPath(); ctx.arc(32, top - 20, 8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#bcd4ff'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(32, top - 20, 5, 0.4, 4.6); ctx.stroke();
    ctx.strokeStyle = '#7fb0ff'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(38, top - 14); ctx.quadraticCurveTo(52, top - 4, 58, top + 8); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(14, top + 12); ctx.lineTo(24, top + 34 + legSwing * 0.4); ctx.stroke();
  }
  // head with dark bob hair — big, front-facing, both eyes + open smile
  // so the face survives shrinking to a 384px thumbnail
  ctx.fillStyle = '#f2c49b';
  ctx.beginPath(); ctx.arc(0, top - 15, 15.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2b2135';
  ctx.beginPath(); ctx.arc(0, top - 19, 16.5, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.fillRect(-16.5, top - 21, 6, 18); ctx.fillRect(10.5, top - 21, 6, 18);
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(-5, top - 14, 2.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(5.5, top - 14, 2.3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#241a12'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-8, top - 19); ctx.lineTo(-2.5, top - 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(3, top - 20); ctx.lineTo(8.5, top - 19); ctx.stroke();
  ctx.strokeStyle = '#8a4a2a'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(0.5, top - 9, 5, 0.3, 2.8); ctx.stroke();
  ctx.fillStyle = 'rgba(232,120,90,0.6)';
  ctx.beginPath(); ctx.arc(-10, top - 9, 3.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(11, top - 9, 3.4, 0, Math.PI * 2); ctx.fill();
  // red scarf knot — her silhouette marker
  ctx.fillStyle = '#c93b2e';
  ctx.beginPath(); ctx.arc(3, top + 2, 6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(6, top + 4); ctx.lineTo(16, top + 20 + Math.sin(tick * 0.006) * 2); ctx.lineTo(9, top + 22); ctx.closePath(); ctx.fill();
  ctx.restore();
}

export function drawOdo(ctx, x, groundY, tick, holdingLedger, scale = 1.54) {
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
  // arms: one holds the ledger to his chest, the other gestures toward
  // Nera mid-sentence — a speaking pose that reads when shrunk
  ctx.strokeStyle = '#1b2342'; ctx.lineWidth = 7.5; ctx.lineCap = 'round';
  if (holdingLedger) {
    ctx.beginPath(); ctx.moveTo(-12, -104); ctx.lineTo(6, -78); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12, -100); ctx.lineTo(-30, -112 + sway); ctx.stroke();
    ctx.fillStyle = '#eec39f';
    ctx.beginPath(); ctx.arc(-32, -113 + sway, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7a2e22';
    ctx.fillRect(-4, -92, 26, 34);
    ctx.strokeStyle = '#3d140c'; ctx.lineWidth = 2; ctx.strokeRect(-4, -92, 26, 34);
    ctx.fillStyle = '#f3e5c3'; ctx.fillRect(0, -88, 18, 4);
  } else {
    ctx.beginPath(); ctx.moveTo(12, -104); ctx.lineTo(22, -70); ctx.stroke();
    ctx.strokeStyle = '#8a5a24'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(23, -72); ctx.lineTo(25, -2); ctx.stroke();
  }
  // head: white bun, big round spectacles, raised brows, open speaking
  // mouth, white beard point — expressive at thumbnail size
  ctx.fillStyle = '#eec39f';
  ctx.beginPath(); ctx.arc(-1, -134 + sway, 14.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4f1e6';
  ctx.beginPath(); ctx.arc(5, -150 + sway, 7.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-1, -141 + sway, 14.5, Math.PI, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#f4f1e6'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-10, -140 + sway); ctx.lineTo(-4, -142 + sway); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -142 + sway); ctx.lineTo(8, -140 + sway); ctx.stroke();
  ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(-7, -133 + sway, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(5, -133 + sway, 6, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-1, -133 + sway); ctx.lineTo(-1, -133 + sway); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-13, -130 + sway); ctx.lineTo(-18, -125 + sway); ctx.stroke();
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(-7, -133 + sway, 2.1, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(5, -133 + sway, 2.1, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4f1e6';
  ctx.beginPath(); ctx.moveTo(-9, -121 + sway); ctx.lineTo(7, -121 + sway); ctx.lineTo(-1, -106 + sway); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#7a3c22';
  ctx.beginPath(); ctx.ellipse(-1, -123 + sway, 3.4, 2.4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

// The archive moth: a small glowing paper moth that lives in the Queue
// Hall — broad cream wings, dark body, curled antennae, warm halo. Its
// silhouette is the museum's third focal charm and reads when shrunk.
export function drawPaperMoth(ctx, x, y, tick) {
  const hover = Math.sin(tick * 0.004) * 4;
  const flap = 0.55 + 0.45 * Math.sin(tick * 0.02);
  ctx.save();
  ctx.translate(x, y + hover);
  const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 46);
  halo.addColorStop(0, 'rgba(255,214,120,0.55)');
  halo.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(-46, -46, 92, 92);
  ctx.fillStyle = '#f6ead0';
  ctx.strokeStyle = '#8a6a2e'; ctx.lineWidth = 2;
  for (const s of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -2);
    ctx.quadraticCurveTo(s * 26, -16 - 8 * flap, s * 30, -2);
    ctx.quadraticCurveTo(s * 20, 8, 0, 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(s * 18, 4, s * 16, 14);
    ctx.quadraticCurveTo(s * 8, 16, 0, 10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c93b2e';
    ctx.beginPath(); ctx.arc(s * 17, -4, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f6ead0';
  }
  ctx.fillStyle = '#4a3418';
  ctx.beginPath(); ctx.ellipse(0, 2, 4.5, 11, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -9, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#4a3418'; ctx.lineWidth = 1.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-2, -12); ctx.quadraticCurveTo(-10, -20, -13, -17); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2, -12); ctx.quadraticCurveTo(10, -20, 13, -17); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath(); ctx.arc(-1.8, -9.5, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(1.8, -9.5, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}
