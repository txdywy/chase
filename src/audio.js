// 橘宝快逃 CHASE — every sound is synthesised with Web Audio (no audio files).

const PENTA = [0, 3, 5, 7, 10, 12, 15, 17];

export class Sound {
  constructor() {
    this.ctx = null;
    this.muted = false;
    try {
      this.muted = localStorage.getItem('chase.muted') === '1';
    } catch (e) {}
    this.music = false;
    this.step16 = 0;
    this.nextT = 0;
    this.tempo = 120;
    this.danger = 0;
    this.timer = 0;
  }

  unlock() {
    // (iPhone: play with the silent switch on too, like the F1 game)
    try {
      if (navigator.audioSession) navigator.audioSession.type = 'playback';
    } catch (e) {}
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try {
        this.ctx = new AC({ latencyHint: 'interactive' });
      } catch (e) {
        this.ctx = new AC();
      }
      const c = this.ctx;
      this.master = c.createGain();
      this.master.gain.value = this.muted ? 0 : 0.8;
      const comp = c.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 6;
      this.master.connect(comp).connect(c.destination);
      this.sfx = c.createGain();
      this.sfx.gain.value = 0.9;
      this.sfx.connect(this.master);
      this.mus = c.createGain();
      this.mus.gain.value = 0.32;
      this.mus.connect(this.master);
      // noise buffer
      const len = c.sampleRate;
      this.noiseBuf = c.createBuffer(1, len, c.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      // vacuum hum
      this.hum = c.createGain();
      this.hum.gain.value = 0;
      const o1 = c.createOscillator();
      o1.type = 'sawtooth';
      o1.frequency.value = 62;
      const o2 = c.createOscillator();
      o2.type = 'square';
      o2.frequency.value = 93.5;
      const lp = c.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 420;
      const nz = c.createBufferSource();
      nz.buffer = this.noiseBuf;
      nz.loop = true;
      const bp = c.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 1800;
      bp.Q.value = 0.8;
      const ng = c.createGain();
      ng.gain.value = 0.35;
      o1.connect(lp);
      o2.connect(lp);
      lp.connect(this.hum);
      nz.connect(bp).connect(ng).connect(this.hum);
      this.hum.connect(this.sfx);
      o1.start();
      o2.start();
      nz.start();
      // wind: looped noise that gets louder and brighter with speed
      const wn = c.createBufferSource();
      wn.buffer = this.noiseBuf;
      wn.loop = true;
      this.windF = c.createBiquadFilter();
      this.windF.type = 'bandpass';
      this.windF.frequency.value = 500;
      this.windF.Q.value = 0.6;
      this.wind = c.createGain();
      this.wind.gain.value = 0;
      wn.connect(this.windF).connect(this.wind).connect(this.sfx);
      wn.start(0, 0.37);
    }
    if (this.ctx.state !== 'running')
      this.ctx.resume().then(() => {
        // the start chime asked for while the sound was still waking up
        if (this.late && performance.now() - this.late.at < 400) this.play(...this.late.args);
        this.late = null;
      }, () => {});
  }

