// audio.js — light WebAudio sound: clock ticks, paper, a silent bell's
// deep felt thump, locks, and the ending chime. Starts on first input;
// every sound is synthesized, no files, no network.

export class ArchiveAudio {
  constructor() { this.ctx = null; }

  ensure() {
    if (!this.ctx) {
      try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { this.ctx = null; }
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  tone(freq, seconds, type = 'sine', gain = 0.12, slideTo = null) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + seconds);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + seconds);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t); osc.stop(t + seconds + 0.02);
  }

  noiseBurst(seconds, gain = 0.06, freq = 1800) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const len = Math.floor(ctx.sampleRate * seconds);
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource(); src.buffer = buffer;
    const filter = ctx.createBiquadFilter(); filter.type = 'bandpass'; filter.frequency.value = freq;
    const amp = ctx.createGain(); amp.gain.value = gain;
    src.connect(filter).connect(amp).connect(ctx.destination);
    src.start(t);
  }

  play(name) {
    switch (name) {
      case 'take': this.tone(660, 0.12, 'triangle', 0.1); this.tone(990, 0.16, 'triangle', 0.07); break;
      case 'paper': this.noiseBurst(0.22, 0.07, 2400); break;
      case 'thread': this.noiseBurst(0.3, 0.05, 3200); this.tone(520, 0.14, 'sine', 0.05); break;
      case 'mend': this.noiseBurst(0.18, 0.05, 3000); this.tone(587, 0.3, 'triangle', 0.09); this.tone(880, 0.4, 'triangle', 0.07); break;
      case 'fit': this.tone(220, 0.08, 'square', 0.06); this.tone(440, 0.12, 'triangle', 0.09); break;
      case 'lock': this.tone(196, 0.1, 'square', 0.07); this.tone(784, 0.35, 'triangle', 0.1); break;
      case 'open': this.tone(147, 0.4, 'sine', 0.12, 98); this.noiseBurst(0.3, 0.04, 900); this.tone(523, 0.5, 'triangle', 0.08); break;
      case 'bell': this.tone(73, 1.4, 'sine', 0.22); this.tone(110, 1.0, 'sine', 0.1); this.noiseBurst(0.5, 0.03, 300); break;
      case 'fail': this.tone(233, 0.18, 'triangle', 0.07, 196); break;
      case 'door': this.noiseBurst(0.16, 0.05, 700); this.tone(330, 0.14, 'triangle', 0.06); break;
      case 'chime': this.tone(659, 0.35, 'sine', 0.09); this.tone(988, 0.45, 'sine', 0.07); break;
      case 'ending': [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => this.tone(f, 0.6, 'triangle', 0.09), i * 160)); break;
      case 'step': this.noiseBurst(0.05, 0.025, 500); break;
      default: break;
    }
  }
}
