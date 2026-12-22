// RAMEN MANNERS: the browser shell. WebGL2 renderer, the TV-style telop at the bottom, choices, the house
// rules sheet, the 出禁 card, meters, the certificate, and input (mouse, keyboard, touch).
import { Renderer } from './gl.js?v=4';
import { buildWorld } from './world.js?v=4';
import { createGame } from './game.js?v=4';
import { UI, WHO } from './i18n.js';
import { Sfx } from './audio.js?v=4';
import * as T from './tex.js?v=4';

const SERIES = { label: 'NIGHT DIORAMA', no: '11' };
const AUTHOR = 'Wonderloom';
const KEY = 'ramenmanners';
const $ = (s) => document.querySelector(s);
const params = new URLSearchParams(location.search);
// in-app browsers (YouTube, X …) often report English even on a Japanese phone, so look wider; a choice made once is kept
function detectLang() {
  try { const s = localStorage.getItem(KEY + '.lang'); if (s === 'ja' || s === 'en') return s; } catch (e) { /* private mode */ }
  const ls = [...(navigator.languages || []), navigator.language || ''].map((l) => String(l).toLowerCase());
  if (ls.some((l) => l.startsWith('ja'))) return 'ja';
  try { if ((Intl.DateTimeFormat().resolvedOptions().timeZone || '') === 'Asia/Tokyo') return 'ja'; } catch (e) { /* old browser */ }
  return 'en';
}
let lang = detectLang();
if (params.get('lang') === 'ja' || params.get('lang') === 'en') lang = params.get('lang');
function switchLang() { lang = lang === 'ja' ? 'en' : 'ja'; try { localStorage.setItem(KEY + '.lang', lang); } catch (e) { /* private mode */ } applyLang(); }
const U = () => UI[lang];
const isTouch = ('ontouchstart' in window) || !!(window.matchMedia && matchMedia('(pointer: coarse)').matches);
document.body.classList.toggle('touch', isTouch);
const settings = { sens: 1, quality: isTouch ? 'low' : 'high' };
try { Object.assign(settings, JSON.parse(localStorage.getItem(KEY + '.settings') || '{}')); } catch (e) { /* ignore */ }
const saveSettings = () => { try { localStorage.setItem(KEY + '.settings', JSON.stringify(settings)); } catch (e) { /* ignore */ } };
const storage = { getItem: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, setItem: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } } };

// ------------------------------------------------------------- renderer
const canvas = $('#scene');
let R;
try { R = new Renderer(canvas, { antialias: !isTouch }); } catch (e) {
  $('#title .card').innerHTML = `<h1 class="logo">${U().title}</h1><p>${U().noWebgl}</p><p class="webgl-fix">${U().noWebglFix}</p>`;
  $('#title').classList.add('show');
  throw e;
}
const sfx = new Sfx();

