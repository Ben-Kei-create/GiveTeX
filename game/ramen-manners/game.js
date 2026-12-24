// RAMEN MANNERS: the steps of a real ramen shop visit, three times over, each time a little more wrong.
// Each step is a small script (a generator) that sets up its scene, waits for the player, and either finishes
// or gets you banned (出禁), which restarts that step. The UI and sound are passed in; without them it runs headless.
import { SEATS, SECRET } from './world.js?v=6';
import { clamp, clamp01, lerp, smooth, ease, dirFrom, yawPitchTo, raySphere, angDiff, sub, norm, dot, add, scale, cross, vlerp, rng } from './math.js?v=6';
import { L, C, TG, HINT, BAN, RULES, PARAMS, MACHINE, MACHINE_EN } from './i18n.js';
import * as T from './tex.js?v=6';

const STEPS_FULL = ['park', 'board', 'machine', 'seat', 'prefs', 'wait', 'serve', 'eat', 'finish', 'leave'];
const STEPS_THREE = ['machine', 'seat', 'prefs', 'wait', 'serve', 'eat', 'finish', 'leave'];
const RULE_NO = { park: 1, board: 2, machine: 3, seat: 4, prefs: 5, wait: 6, serve: 7, eat: 8, finish: 9, leave: 10 };
const SHOP = { x0: -6.5, x1: 6.5, z0: -5, z1: 3.0 };

