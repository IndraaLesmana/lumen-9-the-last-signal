class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playTone(freq, duration = 0.12, type = 'sine', gainVal = 0.08, slideTo = null) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  playStep() {
    this.playTone(190, 0.06, 'triangle', 0.03, 140);
  }

  playClick() {
    this.playTone(520, 0.07, 'sine', 0.05, 680);
  }

  playPickup() {
    this.playTone(523.25, 0.12, 'triangle', 0.07, 659.25);
    setTimeout(() => this.playTone(783.99, 0.16, 'triangle', 0.07, 1046.5), 70);
  }

  playError() {
    this.playTone(220, 0.14, 'sawtooth', 0.05, 160);
  }

  playSuccess() {
    const notes = [392, 493.88, 587.33, 783.99];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.35, 'triangle', 0.08), idx * 95);
    });
  }
}

export const sound = new SoundEngine();