// ------------------------------------------------------------- UI the game drives
let telopTimer = null, choiceCb = null, choiceTimer = null, choiceLimit = 0, choiceT = 0;
const ui = {
  telop(who, text, o = {}) {
    if (!text) return;
    const el = $('#telop'), w = who ? WHO[who] : null;
    el.className = 'show' + (o.big ? ' big' : '') + (o.narr || !w ? ' narr' : '');
    $('#telopWho').textContent = w ? w[lang] : '';
    $('#telopWho').style.background = w ? w.col : '';
    $('#telopText').textContent = text;
    $('#telopText').style.setProperty('--edge', w ? w.col : '#1a1a1a');
    void el.offsetWidth; el.classList.add('pop');
    if (o.big || who) sfx.play('telop');
    clearTimeout(telopTimer);
    telopTimer = setTimeout(() => el.classList.remove('show', 'pop'), 1600 + text.length * 90);
  },
  guide(a) {
    const g = $('#guide');
    if (a === null || a === undefined) { g.className = ''; return; }
    g.className = 'show ' + (a > 0 ? 'l' : 'r');
  },
  hint(text) { $('#hintText').textContent = text || ''; $('#hint').classList.toggle('show', !!text); },
  choose(labels, cb, limit = 0) {
    const el = $('#choices');
    if (!labels) { el.classList.remove('show'); choiceCb = null; return; }
    el.innerHTML = '';
    labels.forEach((l, i) => {
      const b = document.createElement('button');
      b.innerHTML = (isTouch ? '' : `<kbd>${i + 1}</kbd>`) + '<span></span>';
      b.querySelector('span').textContent = l;
      b.addEventListener('click', (e) => { e.stopPropagation(); pickChoice(i); });
      b.addEventListener('touchstart', (e) => { e.stopPropagation(); }, { passive: true });
      el.appendChild(b);
    });
    const bar = document.createElement('div'); bar.className = 'bar'; bar.innerHTML = '<i></i>'; el.appendChild(bar);
    bar.style.display = limit ? '' : 'none';
    choiceCb = cb; choiceLimit = limit; choiceT = 0;
    el.classList.add('show');
    if (document.pointerLockElement) document.exitPointerLock();
  },
  prompt(label, kind) {
    const p = $('#prompt');
    $('#cross').classList.toggle('aim', !!label);
    if (!label) { p.classList.remove('show'); return; }
    const t = (!isTouch ? '' : '') + label;
    if (p.textContent !== t) p.textContent = t;
    p.classList.add('show');
    p.classList.toggle('hold', kind === 'hold');
    $('#useBtn').classList.toggle('ready', true);
  },
  meter(kind, v) {
    if (kind === null) { document.querySelectorAll('.meter').forEach((m) => m.classList.remove('show')); return; }
    const m = $('#m-' + kind); if (!m) return;
    if (v === null || v === undefined) { m.classList.remove('show'); return; }
    m.classList.add('show'); m.querySelector('i').style.height = Math.round(Math.min(1, Math.max(0, v)) * 100) + '%';
    m.classList.toggle('danger', kind === 'soggy' ? v > 0.7 : kind === 'water' ? v > 0.9 : false);
    if (kind === 'water') m.querySelector('.line').style.display = '';
  },
  ban(reason) {
    const el = $('#ban');
    if (reason === null) { el.classList.remove('show'); return; }
    $('#banBig').textContent = U().banned; $('#banWhy').textContent = reason; $('#banRetry').textContent = U().retry;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    if (document.pointerLockElement && false) document.exitPointerLock();
  },
  card(n) {
    const el = $('#card');
    if (!n) { el.classList.remove('show'); return; }
    $('#cardBowl').textContent = U().bowl(n); $('#cardShop').textContent = U().shop;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  },
  tut(on) {
    const el = $('#tut');
    if (!on) { el.classList.remove('show'); return; }
    const k = isTouch ? 1 : 0;
    $('#tutLook').textContent = U().tutLook[k]; $('#tutUse').textContent = U().tutUse[k];
    el.classList.add('show');
  },
  rules(lines, bowl) { rulesLines = lines; rulesBowl = bowl || 1; renderRules(); },
  rulesPing() { const b = $('#rulesBtn'); b.classList.remove('ping'); void b.offsetWidth; b.classList.add('ping'); },
  end: (st) => setTimeout(() => showEnd(st), 300),
  text: (k, i) => U()[k][i],
};
function pickChoice(i) {
  if (!choiceCb) return;
  const cb = choiceCb; choiceCb = null;
  $('#choices').classList.remove('show');
  sfx.play('choice');
  cb(i);
  lockPointer();
}

