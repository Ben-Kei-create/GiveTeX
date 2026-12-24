// すべて WebAudio で合成する音。外部ファイルなし。
let ctx = null, master = null, verb = null, verbIn = null, noiseBuf = null;
let windGain = null, heartGain = null, breathGain = null;

function makeNoise() {
  const len = ctx.sampleRate * 2;
  const b = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return b;
}
function makeImpulse(sec, decay) {
  const len = Math.floor(ctx.sampleRate * sec);
  const b = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
  }
  return b;
}

export function initAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain(); master.gain.value = 0.8; master.connect(ctx.destination);
  verb = ctx.createConvolver(); verb.buffer = makeImpulse(3.2, 2.6);
  verbIn = ctx.createGain(); verbIn.gain.value = 0.45;
  verbIn.connect(verb); verb.connect(master);
  noiseBuf = makeNoise();
  startWind();
  startBody();
}
export function setMasterVolume(v) { if (master) master.gain.setTargetAtTime(v, ctx.currentTime, 0.3); }
export function suspend(on) { if (!ctx) return; on ? ctx.suspend() : ctx.resume(); }

function noiseSrc(loop = false) {
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; s.loop = loop;
  s.playbackRate.value = 0.8 + Math.random() * 0.4;
  return s;
}
function out(node, pan = 0, wet = 0.3) {
  const p = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  if (p) { p.pan.value = Math.max(-1, Math.min(1, pan)); node.connect(p); p.connect(master); }
  else node.connect(master);
  if (wet > 0) { const w = ctx.createGain(); w.gain.value = wet; node.connect(w); w.connect(verbIn); }
}
function env(g, t0, a, peak, d) {
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak, t0 + a);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + a + d);
}

