// dialogue.js — the typewriter dialogue bar: speaker lines that type
// out letter by letter, click/Space to complete then advance, and
// choice buttons when the story asks the player to decide.

export class DialogueBar {
  constructor() {
    this.lines = [];
    this.index = 0;
    this.shownChars = 0;
    this.choice = null;
    this.choiceRects = [];
    this.onChoice = null;
    this.active = false;
  }

  start(lines, choice, onChoice) {
    this.lines = lines || [];
    this.index = 0;
    this.shownChars = 0;
    this.choice = choice || null;
    this.onChoice = onChoice || null;
    this.active = this.lines.length > 0 || !!this.choice;
    if (this.lines.length === 0 && this.choice) this.index = 0;
  }

  get currentLine() { return this.lines[this.index] || null; }
  get lineComplete() {
    const line = this.currentLine;
    return !line || this.shownChars >= line.text.length;
  }
  get awaitingChoice() {
    return this.active && this.choice && this.index >= this.lines.length;
  }

  update(dtMs) {
    if (!this.active || this.awaitingChoice) return;
    const line = this.currentLine;
    if (line && this.shownChars < line.text.length) {
      this.shownChars = Math.min(line.text.length, this.shownChars + dtMs / 16);
    }
  }

  showFullLine() {
    const line = this.currentLine;
    if (line) this.shownChars = line.text.length;
  }

  advance() {
    if (!this.active) return 'done';
    if (!this.lineComplete) { this.showFullLine(); return 'completed'; }
    if (this.index < this.lines.length - 1) {
      this.index++; this.shownChars = 0; return 'next';
    }
    if (this.choice) { this.index = this.lines.length; return 'choice'; }
    this.active = false;
    return 'done';
  }

  clickChoice(x, y) {
    if (!this.awaitingChoice) return false;
    for (const rect of this.choiceRects) {
      if (x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h) {
        const picked = rect.optionId;
        const cb = this.onChoice;
        this.choice = null; this.active = false; this.choiceRects = [];
        if (cb) cb(picked);
        return true;
      }
    }
    return false;
  }

  draw(ctx) {
    if (!this.active) return;
    const x = 16, y = 404, w = 928, h = 72;
    ctx.save();
    ctx.fillStyle = 'rgba(12,14,38,0.94)';
    ctx.strokeStyle = '#c9a44e'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill(); ctx.stroke();
    if (this.awaitingChoice) {
      this.drawChoices(ctx, x, y, w, h);
      ctx.restore();
      return;
    }
    const line = this.currentLine;
    if (!line) { ctx.restore(); return; }
    const colors = { Odo: '#ffb84d', Nera: '#ffeec2', Narrator: '#aab4d8' };
    // speaker medallion: a gold initial disc, readable when shrunk
    ctx.fillStyle = colors[line.who] || '#ffeec2';
    ctx.beginPath(); ctx.arc(x + 32, y + 36, 19, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7a3c00'; ctx.lineWidth = 2.5; ctx.stroke();
    ctx.fillStyle = '#2a1500';
    ctx.font = 'bold 21px Georgia, serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(line.who.charAt(0), x + 32, y + 37);
    ctx.fillStyle = colors[line.who] || '#ffeec2';
    ctx.font = 'bold 17px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(line.who.toUpperCase(), x + 60, y + 7);
    ctx.fillStyle = '#f6ead0';
    ctx.font = 'bold 20.5px Georgia, serif';
    const text = line.text.slice(0, Math.floor(this.shownChars));
    wrapText(ctx, text, x + 60, y + 29, w - 170, 23, 2);
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 13px Georgia, serif'; ctx.textAlign = 'right';
    ctx.fillText(this.lineComplete ? 'click / Space ▸' : '…', x + w - 14, y + h - 20);
    ctx.restore();
  }

  drawChoices(ctx, x, y, w, h) {
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText('CHOOSE:', x + 16, y + 8);
    this.choiceRects = [];
    let cx = x + 16;
    const cy = y + 32;
    ctx.font = 'bold 16px Georgia, serif';
    for (const option of this.choice.options) {
      const tw = Math.min(ctx.measureText(option.label).width + 26, w - 32);
      if (cx + tw > x + w - 12) break;
      ctx.fillStyle = '#ffb84d';
      ctx.strokeStyle = '#7a3c00'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(cx, cy, tw, 32, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#2a1500'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(option.label, cx + tw / 2, cy + 17, tw - 14);
      this.choiceRects.push({ x: cx, y: cy, w: tw, h: 32, optionId: option.id });
      cx += tw + 12;
    }
  }
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = text.split(' ');
  let line = '', lines = 0;
  for (const word of words) {
    const test = line ? line + ' ' + word : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, y + lines * lineHeight);
      lines++; line = word;
      if (lines >= maxLines) return;
    } else line = test;
  }
  if (line && lines < maxLines) ctx.fillText(line, x, y + lines * lineHeight);
}