// ------------------------------------------------------------- the house rules sheet
let rulesLines = [], rulesBowl = 1;
function renderRules() {
  const ul = $('#rulesList'); ul.innerHTML = '';
  rulesLines.forEach((l) => {
    const li = document.createElement('li');
    (Array.isArray(l) ? l : [{ t: l, b: 1 }]).forEach((p) => { const sp = document.createElement('span'); sp.textContent = p.t; if (p.b === rulesBowl && rulesBowl > 1) sp.className = 'rulesNew'; li.appendChild(sp); });
    ul.appendChild(li);
  });
  $('#rulesTitle').textContent = lang === 'ja' ? 'お店の掟' : 'HOUSE RULES';
  $('#rulesClose').textContent = U().close;
}
const rulesOpen = () => $('#rulesSheet').classList.contains('show');
function toggleRules(force) {
  const on = force !== undefined ? force : !rulesOpen();
  $('#rulesSheet').classList.toggle('show', on);
  if (on) { if (document.pointerLockElement) document.exitPointerLock(); sfx.play('paper'); } else lockPointer();
}
$('#rulesBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleRules(); });
$('#rulesClose').addEventListener('click', (e) => { e.stopPropagation(); toggleRules(false); });
$('#rulesSheet').addEventListener('click', (e) => { if (e.target.id === 'rulesSheet') toggleRules(false); });

// ------------------------------------------------------------- the world and the game
// draw the signs only once the Google Fonts are in (or after a short wait)
await waitFonts();
const world = buildWorld({ seed: 11 });
const game = createGame({ world, ui, sfx, lang: () => lang, storage, seed: (Date.now() & 0xffff) + 1 });
if (params.has('debug')) { window.__game = game; window.__ui = ui; }

// ------------------------------------------------------------- end: the certificate
function fmtTime(sec) { const m = Math.floor(sec / 60), s = Math.floor(sec % 60); return `${m}:${String(s).padStart(2, '0')}`; }
let endData = null;
function showEnd(st) {
  endData = st; playing = false;
  if (document.pointerLockElement) document.exitPointerLock();
  document.body.classList.remove('playing');
  const t = U(), el = $('#ending');
  el.innerHTML = `<div class="paper">
      <div class="series">${SERIES.label} ${SERIES.no}</div>
      <h2></h2>
      <p class="shop"></p>
      <dl><dt></dt><dd>${fmtTime(st.time)}</dd><dt></dt><dd>${st.bans}</dd><dt></dt><dd>${st.seen} / ${st.total}</dd></dl>
      <p class="cleared"></p>
      <div class="stamp">${lang === 'ja' ? '完食' : 'DONE'}</div>
      <p class="uraopen"></p>
      <div class="row"><button id="againBtn" class="primary"></button><button id="saveBtn"></button><button id="endLang"></button></div>
      <p class="support dim small"></p>
      <p class="credit dim small"></p>
    </div>`;
  el.querySelector('h2').textContent = t.certTitle;
  el.querySelector('.shop').textContent = t.shop;
  const dts = el.querySelectorAll('dt'); dts[0].textContent = t.time; dts[1].textContent = t.bans; dts[2].textContent = t.seen;
  el.querySelector('.cleared').textContent = st.ura ? (lang === 'ja' ? '裏メニュー 完食' : 'Secret menu cleared') : (lang === 'ja' ? '三杯 完食' : 'Three bowls cleared');
  el.querySelector('.uraopen').textContent = st.ura ? '' : t.uraOpen;
  el.querySelector('.support').textContent = t.support;
  el.querySelector('.credit').textContent = `${t.title} · ${AUTHOR} · WebGL2`;
  $('#againBtn').textContent = t.again; $('#saveBtn').textContent = t.save; $('#endLang').textContent = t.langBtn;
  el.classList.add('show');
  $('#againBtn').addEventListener('click', () => { el.classList.remove('show'); showTitle(); });
  $('#saveBtn').addEventListener('click', () => {
    const cv = T.certificate({ time: fmtTime(st.time), bans: st.bans, seen: st.seen, total: st.total, ura: st.ura }, lang);
    const a = document.createElement('a'); a.download = 'ramen-manners.png'; a.href = cv.toDataURL('image/png'); a.click();
  });
  $('#endLang').addEventListener('click', () => { switchLang(); showEnd(endData); });
}

// ------------------------------------------------------------- title
function uraOpen() { return !!storage.getItem(KEY + '.ura'); }
function showTitle() {
  playing = false; document.body.classList.remove('playing');
  game.S.mode = 'title';
  applyLang();
  $('#title').classList.add('show');
}
function applyLang() {
  const t = U();
  document.documentElement.lang = lang;
  document.title = `${t.title} — ${SERIES.label}`;
  document.body.classList.toggle('en', lang === 'en');
  document.querySelectorAll('.series').forEach((s) => { s.textContent = `${SERIES.label} ${SERIES.no}`; });
  $('#tTitle').textContent = t.title; $('#tEn').textContent = t.titleEn; $('#tShop').textContent = t.shop;
  $('#tTag').textContent = t.tagline; $('#tPlay').textContent = t.playtime;
  $('#tCtrl').textContent = isTouch ? t.ctrlTouch : t.ctrlPC;
  $('#startBtn').textContent = t.start;
  $('#uraBtn').textContent = uraOpen() ? t.ura : t.uraLocked; $('#uraBtn').disabled = !uraOpen();
  $('#langBtn').textContent = t.langBtn; $('#langBtn2').textContent = lang === 'ja' ? 'EN' : 'JA';
  $('#rulesBtn span').textContent = t.rules;
  $('#soundBtn').textContent = sfx.muted ? '🔇' : '♪';
  $('#pauseText').textContent = t.clickToPlay;
  $('#sensLabel').textContent = t.sens; $('#qLabel').textContent = t.quality; $('#sndLabel').textContent = t.sound;
  $('#qBtn').textContent = settings.quality === 'high' ? t.qHigh : t.qLow; $('#sndBtn').textContent = sfx.muted ? t.off : t.on;
  $('#setTitle').textContent = t.settings; $('#closeSet').textContent = t.close;
  $('#useBtn').textContent = t.use; $('#walkBtn').textContent = t.walk;
  $('#m-soggy small').textContent = t.soggy; $('#m-water small').textContent = t.water; $('#m-soup small').textContent = t.soup; $('#m-wipe small').textContent = t.wipe;
  const best = +storage.getItem(KEY + '.best');
  $('#tBest').textContent = best ? (lang === 'ja' ? `ベスト ${fmtTime(best)}` : `Best ${fmtTime(best)}`) : '';
  if (game.S.mode !== 'title') { game.dressBowl(); game.refreshLang(); $('#telop').classList.remove('show', 'pop'); }
  renderRules();
}

// ------------------------------------------------------------- input
// PC: the mouse is locked to the view once you start (click = use at the centre). Press Esc and it is free:
// drag to look, click on a thing to use it, double-click to lock again. Nothing ever pauses the game.
const keys = new Set();
const inp = { dYaw: 0, dPitch: 0, use: false };
let mouseHold = false, keyHold = false, btnHold = false;
let playing = false;
const paused = false;
const mouse = { down: false, drag: 0, x: -1, y: -1, t: 0, over: false };
const setOpen = () => $('#settings').classList.contains('show');
const overlayOpen = () => rulesOpen() || setOpen() || !!choiceCb;
const locked = () => document.pointerLockElement === canvas;
const MOVE_KEYS = { KeyW: [0, 1], ArrowUp: [0, 1], KeyS: [0, -1], ArrowDown: [0, -1], KeyA: [-1, 0], ArrowLeft: [-1, 0], KeyD: [1, 0], ArrowRight: [1, 0] };
let walkHold = false, canWalk = false;
function moveVec() { if (walkHold) return [0, 1]; let x = 0, z = 0; for (const k of keys) { const m = MOVE_KEYS[k]; if (m) { x += m[0]; z += m[1]; } } return x || z ? [Math.sign(x), Math.sign(z)] : null; }

window.addEventListener('keydown', (e) => {
  if (!playing) return;
  const k = e.code;
  if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(k)) e.preventDefault();
  if (choiceCb) { const n = parseInt(e.key, 10); if (n >= 1 && n <= $('#choices').querySelectorAll('button').length) pickChoice(n - 1); return; }
  if (k === 'KeyR' || k === 'Tab') { if (!e.repeat) toggleRules(); return; }
  if (rulesOpen()) { if (k === 'Escape' || k === 'Enter' || k === 'Space' || k === 'KeyE') toggleRules(false); return; }
  if (setOpen()) return;
  if ((k === 'Space' || k === 'KeyE' || k === 'Enter') && !e.repeat) { inp.use = true; keyHold = true; }
  keys.add(k);
});
window.addEventListener('keyup', (e) => { keys.delete(e.code); if (['Space', 'KeyE', 'Enter'].includes(e.code)) keyHold = false; });
window.addEventListener('blur', () => { keys.clear(); keyHold = false; mouseHold = false; btnHold = false; mouse.down = false; });

