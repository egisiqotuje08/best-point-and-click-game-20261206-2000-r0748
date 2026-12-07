// paint-kit.js — canvas painting primitives shared by every scene:
// seeded grain, lamplight glows, paper shapes, and label pills.

export function makeSeededRandom(seed) {
  let s = seed >>> 0 || 1;
  return function nextRandom() {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function paintVerticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function paintLamplightGlow(ctx, cx, cy, radius, color) {
  const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
}

export function paintPaperGrain(ctx, w, h, seed, alpha) {
  const rnd = makeSeededRandom(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 260; i++) {
    const x = rnd() * w, y = rnd() * h, r = 1 + rnd() * 2.4;
    ctx.fillStyle = rnd() > 0.5 ? '#fff6e0' : '#0c1026';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function paintDustMotes(ctx, w, h, seed, tick) {
  const rnd = makeSeededRandom(seed);
  ctx.save();
  ctx.fillStyle = 'rgba(255,236,190,0.55)';
  for (let i = 0; i < 26; i++) {
    const bx = rnd() * w, by = rnd() * h * 0.8;
    const x = bx + Math.sin(tick * 0.0004 + i * 1.7) * 9;
    const y = by + Math.cos(tick * 0.0003 + i * 2.3) * 6;
    ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function drawEnvelope(ctx, x, y, w, h, body, flap) {
  ctx.fillStyle = body;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(30,24,60,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
  ctx.fillStyle = flap;
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w / 2, y + h * 0.62);
  ctx.closePath(); ctx.fill();
  ctx.stroke();
}

export function drawLabelPill(ctx, cx, y, text, highlighted) {
  ctx.font = 'bold 16px Georgia, serif';
  const w = ctx.measureText(text).width + 24;
  const x = Math.max(6, Math.min(954 - w, cx - w / 2));
  ctx.fillStyle = highlighted ? '#ffb84d' : 'rgba(16,18,44,0.9)';
  ctx.strokeStyle = highlighted ? '#7a3c00' : '#ffd98a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 28, 14);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = highlighted ? '#2a1500' : '#ffeec2';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 15);
  return { x, y, w, h: 28 };
}

export function drawHotspotGlow(ctx, x, y, rx, ry, tick, active) {
  const pulse = 0.55 + 0.3 * Math.sin(tick * 0.005);
  ctx.save();
  ctx.globalAlpha = active ? 0.95 : pulse;
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = active ? 4 : 3;
  ctx.setLineDash([8, 6]);
  ctx.lineDashOffset = -tick * 0.02;
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = active ? 0.30 : 0.16;
  ctx.fillStyle = '#ffcf6e';
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawFloorBoards(ctx, y, w, base, line) {
  ctx.fillStyle = base;
  ctx.fillRect(0, y, w, 540 - y);
  ctx.strokeStyle = line;
  ctx.lineWidth = 2;
  for (let x = -40; x < w + 40; x += 64) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 26, 540); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(0, y + 2); ctx.lineTo(w, y + 2); ctx.stroke();
}