// 鉄砲。dist はメートル。音は秒速340mで届く。
export function gunshot(dist = 0, pan = 0, own = false) {
  if (!ctx) return;
  const delay = own ? 0 : dist / 340;
  const t0 = ctx.currentTime + delay;
  const vol = own ? 1.0 : Math.min(0.9, 9 / (8 + dist));
  const cutoff = own ? 9000 : Math.max(500, 8000 - dist * 45);
  const n = noiseSrc();
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = cutoff;
  const g = ctx.createGain();
  env(g, t0, 0.004, vol, own ? 0.55 : 0.4 + dist * 0.004);
  n.connect(f); f.connect(g); out(g, pan, own ? 0.35 : 0.6);
  n.start(t0); n.stop(t0 + 1.4);
  const o = ctx.createOscillator(); o.type = 'sine';
  o.frequency.setValueAtTime(own ? 110 : 80, t0); o.frequency.exponentialRampToValueAtTime(35, t0 + 0.25);
  const og = ctx.createGain(); env(og, t0, 0.003, vol * (own ? 1.0 : 0.6), 0.28);
  o.connect(og); out(og, pan, 0.2); o.start(t0); o.stop(t0 + 0.4);
}
export function volley(dist, pan, count) {
  for (let i = 0; i < count; i++) setTimeout(() => gunshot(dist + Math.random() * 8, pan + (Math.random() - 0.5) * 0.3), Math.random() * 600);
}
export function hiss() {
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const n = noiseSrc(); const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = 3500;
  const g = ctx.createGain(); env(g, t0, 0.01, 0.18, 0.14);
  n.connect(f); f.connect(g); out(g, 0.2, 0); n.start(t0); n.stop(t0 + 0.2);
}
export function whiz(pan = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const n = noiseSrc(); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 6;
  f.frequency.setValueAtTime(5000, t0); f.frequency.exponentialRampToValueAtTime(1200, t0 + 0.18);
  const g = ctx.createGain(); env(g, t0, 0.02, 0.5, 0.16);
  n.connect(f); f.connect(g); out(g, pan, 0.05); n.start(t0); n.stop(t0 + 0.3);
}
export function thud(vol = 0.5, pan = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const n = noiseSrc(); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 280;
  const g = ctx.createGain(); env(g, t0, 0.005, vol, 0.25);
  n.connect(f); f.connect(g); out(g, pan, 0.1); n.start(t0); n.stop(t0 + 0.4);
}
export function clash(dist = 2, pan = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + dist / 340;
  const vol = Math.min(0.5, 3 / (2 + dist));
  [1830, 2710, 4120, 5300].forEach((fr, i) => {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = fr * (0.97 + Math.random() * 0.06);
    const g = ctx.createGain(); env(g, t0, 0.002, vol / (i + 1.5), 0.25 + Math.random() * 0.2);
    o.connect(g); out(g, pan, 0.3); o.start(t0); o.stop(t0 + 0.6);
  });
  thud(vol * 0.6, pan);
}
export function swish() {
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const n = noiseSrc(); const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 2;
  f.frequency.setValueAtTime(700, t0); f.frequency.exponentialRampToValueAtTime(2600, t0 + 0.14);
  const g = ctx.createGain(); env(g, t0, 0.04, 0.22, 0.12);
  n.connect(f); f.connect(g); out(g, 0, 0); n.start(t0); n.stop(t0 + 0.25);
}
export function ramrod() {
  if (!ctx) return;
  for (let i = 0; i < 3; i++) {
    const t0 = ctx.currentTime + 0.9 + i * 0.32;
    const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 900 + Math.random() * 300;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 2200;
    const g = ctx.createGain(); env(g, t0, 0.002, 0.08, 0.05);
    o.connect(f); f.connect(g); out(g, 0.1, 0); o.start(t0); o.stop(t0 + 0.1);
  }
}
export function step(vol = 0.06) {
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const n = noiseSrc(); const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 600 + Math.random() * 300;
  const g = ctx.createGain(); env(g, t0, 0.01, vol, 0.09);
  n.connect(f); f.connect(g); out(g, 0, 0); n.start(t0); n.stop(t0 + 0.15);
}
// 法螺貝
export function conch(dist = 200, pan = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + 0.05;
  const vol = Math.min(0.35, 40 / (40 + dist));
  const base = 196 + Math.random() * 20;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.4);
  g.gain.setValueAtTime(vol, t0 + 2.2);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.2);
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 650; f.Q.value = 3;
  [1, 2, 3].forEach(h => {
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(base * h * 0.94, t0);
    o.frequency.linearRampToValueAtTime(base * h, t0 + 0.6);
    o.frequency.linearRampToValueAtTime(base * h * 0.97, t0 + 3.0);
    const lfo = ctx.createOscillator(); lfo.frequency.value = 5.2;
    const lg = ctx.createGain(); lg.gain.value = 3 * h; lfo.connect(lg); lg.connect(o.frequency);
    const hg = ctx.createGain(); hg.gain.value = 0.6 / h;
    o.connect(hg); hg.connect(f); o.start(t0); o.stop(t0 + 3.3); lfo.start(t0); lfo.stop(t0 + 3.3);
  });
  f.connect(g); out(g, pan, 0.9);
}
// 陣太鼓
export function drum(dist = 60, pan = 0, beats = 6) {
  if (!ctx) return;
  const vol = Math.min(0.6, 30 / (30 + dist));
  for (let i = 0; i < beats; i++) {
    const t0 = ctx.currentTime + dist / 340 + i * (i % 3 === 2 ? 0.7 : 0.42);
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(95, t0); o.frequency.exponentialRampToValueAtTime(48, t0 + 0.3);
    const g = ctx.createGain(); env(g, t0, 0.004, vol, 0.45);
    o.connect(g); out(g, pan, 0.6); o.start(t0); o.stop(t0 + 0.6);
  }
}
// 鬨の声。大勢の声の塊。
export function shout(dist = 80, pan = 0, size = 1) {
  if (!ctx) return;
  const t0 = ctx.currentTime + dist / 340;
  const vol = Math.min(0.4, 25 / (25 + dist)) * size;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.5);
  g.gain.setValueAtTime(vol, t0 + 1.4);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 2.6);
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 750; f.Q.value = 1.4;
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = Math.max(900, 3500 - dist * 10);
  for (let i = 0; i < 10; i++) {
    const o = ctx.createOscillator(); o.type = 'sawtooth';
    const fr = 110 + Math.random() * 120;
    o.frequency.setValueAtTime(fr, t0); o.frequency.linearRampToValueAtTime(fr * (1.05 + Math.random() * 0.15), t0 + 0.8);
    o.frequency.linearRampToValueAtTime(fr * 0.9, t0 + 2.5);
    const vg = ctx.createGain(); vg.gain.value = 0.08;
    o.connect(vg); vg.connect(f); o.start(t0); o.stop(t0 + 2.7);
  }
  const n = noiseSrc(); const ng = ctx.createGain(); ng.gain.value = 0.25; n.connect(ng); ng.connect(f); n.start(t0); n.stop(t0 + 2.7);
  f.connect(lp); lp.connect(g); out(g, pan, 0.7);
}
function startWind() {
  const n = noiseSrc(true);
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 380;
  windGain = ctx.createGain(); windGain.gain.value = 0.05;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
  const lg = ctx.createGain(); lg.gain.value = 0.03; lfo.connect(lg); lg.connect(windGain.gain);
  n.connect(f); f.connect(windGain); windGain.connect(master); n.start(); lfo.start();
}
// 傷ついたときの鼓動と息
function startBody() {
  heartGain = ctx.createGain(); heartGain.gain.value = 0; heartGain.connect(master);
  breathGain = ctx.createGain(); breathGain.gain.value = 0; breathGain.connect(master);
  const n = noiseSrc(true);
  const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 0.8;
  const am = ctx.createGain(); am.gain.value = 0;
  const lfo = ctx.createOscillator(); lfo.frequency.value = 0.45;
  const lg = ctx.createGain(); lg.gain.value = 0.5; lfo.connect(lg); lg.connect(am.gain);
  n.connect(f); f.connect(am); am.connect(breathGain); n.start(); lfo.start();
  const beat = () => {
    if (ctx && heartGain.gain.value > 0.01) {
      [0, 0.22].forEach((d, i) => {
        const t0 = ctx.currentTime + d;
        const o = ctx.createOscillator(); o.type = 'sine';
        o.frequency.setValueAtTime(62, t0); o.frequency.exponentialRampToValueAtTime(38, t0 + 0.15);
        const g = ctx.createGain(); env(g, t0, 0.005, i ? 0.5 : 0.8, 0.18);
        o.connect(g); g.connect(heartGain); o.start(t0); o.stop(t0 + 0.3);
      });
    }
    setTimeout(beat, 820);
  };
  beat();
}
let hurtLv = 0, exertLv = 0;
function applyBody() {
  if (!ctx) return;
  heartGain.gain.setTargetAtTime(hurtLv * 0.9, ctx.currentTime, 0.5);
  breathGain.gain.setTargetAtTime(Math.max(hurtLv * 0.12, exertLv * 0.06), ctx.currentTime, 0.6);
}
export function setHurt(level) { hurtLv = level; applyBody(); }   // 0..1
export function setExertion(level) { if (Math.abs(level - exertLv) > 0.05) { exertLv = level; applyBody(); } }