const lookScale = () => 0.0022 * settings.sens;
let lockFailed = !('requestPointerLock' in canvas);
document.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  if (!playing || overlayOpen()) return;
  if (locked()) { inp.dYaw += e.movementX * lookScale(); inp.dPitch += e.movementY * lookScale(); return; }
  if (mouse.down) {
    mouse.drag += Math.abs(e.movementX) + Math.abs(e.movementY);
    if (mouse.drag > 6) { inp.dYaw += e.movementX * lookScale() * 1.6; inp.dPitch += e.movementY * lookScale() * 1.6; }
  }
});
canvas.addEventListener('mouseenter', () => { mouse.over = true; });
canvas.addEventListener('mouseleave', () => { mouse.over = false; });
document.addEventListener('pointerlockerror', () => { lockFailed = true; freeMouse(); });
canvas.addEventListener('mousedown', (e) => {
  if (!playing || isTouch || e.button !== 0) return;
  mouse.over = true;
  if (locked()) { inp.use = true; mouseHold = true; return; }
  mouse.down = true; mouse.drag = 0; mouse.t = performance.now(); mouse.dx = e.clientX ?? mouse.x; mouse.dy = e.clientY ?? mouse.y;
});
window.addEventListener('mouseup', (e) => {
  if (e.button !== 0) return;
  mouseHold = false;
  if (mouse.down) {
    if (mouse.drag <= 6 && performance.now() - mouse.t < 400 && playing && !overlayOpen()) { inp.use = true; mouse.clickAt = [mouse.dx, mouse.dy]; }
    mouse.down = false;
  }
});
canvas.addEventListener('dblclick', () => { if (playing && !locked()) { lockFailed = false; lockPointer(); } });
canvas.addEventListener('contextmenu', (e) => { e.preventDefault(); if (playing) toggleRules(); });
function lockPointer() {
  if (isTouch || lockFailed || !playing || overlayOpen()) return;
  try { const r = canvas.requestPointerLock(); if (r && r.catch) r.catch(() => { lockFailed = true; freeMouse(); }); } catch (e) { lockFailed = true; }
}
function freeMouse() {
  const free = playing && !isTouch && !locked();
  document.body.classList.toggle('free', free);
  $('#pause').classList.toggle('show', free && !overlayOpen());
}
document.addEventListener('pointerlockchange', () => { if (!isTouch) { keys.clear(); mouseHold = false; keyHold = false; freeMouse(); } });
// where the cursor points, when the mouse is free (null = the centre of the view)
function cursorNdc() {
  if (isTouch || locked() || !mouse.over || mouse.x < 0) return null;
  const r = canvas.getBoundingClientRect();
  // a click uses what was under the cursor when the button went down
  const [x, y] = mouse.clickAt || [mouse.x, mouse.y]; mouse.clickAt = null;
  return [((x - r.left) / r.width) * 2 - 1, -(((y - r.top) / r.height) * 2 - 1)];
}

