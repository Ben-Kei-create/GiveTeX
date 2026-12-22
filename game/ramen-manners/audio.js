// Every sound is made with WebAudio at runtime: the dry winter wind, trucks on the national road, the kitchen
// (boiling pots, the extractor fan, clinks), slurping, the bell, the ticket machine, the 出禁 sting, the telop
// "pop", little voices for the telop, and a low drone that grows more wrong with each bowl.
export class Sfx {
  constructor() { this.ctx = null; this.muted = false; this.loopsOn = {}; this.nextClink = 0; this.nextMotif = 8; this.nextBubble = 0; this.slurpOn = false; }
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return;
    const c = this.ctx = new AC();
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 0.85; this.master.connect(c.destination);
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4; comp.connect(this.master);
    this.bus = c.createGain(); this.bus.connect(comp);
    this.duck = c.createGain(); this.duck.connect(this.bus); // ambience goes through here so the bell can silence the shop
    this.verb = c.createConvolver(); this.verb.buffer = this.impulse(1.6);
    this.verbIn = c.createGain(); this.verbIn.gain.value = 0.22; this.verbIn.connect(this.verb); this.verb.connect(this.bus);
    this.dry = c.createGain(); this.dry.connect(this.bus); this.dry.connect(this.verbIn);
    this.noiseBuf = this.noiseBuffer(2.5);
    // wind: noise through a band-pass that breathes with the gusts
    this.wind = this.loopNoise('bandpass', 420, 0.6, this.duck);
    this.road = this.loopNoise('lowpass', 140, 0.5, this.duck);
    // kitchen: low rumble of burners, and the extractor fan
    this.burn = this.loopNoise('lowpass', 260, 0.7, this.duck);
    this.fan = this.loopTone('sawtooth', 98, this.duck, 380);
    // the drone: two detuned tones, opening up with the madness
    this.drone = c.createGain(); this.drone.gain.value = 0; this.drone.connect(this.dry);
    this.droneF = c.createBiquadFilter(); this.droneF.type = 'lowpass'; this.droneF.frequency.value = 400; this.droneF.connect(this.drone);
    this.droneO = [55, 55 * 1.007, 82.4].map((f) => { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(this.droneF); o.start(); return o; });
    // engine idle
    this.eng = this.loopTone('sawtooth', 38, this.bus, 220); this.engOn = false;
    // continuous actions
    this.slurpG = this.loopNoise('bandpass', 900, 3, this.dry);
    this.pourG = this.loopNoise('bandpass', 2400, 1.2, this.dry);
    this.gulpG = this.loopNoise('lowpass', 500, 1, this.dry);
    this.wipeG = this.loopNoise('highpass', 2600, 0.7, this.dry);
    this.amb('out');
  }
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.85, this.ctx.currentTime, 0.05); }
  impulse(sec) {
    const c = this.ctx, n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.6); }
    return b;
  }
  noiseBuffer(sec) { const n = Math.floor(this.ctx.sampleRate * sec), b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; return b; }
  loopNoise(type, f, q, dest) {
    const c = this.ctx, s = c.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const fl = c.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = c.createGain(); g.gain.value = 0;
    s.connect(fl).connect(g).connect(dest); s.start();
    return { g, f: fl };
  }
  loopTone(type, f, dest, lp = 2000) {
    const c = this.ctx, o = c.createOscillator(); o.type = type; o.frequency.value = f;
    const fl = c.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp;
    const g = c.createGain(); g.gain.value = 0;
    o.connect(fl).connect(g).connect(dest); o.start();
    return { g, f: fl, o };
  }
  set(node, v, tc = 0.08) { if (node && this.ctx) node.g.gain.setTargetAtTime(v, this.ctx.currentTime, tc); }
  env(g, t, a, peak, r) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + r); }
  tone(freq, type, dur, vol = 0.1, delay = 0, slideTo = null, attack = 0.006, dest = null) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    this.env(g, t, attack, vol, dur);
    o.connect(g).connect(dest || this.dry); o.start(t); o.stop(t + dur + attack + 0.05);
  }
  noise(dur, freq, vol = 0.1, delay = 0, type = 'lowpass', q = 1, attack = 0.004, sweepTo = null, dest = null) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay, s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
    const g = this.ctx.createGain(); this.env(g, t, attack, vol, dur);
    s.connect(f).connect(g).connect(dest || this.dry); s.start(t, Math.random() * 2); s.stop(t + dur + attack + 0.1);
  }
  amb(kind) { this.where = kind; }
  engine(on) { this.engOn = on; if (this.ctx) this.set(this.eng, on ? 0.05 : 0, 0.3); }
  slurp(on) { if (on === this.slurpOn || !this.ctx) return; this.slurpOn = on; this.set(this.slurpG, on ? 0.22 : 0, on ? 0.02 : 0.05); }
  pour(on) { if (this.ctx) this.set(this.pourG, on ? 0.1 : 0, 0.03); }
  gulp(on) { if (this.ctx) this.set(this.gulpG, on ? 0.2 : 0, 0.05); }
  wipe(on) { if (this.ctx) this.set(this.wipeG, on ? 0.05 : 0, 0.03); }
  // three regulars slurping together: short rising noise bursts, a little out of step
  chorus(k = 1) {
    if (!this.ctx) return;
    for (let i = 0; i < 3; i++) { const d = i * 0.06 + Math.random() * 0.03; this.noise(0.32, 700 + i * 120, 0.06 * k, d, 'bandpass', 4, 0.02, 1800); this.noise(0.18, 1400, 0.03 * k, d + 0.2, 'bandpass', 3, 0.01, 2600); }
  }
  truck() { if (!this.ctx) return; this.noise(6, 120, 0.12, 0, 'lowpass', 0.8, 2.5, 220, this.duck); this.tone(48, 'sawtooth', 5, 0.02, 0.5, 70, 2, this.duck); }
  voice(who, n) {
    if (!this.ctx) return;
    const base = who === 'ura' ? 85 : who === 'taisho' ? 120 : who === 'okami' ? 440 : who === 'joren' ? 200 : who === 'you' ? 300 : 260;
    const type = who === 'taisho' || who === 'ura' ? 'square' : 'triangle';
    for (let i = 0; i < Math.min(n, 12); i++) this.tone(base * (1 + (Math.random() - 0.5) * 0.25), type, 0.05, who === 'taisho' ? 0.03 : 0.035, i * 0.07);
  }
  play(name) {
    if (!this.ctx) return;
    const T = this;
    switch (name) {
      case 'tap': T.tone(1200, 'sine', 0.04, 0.05); break;
      case 'step': T.noise(0.07, 500, 0.09, 0, 'lowpass', 1); T.tone(95, 'sine', 0.06, 0.06); break;
      case 'stepIn': T.noise(0.05, 1400, 0.07, 0, 'bandpass', 2); T.tone(140, 'sine', 0.05, 0.05); break;
      case 'click': T.noise(0.03, 3000, 0.12, 0, 'highpass', 1); T.tone(800, 'square', 0.02, 0.04); break;
      case 'choice': T.tone(880, 'triangle', 0.08, 0.08); T.tone(1320, 'triangle', 0.1, 0.06, 0.06); break;
      case 'telop': T.tone(1568, 'sine', 0.07, 0.06); T.tone(2093, 'sine', 0.09, 0.05, 0.05); break;
      case 'brake': T.noise(0.5, 900, 0.1, 0, 'bandpass', 2, 0.02, 400); break;
      case 'bump': T.tone(70, 'sine', 0.3, 0.4, 0, 40); T.noise(0.2, 300, 0.3); break;
      case 'scrape': T.noise(1.0, 600, 0.1, 0, 'bandpass', 5, 0.1, 200); T.tone(220, 'sawtooth', 1.0, 0.03, 0, 110); break;
      case 'cardoor': T.noise(0.08, 1500, 0.2); T.tone(90, 'sine', 0.2, 0.3, 0.05, 60); break;
      case 'write': for (let i = 0; i < 6; i++) T.noise(0.06, 4000, 0.06, i * 0.09, 'bandpass', 2); break;
      case 'doorchime': T.tone(1046, 'sine', 0.5, 0.1); T.tone(784, 'sine', 0.7, 0.1, 0.35); T.noise(0.6, 600, 0.05, 0, 'bandpass', 1); break;
      case 'paper': T.noise(0.12, 3000, 0.08, 0, 'highpass', 0.7); break;
      case 'whirr': T.tone(180, 'sawtooth', 0.7, 0.04, 0, 140, 0.05); T.noise(0.7, 800, 0.04, 0, 'bandpass', 3); break;
      case 'beep': T.tone(660, 'square', 0.18, 0.06); T.tone(440, 'square', 0.25, 0.06, 0.2); break;
      case 'beep2': T.tone(1318, 'square', 0.08, 0.05); break;
      case 'print': for (let i = 0; i < 5; i++) T.noise(0.05, 1800, 0.08, i * 0.07, 'bandpass', 3); break;
      case 'coin': T.tone(2200, 'sine', 0.25, 0.08); T.tone(3300, 'sine', 0.2, 0.05, 0.05); break;
      case 'stool': T.noise(0.15, 300, 0.15); T.tone(110, 'sine', 0.15, 0.12); break;
      case 'bag': T.noise(0.2, 900, 0.1, 0, 'bandpass', 1); break;
      case 'tick': T.tone(1600, 'square', 0.03, 0.04); break;
      case 'bowl': T.tone(320, 'sine', 0.12, 0.15); T.noise(0.08, 900, 0.12); break;
      case 'shutter': T.noise(0.05, 5000, 0.2, 0, 'highpass', 1); T.noise(0.06, 3000, 0.15, 0.08, 'highpass', 1); break;
      case 'sip': T.noise(0.45, 600, 0.12, 0, 'bandpass', 3, 0.05, 1200); break;
      case 'garlic': T.noise(0.1, 2000, 0.06); T.tone(700, 'sine', 0.05, 0.04, 0.05); break;
      case 'bell': [2637, 3951, 5274].forEach((f, i) => T.tone(f, 'sine', 1.6, 0.12 / (i + 1))); if (this.duck) { this.duck.gain.setTargetAtTime(0.05, this.ctx.currentTime, 0.05); } break;
      case 'bell2': [2349, 3520].forEach((f, i) => T.tone(f, 'sine', 1.0, 0.08 / (i + 1))); if (this.duck) this.duck.gain.setTargetAtTime(1, this.ctx.currentTime + 0.2, 0.3); break;
      case 'snap': T.noise(0.06, 2400, 0.2); T.tone(500, 'sine', 0.08, 0.1, 0, 200); break;
      case 'whoosh': T.noise(1.2, 300, 0.2, 0, 'bandpass', 1, 0.4, 2500); break;
      case 'creak': T.tone(180, 'sawtooth', 0.8, 0.03, 0, 140, 0.2); break;
      case 'taiko': T.tone(80, 'sine', 0.5, 0.5, 0, 45); T.noise(0.15, 200, 0.4); T.tone(80, 'sine', 0.4, 0.35, 0.28, 45); break;
      case 'ban':
        T.noise(0.25, 1200, 0.25, 0, 'bandpass', 2, 0.01, 300);           // record scratch
        T.tone(65, 'sine', 0.7, 0.6, 0.12, 40); T.noise(0.25, 180, 0.5, 0.12); // the drum
        T.tone(392, 'square', 0.18, 0.06, 0.5); T.tone(370, 'square', 0.18, 0.06, 0.7); T.tone(349, 'square', 0.4, 0.06, 0.9); // the sad trombone, roughly
        if (this.duck) { this.duck.gain.setTargetAtTime(0.1, this.ctx.currentTime, 0.05); this.duck.gain.setTargetAtTime(1, this.ctx.currentTime + 2.6, 0.3); }
        break;
      default: break;
    }
  }
  // a short pentatonic phrase on a reedy tone, like a night noodle cart far away (our own tune)
  motif(detune = 0) {
    const notes = [69, 72, 74, 72, 69, 0, 67, 69];
    notes.forEach((m, i) => { if (!m) return; const f = 440 * Math.pow(2, (m - 69 + detune * (i % 2 ? 0.5 : -0.3)) / 12); this.tone(f, 'square', 0.28, 0.018, i * 0.3, null, 0.04, this.duck); this.tone(f * 2, 'sine', 0.28, 0.01, i * 0.3, null, 0.04, this.duck); });
  }
  update(S, dt) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const inside = S.env > 0.5, gust = S.gust || 0.6, playing = S.mode === 'play' || S.mode === 'ban' || S.mode === 'ending' || S.mode === 'card';
    const dawn = S.dawn || 0;
    this.set(this.wind, (inside ? 0.015 : 0.09 + gust * 0.08) * (1 - dawn), 0.3);
    this.wind.f.frequency.setTargetAtTime(300 + gust * 400, now, 0.4);
    this.set(this.road, inside ? 0.01 : 0.04, 0.5);
    this.set(this.burn, inside ? 0.08 : 0.004, 0.4);
    this.set(this.fan, inside ? 0.012 : 0.001, 0.4);
    const psy = S.psy || 0;
    this.drone.gain.setTargetAtTime(playing ? 0.012 + psy * 0.05 : 0.008, now, 1);
    this.droneF.frequency.setTargetAtTime(260 + psy * 900 + Math.sin(S.t * 0.3) * 80, now, 0.5);
    this.droneO[1].frequency.setTargetAtTime(55 * (1.007 + psy * 0.03), now, 1);
    if (this.slurpOn) this.slurpG.f.frequency.setTargetAtTime(700 + Math.abs(Math.sin(S.t * 9)) * 900, now, 0.02);
    // kitchen clinks and bubbles
    if (inside && playing) {
      this.nextClink -= dt; this.nextBubble -= dt;
      if (this.nextClink < 0) { this.nextClink = 1.5 + Math.random() * 4; this.tone(1800 + Math.random() * 1500, 'sine', 0.12, 0.02, 0, null, 0.002, this.duck); }
      if (this.nextBubble < 0) { this.nextBubble = 0.1 + Math.random() * 0.3; this.tone(200 + Math.random() * 300, 'sine', 0.05, 0.012, 0, 400, 0.01, this.duck); }
    }
    // the far-away tune, more out of tune each bowl
    if (playing) { this.nextMotif -= dt; if (this.nextMotif < 0) { this.nextMotif = 40 + Math.random() * 30; this.motif(S.bowl > 1 ? psy * 2 : 0); } }
    if (dawn > 0.3 && Math.random() < dt * 1.5) { const f = 2400 + Math.random() * 1600; this.tone(f, 'sine', 0.08, 0.02, 0, f * 1.3); this.tone(f * 1.2, 'sine', 0.06, 0.015, 0.1, f); }
  }
}