export function createGame(o) {
  const W = o.world, R = W.refs;
  const ui = new Proxy(o.ui || {}, { get: (tg, k) => tg[k] || (() => {}) });
  const sfx = new Proxy(o.sfx || {}, { get: (tg, k) => (typeof tg[k] === 'function' ? tg[k].bind(tg) : () => {}) });
  const lang = o.lang || (() => 'ja');
  const store = o.storage || { getItem: () => null, setItem() {} };
  const rnd = rng(o.seed || 5);
  const li = () => (lang() === 'ja' ? 0 : 1);
  const tx = (k) => L[k][li()];

  const S = {
    mode: 'title', ura: false, bowl: 1, si: 0, steps: STEPS_FULL, time: 0, bans: 0, seen: 0, stepBans: 0, stepId: '',
    cam: { pos: [3.6, 1.22, 18.25], yaw: 0, pitch: -0.08, roll: 0, fov: 70 },
    station: { pos: [3.6, 1.22, 18.25], yaw: 0, pitch: -0.08, ylim: [-1.2, 1.2], plim: [-0.9, 0.6] },
    look: { y: 0, p: 0 }, tween: null, follow: null,
    targets: [], aim: null, inp: { use: false, hold: false, dYaw: 0, dPitch: 0 },
    gen: null, ban: null, banT: 0, choice: null,
    psy: 0, psyT: 0, flash: 0, red: 0, warpKick: 0, fade: 0, env: 0, dawn: 0, tv: 0,
    watch: {}, gaze: { daruma: 0, peek: 0 }, rh: { on: false, ph: 0, period: 2, win: 1 }, freeze: false,
    meters: {}, seat: 5, special: null, expect: null, t: 0, carLights: true, carZ: 18, doorOpen: 0,
    attach: [], firstBowlTut: true, endStats: null,
  };
  const P = () => PARAMS[S.ura ? 'ura' : 'normal'][S.bowl - 1];
  const rulesFor = (b = S.bowl) => RULES[S.ura ? 'ura' : 'normal'][b - 1];

  // --------------------------------------------------------------- helpers for scripts
  function* wait(s) { let t = 0; while (t < s) t += yield; }
  function* until(f) { while (!f()) yield; }
  function say(who, key, opt = {}) { ui.telop(who, typeof key === 'string' && L[key] ? tx(key) : key, opt); if (who) sfx.voice(who, (L[key] ? tx(key) : key).length); }
  function hint(k) { S.hintK = k || null; ui.hint(k ? HINT[k][li()] : null); }
  function ban(k) { if (!S.ban) S.ban = k; }
  function setTargets(list) { S.targets = list; }
  const T_ = (id, p, r, label, extra = {}) => ({ id, p, r, label: label || id, ...extra });
  // wait until the player uses one of these targets; returns its id
  function* pick(ids) {
    S.inp.use = false;
    for (;;) {
      const dt = yield;
      if (S.inp.use && S.aim && ids.includes(S.aim.id)) { const id = S.aim.id; S.inp.use = false; sfx.play('tap'); return id; }
      void dt;
    }
  }
  function* choose(key, limit = 0, custom = null) {
    const labels = custom || C[key][li()];
    S.choice = { done: false, i: -1 };
    ui.choose(labels, (i) => { S.choice.done = true; S.choice.i = i; }, limit);
    S.expect = { choice: key };
    let t = 0;
    while (!S.choice.done) { t += yield; if (limit && t > limit) { ui.choose(null); S.choice.done = true; S.choice.i = -1; } }
    const i = S.choice.i; S.choice = null; S.expect = null;
    return i;
  }
  // camera: stations and moves
  function station(pos, yaw, pitch, ylim = [-1.3, 1.3], plim = [-1.0, 0.6]) { return { pos: pos.slice(), yaw, pitch, ylim, plim }; }
  function snap(st) { S.station = st; S.look.y = 0; S.look.p = 0; S.tween = null; S.follow = null; S.cam.pos = st.pos.slice(); S.cam.yaw = st.yaw; S.cam.pitch = st.pitch; }
  function* move(st, dur = 1.4, via = null) {
    const from = { pos: S.cam.pos.slice(), yaw: S.cam.yaw, pitch: S.cam.pitch };
    S.tween = { from, to: st, t: 0, dur, via, walk: true };
    S.follow = null;
    while (S.tween && S.tween.t < S.tween.dur) yield;
    S.station = st; S.look.y *= 0; S.look.p *= 0; S.tween = null;
  }
  // walking: a free station whose position moves with WASD or with a click on a floor marker
  const REGION = { out: { x0: -12, x1: 22, z0: 3.3, z1: 24 }, in: { x0: -5.3, x1: 5.9, z0: 0.55, z1: 2.8 } };
  function walkColliders(where) {
    if (where === 'in') return [];
    const c = R.car.local, L = [{ x0: -6.8, x1: 6.8, z0: -5.4, z1: 3.15 }, { x0: c.x - 0.95, x1: c.x + 0.95, z0: c.z - 2.15, z1: c.z + 2.15 },
      { x0: -10.6, x1: -8.0, z0: 8.2, z1: 17.0 }, { x0: -8.1, x1: -5.5, z0: 8.5, z1: 17.3 }];
    for (const q of R.queue) if (q.root.show) L.push({ x0: q.root.local.x - 0.25, x1: q.root.local.x + 0.25, z0: q.root.local.z - 0.25, z1: q.root.local.z + 0.25 });
    return L;
  }
  function walkOn(where, pos = S.cam.pos, yaw = S.cam.yaw) {
    S.walk = { where, moved: 0 }; S.auto = null;
    snap({ pos: [pos[0], 1.62, pos[2]], yaw, pitch: -0.08, free: true, plim: [-1.25, 0.85] });
  }
  function walkOff() { S.walk = null; S.auto = null; }
  const yawToXZ = (from, x, z) => Math.atan2(-(x - from[0]), -(z - from[2]));
  const distXZ = (x, z) => Math.hypot(S.cam.pos[0] - x, S.cam.pos[2] - z);
  const go = (id, x, z, label, via = null) => T_(id, [x, 0.05, z], 0.8, label || TG.go[li()], { go: [x, z], via });
  function walkMove(dx, dz) {
    const st = S.station, Rg = REGION[S.walk.where], col = walkColliders(S.walk.where), r = 0.28;
    const hit = (x, z) => col.some((b) => x > b.x0 - r && x < b.x1 + r && z > b.z0 - r && z < b.z1 + r);
    let x = st.pos[0], z = st.pos[2];
    const nx = clamp(x + dx, Rg.x0, Rg.x1); if (!hit(nx, z)) x = nx;
    const nz = clamp(z + dz, Rg.z0, Rg.z1); if (!hit(x, nz)) z = nz;
    const d = Math.hypot(x - st.pos[0], z - st.pos[2]);
    S.walk.moved += d;
    // one step every 0.68 m: half a turn of the bob; a footstep at each landing
    const ph0 = S.bobPh || 0; S.bobPh = ph0 + d / 0.68 * Math.PI;
    if (Math.floor(S.bobPh / Math.PI) !== Math.floor(ph0 / Math.PI)) sfx.play(S.walk.where === 'in' ? 'stepIn' : 'step');
    st.pos = [x, 1.62, z];
    return d;
  }
  // walking has weight: you speed up and slow down instead of sliding, and the steps set the rhythm of the view
  const WALK_SPEED = 1.7;
  function walkStep(dt, mv) {
    if (!S.walk || S.tween || S.mode !== 'play') { S.vel = [0, 0]; S.walkK = Math.max(0, (S.walkK || 0) - dt * 4); return; }
    const st = S.station, yaw = st.yaw + S.look.y;
    let tv = [0, 0];
    if (mv && (mv[0] || mv[1])) {
      S.auto = null;
      const f = [-Math.sin(yaw), -Math.cos(yaw)], r = [Math.cos(yaw), -Math.sin(yaw)];
      const dx = f[0] * mv[1] + r[0] * mv[0], dz = f[1] * mv[1] + r[1] * mv[0], n = Math.hypot(dx, dz) || 1;
      const sp = WALK_SPEED * Math.min(1, Math.hypot(mv[0], mv[1])) * (mv[1] < 0 ? 0.7 : 1);
      tv = [dx / n * sp, dz / n * sp];
    } else if (S.auto) {
      const [tx2, tz2] = S.auto.to, dx = tx2 - st.pos[0], dz = tz2 - st.pos[2], d = Math.hypot(dx, dz);
      if (d < 0.08) {
        if (S.auto.then && S.auto.then !== S.auto.to) S.auto = { to: S.auto.then, t: 1 };
        else S.auto = null;
      } else {
        // turn to face the way for a moment after the click, then leave the view to the player
        S.auto.t = (S.auto.t || 0) + dt;
        if (S.auto.t < 0.7) { const want = Math.atan2(-dx, -dz), cur = st.yaw + S.look.y; st.yaw = cur + angDiff(cur, want) * Math.min(1, dt * 6); S.look.y = 0; }
        const last = !S.auto.then || S.auto.then === S.auto.to, sp = last ? Math.min(WALK_SPEED, 0.25 + d * 2.2) : WALK_SPEED;
        tv = [dx / d * sp, dz / d * sp];
      }
    }
    const v = S.vel || [0, 0], k = (tv[0] || tv[1] ? 7 : 9) * dt;
    v[0] += clamp(tv[0] - v[0], -k, k); v[1] += clamp(tv[1] - v[1], -k, k);
    const sp = Math.hypot(v[0], v[1]);
    if (sp > 0.002) {
      const p0 = st.pos.slice(), want = sp * dt, moved = walkMove(v[0] * dt, v[1] * dt);
      // against a wall or a person you slide along it: keep only the part of the speed that still moves you
      if (moved < want * 0.98 && dt > 0) { v[0] = (st.pos[0] - p0[0]) / dt; v[1] = (st.pos[2] - p0[2]) / dt; }
      if (moved < want * 0.2 && S.auto && sp > 0.5) S.auto = null; // walked into something on the way: stop
    }
    S.vel = v; S.walkK = Math.min(1, Math.hypot(v[0], v[1]) / WALK_SPEED);
  }
  // seated: eyes above the stool (seat top 0.72 + about 0.7), leaning in a little over the counter, looking down at the bowl
  function seatStation(k) { const [x] = SEATS[k]; return station([x, 1.42, -0.02], 0, -0.48, [-2.05, 2.05], [-0.95, 0.78]); }
  const camDir = () => dirFrom(S.cam.yaw, S.cam.pitch);
  function lookingAt(p, ang) { const d = norm(sub(p, S.cam.pos)); return Math.acos(clamp(dot(d, camDir()), -1, 1)) < ang; }

  // --------------------------------------------------------------- per-bowl dressing
  function dressBowl() {
    const p = P();
    S.psy = p.psy;
    // the rules on the pillar
    const rl = rulesFor();
    R.rules.texCanvas = T.rulesPoster(rl.parts[lang()], lang() === 'ja' ? 'お店の掟' : 'HOUSE RULES', S.psy, S.bowl); R.rules.texDirty = true;
    ui.rules(rl.parts[lang()], S.bowl);
    // the ticket machine face
    const labels = MACHINE.map((m, i) => ({ t: S.bowl === 3 ? (lang() === 'ja' ? 'あなた' : 'YOU') : (lang() === 'ja' ? m.t : MACHINE_EN[i]), p: S.bowl === 3 ? '' : m.p, col: S.bowl === 3 ? '#f4e0e0' : m.col }));
    R.machineFace.texCanvas = T.machineFace(labels); R.machineFace.texDirty = true;
    S.machineLabels = labels;
    // the グンマー sign comes a little closer each bowl
    const g = R.gunma;
    if (S.bowl === 1) { g.at(19, 0, 14.5, -0.55); R.gunmaFace.texCanvas = T.gunmaSign(0); }
    else { g.at(12.5, 0, 12.0, -0.9); R.gunmaFace.texCanvas = T.gunmaSign(1); }
    R.gunmaFace.texDirty = true;
    const a = g.local.ry; R.gunmaLight.p = [g.local.x + 0.9 * Math.sin(a), 5.0, g.local.z + 0.9 * Math.cos(a)];
    // daruma eyes: bowl 3 paints them all in
    for (const d of R.daruma) { d.e2.show = S.bowl === 3; }
    // fat snow and wobbling walls in bowl 3
    for (const n of [R.interior, R.kitNoren, R.rules]) n.wob = S.bowl === 3 ? 0.35 : 0;
    R.master.X.show = false;
    R.giantBowl.show = false; R.sun.show = false;
  }

  // --------------------------------------------------------------- the steps
  const STEP = {};

  // 1. park inside the white lines, lights off, get out
  STEP.park = function* () {
    const p = P();
    hint('park'); S.expect = { act: 'brake' };
    R.car.at(3.25, 0, 22, 0); S.carZ = 22; S.carLights = true; R.spot.at(3.25, 0, 7.0);
    const carCam = () => [R.car.local.x + 0.36, 1.22, R.car.local.z + 0.22];
    snap(station(carCam(), 0, -0.1, [-1.1, 1.1], [-0.7, 0.4]));
    S.follow = carCam;
    sfx.amb('out'); sfx.engine(true);
    if (S.bowl === 1 && S.firstBowlTut) { say(null, 'intro1', { narr: true }); ui.tut(true); }
    else if (S.bowl === 2) { say(null, 'bowl2', { narr: true }); setTimeout0(() => { say(null, 'rulesAdded', { narr: true }); ui.rulesPing(); }, 3.0); }
    setTargets([T_('brake', () => add(S.cam.pos, scale(camDir(), 2)), 99, TG.brake[li()], { any: true })]);
    let stopZ = 7.0, shifted = false, speed = 1.7;
    S.inp.use = false;
    for (;;) {
      const dt = yield;
      speed = Math.max(0.55, speed - dt * 0.12);
      S.carZ -= speed * dt; R.car.local.z = S.carZ;
      if (p.shift && !shifted && S.carZ < 13.5) { shifted = true; stopZ = 8.3; sfx.play('scrape'); S.warpKick = 0.6; }
      if (p.shift) R.spot.local.z = lerp(R.spot.local.z, stopZ, Math.min(1, dt * 1.5));
      const front = S.carZ - 2.07;
      if (front < stopZ + 0.12) { sfx.play('bump'); S.carZ = stopZ + 2.2; R.car.local.z = S.carZ; return ban('block'); }
      if (S.inp.use) {
        S.inp.use = false; sfx.play('brake'); sfx.engine(false);
        const err = front - (stopZ + 0.12);
        if (err > 1.15) return ban('line');
        break;
      }
    }
    if (S.bowl === 1 && S.firstBowlTut) { ui.tut(false); S.firstBowlTut = false; }
    say(null, 'stopped', { narr: true });
    hint('lights'); S.expect = { target: 'lever' };
    setTargets([T_('lever', () => R.carLever.pos, 0.09, TG.lever[li()]), T_('handle', () => R.carHandle.pos, 0.12, TG.handle[li()])]);
    for (;;) {
      const id = yield* pick(['lever', 'handle']);
      if (id === 'lever') { S.carLights = !S.carLights; sfx.play('click'); if (!S.carLights) { say(null, 'lightsOff', { narr: true }); S.expect = { target: 'handle' }; } }
      if (id === 'handle') { if (S.carLights) return ban('lights'); break; }
    }
    sfx.play('cardoor'); setTargets([]);
    S.follow = null;
  };

  // the secret shop under the グンマー sign: down the steps, one bowl with no rules, back up. Finding it opens the secret menu.
  function* fadeTo(v, dur) { const f0 = S.fade; let t = 0; while (t < dur) { const dt = yield; t += dt; S.fadeHold = lerp(f0, v, clamp01(t / dur)); } S.fadeHold = v; }
  function* secretShop() {
    const keepPos = S.station.pos.slice();
    walkOff(); setTargets([]); S.expect = { wait: true }; S.special = 'secret'; hint('secret');
    const hp = R.hatch.pos;
    yield* move(station([hp[0], 1.05, hp[2]], S.cam.yaw, -1.0, [0, 0], [0, 0]), 0.9);
    sfx.play('stepIn'); yield* fadeTo(1, 0.45);
    const X = SECRET.x, Z = SECRET.z;
    S.inSecret = true; S.env = 1;
    R.secretBowl.soup.scl(0.19, 1, 0.19); R.secretBowl.soup.local.y = 0.12;
    snap(station([X, 1.62, Z + 1.05], 0, -0.2, [-1.3, 1.3], [-0.8, 0.5]));
    yield* fadeTo(0, 0.8); S.fadeHold = null;
    say('ura', 'secret1');
    yield* wait(2.2);
    setTargets([T_('secretSeat', [X, 0.75, Z + 0.25], 0.35, TG.seat[li()])]); S.expect = { target: 'secretSeat' };
    yield* pick(['secretSeat']);
    setTargets([]); S.expect = { wait: true };
    yield* move(station([X, 1.42, Z + 0.23], 0, -0.5, [-1.4, 1.4], [-0.95, 0.7]), 0.9);
    say('ura', 'secret2');
    yield* wait(1.6);
    setTargets([T_('secretBowl', () => add(R.secretBowl.root.pos, [0, 0.11, 0]), 0.24, TG.sip[li()])]); S.expect = { target: 'secretBowl' };
    yield* pick(['secretBowl']);
    setTargets([]); S.expect = { wait: true };
    S.dip = 1; sfx.gulp(true); yield* wait(0.9); sfx.gulp(false);
    R.secretBowl.soup.scl(0.15, 1, 0.15); R.secretBowl.soup.local.y = 0.08;
    say(null, 'secret3', { narr: true });
    yield* wait(2.4);
    say('ura', 'secret4');
    yield* wait(1.8);
    if (!store.getItem('ramenmanners.ura')) { store.setItem('ramenmanners.ura', '1'); say(null, 'secretUra', { narr: true, big: true }); sfx.play('taiko'); yield* wait(2.2); }
    S.secretFound = true;
    yield* fadeTo(1, 0.6);
    S.inSecret = false;
    const yw = yawToXZ(keepPos, -2, 8);
    snap(station([keepPos[0], 1.62, keepPos[2]], yw, -0.08));
    walkOn('out', [keepPos[0], 1.62, keepPos[2]], yw);
    S.special = null;
    yield* fadeTo(0, 0.7); S.fadeHold = null;
    say(null, 'secretOut', { narr: true });
  }

  // 2. write your name, line up along the wall, go in when called
  STEP.board = function* () {
    const p = P();
    hint('board');
    R.car.at(3.25, 0, Math.min(S.carZ, 10.4), 0); S.carLights = false;
    // the people ahead of you
    R.queue[0].root.at(-2.2, 0, 3.85, -Math.PI / 2); R.queue[1].root.at(-1.2, 0, 3.85, -Math.PI / 2);
    R.queue.forEach((q) => { q.root.show = true; q.head.local.ry = 0; });
    S.doorOpen = 0;
    const names = S.bowl === 1 ? [{ t: 'たなか', done: true }, { t: 'スズキ', done: true }, { t: 'やまだ' }, { t: 'さとう' }] : Array.from({ length: 8 }, () => ({ t: 'あなた', done: true, c: '#5a1010' }));
    R.board.texCanvas = T.waitBoard(names); R.board.texDirty = true;
    // out of the car: walk over to the board by the door
    const from = S.cam.pos[2] > 5 ? [R.car.local.x + 1.35, 1.62, R.car.local.z + 0.5] : [-2.0, 1.62, 5.6];
    walkOn('out', from, yawToXZ(from, -5.3, 4.2));
    if (S.bowl === 2) say(null, 'namesFull', { narr: true });
    let doorT = 0;
    const atDoor = () => { const on = S.cam.pos[0] > -4.5 && S.cam.pos[0] < -3.1 && S.cam.pos[2] < 3.95; doorT = on ? doorT + 1 / 30 : 0; return doorT > 1.5; };
    const hatchT = T_('hatch', () => R.hatch.pos, 0.75, TG.hatch[li()], { reach: 2.4 });
    const boardTargets = () => [go('go_board', -5.3, 4.45), T_('board', () => R.board.pos, 0.38, TG.board[li()], { reach: 2.3 }), hatchT];
    setTargets(boardTargets());
    S.expect = { target: 'go_board' };
    S.inp.use = false;
    for (;;) {
      yield;
      if (atDoor()) return ban('blockDoor');
      if (S.inp.use && S.aim && S.aim.id === 'hatch') { S.inp.use = false; yield* secretShop(); setTargets(boardTargets()); S.expect = { target: 'go_board' }; hint('board'); continue; }
      if (distXZ(-5.3, 4.45) < 1.3) S.expect = { target: 'board' };
      if (S.inp.use && S.aim && S.aim.id === 'board') { S.inp.use = false; sfx.play('tap'); break; }
      S.inp.use = false;
    }
    S.auto = null;
    const ni = yield* choose('name');
    if (p.name !== null && p.name !== undefined && ni !== p.name) return ban(p.name === 1 ? 'nameKata' : 'nameStyle');
    names.push({ t: ['あなた', 'アナタ', 'ANATA'][ni] }); R.board.texCanvas = T.waitBoard(names); R.board.texDirty = true;
    sfx.play('write'); say(null, 'nameWritten', { narr: true });
    // line up behind the last person, along the wall
    setTargets([go('go_line', -0.3, 3.95, TG.foot[li()], [-1.7, 4.85])]);
    S.expect = { target: 'go_line' };
    for (;;) {
      yield;
      if (atDoor()) return ban('blockDoor');
      if (distXZ(-0.3, 3.95) < 0.45) break;
    }
    walkOff();
    hint('line');
    yield* move(station([-0.3, 1.62, 3.95], Math.PI / 2, -0.06, [-1.6, 1.6], [-0.8, 0.5]), 1.6);
    // waiting: the door is there; going in before being called gets you banned
    setTargets([T_('door', [-3.8, 1.3, 3.05], 0.55, TG.door[li()])]);
    S.expect = { wait: true };
    let t = 0, called = false, gone = 0;
    S.inp.use = false;
    for (;;) {
      const dt = yield; t += dt;
      if (S.bowl === 2 && t > 1.5) R.queue.forEach((q) => { q.head.local.ry = lerp(q.head.local.ry, Math.PI * 0.9, dt * 2); });
      if (gone < 2 && t > 2.6 + gone * 2.6) {
        const q = R.queue[gone].root; q.show = false; gone++; sfx.play('doorchime'); S.doorOpen = 1; setTimeout0(() => { S.doorOpen = 0; }, 1.2);
        if (gone === 1) R.queue[1].root.at(-2.2, 0, 3.85, -Math.PI / 2);
      }
      if (!called && t > 8.4) { called = true; say('okami', 'next'); S.expect = { target: 'door' }; }
      if (S.inp.use && S.aim && S.aim.id === 'door') { S.inp.use = false; if (!called) return ban('early'); break; }
      S.inp.use = false;
    }
    sfx.play('doorchime'); S.doorOpen = 1;
    setTargets([]);
    yield* move(station([-3.8, 1.62, 2.4], 0, -0.1), 1.2, [[-3.8, 1.62, 3.9]]);
    S.doorOpen = 0; sfx.amb('in');
  };

  // 3. the ticket machine: 1000-yen note, the right way round, the right button, take your change
  STEP.machine = function* () {
    const p = P();
    sfx.amb('in');
    const st = station([-5.0, 1.62, 2.15], Math.PI / 2, -0.42, [-1.1, 1.1], [-1.25, 0.45]);
    if (S.bowl === 3 && S.si === 0) { snap(st); if (S.stepBans === 0) { say(null, 'bowl3', { narr: true }); setTimeout0(() => { say(null, 'rulesAdded', { narr: true }); ui.rulesPing(); }, 2.6); } }
    else {
      hint('machine'); // 券売機まで歩く間も、上の手順を「食券を買う」に
      const from = S.cam.pos[0] < -4.6 && S.cam.pos[2] < 2.6 ? [-4.4, 1.62, 1.6] : [-3.8, 1.62, 2.4];
      walkOn('in', from, yawToXZ(from, -5.6, 2.0));
      setTargets([go('go_machine', -4.95, 2.15, TG.machineGo[li()]), T_('machineFace', [-5.68, 1.15, 2.15], 0.34, TG.machineGo[li()], { reach: 2.0 })]);
      S.expect = { target: 'go_machine' };
      S.inp.use = false;
      for (;;) {
        yield;
        if (p.passDaruma && S.cam.pos[0] > 4.4) return ban('darumaPass');
        if (distXZ(-4.95, 2.15) < 0.4) break;
        if (S.inp.use && S.aim && S.aim.id === 'machineFace') break;
        S.inp.use = false;
      }
      S.inp.use = false; walkOff();
      yield* move(st, 0.7);
    }
    R.coin.show = false; R.ticketOut.show = false;
    const btnPos = (i) => { const c = i % 4, r = Math.floor(i / 4), xc = 79 + 118 * c, yr = 150 + 102 * r; return [-5.678, 1.15 + (0.5 - yr / 512) * 0.6, 2.15 - (xc / 512 - 0.5) * 0.6]; };
    const btns = MACHINE.map((m, i) => T_('b' + i, btnPos(i), 0.048, S.machineLabels[i].t));
    if (S.bowl === 3) {
      hint('machine3'); say(null, 'dontPress', { narr: true });
      setTargets(btns); S.expect = { wait: true };
      let t = 0; S.inp.use = false;
      while (t < 6.5) { t += yield; if (S.inp.use && S.aim) return ban('pressed'); S.inp.use = false; }
      sfx.play('print'); R.ticketOut.texCanvas = T.ticket(lang() === 'ja' ? 'あなた' : 'YOU'); R.ticketOut.texDirty = true; R.ticketOut.show = true; say(null, 'printed', { narr: true });
      setTargets([T_('ticket', () => R.ticketOut.pos, 0.08, TG.ticket[li()])]); S.expect = { target: 'ticket' };
      yield* pick(['ticket']); R.ticketOut.show = false; S.hasTicket = true; setTargets([]);
      return;
    }
    hint('machine');
    // the note held out in front of the machine (not stuck to the view, so it can be aimed at)
    let orient = S.bowl === 1 ? 2 : 1 + Math.floor(rnd() * 3);
    const noteHold = () => { R.handNote.show = true; R.handNote.at(-5.4, 0.86, 2.42, Math.PI / 2 + (orient >= 2 ? Math.PI : 0), 0.0, orient % 2 ? Math.PI : 0); };
    noteHold(); sfx.play('paper');
    setTargets([T_('note', () => R.handNote.pos, 0.075, TG.note[li()]), T_('slot', [-5.66, 0.6, 1.98], 0.08, TG.slot[li()])]);
    for (;;) {
      S.expect = { target: orient === 0 ? 'slot' : 'note' };
      const id = yield* pick(['note', 'slot']);
      if (id === 'note') { orient = (orient + 1) % 4; sfx.play('paper'); noteHold(); continue; }
      sfx.play('whirr');
      if (orient !== 0) { yield* wait(0.8); sfx.play('beep'); say(null, 'noteBack', { narr: true }); continue; }
      R.handNote.show = false; yield* wait(0.6); say(null, 'noteIn', { narr: true }); break;
    }
    setTargets(btns);
    const want = p.button;
    S.expect = { target: 'b' + want };
    const b = yield* pick(btns.map((x) => x.id));
    const bi = +b.slice(1);
    sfx.play('beep2');
    R.machineFace.texCanvas = T.machineFace(S.machineLabels, bi); R.machineFace.texDirty = true;
    if (MACHINE[bi].beer) return ban('beer');
    if (bi !== want) return ban('button');
    yield* wait(0.5);
    sfx.play('print'); sfx.play('coin');
    R.ticketOut.texCanvas = T.ticket(S.machineLabels[bi].t); R.ticketOut.texDirty = true; R.ticketOut.show = true; R.coin.show = true;
    say(null, 'takeChange', { narr: true });
    setTargets([T_('coin', () => R.coin.pos, 0.07, TG.coin[li()]), T_('ticket', () => R.ticketOut.pos, 0.08, TG.ticket[li()])]);
    S.expect = { target: 'coin' };
    let gotT = false, gotC = false, after = -1, t = 0;
    S.inp.use = false;
    for (;;) {
      const dt = yield; t += dt;
      if (S.inp.use && S.aim) {
        if (S.aim.id === 'coin' && !gotC) { gotC = true; R.coin.show = false; sfx.play('coin'); S.expect = gotT ? null : { target: 'ticket' }; }
        if (S.aim.id === 'ticket' && !gotT) { gotT = true; R.ticketOut.show = false; sfx.play('paper'); after = t; S.expect = gotC ? null : { target: 'coin' }; }
        S.inp.use = false;
      }
      if (gotT && gotC) break;
      if (gotT && t - after > 3.2) return ban('change');
    }
    S.hasTicket = true; setTargets([]);
    R.machineFace.texCanvas = T.machineFace(S.machineLabels); R.machineFace.texDirty = true;
  };

  // 4. wait for the okami to point at your seat; then hang your bag
  STEP.seat = function* () {
    const p = P();
    hint('seat');
    S.watch = {};
    R.okami.root.at(-3.0, 0, -1.75, 0); R.okamiArm.local.ry = 0; R.okamiArm.local.rx = 0.9;
    // you stand where you are and wait; the okami decides
    walkOn('in', S.cam.pos, yawToXZ(S.cam.pos, -0.6, -0.6));
    const free = [3, 4, 5, 6, 7, 8];
    const want = p.seat; S.seat = want;
    const stools = free.map((k) => T_('s' + k, [SEATS[k][0], 0.72, SEATS[k][1]], 0.24, TG.seat[li()], { reach: 1.75 }));
    const bows = p.bow ? R.regulars.map((r, k) => T_('bow' + k, () => add(r.head.pos, [0, 0.05, 0]), 0.2, TG.bow[li()], { reach: 4.5 })) : [];
    setTargets([...stools, ...bows]);
    S.expect = { wait: true };
    let t = 0, called = false, bowed = !p.bow;
    S.inp.use = false;
    for (;;) {
      const dt = yield; t += dt;
      const tx0 = SEATS[want][0];
      R.okami.root.local.x = lerp(R.okami.root.local.x, tx0 - 0.5, Math.min(1, dt * 0.8));
      if (t > 3.0) { R.okamiArm.local.rx = lerp(R.okamiArm.local.rx, 0.25, dt * 4); R.okamiArm.local.ry = lerp(R.okamiArm.local.ry, -0.35, dt * 4); }
      if (!called && t > 3.4) { called = true; say('okami', S.bowl === 3 ? 'seatCall3' : 'seatCall'); setTargets([...stools, ...bows, go('go_seat', tx0, 0.85)]); }
      if (called) S.expect = !bowed ? { target: 'bow0' } : distXZ(tx0, 0.85) < 0.9 ? { target: 's' + want } : { target: 'go_seat' };
      if (p.passDaruma && S.cam.pos[0] > 4.4) return ban('darumaPass');
      if (S.inp.use && S.aim) {
        const id = S.aim.id; S.inp.use = false;
        if (id.startsWith('bow')) { if (!bowed) { bowed = true; S.nod = 1; S.nodWho = +id.slice(3); sfx.play('tap'); } continue; }
        if (!called) return ban('seatEarly');
        if (!bowed) return ban('noBow');
        if (id !== 's' + want) return ban('seatWrong');
        break;
      }
      S.inp.use = false;
    }
    walkOff();
    sfx.play('tap');
    R.place.at(SEATS[want][0], 0, 0); R.condiments.forEach((c, i) => { c.show = i !== want; });
    resetPlace();
    yield* move(station([SEATS[want][0], 1.62, 0.95], 0, -0.3), 1.2);
    yield* move(seatStation(want), 0.8);
    sfx.play('stool');
    R.okamiArm.local.rx = 0.9; R.okamiArm.local.ry = 0;
    S.watch.daruma = !!P().daruma;
    say('okami', 'hook');
    const hookP = [SEATS[want][0] + 0.25, 0.75, -0.3];
    setTargets([T_('hook', hookP, 0.12, TG.hook[li()])]); S.expect = { target: 'hook' };
    yield* pick(['hook']);
    sfx.play('bag'); setTargets([]);
  };

  // 5. ticket on the shelf, then answer quickly. You only get to say it once.
  STEP.prefs = function* () {
    const p = P();
    snap(seatStation(S.seat)); S.watch.daruma = !!P().daruma;
    hint('prefs');
    R.ticketOnCounter.show = false;
    R.ticketOnCounter.texCanvas = T.ticket(S.bowl === 3 ? (lang() === 'ja' ? 'あなた' : 'YOU') : S.machineLabels[p.button >= 0 ? p.button : 0].t); R.ticketOnCounter.texDirty = true;
    const shelf = () => add(R.place.pos, [0, 1.2, -1.02]);
    setTargets([T_('shelf', shelf, 0.2, TG.shelf[li()])]); S.expect = { target: 'shelf' };
    yield* pick(['shelf']);
    R.ticketOnCounter.show = true; sfx.play('paper'); setTargets([]);
    // the okami comes over
    let t = 0;
    while (t < 1.6) { const dt = yield; t += dt; R.okami.root.local.x = lerp(R.okami.root.local.x, SEATS[S.seat][0] - 0.1, Math.min(1, dt * 2.5)); }
    R.ticketOnCounter.show = false;
    const limit = S.bowl === 1 ? 7 : 5.5;
    const qs = ['q1', 'q2', 'q3'];
    for (let k = 0; k < 3; k++) {
      say('okami', 'prefsQ' + (k + 1));
      S.expect = { choice: qs[k], ans: p.prefs ? p.prefs[k] : 1 };
      const a = yield* choose(qs[k], limit);
      if (a < 0) return ban('slow');
      if (p.prefs && a !== p.prefs[k]) return ban('prefs');
      sfx.play('tick');
    }
    if (p.who !== undefined) {
      say('okami', 'prefsW2');
      const b = yield* choose('w2', limit);
      if (b < 0) return ban('slow');
      if (b !== p.who) return ban('who');
    }
    say('okami', 'hai');
    yield* wait(0.6);
  };

  // 6. pour your own water, then wait without peeking into the kitchen
  STEP.wait = function* () {
    snap(seatStation(S.seat)); S.watch.daruma = !!P().daruma;
    hint('wait');
    R.water.scl(0.034, 0.001, 0.034); S.meters.water = 0;
    const pmax = P().pourMax || 1.0, enough = Math.min(0.62, pmax - 0.2);
    {
      say(null, 'pour', { narr: true });
      setTargets([T_('pitcher', () => add(R.pitcher.pos, [0, 0.12, 0]), 0.1, TG.pitcher[li()])]); S.expect = { target: 'pitcher' };
      yield* pick(['pitcher']);
      setTargets([T_('cup', () => add(R.cup.pos, [0, 0.05, 0]), 0.08, TG.cup[li()])]); S.expect = { hold: 'cup', upTo: Math.min(0.82, pmax - 0.08) };
      let level = 0;
      for (;;) {
        const dt = yield;
        const pouring = S.inp.hold && S.aim && S.aim.id === 'cup';
        if (pouring) { level += dt * 0.42; sfx.pour(true); } else sfx.pour(false);
        R.water.scl(0.034, Math.max(0.001, level * 0.095), 0.034);
        ui.meter('water', level);
        if (level > 1.0) { sfx.pour(false); ui.meter('water', null); return ban('spill'); }
        if (level > pmax && pmax < 1) { sfx.pour(false); ui.meter('water', null); return ban('halfCup'); }
        if (!pouring && level > enough) break;
      }
      sfx.pour(false); ui.meter('water', null); setTargets([]);
    }
    S.watch.peek = !!P().peek;
    S.expect = { wait: true, avoid: 'kitchen' };
    say(null, 'wait', { narr: true });
    let t = 0;
    const dur = S.bowl === 1 ? 9 : S.bowl === 2 ? 8 : 6;
    while (t < dur) {
      const dt = yield; t += dt;
      if (S.bowl >= 2 && t > 3 && t < 5) R.master.X.show = true; else R.master.X.show = false;
    }
    R.master.X.show = false;
    S.watch.peek = false;
  };

  // 7. the bowl comes; take it down; photo or not; soup first; garlic by the rule
  STEP.serve = function* () {
    const p = P();
    snap(seatStation(S.seat)); S.watch.daruma = !!P().daruma;
    resetPlace();
    R.bowl.root.show = true; R.bowl.root.at(0, 1.2, -1.02);
    R.master.root.local.x = SEATS[S.seat][0];
    say('taisho', 'heiomachi'); sfx.play('bowl');
    S.armReach = 1;
    yield* wait(0.8);
    S.armReach = 0;
    hint('serve');
    setTargets([T_('bowlDown', () => R.bowl.root.pos, 0.2, TG.bowlDown[li()])]); S.expect = { target: 'bowlDown' };
    yield* pick(['bowlDown']);
    let t = 0;
    while (t < 0.5) { const dt = yield; t += dt; const k = ease(clamp01(t / 0.5)); R.bowl.root.at(0, lerp(1.2, 0.985, k), lerp(-1.02, -0.62, k)); }
    sfx.play('bowl');
    S.soggyOn = true; S.meters.soggy = 0; S.meters.noodles = 1; S.meters.soup = 1;
    S.steamBowl = true;
    // the photo window: 4 seconds
    let photo = false, soup = false, garlic = 0; t = 0;
    const list = () => {
      const L2 = [T_('renge', () => R.renge.pos, 0.08, TG.renge[li()]), T_('garlic', () => R.garlicJar.pos, 0.07, TG.garlic[li()]), T_('noodles', () => add(R.bowl.root.pos, [0, 0.12, 0]), 0.17, TG.noodles[li()])];
      if (!photo && t < 4.5) L2.push(T_('phone', () => R.phone.pos, 0.08, TG.phone[li()]));
      return L2;
    };
    setTargets(list());
    S.expect = { target: p.photo === 'must' ? 'phone' : 'renge' };
    S.inp.use = false;
    for (;;) {
      const dt = yield; t += dt;
      if (t > 4.5 && S.targets.some((x) => x.id === 'phone')) { setTargets(list()); if (p.photo === 'must' && !photo) return ban('photoMust'); }
      if (!S.inp.use || !S.aim) { S.inp.use = false; continue; }
      const id = S.aim.id; S.inp.use = false;
      if (id === 'phone') { if (p.photo === 'ban') { S.flash = 1; sfx.play('shutter'); return ban('photoBan'); } photo = true; S.flash = 1; sfx.play('shutter'); say(null, 'photo', { narr: true }); setTargets(list()); S.expect = { target: 'renge' }; continue; }
      if (p.photo === 'must' && !photo && id !== 'phone') return ban('photoMust');
      if (id === 'renge') { soup = true; sfx.play('sip'); S.dip = 1; S.meters.soup = 0.96; say('you', 'sip'); S.expect = p.garlicMust ? { target: 'garlic' } : { target: 'noodles' }; continue; }
      if (id === 'garlic') {
        if (!soup) return ban('soupFirst');
        if (p.garlicMax === 0) return ban('garlicNo');
        garlic++; R.bowl.garlic.show = true; sfx.play('garlic');
        if (garlic > p.garlicMax) return ban('garlic2');
        say(null, 'garlic', { narr: true }); S.expect = { target: 'noodles' }; continue;
      }
      if (id === 'noodles') {
        if (!soup) return ban('soupFirst');
        if (p.garlicMust && !garlic) return ban('garlicMust');
        break;
      }
    }
  };

  // 8. slurp in time with the regulars; freeze when the bell rings; chopsticks laid across the bowl
  STEP.eat = function* () {
    const p = P();
    snap(seatStation(S.seat)); S.watch.daruma = !!P().daruma;
    hint('eat');
    S.soggyOn = true; if (S.meters.noodles === undefined) S.meters.noodles = 1;
    S.meters.noodles = 1; R.bowl.root.show = true; R.bowl.root.at(0, 0.985, -0.62);
    setTargets([T_('noodles', () => add(R.bowl.root.pos, [0, 0.12, 0]), 0.2, TG.noodles[li()])]);
    S.rh = { on: true, ph: 0, period: p.beat[0] + p.beat[1], win: p.beat[0] };
    S.expect = { hold: 'noodles', rhythm: true };
    const bellsAt = Array.from({ length: p.bells }, (_, k) => 0.85 - (k + 1) * (0.7 / (p.bells + 1)));
    let bellI = 0, off = 0, endless = false, endlessT = 0, freezeT = 0, frozen = false;
    for (;;) {
      const dt = yield;
      const holding = S.inp.hold && S.aim && S.aim.id === 'noodles';
      const inWin = S.rh.ph < S.rh.win;
      // the bell
      if (!frozen && bellI < bellsAt.length && S.meters.noodles < bellsAt[bellI]) { frozen = true; freezeT = 0; bellI++; S.freeze = true; S.bellUp = 1; sfx.play('bell'); say('taisho', 'bell', { big: true }); }
      if (frozen) {
        freezeT += dt;
        if (holding && freezeT > 0.5) { S.freeze = false; return ban('bell'); }
        if (freezeT > (S.bowl === 3 ? 2.0 : 2.6)) { frozen = false; S.freeze = false; S.bellUp = 0; sfx.play('bell2'); }
        S.slurping = false; sfx.slurp(false);
        continue;
      }
      // the endless noodle (second bowl)
      if (p.endless && !endless && S.meters.noodles < 0.32 && holding) { endless = true; endlessT = 0; say(null, 'endless', { narr: true }); }
      if (endless && endlessT >= 0) {
        endlessT += dt;
        S.endless = clamp01(endlessT / 3.5);
        if (endlessT > 3.6 && !S.cutSaid) { S.cutSaid = true; say('taisho', 'cut'); }
        if (!holding && endlessT > 3.6) { endlessT = -1; S.endless = 0; S.cutSaid = false; sfx.play('snap'); }
        S.slurping = holding; sfx.slurp(holding);
        continue;
      }
      S.slurping = holding; sfx.slurp(holding);
      if (holding) {
        if (inWin) { S.meters.noodles -= dt / 6.5; off = Math.max(0, off - dt * 2); }
        else { S.meters.noodles -= dt / 14; off += dt; if (off > 1.0) return ban('beat'); }
      } else off = Math.max(0, off - dt);
      S.meters.offbeat = off;
      if (S.meters.noodles <= 0) break;
    }
    S.slurping = false; sfx.slurp(false); S.meters.noodles = 0; S.rh.on = false; S.endless = 0;
    S.soggyOn = false;
    setTargets([]);
    say(null, 'chopsticks', { narr: true });
    const h = yield* choose('hashi');
    if (h === 1) return ban('hashiUp');
    if (h === 2) return ban('hashiPass');
    sfx.play('tap');
  };

  // 9. soup to the last drop, bowl up on the shelf, wipe the counter
  STEP.finish = function* () {
    snap(seatStation(S.seat)); S.watch.daruma = !!P().daruma;
    hint('finish');
    S.meters.noodles = 0; R.bowl.root.show = true; R.bowl.root.at(0, 0.985, -0.62);
    if (!(S.meters.soup > 0)) S.meters.soup = 0.95;
    S.meters.soup = Math.max(S.meters.soup, 0.4);
    const bowlT = () => add(R.bowl.root.pos, [0, 0.07, 0]);
    let wiped = 0, up = false, last = false;
    const list = () => up ? [T_('cloth', () => R.cloth.pos, 0.09, TG.cloth[li()]), T_('okami', () => add(R.okami.head.pos, [0, 0.12, 0]), 0.24, TG.okami[li()])]
      : [...(S.meters.soup > 0 ? [T_('drink', bowlT, 0.13, TG.drink[li()])] : []), T_('bowlUp', () => add(R.place.pos, [0, 1.29, -1.02]), 0.16, TG.bowlUp[li()])];
    setTargets(list());
    S.expect = { hold: 'drink' };
    let lift = 0, lastDrink = 9;
    for (;;) {
      const dt = yield;
      if (!up) {
        const drinking = S.inp.hold && S.meters.soup > 0 && ((S.aim && S.aim.id === 'drink') || lift > 0.2);
        if (drinking) lastDrink = 0; else lastDrink += dt;
        lift = clamp01(lift + (drinking ? dt * 3 : -dt * 3));
        S.lift = lift;
        if (drinking && lift > 0.7) { S.meters.soup -= dt / 4.2; sfx.gulp(true); } else sfx.gulp(false);
        ui.meter('soup', S.meters.soup);
        if (S.meters.soup <= 0 && !last) {
          last = true; S.meters.soup = 0; sfx.gulp(false); say(null, 'lastDrop', { narr: true }); ui.meter('soup', null);
          if (S.bowl === 3) { S.lift = 0; yield* windowSequence(); snap(seatStation(S.seat)); }
          setTargets(list());
          S.expect = { target: 'bowlUp' };
        }
        if (S.inp.use && S.aim && S.aim.id === 'bowlUp' && lift < 0.3 && lastDrink > 0.6) {
          S.inp.use = false;
          if (S.meters.soup > 0.001) { ui.meter('soup', null); return ban('soupLeft'); }
          up = true; sfx.play('bowl'); R.bowl.root.at(0, 1.2, -1.02); say(null, 'bowlUp', { narr: true });
          setTargets(list()); S.expect = { target: 'cloth' }; S.lift = 0;
        }
        S.inp.use = false;
      } else {
        if (S.inp.use && S.aim && S.aim.id === 'okami') { S.inp.use = false; if (wiped < 1) return ban('noWipe'); break; }
        if (S.inp.use && S.aim && S.aim.id === 'cloth') { S.wiping = true; S.expect = { wipe: true }; }
        S.inp.use = false;
        if (S.wiping) {
          if (S.inp.hold) { wiped += Math.abs(S.inp.dYaw) * 1.6 + dt * 0.05; sfx.wipe(true); } else sfx.wipe(false);
          ui.meter('wipe', clamp01(wiped));
          if (wiped >= 1) { S.wiping = false; sfx.wipe(false); ui.meter('wipe', null); say(null, 'wiped', { narr: true }); S.expect = { target: 'okami' }; }
        }
      }
    }
    sfx.wipe(false); ui.meter('wipe', null); ui.meter('soup', null);
    setTargets([]);
  };

  // 10. say it properly, then walk out without looking back
  STEP.leave = function* () {
    const p = P();
    snap(seatStation(S.seat));
    hint('leave');
    const g = yield* choose(p.gochi);
    if (g !== p.gochiAns) return ban('gochi');
    if (g !== 2 || p.gochi !== 'gochiU') say('you', C[p.gochi][li()][g]);
    yield* wait(0.5);
    say('okami', 'arigato');
    S.watch = {};
    if (p.uraEnd) { yield* uraEnding(); return; }
    // stand up and walk to the door yourself; a voice behind you
    yield* move(station([SEATS[S.seat][0], 1.62, 0.75], Math.PI, -0.05), 0.9);
    walkOn('in', S.cam.pos, yawToXZ(S.cam.pos, -3.8, 2.7));
    const start = distXZ(-3.8, 2.7);
    setTargets([go('go_door', -3.8, 2.7, TG.doorOut[li()])]);
    S.expect = { target: 'go_door', noTurn: true };
    let t = 0, said = false;
    for (;;) {
      const dt = yield; t += dt;
      const d = distXZ(-3.8, 2.7);
      if (!said && (d < start * 0.55 || t > 4.5)) { said = true; say('taisho', S.bowl === 1 ? 'oi' : S.bowl === 2 ? 'oi2' : 'oi3'); sfx.play('creak'); }
      if (said && Math.abs(angDiff(S.cam.yaw, yawToXZ(S.cam.pos, -3.8, 3.4))) > 1.75) return ban('turned');
      if (p.passDaruma && S.cam.pos[0] > 4.4) return ban('darumaPass');
      if (d < 0.35 || (S.cam.pos[2] > 2.6 && S.cam.pos[0] > -4.6 && S.cam.pos[0] < -3.0)) break;
    }
    walkOff();
    S.doorOpen = 1; sfx.play('doorchime');
    yield* move(station([-3.8, 1.62, 4.3], Math.PI, 0, [-0.4, 0.4]), 1.0);
    S.doorOpen = 0;
  };

  // --------------------------------------------------------------- bowl 3: the window at the bottom of the bowl
  function* windowSequence() {
    const back = { ...S.station };
    S.special = 'window';
    let t = 0;
    // look down into the empty bowl, closer and closer
    R.bowl.root.at(0, 0.985, -0.62, 0, 0);
    const bp = add(R.place.pos, [0, 1.03, -0.62]);
    const eye = add(bp, [0, 0.55, 0.32]), [yy, pp] = yawPitchTo(eye, bp);
    yield* move(station(eye, yy, pp, [0, 0], [0, 0]), 0.7);
    while (t < 1.8) { const dt = yield; t += dt; S.cam.fov = lerp(70, 22, ease(clamp01(t / 1.8))); S.warpKick = Math.max(S.warpKick, t / 1.8); }
    S.flash = 1; sfx.play('whoosh');
    // from high above: the shop inside a giant bowl in the rice fields
    R.giantBowl.show = true;
    S.skyCam = true;
    snap(station([2, 78, 40], 0, -1.05, [0, 0], [0, 0]));
    S.cam.fov = 60;
    say(null, 'inBowl', { narr: true });
    t = 0;
    while (t < 5.5) { const dt = yield; t += dt; S.cam.pos = [2, lerp(78, 50, t / 5.5), lerp(40, 30, t / 5.5)]; S.station.pos = S.cam.pos.slice(); }
    S.flash = 1; sfx.play('whoosh');
    R.giantBowl.show = false; S.skyCam = false; S.cam.fov = 70;
    snap(back);
    S.special = null;
  }

  // --------------------------------------------------------------- endings
  function* morning() {
    S.mode = 'ending';
    sfx.amb('dawn');
    // the shop behind you, the グンマー sign and the sunrise in front
    R.gunma.at(15, 0, 7.2, -1.67); R.gunmaFace.texCanvas = T.gunmaSign(0); R.gunmaFace.texDirty = true;
    R.sun.show = true;
    snap(station([-3.6, 1.62, 5.2], -1.38, 0.05, [-0.6, 0.6], [-0.3, 0.3]));
    { const a = R.gunma.local.ry; R.gunmaLight.p = [R.gunma.local.x + 0.9 * Math.sin(a), 5.0, R.gunma.local.z + 0.9 * Math.cos(a)]; }
    let t = 0;
    while (t < 7) {
      const dt = yield; t += dt;
      S.dawn = smooth(0, 6, t);
      R.sun.at(170, lerp(-16, 22, smooth(0, 7, t)), -40);
      S.psy = lerp(S.psy, 0, dt);
      if (t > 1.2 && !S.e1) { S.e1 = true; say(null, ui.text ? ui.text('endLine', 0) : 'ごちそうさまでした。', { narr: true, big: true }); }
      if (t > 4.2 && !S.e2) { S.e2 = true; say(null, ui.text ? ui.text('endLine', 1) : '', { narr: true }); }
    }
    finishGame(false);
  }
  function* uraEnding() {
    S.mode = 'ending';
    say('okami', 'seatCall3');
    yield* wait(1.2);
    yield* move(station([SEATS[S.seat][0], 1.62, 0.7], 0, -0.1), 0.8);
    yield* move(station([SEATS[3][0], 1.62, 0.8], 0, -0.1), 1.4);
    yield* move(seatStation(3), 0.8);
    R.place.at(SEATS[3][0], 0, 0); R.condiments.forEach((c, i) => { c.show = i !== 3; }); resetPlace(); R.bowl.root.show = false;
    S.stare = 1;
    yield* wait(1.4);
    say('joren', 'chuu');
    yield* wait(2.0);
    // the door opens behind you; someone new comes in
    S.doorOpen = 1; sfx.play('doorchime');
    R.watchers[0].root.show = true; R.watchers[0].root.at(-3.8, 0, 2.2, Math.PI);
    S.station = { ...S.station, ylim: [-3.1, 3.1] };
    let t = 0;
    while (t < 3.5) { const dt = yield; t += dt; S.look.y = lerp(S.look.y, 2.4, dt * 1.5); }
    say('okami', 'nextGuest', { big: true });
    yield* wait(3.2);
    finishGame(true);
  }
  function finishGame(ura) {
    S.mode = 'end';
    const st = { time: S.time, bans: S.bans, seen: S.seen, total: totalChanges(), ura };
    S.endStats = st;
    try {
      store.setItem('ramenmanners.ura', '1');
      const best = +store.getItem('ramenmanners.best' + (ura ? 'U' : '')) || 0;
      if (!best || S.time < best) store.setItem('ramenmanners.best' + (ura ? 'U' : ''), String(Math.round(S.time)));
    } catch (e) { /* ignore */ }
    ui.end(st);
  }
  const totalChanges = () => [1, 2, 3].reduce((a, b) => a + rulesFor(b).changed.length, 0);

  // --------------------------------------------------------------- props
  function resetPlace() {
    R.bowl.root.show = false; R.bowl.root.at(0, 1.2, -1.02); R.bowl.garlic.show = false;
    R.water.scl(0.034, 0.001, 0.034);
    R.ticketOnCounter.show = false;
    S.meters = {}; S.lift = 0; S.dip = 0; S.wiping = false; S.steamBowl = false; S.soggyOn = false;
  }
  let timers = [];
  function setTimeout0(f, s) { timers.push({ f, t: s }); }
  function attach(node, x, y, z, rot = [0, 0, 0], flip = false) { node.show = true; S.attach = S.attach.filter((a) => a.node !== node); S.attach.push({ node, x, y, z, rot, flip }); }
  function detach(node) { node.show = false; S.attach = S.attach.filter((a) => a.node !== node); }

  // --------------------------------------------------------------- flow
  function startStep() {
    S.stepId = S.steps[S.si];
    S.ban = null; S.choice = null; ui.choose(null); S.freeze = false; walkOff(); S.inSecret = false; S.fadeHold = null; if (S.special === 'secret') S.special = null; S.stepT = 0; S.bellUp = 0; S.endless = 0; S.slurping = false;
    S.attach.forEach((a) => { a.node.show = false; }); S.attach = []; R.handNote.show = false; R.wallet.show = false;
    timers = [];
    S.gen = STEP[S.stepId]();
    S.gen.next();
  }
  function nextStep() {
    // a rule that changed this bowl, passed without a ban, counts as seen through
    const no = RULE_NO[S.stepId];
    if (rulesFor().changed.includes(no) && S.stepBans === 0) S.seen++;
    S.stepBans = 0;
    S.si++;
    if (S.si >= S.steps.length) return nextBowl();
    startStep();
  }
  function nextBowl() {
    if (S.bowl === 3) { S.gen = morning(); S.gen.next(); return; }
    S.bowl++;
    S.steps = S.bowl === 3 ? STEPS_THREE : STEPS_FULL; S.si = 0;
    S.mode = 'card'; S.cardT = 0;
    ui.card(S.bowl);
    sfx.play('taiko');
    dressBowl();
  }
  function startBan() {
    S.mode = 'ban'; S.banT = 0; S.bans++; S.stepBans++;
    const why = BAN[S.ban] ? BAN[S.ban][li()] : '';
    ui.ban(why); sfx.play('ban'); sfx.slurp(false); sfx.pour(false); sfx.gulp(false); sfx.wipe(false); sfx.engine(false);
    ui.choose(null); ui.meter(null);
    S.red = 1; S.flash = 0.6;
    setTargets([]);
  }

  function start(ura = false) {
    S.ura = ura; S.bowl = 1; S.si = 0; S.steps = STEPS_FULL; S.time = 0; S.bans = 0; S.seen = 0; S.stepBans = 0;
    S.mode = 'card'; S.cardT = 0; S.dawn = 0; S.e1 = S.e2 = false; S.stare = 0; S.firstBowlTut = !ura;
    R.watchers.forEach((w) => { w.root.show = false; });
    dressBowl();
    ui.card(1);
    sfx.play('taiko');
  }

  // --------------------------------------------------------------- per-frame
  function step(dt, inp = {}) {
    S.t += dt;
    S.inp.dYaw = inp.dYaw || 0; S.inp.dPitch = inp.dPitch || 0;
    if (inp.use) S.inp.use = true;
    S.inp.hold = !!inp.hold;
    S.ndc = inp.ndc || null; S.aspect = inp.aspect || 16 / 9;
    for (const tm of timers) { tm.t -= dt; if (tm.t <= 0) { tm.f(); tm.done = true; } }
    timers = timers.filter((tm) => !tm.done);

    if (S.mode === 'card') {
      S.cardT += dt;
      S.fade = 1 - smooth(1.6, 2.6, S.cardT);
      if (S.cardT > 2.0 && !S.gen0) { S.gen0 = true; ui.card(0); startStep(); S.mode = 'play'; }
    } else S.gen0 = false;
    if (S.mode === 'card' && S.cardT > 2.0) S.mode = 'play';

    // look around (the station limits how far)
    if (S.mode === 'play' || S.mode === 'ending') {
      const st = S.station;
      S.look.y = st.free ? S.look.y - S.inp.dYaw : clamp(S.look.y - S.inp.dYaw, st.ylim[0], st.ylim[1]);
      S.look.p = clamp(S.look.p - S.inp.dPitch, st.plim[0], st.plim[1]);
    }
    if (S.mode === 'play') {
      S.time += dt;
      S.stepT = (S.stepT || 0) + dt;
      if (S.stepT < 0.35) S.inp.use = false; // a click left over from the step before doesn't count
      walkStep(dt, inp.move);
      if (S.inp.use && S.aim && S.aim.go && S.walk) { S.auto = { to: S.aim.via && distXZ(...S.aim.go) > 2.2 ? S.aim.via : S.aim.go, then: S.aim.go }; S.inp.use = false; sfx.play('tap'); }
      const r = S.gen.next(dt);
      if (S.ban) startBan();
      else if (r.done && S.mode === 'play') nextStep();
      watchers(dt);
      if (S.ban && S.mode === 'play') startBan();
    } else if (S.mode === 'ban') {
      S.banT += dt;
      S.red = Math.max(S.red - dt * 0.25, 0.4);
      if (S.banT > 2.9) {
        ui.ban(null); S.red = 0; S.fade = 0; S.mode = 'play';
        S.gaze.daruma = 0; S.gaze.peek = 0;
        startStep();
      } else S.fade = smooth(2.3, 2.9, S.banT);
    } else if (S.mode === 'ending') {
      const r = S.gen.next(dt);
      void r;
    }
    if (S.mode === 'play' || S.mode === 'ending') S.fade = S.fadeHold != null ? S.fadeHold : Math.max(0, S.fade - dt * 2);

    // soggy noodles
    if (S.mode === 'play' && S.soggyOn && !S.freeze) {
      S.meters.soggy = (S.meters.soggy || 0) + dt / P().soggy;
      ui.meter('soggy', S.meters.soggy);
      if (S.meters.soggy >= 1) ban('soggy');
    } else if (S.mode === 'play') ui.meter('soggy', null);

    camera(dt);
    aim();
    guide();
    animate(dt);
    S.inp.use = false;
  }

  // an arrow at the edge of the screen when the place you need is out of view (phones in portrait see little)
  function guide() {
    let a = null;
    const id = S.mode === 'play' && !S.tween && !S.skyCam && S.expect && S.expect.target;
    const tg = id && S.targets.find((x) => x.id === id);
    if (tg) {
      const p = typeof tg.p === 'function' ? tg.p() : tg.p, o = S.cam.pos;
      const dx = p[0] - o[0], dz = p[2] - o[2];
      if (Math.hypot(dx, dz) > 0.6) {
        const rel = angDiff(S.cam.yaw, Math.atan2(-dx, -dz));
        const half = Math.atan(Math.tan(S.cam.fov * Math.PI / 360) * (S.aspect || 1));
        if (Math.abs(rel) > half * 0.85) a = rel;
      }
    }
    if (a !== S.guideA) { S.guideA = a; ui.guide && ui.guide(a === null ? null : Math.sign(a)); }
  }

  function watchers(dt) {
    const w = S.watch;
    if (S.special || S.skyCam || S.tween) { S.gaze.daruma = Math.max(0, S.gaze.daruma - dt); return; }
    // don't meet the daruma's eyes
    if (w.daruma) {
      const on = lookingAt([6.2, 2.3, 0.6], 0.3);
      S.gaze.daruma = on ? S.gaze.daruma + dt : Math.max(0, S.gaze.daruma - dt * 1.5);
      if (S.gaze.daruma > 1.7) ban('daruma');
    } else S.gaze.daruma = 0;
    if (w.peek) {
      const on = lookingAt([SEATS[S.seat][0], 1.38, -2.8], 0.2) && S.cam.pitch > -0.25;
      S.gaze.peek = on ? S.gaze.peek + dt : Math.max(0, S.gaze.peek - dt * 1.5);
      if (S.gaze.peek > 1.9) ban('peek');
    } else S.gaze.peek = 0;
  }

  function camera(dt) {
    const c = S.cam;
    if (S.tween) {
      const tw = S.tween; tw.t += dt;
      const k = ease(clamp01(tw.t / tw.dur));
      let pos;
      if (tw.via && tw.via.length) {
        const pts = [tw.from.pos, ...tw.via, tw.to.pos], seg = pts.length - 1, f = k * seg, i = Math.min(seg - 1, Math.floor(f));
        pos = vlerp(pts[i], pts[i + 1], f - i);
      } else pos = vlerp(tw.from.pos, tw.to.pos, k);
      c.pos = pos;
      c.yaw = tw.from.yaw + angDiff(tw.from.yaw, tw.to.yaw) * k;
      c.pitch = lerp(tw.from.pitch, tw.to.pitch, k);
      S.look.y *= Math.max(0, 1 - dt * 4); S.look.p *= Math.max(0, 1 - dt * 4);
      if (tw.walk && tw.dur > 0.9) c.pos = [pos[0], pos[1] + Math.sin(tw.t * 9) * 0.02 * Math.sin(k * Math.PI), pos[2]];
      c.yaw += S.look.y; c.pitch += S.look.p;
    } else {
      if (S.follow) S.station.pos = S.follow();
      c.pos = S.station.pos.slice();
      if (S.walk) {
        // the head rises between steps and drops on each landing, sways a little to the foot you're on; breathing when still
        const k = S.walkK || 0, ph = S.bobPh || 0, yw = S.station.yaw + S.look.y;
        const side = Math.sin(ph) * 0.02 * k;
        c.pos[0] += Math.cos(yw) * side; c.pos[2] -= Math.sin(yw) * side;
        c.pos[1] += (0.5 - Math.abs(Math.cos(ph))) * 0.05 * k + Math.sin(S.t * 1.7) * 0.005 * (1 - k);
        S.bobPitch = (Math.abs(Math.cos(ph)) - 0.5) * 0.014 * k; S.bobRoll = Math.sin(ph) * 0.009 * k;
      } else { S.bobPitch = 0; S.bobRoll = 0; }
      c.yaw = S.station.yaw + S.look.y;
      c.pitch = clamp(S.station.pitch + S.look.p, -1.45, 1.45) + (S.bobPitch || 0);
    }
    // little body motions: sipping, lifting the bowl, the endless noodle pulling your head up
    if (S.dip) { S.dip = Math.max(0, S.dip - dt * 1.5); c.pitch -= Math.sin(S.dip * Math.PI) * 0.25; }
    if (S.lift) c.pitch += S.lift * 0.5;
    if (S.endless) c.pitch += S.endless * 0.9;
    if (S.mode === 'ban') { c.roll = Math.sin(S.banT * 30) * 0.02 * Math.max(0, 1 - S.banT); } else c.roll = S.psy > 0.6 ? Math.sin(S.t * 0.4) * 0.03 * S.psy : 0;
    if (S.freeze) c.roll = 0;
    else if (S.walk && !S.tween) c.roll += S.bobRoll || 0;
  }

  function aim() {
    let d = camDir(); const o = S.cam.pos;
    if (S.ndc) {
      const f = d, r = norm(cross(f, [0, 1, 0])), u = cross(r, f), th = Math.tan(S.cam.fov * Math.PI / 360);
      d = norm(add(f, add(scale(r, S.ndc[0] * th * S.aspect), scale(u, S.ndc[1] * th))));
    }
    let best = null, bt = Infinity;
    if (S.mode === 'play') for (const tg of S.targets) {
      if (tg.any) { best = tg; break; }
      const p = typeof tg.p === 'function' ? tg.p() : tg.p;
      if (tg.reach && Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]) > tg.reach) continue;
      const tt = raySphere(o, d, p, tg.r);
      if (!(tt < 30)) continue;
      // among the things the ray touches, take the one it passes closest to the middle of
      const v = sub(p, o), along = dot(v, d), perp = Math.sqrt(Math.max(0, dot(v, v) - along * along)) / tg.r + along * 0.01;
      if (perp < bt) { bt = perp; best = tg; }
    }
    S.aim = best;
    ui.prompt(best ? best.label : null, best && S.inp.hold ? 'hold' : '');
  }

  // --------------------------------------------------------------- the living shop
  let tvT = 0, truckT = 6;
  function animate(dt) {
    const t = S.t;
    // regulars slurp together; stare at you when you're banned or at the end
    if (S.rh.on && !S.freeze) S.rh.ph = (S.rh.ph + dt) % S.rh.period;
    const idleRh = !S.rh.on;
    const ph = idleRh ? (t % 2.2) : S.rh.ph, win = idleRh ? 1.2 : S.rh.win;
    const inWin = ph < win;
    if (S.mode === 'play' && !S.freeze && inWin !== S.lastWin && inWin && camInside()) sfx.chorus(S.rh.on ? 1 : 0.4);
    S.lastWin = inWin;
    const stare = S.mode === 'ban' || S.stare;
    R.regulars.forEach((r, i) => {
      const dip = S.freeze ? 0 : inWin ? Math.sin(clamp01(ph / win) * Math.PI) : 0;
      if (stare) {
        const [yy] = yawPitchTo(r.head.pos, S.cam.pos);
        const rel = angDiff(r.root.local.ry, yy);
        r.head.local.ry = lerp(r.head.local.ry, clamp(rel, -2.6, 2.6), Math.min(1, dt * 10));
        r.head.local.rx = lerp(r.head.local.rx, 0, dt * 8);
      } else {
        r.head.local.ry = lerp(r.head.local.ry, 0, dt * 6);
        r.head.local.rx = 0.35 * dip + (S.bowl === 3 ? Math.sin(t * 7 + i) * 0.05 : 0);
      }
      if (S.nod > 0) { const k = Math.sin((1 - S.nod) * Math.PI); r.head.local.rx += 0.4 * k; if (i === S.nodWho) { const [yy] = yawPitchTo(r.head.pos, S.cam.pos); r.head.local.ry = lerp(r.head.local.ry, clamp(angDiff(r.root.local.ry, yy), -1.6, 1.6), Math.min(1, dt * 6)); } }
      r.head.local.y = 1.29 - 0.05 * dip;
    });
    if (S.nod > 0) S.nod = Math.max(0, S.nod - dt * 0.9);
    // the master: reaching with the bowl, ringing the bell, thrusting the 出禁 plaque
    const M = R.master;
    const inside = camInside();
    M.bell.show = !!S.bellUp;
    M.plaque.show = S.mode === 'ban' && inside && S.cam.pos[2] < 1.5;
    const reach = S.armReach ? 1 : 0;
    M.R.local.rx = lerp(M.R.local.rx, S.bellUp ? -0.9 : reach ? 0.1 : 0.4 + Math.sin(t * 2.1) * 0.15, dt * 6);
    M.L.local.rx = lerp(M.L.local.rx, M.plaque.show ? -0.15 : reach ? 0.1 : 0.45 + Math.sin(t * 1.7 + 1) * 0.12, dt * 7);
    M.L.local.z = lerp(M.L.local.z, M.plaque.show ? 0.55 : 0.1, dt * 8);
    if (S.seat !== undefined && S.mode !== 'ending') M.root.local.x = lerp(M.root.local.x, M.plaque.show || S.armReach || S.bellUp ? SEATS[S.seat][0] : 0.4 + Math.sin(t * 0.3) * 1.5, dt * 2);
    // the okami's head turns to follow you, a little too far
    {
      const h = R.okami.head; const [yy] = yawPitchTo(h.pos, S.cam.pos);
      h.local.ry = lerp(h.local.ry, clamp(angDiff(R.okami.root.local.ry, yy), -1.2 - S.psy * 1.5, 1.2 + S.psy * 1.5), dt * 3);
    }
    // daruma: they wobble when you look, the eyes glint, in bowl 3 they turn to face you
    R.daruma.forEach((d, i) => {
      const warn = S.gaze.daruma > 0.6;
      d.n.local.rz = Math.sin(t * 3 + i) * (0.02 + (warn ? 0.12 : 0) + S.psy * 0.05);
      if (S.bowl === 3 || warn) { const [yy] = yawPitchTo(d.n.pos, S.cam.pos); d.n.local.ry = lerp(d.n.local.ry, yy + Math.PI, dt * 2); } else d.n.local.ry = lerp(d.n.local.ry, -Math.PI / 2, dt * 2);
      d.e2.show = S.bowl === 3 || (warn && Math.sin(t * 20 + i) > 0);
    });
    // the door slides
    R.door.local.x = lerp(R.door.local.x, -3.8 - S.doorOpen * 1.5, dt * 6);
    // the noren in the wind
    R.noren.local.rx = Math.sin(t * 1.3) * 0.08 + (S.bowl === 2 ? Math.sin(t * 5) * 0.05 : 0);
    R.kitNoren.local.rx = Math.sin(t * 0.8) * 0.01;
    // car lights
    const car = R.car.local;
    R.headlamps.show = S.carLights; R.cones.forEach((c) => { c.show = S.carLights; });
    R.beamL.on = R.beamR.on = S.carLights;
    R.beamL.p = [car.x - 0.55, 0.9, car.z - 3.2]; R.beamR.p = [car.x + 0.55, 0.9, car.z - 3.2];
    // a truck passes on the road now and then
    truckT -= dt;
    const tr = R.truck.local;
    if (truckT < 0) { tr.x = -260; truckT = 26 + rnd() * 20; sfx.truck(); }
    if (tr.x < 260) tr.x += dt * 22;
    R.truckLight.p = [tr.x + 7, 1.4, 34.5]; R.truckLight.i = tr.x > -200 && tr.x < 200 ? 4 : 0;
    // the TV shows the shop from above
    tvT -= dt;
    if (tvT < 0 && inside) { tvT = 0.2; R.tv.texCanvas = T.tvFrame(t, S.stepId && ['seat', 'prefs', 'wait', 'serve', 'eat', 'finish', 'leave'].includes(S.stepId) ? Math.min(7, S.seat) : -1, S.bowl === 3 ? 2 : 0); R.tv.texDirty = true; }
    // people at the window watch you in bowls 2 and 3
    R.watchers.forEach((w, i) => { if (S.mode !== 'ending') w.root.show = inside && S.bowl >= 2 && (S.bowl === 3 || i === 1) && ['prefs', 'wait', 'serve', 'eat'].includes(S.stepId); });
    // hand-held things follow the camera
    const c = S.cam, f = dirFrom(c.yaw, c.pitch), r = norm(cross(f, [0, 1, 0])), u = cross(r, f);
    for (const a of S.attach) {
      const p = add(add(add(c.pos, scale(r, a.x)), scale(u, a.y)), scale(f, -a.z));
      a.node.at(p[0], p[1], p[2], c.yaw + (a.flip ? Math.PI : 0) + a.rot[0], c.pitch * (a.flip ? -1 : 1) + a.rot[1], a.rot[2]);
    }
    // noodles hanging from your chopsticks while you slurp; the bowl lifted to your mouth
    const sl = R.slurp, hd = R.hand;
    if ((S.slurping || S.endless) && S.mode === 'play') {
      const bp = add(R.bowl.root.pos, [0, 0.13, 0]);
      const mouth = add(add(c.pos, scale(f, 0.22)), scale(u, -0.1));
      const top = S.endless ? add(mouth, [0, S.endless * 1.2, 0]) : mouth;
      const mid = vlerp(bp, top, 0.5), d = sub(top, bp), Lh = Math.hypot(...d);
      sl.show = true; sl.at(mid[0], mid[1], mid[2], Math.atan2(d[0], d[2]), Math.acos(clamp(d[1] / Lh, -1, 1)), 0); sl.scl(1, Lh, 1);
      hd.show = true; const hp = add(add(c.pos, scale(r, 0.12)), add(scale(u, -0.12), scale(f, 0.32))); hd.at(hp[0], hp[1], hp[2], c.yaw, c.pitch - 0.4, 0);
    } else { sl.show = false; hd.show = false; }
    if (S.lift && R.bowl.root.show) {
      const k = S.lift;
      R.bowl.root.at(0, lerp(0.985, 1.27, k), lerp(-0.62, -0.27, k), 0, -0.6 * k);
    }
    // soup and noodles in the bowl
    const nm = S.meters.noodles ?? 1, sm = S.meters.soup ?? 1;
    R.bowl.noodles.show = nm > 0.02; R.bowl.noodles.scl(0.4 + nm * 0.6, 1, 0.4 + nm * 0.6);
    R.bowl.toppings.show = nm > 0.35;
    R.bowl.soup.show = sm > 0.01; R.bowl.soup.local.y = 0.03 + 0.09 * sm; R.bowl.soup.scl(0.12 + 0.07 * sm, 1, 0.12 + 0.07 * sm);
    // the red lantern by the hatch under the sign (the sign moves between bowls)
    if (R.hatchLight && R.hatchLantern) R.hatchLight.p = R.hatchLantern.pos;
    // floor markers where a click walks you
    const gos = S.walk && S.mode === 'play' ? S.targets.filter((tg) => tg.go) : [];
    R.marks.forEach((m, i) => {
      const tg = gos[i]; m.show = !!tg;
      if (tg) { const k = 1.7 + Math.sin(t * 4 + i) * 0.12; m.at(tg.go[0], 0.035, tg.go[1], t * 0.6); m.scl(k, 1, k); m.alpha = S.aim === tg ? 1 : 0.7 + Math.sin(t * 4) * 0.2; }
      // a thin column of light above it, so it can be found from across the lot; fades as you arrive
      const b = R.beams && R.beams[i];
      if (b) {
        const d = tg ? Math.hypot(tg.go[0] - S.cam.pos[0], tg.go[1] - S.cam.pos[2]) : 0;
        b.show = !!tg && d > 1.2;
        if (b.show) { b.at(tg.go[0], 0.04, tg.go[1], 0); b.alpha = clamp01((d - 1.2) / 2.5) * (0.24 + Math.sin(t * 3 + i) * 0.06); }
      }
    });
    // particles
    particles(dt, inside);
    // the environment: inside or outside, bowl, dawn
    S.env = lerp(S.env, inside ? 1 : 0, Math.min(1, dt * 3));
    S.flash = Math.max(0, S.flash - dt * 2.5);
    S.warpKick = Math.max(0, S.warpKick - dt * 0.6);
  }
  const camInside = () => { const p = S.cam.pos; if (S.inSecret) return true; return !S.skyCam && p[0] > SHOP.x0 && p[0] < SHOP.x1 && p[2] > SHOP.z0 && p[2] < SHOP.z1 && p[1] < 3.2; };

  function particles(dt, inside) {
    const P2 = W.pts, t = S.t;
    // steam from the pots and the bowl
    const st = P2.steam;
    if (st.list.length < st.max && inside) {
      for (let k = 0; k < 3; k++) { const x = -1.6 + Math.floor(rnd() * 3) * 1.7; st.list.push({ p: [x + (rnd() - 0.5) * 0.3, 1.7, -4.3 + (rnd() - 0.5) * 0.3], v: [(rnd() - 0.5) * 0.1, 0.4 + rnd() * 0.3, 0.05], life: 2.5, age: 0, s: 0.3, c: [0.5, 0.5, 0.48] }); }
      if (S.steamBowl && R.bowl.root.show && (S.meters.noodles ?? 1) > 0.05) { const bp = R.bowl.root.pos; st.list.push({ p: [bp[0] + (rnd() - 0.5) * 0.2, bp[1] + 0.15, bp[2] + (rnd() - 0.5) * 0.2], v: [0, 0.18, 0], life: 1.6, age: 0, s: 0.12, c: [0.35, 0.35, 0.34] }); }
    }
    st.list = st.list.filter((q) => (q.age += dt) < q.life);
    // fat falling like snow (bowl 3), wind-blown dust outside
    const fat = P2.fat;
    const snow = inside && S.bowl === 3 && S.mode !== 'ending';
    if (snow && fat.list.length < fat.max) for (let k = 0; k < 6; k++) fat.list.push({ p: [S.cam.pos[0] + (rnd() - 0.5) * 6, 3.05, S.cam.pos[2] + (rnd() - 0.5) * 6], v: [0, -0.35 - rnd() * 0.3, 0], life: 9, age: 0, s: 0.025 + rnd() * 0.02, c: [0.95, 0.92, 0.82] });
    if (!snow) fat.list.length = 0;
    fat.list = fat.list.filter((q) => (q.age += dt) < q.life && q.p[1] > 0.95);
    const gust = 0.6 + Math.sin(t * 0.37) * 0.5 + Math.sin(t * 1.3) * 0.3;
    S.gust = gust;
    for (const q of P2.dust.list) { q.p[0] += (2.5 + gust * 4) * dt; q.p[1] += Math.sin(t * 2 + q.p[0]) * dt * 0.3; if (q.p[0] > 20) { q.p[0] = -20; q.p[1] = rnd() * 3; } }
    const pack = (ps, list, fn) => {
      let n = 0;
      for (const q of list) { if (n >= ps.max) break; fn(q); const d = ps.data, i = n * 7; d[i] = q.p[0]; d[i + 1] = q.p[1]; d[i + 2] = q.p[2]; d[i + 3] = q.s * (q.age !== undefined ? (1 + q.age) : 1); d[i + 4] = q.c[0]; d[i + 5] = q.c[1]; d[i + 6] = q.c[2]; n++; }
      ps.n = n;
    };
    if (!st.data) ['steam', 'fat', 'dust', 'stars'].forEach((k) => { P2[k].data = new Float32Array(P2[k].max * 7); });
    pack(st, st.list, (q) => { q.p[0] += q.v[0] * dt; q.p[1] += q.v[1] * dt; q.p[2] += q.v[2] * dt; q.c = scale([0.5, 0.5, 0.48], 1 - q.age / q.life); });
    pack(fat, fat.list, (q) => { q.p[1] += q.v[1] * dt; q.p[0] += Math.sin(t + q.p[2] * 3) * dt * 0.1; q.age = 0; });
    pack(P2.dust, inside ? [] : P2.dust.list, () => {});
    pack(P2.stars, inside ? [] : P2.stars.list, () => {});
  }

  // --------------------------------------------------------------- what the renderer needs
  function env() {
    const e = S.env, d = S.dawn;
    const outFog = S.bowl === 2 ? [0.035, 0.04, 0.06] : [0.03, 0.04, 0.07];
    const mix3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    let sky = mix3([0.11, 0.12, 0.19], [0.34, 0.32, 0.29], e), ground = mix3([0.06, 0.05, 0.045], [0.2, 0.16, 0.13], e), fog = mix3(outFog, [0.1, 0.08, 0.07], e);
    let near = lerp(S.bowl === 2 ? 4 : 8, 14, e), far = lerp(S.bowl === 2 ? 48 : 85, 60, e), fmax = lerp(1, 0.4, e);
    if (S.skyCam) { near = 70; far = 300; fog = [0.06, 0.07, 0.12]; sky = [0.3, 0.3, 0.42]; ground = [0.12, 0.1, 0.1]; fmax = 0.8; }
    if (d > 0) {
      sky = mix3(sky, [0.85, 0.66, 0.58], d); ground = mix3(ground, [0.35, 0.26, 0.22], d); fog = mix3(fog, [0.86, 0.62, 0.52], d);
      near = lerp(near, 30, d); far = lerp(far, 300, d); fmax = lerp(fmax, 0.85, d);
    }
    return { sky, ground, fog, fogNear: near, fogFar: far, fogMax: fmax };
  }
  function fx() {
    const p = S.psy, t = S.t;
    const soggy = S.meters.soggy || 0;
    return {
      warp: p * 0.55 + S.warpKick * 0.8 + (S.mode === 'ban' ? 0.3 : 0) + Math.max(0, soggy - 0.6) * 1.2,
      hue: p > 0.3 ? Math.sin(t * 0.21) * (p - 0.3) * 1.1 : 0,
      chroma: p * 0.5 + S.red * 0.4 + Math.max(0, soggy - 0.7) * 1.5 + (S.gaze.daruma > 0.6 ? 0.6 : 0) + (S.gaze.peek > 0.8 ? 0.5 : 0),
      vig: 0.65 + (S.freeze ? 0.25 : 0), grain: 0.035 + p * 0.03, red: S.red, flash: S.flash, fade: Math.max(S.fade, S.mode === 'end' ? 0 : 0),
      sog: Math.max(0, soggy - 0.5) * 2, bloom: 0.9 + S.dawn * 0.4, sat: S.freeze ? 0.35 : 1 + p * 0.25 - S.red * 0.3, exp: 1.12 + S.dawn * 0.15, tv: 0, thr: 0.82,
    };
  }
  function scene() { return { objects: W.nodes, lights: W.lights, points: [W.pts.stars, W.pts.dust, W.pts.steam, W.pts.fat], ...env() }; }

  // --------------------------------------------------------------- title view: the shop from the lot, slowly
  function titleView(dt) {
    S.t += dt;
    const a = S.t * 0.05;
    S.cam.pos = [3 + Math.sin(a) * 1.2, 1.6, 21.5 + Math.cos(a) * 0.8]; S.cam.yaw = -0.5 + Math.sin(a * 0.7) * 0.04; S.cam.pitch = 0.07; S.cam.roll = 0; S.cam.fov = 60;
    S.carLights = false; S.env = 0;
    R.car.at(3.25, 0, 10.4, 0);
    animate(dt);
  }

  const debug = {
    R,
    targets: () => S.targets.map((tg) => ({ id: tg.id, p: typeof tg.p === 'function' ? tg.p() : tg.p, via: tg.via || null })),
    aimAt(p) { S.ndc = null; const [yy, pp] = yawPitchTo(S.cam.pos, p); S.look.y = S.station.free ? angDiff(S.station.yaw, yy) : clamp(angDiff(S.station.yaw, yy), S.station.ylim[0], S.station.ylim[1]); S.look.p = clamp(pp - S.station.pitch, S.station.plim[0], S.station.plim[1]); camera(0); aim(); },
    expect: () => S.expect, P, rulesFor,
  };

  function refreshLang() { if (S.hintK) hint(S.hintK); }
  return { S, start, step, scene, fx, titleView, debug, dressBowl, refreshLang, totalChanges };
}