// touch: dragging anywhere turns the view; the one button uses (and holds)
const looks = new Map();
canvas.addEventListener('touchstart', (e) => {
  if (!playing) return;
  for (const t of e.changedTouches) looks.set(t.identifier, { x: t.clientX, y: t.clientY });
  e.preventDefault();
}, { passive: false });
canvas.addEventListener('touchmove', (e) => {
  if (!playing) return;
  for (const t of e.changedTouches) {
    const p = looks.get(t.identifier); if (!p) continue;
    inp.dYaw += (t.clientX - p.x) * 0.006 * settings.sens; inp.dPitch += (t.clientY - p.y) * 0.006 * settings.sens;
    p.x = t.clientX; p.y = t.clientY;
  }
  e.preventDefault();
}, { passive: false });
const endTouch = (e) => { for (const t of e.changedTouches) looks.delete(t.identifier); };
canvas.addEventListener('touchend', endTouch); canvas.addEventListener('touchcancel', endTouch);
{
  const b = $('#useBtn');
  b.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); inp.use = true; btnHold = true; b.classList.add('down'); }, { passive: false });
  const up = (e) => { e.preventDefault(); btnHold = false; b.classList.remove('down'); };
  b.addEventListener('touchend', up); b.addEventListener('touchcancel', up);
  b.addEventListener('mousedown', (e) => { e.stopPropagation(); e.preventDefault(); inp.use = true; btnHold = true; });
  window.addEventListener('mouseup', () => { btnHold = false; });
}
{
  // phones: hold to walk the way you face (drag the screen to turn)
  const b = $('#walkBtn');
  b.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); walkHold = true; b.classList.add('down'); }, { passive: false });
  const up = (e) => { e.preventDefault(); walkHold = false; b.classList.remove('down'); };
  b.addEventListener('touchend', up); b.addEventListener('touchcancel', up);
  b.addEventListener('mousedown', (e) => { e.stopPropagation(); e.preventDefault(); walkHold = true; });
  window.addEventListener('mouseup', () => { walkHold = false; });
}