  setMuted(m) {
    this.muted = m;
    try {
      localStorage.setItem('chase.muted', m ? '1' : '0');
    } catch (e) {}
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.8, this.ctx.currentTime, 0.02);
  }

  suspend() {
    if (this.ctx && this.ctx.state === 'running') this.ctx.suspend().catch(() => {});
  }
  resume() {
    if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
  }

  get ok() {
    return this.ctx && this.ctx.state === 'running' && !this.muted;
  }

  tone(f0, f1, dur, type = 'square', vol = 0.2, delay = 0, dest) {
    const c = this.ctx;
    const t = c.currentTime + delay;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(dest || this.sfx);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  noise(dur, freq, vol = 0.3, type = 'bandpass', q = 1, delay = 0, f1, dest) {
    const c = this.ctx;
    const t = c.currentTime + delay;
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(freq, t);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(f).connect(g).connect(dest || this.sfx);
    s.start(t, Math.random() * 0.5);
    s.stop(t + dur + 0.02);
  }

  play(name, a, b) {
    if (!this.ok) {
      if (name === 'start' && this.ctx && !this.muted) this.late = { at: performance.now(), args: [name] };
      return;
    }
    switch (name) {
      case 'lane':
        this.noise(0.09, 1400, 0.22, 'bandpass', 1.2, 0, a > 0 ? 3200 : 900);
        break;
      case 'edge':
        this.tone(140, 90, 0.08, 'square', 0.12);
        break;
      case 'jump':
        this.tone(330, 760, 0.16, 'square', 0.13);
        break;
      case 'land':
        this.noise(0.06, 500, 0.18, 'lowpass', 0.7);
        if (a > 0) this.tone(190, 120, 0.09, 'triangle', 0.16); // a tin roof
        break;
      case 'slide':
      case 'dive':
        this.noise(0.28, 2600, 0.16, 'bandpass', 0.7, 0, 600);
        break;
      case 'fish': {
        const n = PENTA[Math.min(a - 1, PENTA.length - 1) % PENTA.length] + 12 * Math.floor((a - 1) / PENTA.length);
        const f = 880 * Math.pow(2, Math.min(n, 24) / 12);
        this.tone(f, f, 0.09, 'triangle', 0.16);
        this.tone(f * 1.5, f * 1.5, 0.12, 'sine', 0.1, 0.05);
        break;
      }
      case 'near':
        this.whoosh(b || 0, 0.5);
        this.tone(988, 1318, 0.18, 'triangle', 0.12, 0.08);
        break;
      case 'pass':
        this.whoosh(b || 0, 0.16);
        break;
      case 'hop':
      case 'duck':
        this.tone(660, 990, 0.08, 'triangle', 0.08);
        break;
      case 'stumble':
        this.tone(220, 70, 0.32, 'sawtooth', 0.22);
        this.noise(0.25, 300, 0.4, 'lowpass', 0.8);
        break;
      case 'bump':
        this.noise(0.12, 900, 0.3, 'bandpass', 1.4);
        break;
      case 'smash':
        this.noise(0.3, 1200, 0.45, 'bandpass', 0.6, 0, 200);
        this.tone(160, 60, 0.25, 'square', 0.2);
        break;
      case 'boost':
        for (let i = 0; i < 6; i++) this.tone(440 * Math.pow(2, i / 4), 440 * Math.pow(2, i / 4), 0.12, 'square', 0.1, i * 0.05);
        break;
      case 'boostEnd':
        this.tone(660, 330, 0.25, 'triangle', 0.12);
        break;
      case 'pull': // a vehicle signals and pulls out: two ticks of its blinker
        this.tone(1250, 1100, 0.03, 'square', 0.05);
        this.tone(900, 800, 0.03, 'square', 0.05, 0.16);
        break;
      case 'drop':
        this.noise(0.12, 420, 0.28, 'lowpass', 1);
        this.tone(170, 110, 0.1, 'triangle', 0.12, 0.02);
        break;
      case 'scrape':
        this.noise(0.22, 3600, 0.2, 'bandpass', 2.5, 0, 2200);
        break;
      case 'caught':
        this.noise(1.1, 200, 0.5, 'bandpass', 1.5, 0, 3000);
        this.tone(600, 80, 1.0, 'sawtooth', 0.2);
        break;
      case 'crash':
        this.noise(0.5, 400, 0.7, 'lowpass', 0.6);
        this.tone(120, 40, 0.5, 'square', 0.3);
        break;
      case 'hint':
        this.tone(784, 784, 0.07, 'triangle', 0.1);
        this.tone(1046, 1046, 0.1, 'triangle', 0.1, 0.08);
        break;
      case 'start':
        [523, 659, 784, 1046].forEach((f, i) => this.tone(f, f, 0.12, 'square', 0.1, i * 0.08));
        break;
      case 'record':
        [784, 988, 1175, 1568].forEach((f, i) => this.tone(f, f, 0.18, 'triangle', 0.14, i * 0.1));
        break;
      case 'click':
        this.tone(900, 900, 0.04, 'triangle', 0.08);
        break;
    }
  }

  // speed 0..1 (and boosting): wind rush; 0 when not running
  setWind(sp, boost = 0) {
    if (!this.ctx || !this.wind) return;
    const t = this.ctx.currentTime;
    this.wind.gain.setTargetAtTime(this.muted ? 0 : 0.05 + sp * sp * 0.2 + boost * 0.08, t, 0.15);
    this.windF.frequency.setTargetAtTime(450 + sp * 1300 + boost * 600, t, 0.15);
  }
  stopWind() {
    if (this.wind) this.wind.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
  }

  // a whoosh that sweeps past on one side (-1 left, 1 right)
  whoosh(side, vol = 0.4) {
    const c = this.ctx;
    const t = c.currentTime;
    const s = c.createBufferSource();
    s.buffer = this.noiseBuf;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 1.6;
    f.frequency.setValueAtTime(700, t);
    f.frequency.exponentialRampToValueAtTime(3200, t + 0.12);
    f.frequency.exponentialRampToValueAtTime(500, t + 0.4);
    const g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.1);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
    let out = g;
    if (c.createStereoPanner) {
      const p = c.createStereoPanner();
      p.pan.setValueAtTime(side * 0.35, t);
      p.pan.linearRampToValueAtTime(side * 0.95, t + 0.35);
      g.connect(p);
      out = p;
    }
    s.connect(f).connect(g);
    out.connect(this.sfx);
    s.start(t, Math.random() * 0.5);
    s.stop(t + 0.45);
  }

  // closeness 0..1 of the robot vacuum
  setDanger(d) {
    this.danger = d;
    if (!this.ctx) return;
    this.hum.gain.setTargetAtTime(this.muted ? 0 : d * d * 0.28, this.ctx.currentTime, 0.08);
  }

  startMusic() {
    if (!this.ctx || this.music) return;
    this.music = true;
    this.step16 = 0;
    this.nextT = this.ctx.currentTime + 0.05;
    clearInterval(this.timer);
    this.timer = setInterval(() => this.schedule(), 30);
  }
  stopMusic() {
    this.music = false;
    clearInterval(this.timer);
  }
  setTempo(speedFrac) {
    this.tempo = 122 + 36 * speedFrac;
  }

  schedule() {
    const c = this.ctx;
    if (!c || c.state !== 'running') return;
    const spb = 60 / this.tempo / 4;
    while (this.nextT < c.currentTime + 0.12) {
      const s = this.step16 % 16;
      const bar = Math.floor(this.step16 / 16) % 4;
      const t = this.nextT - c.currentTime;
      if (!this.muted && t > -0.01) {
        const d = Math.max(0, t);
        if (s % 4 === 0) this.tone(140, 45, 0.16, 'sine', 0.5, d, this.mus);
        if (s % 2 === 1) this.noise(0.03, 8000, 0.09, 'highpass', 0.7, d, undefined, this.mus);
        if (s === 4 || s === 12) this.noise(0.12, 1800, 0.22, 'bandpass', 0.6, d, undefined, this.mus);
        const roots = [0, 0, -4, -2][bar];
        const bass = [0, 0, 12, 0, 7, 0, 10, 12][s % 8];
        if (s % 2 === 0) {
          const f = 55 * Math.pow(2, (roots + bass) / 12);
          this.tone(f, f, spb * 1.6, 'triangle', 0.22, d, this.mus);
        }
        if (this.danger > 0.55 && s % 8 === 0) this.tone(70, 40, 0.18, 'sine', 0.5 * this.danger, d, this.mus);
        if (bar >= 2 && (s === 0 || s === 3 || s === 6 || s === 10)) {
          const lead = [12, 15, 17, 19, 22, 24];
          const n = lead[(s + bar * 3) % lead.length] + roots;
          const f = 220 * Math.pow(2, n / 12);
          this.tone(f, f, spb * 1.4, 'square', 0.06, d, this.mus);
        }
      }
      this.nextT += spb;
      this.step16++;
    }
  }
}