// ------------------------------------------------------------- title buttons
function begin(ura) {
  sfx.init();
  $('#title').classList.remove('show'); $('#ending').classList.remove('show');
  document.body.classList.add('playing');
  playing = true;
  game.start(ura);
  lockPointer();
}
$('#startBtn').addEventListener('click', () => begin(false));
$('#uraBtn').addEventListener('click', () => { if (uraOpen()) begin(true); });
$('#langBtn').addEventListener('click', () => { switchLang(); });
$('#langBtn2').addEventListener('click', (e) => { e.stopPropagation(); switchLang(); });
function toggleSound() { sfx.init(); sfx.setMuted(!sfx.muted); storage.setItem(KEY + '.muted', sfx.muted ? '1' : ''); applyLang(); }
$('#soundBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleSound(); });
$('#sndBtn').addEventListener('click', toggleSound);
const openSet = () => { if (document.pointerLockElement) document.exitPointerLock(); $('#settings').classList.add('show'); $('#pause').classList.remove('show'); };
$('#setBtn').addEventListener('click', (e) => { e.stopPropagation(); openSet(); });
$('#tSet').addEventListener('click', openSet);
$('#closeSet').addEventListener('click', () => { $('#settings').classList.remove('show'); if (playing) lockPointer(); });
$('#sens').value = settings.sens;
$('#sens').addEventListener('input', (e) => { settings.sens = +e.target.value; saveSettings(); });
$('#qBtn').addEventListener('click', () => { settings.quality = settings.quality === 'high' ? 'low' : 'high'; saveSettings(); resize(); applyLang(); });
if (storage.getItem(KEY + '.muted')) sfx.setMuted(true);
document.addEventListener('visibilitychange', () => { if (document.hidden) { keys.clear(); mouseHold = keyHold = btnHold = false; } });

// ------------------------------------------------------------- loop
function resize() {
  const s = Math.min(window.devicePixelRatio || 1, settings.quality === 'high' ? 1.75 : 1);
  R.resize(window.innerWidth, window.innerHeight, s);
  document.body.classList.toggle('portrait', window.innerHeight > window.innerWidth);
}
window.addEventListener('resize', resize);
function syncGPU() {
  for (const n of world.nodes) {
    if (n.data && !n.mesh && n.data.count) n.mesh = R.mesh(n.data);
    if (n.texCanvas && (!n.tex || n.texDirty)) { if (!n.tex) n.tex = R.texture(n.texCanvas); else R.updateTexture(n.tex, n.texCanvas); n.texDirty = false; }
  }
  for (const k in world.pts) { const ps = world.pts[k]; if (!ps.vao && ps.data) { const g = R.points(ps.max); ps.vao = g.vao; ps.buf = g.buf; } }
}
let last = performance.now(), fpsAvg = 60, slowT = 0;
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  fpsAvg = fpsAvg * 0.95 + (1 / Math.max(dt, 1e-3)) * 0.05;
  if (playing && settings.quality === 'high' && fpsAvg < 36) { slowT += dt; if (slowT > 4) { settings.quality = 'low'; saveSettings(); resize(); applyLang(); } } else slowT = 0;
  if (choiceCb && choiceLimit) { choiceT += dt; const bar = $('#choices .bar i'); if (bar) bar.style.width = Math.max(0, 100 - choiceT / choiceLimit * 100) + '%'; }
  if (!playing || game.S.mode === 'title') game.titleView(dt);
  else if (!paused && !rulesOpen() && !setOpen()) {
    const ndc = cursorNdc();
    game.step(dt, { dYaw: inp.dYaw, dPitch: inp.dPitch, use: inp.use, hold: mouseHold || keyHold || btnHold || (mouse.down && (mouse.drag <= 6 || game.S.wiping)), move: moveVec(), ndc, aspect: canvas.width / canvas.height });
    const cw = !!game.S.walk && game.S.mode === 'play'; if (cw !== canWalk) { canWalk = cw; document.body.classList.toggle('canwalk', cw); if (!cw) { walkHold = false; $('#walkBtn').classList.remove('down'); } }
    if (ndc && !locked()) { const p = $('#prompt'); p.style.left = mouse.x + 'px'; p.style.top = mouse.y + 'px'; } else { const p = $('#prompt'); p.style.left = ''; p.style.top = ''; }
  }
  inp.dYaw = 0; inp.dPitch = 0; inp.use = false;
  freeMouse();
  sfx.update(game.S, dt);
  world.update();
  syncGPU();
  R.render(game.scene(), game.S.cam, game.fx(), now / 1000);
  requestAnimationFrame(loop);
}

async function waitFonts() {
  if (!document.fonts || !document.fonts.load) return;
  const fams = ['400 32px "Rampart One"', '400 32px "Yusei Magic"', '400 32px "Zen Kaku Gothic New"', '700 32px "Zen Kaku Gothic New"', '900 32px "Zen Kaku Gothic New"'];
  try { await Promise.race([Promise.all(fams.map((f) => document.fonts.load(f, 'いただき掟ラーメンマナーグンマー出禁'))), new Promise((r) => setTimeout(r, 3500))]); } catch (e) { /* ignore */ }
}
{
  applyLang();
  resize();
  game.dressBowl();
  $('#title').classList.add('show');
  $('#loading').classList.add('gone');
  requestAnimationFrame(loop);
}
