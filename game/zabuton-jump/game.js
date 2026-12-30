/* 座布団ジャンプ — 左右からすべってくる座布団に、落語家がジャンプで乗るワンタップゲーム
   座布団：乗れたら1枚。ぶつかる・素通りさせるとおしまい ／ 回る扇子：とびこえる（さわるとおしまい） */
(function () {
  'use strict';
  /* ---------- 変えない数（むずかしさはここで調整） ---------- */
  var C = {
    W: 360,            // 画面の横幅（ゲームの中の単位）
    PADW: 108, PADH: 20,        // 座布団の大きさ
    JUMP: 640, GRAV: 2050,      // とぶ強さ・重さ（宙にいるのは約0.6秒）
    V0: 165, VUP: 3.2, VMAX: 270, VTOP: 290, // 座布団の速さ：はじめ・1枚ごとの増え・上限
    BODY: 22, FOOT: 9,          // 体の半分の幅（ぶつかる）・足の半分の幅（乗れる）
    GRACE: 9,                   // 座布団の上の面より、これだけ下でも乗れたことにする
    FANR: 20, FANHIT: 28, FANH: 28, // 扇子の中心の高さ・当たりの半分の幅・足がこれより上ならよけられる
    FAN0: 5, FANP: 0.24,        // 扇子が出はじめる枚数・出る割合（続けて出るのは2回まで）
    CENTER: 11,                 // ど真ん中とみなすズレ
    KEY: 'zabuton-jump-best'
  };
  var RANK = [[0, '見習い'], [5, '前座'], [10, '二ツ目'], [20, '真打'], [35, '名人'], [50, '生ける伝説'], [80, '雲の上の人'], [120, '宇宙一の噺家'], [200, '極楽の人気者'], [300, '落語の神様']];
  var ZONE = { 30: '青空', 50: '夕焼け', 80: '夜空', 120: '宇宙', 160: '天の川', 200: '極楽', 250: '黄金の空', 300: '天の高座' };
  var COLORS = ['#7b4fa3', '#2f6fb0', '#d9482f', '#2e8b62', '#e08a1e'];
  var INK = '#2b1a12';

  function $(id) { return document.getElementById(id); }
  var cv = $('cv'), g = cv.getContext('2d'), stage = $('stage'), H = 640, scale = 1;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var best = 0; try { best = parseInt(localStorage.getItem(C.KEY) || '0', 10) || 0; } catch (e) {}

  function resize() {
    var r = stage.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 3);
    cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
    scale = cv.width / C.W; H = cv.height / scale;
  }
  window.addEventListener('resize', resize); resize();

  /* ---------- 音（すべてその場で合成） ---------- */
  var ac = null, sound = true;
  function audio() {
    if (!sound) return null;
    try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state !== 'running') ac.resume(); } catch (e) { ac = null; }
    return ac;
  }
  function tone(type, f0, f1, len, vol, at) {
    var a = audio(); if (!a) return;
    var t = a.currentTime + (at || 0), o = a.createOscillator(), v = a.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + len);
    v.gain.setValueAtTime(vol, t); v.gain.exponentialRampToValueAtTime(0.001, t + len);
    o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + len + 0.02);
  }
  var SE = {
    jump: function () { tone('triangle', 330, 720, 0.13, 0.16); },
    land: function () { tone('sine', 170, 62, 0.16, 0.5); },
    fan: function () { [0, 0.11, 0.22].forEach(function (d) { tone('square', 1180, 820, 0.07, 0.05, d); }); },
    miss: function () { tone('triangle', 440, 415, 0.2, 0.16); tone('triangle', 330, 200, 0.5, 0.16, 0.22); },
    good: function () { tone('triangle', 988, 988, 0.12, 0.13, 0.03); tone('triangle', 1319, 1319, 0.2, 0.13, 0.11); },
    ten: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone('square', f, f, 0.14, 0.05, i * 0.09); }); },
    hit: function () { tone('sawtooth', 300, 70, 0.3, 0.14); tone('sine', 120, 45, 0.25, 0.5); tone('triangle', 392, 392, 0.12, 0.16, 0.5); tone('triangle', 294, 294, 0.3, 0.16, 0.66); }
  };

  /* ---------- 状態 ---------- */
  var S;
  function reset(mode) {
    S = { mode: mode, t: 0, pads: [], y: 0, vy: 0, air: false, sq: 0, pad: null, wait: 0.7, cam: 0, chain: 0, last: 0, side: 1, fx: [], msg: null, dead: 0, vx: 0, x: 0, rot: 0, buf: 0, fans: 0, met: false, miss: false };
  }
  reset('title');
  function top() { return S.pads.length * C.PADH; }

  function spawn() {
    var n = S.pads.length;
    S.side = n < 1 ? 1 : (Math.random() < 0.5 ? -1 : 1);
    var v = Math.min(C.VMAX, C.V0 + n * C.VUP) * (n < 4 ? 1 : 0.86 + Math.random() * 0.3);
    v = Math.min(v, C.VTOP);
    if (n >= C.FAN0 && (!S.met || (S.fans < 2 && Math.random() < C.FANP))) {
      if (!S.met) say('扇子は、とびこえろ！');
      S.met = true; S.fans++; SE.fan();
      S.pad = { fan: true, x: S.side * (C.W / 2 + 34), v: -S.side * Math.max(230, v) };
      return;
    }
    S.fans = 0;
    S.pad = { x: S.side * (C.W / 2 + C.PADW / 2 + 6), v: -S.side * v, c: n % COLORS.length };
  }
  function start() {
    reset('play'); $('title').hidden = $('over').hidden = true; $('hud').hidden = $('jump').hidden = false;
    $('num').textContent = '0'; document.body.classList.add('playing'); audio();
  }
  function jump() {
    if (S.mode !== 'play') return;
    if (S.air) { S.buf = 0.09; return; }  // 着地の直前に押しても、着地してすぐとぶ
    S.air = true; S.vy = C.JUMP; S.sq = -0.22; S.buf = 0; SE.jump();
  }
  function say(t, big, sub) { S.msg = { t: t, sub: sub, life: big ? 1.5 : 1, max: big ? 1.5 : 1, big: big }; }
  function puff(n, x, y, gold) {
    if (calm) n = Math.min(n, 4);
    for (var i = 0; i < n; i++) S.fx.push({ x: x + (Math.random() - 0.5) * C.PADW, y: y, vx: (Math.random() - 0.5) * 220, vy: Math.random() * (gold ? 260 : 90), l: 0.5 + Math.random() * 0.3, gold: gold });
  }
  function land(p) {
    S.pads.push({ x: p.x, c: p.c }); S.pad = null;
    S.y = top(); S.vy = 0; S.air = false; S.sq = 0.34;
    var n = S.pads.length, mid = Math.abs(p.x) <= C.CENTER;
    S.chain = mid ? S.chain + 1 : 0;
    S.wait = Math.max(0.16, 0.5 - n * 0.012) + (n > 8 ? Math.random() * 0.35 : 0);
    $('num').textContent = n; var h = $('hud'); h.classList.remove('pop'); void h.offsetWidth; h.classList.add('pop');
    SE.land(); puff(7, p.x, S.y - C.PADH, false);
    if (n % 10 === 0) { SE.ten(); say(n + '枚！', true, ZONE[n]); puff(26, 0, S.y, true); }
    else if (mid) { SE.good(); say(S.chain > 1 ? 'お見事 ×' + S.chain : 'お見事！'); puff(9, 0, S.y, true); }
    if (S.buf > 0) jump();
  }
  function end(p, miss) {  // miss：座布団に乗れず、素通りさせた
    S.mode = 'dead'; S.dead = 0; S.miss = !!miss;
    if (miss) SE.miss(); else { S.vx = (p.v > 0 ? 1 : -1) * 190; S.vy = 430; S.air = true; SE.hit(); }
    var n = S.pads.length, rec = n > best; if (rec) { best = n; try { localStorage.setItem(C.KEY, String(n)); } catch (e) {} }
    var r = RANK[0][1]; RANK.forEach(function (k) { if (n >= k[0]) r = k[1]; });
    $('why').textContent = miss ? '座布団を、のがしました' : p.fan ? '扇子に、はじかれました' : '座布団に、はじかれました'; $('res').textContent = n; $('rank').textContent = 'あなたは「' + r + '」';
    $('best1').textContent = rec ? '最高記録！' : '最高 ' + best + '枚';
    try { if (window.gtag) window.gtag('event', 'zabuton_result', { count: n }); } catch (e) {}
  }
  function step(dt) {
    S.t += dt; S.sq *= Math.pow(0.0006, dt); if (S.buf > 0) S.buf -= dt;
    if (S.msg && (S.msg.life -= dt) <= 0) S.msg = null;
    for (var i = S.fx.length - 1; i >= 0; i--) { var f = S.fx[i]; f.l -= dt; f.x += f.vx * dt; f.y += f.vy * dt; f.vy -= (f.gold ? 700 : 200) * dt; if (f.l <= 0) S.fx.splice(i, 1); }
    var want = Math.max(0, top() - Math.max(30, H * 0.12)); S.cam += (want - S.cam) * Math.min(1, dt * 6);
    if (S.mode === 'title') return;
    if (S.mode === 'dead') {
      S.dead += dt; S.vy -= C.GRAV * (S.miss ? 1 : 0.6) * dt; S.y += S.vy * dt; S.x += S.vx * dt; S.rot += S.vx * 0.03 * dt;
      if (S.miss && S.y <= top()) { S.y = top(); S.vy = 0; if (S.air) S.sq = 0.3; S.air = false; }
      if (S.pad) S.pad.x += S.pad.v * dt;
      if (S.dead > 1 && $('over').hidden) { $('over').hidden = false; $('hud').hidden = $('jump').hidden = true; document.body.classList.remove('playing'); }
      return;
    }
    var base = top(), p = S.pad;
    if (S.air) { S.vy -= C.GRAV * dt; S.y += S.vy * dt; }
    if (p) {
      p.x += p.v * dt;
      var near = Math.abs(p.x), feet = S.y - base;
      if (p.fan) {
        if (near < C.FANHIT && feet < C.FANH) { end(p); return; }
        if (!p.ok && p.x * p.v > 0 && near >= C.FANHIT) { p.ok = true; say('ひらり！'); }
        if (p.ok && near > C.W / 2 + 34) { S.pad = null; S.wait = 0.2; }
      } else {
        if (S.air && S.vy <= 0 && near < C.PADW / 2 + C.FOOT && feet <= C.PADH && feet >= C.PADH - C.GRACE - 6) { land(p); return; }
        if (near < C.PADW / 2 + C.BODY - 6 && feet < C.PADH - C.GRACE && p.x * p.v < 0) { end(p); return; }  // 近づいてくる側だけ
        if (p.x * p.v > 0 && near >= C.PADW / 2 + C.FOOT) { end(p, true); return; }  // とびこえて素通り
      }
    } else if ((S.wait -= dt) <= 0) spawn();
    if (S.air && S.y <= base) { S.y = base; S.vy = 0; S.air = false; S.sq = 0.2; if (S.buf > 0) jump(); }
  }

  /* ---------- 絵 ---------- */
  function rr(x, y, w, h, r) { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
  function ink(fill, w) { if (fill) { g.fillStyle = fill; g.fill(); } if (w !== 0) { g.lineWidth = w || 3; g.strokeStyle = INK; g.stroke(); } }
  function circ(x, y, r) { g.beginPath(); g.arc(x, y, r, 0, 7); }
  function mix(a, b, k) { return 'rgb(' + a.map(function (v, i) { return Math.round(v + (b[i] - v) * k); }).join(',') + ')'; }

  function drawPad(x, y, c) {  // y は下の面
    var w = C.PADW, h = C.PADH, l = x - w / 2, t = y - h;
    g.lineJoin = 'round'; g.lineCap = 'round';
    g.strokeStyle = '#ffe9a8'; g.lineWidth = 3;
    [[-1, t + 5], [1, t + 5]].forEach(function (q) { g.beginPath(); g.moveTo(x + q[0] * (w / 2 - 2), q[1]); g.lineTo(x + q[0] * (w / 2 + 6), q[1] + 6); g.stroke(); });
    g.beginPath(); g.moveTo(l + 5, t + 2); g.quadraticCurveTo(x, t - 2, l + w - 5, t + 2); g.quadraticCurveTo(l + w + 3, t + h / 2, l + w - 5, y - 1); g.quadraticCurveTo(x, y + 1, l + 5, y - 1); g.quadraticCurveTo(l - 3, t + h / 2, l + 5, t + 2); g.closePath(); ink(COLORS[c]);
    g.strokeStyle = 'rgba(255,255,255,.4)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(l + 14, t + 6.5); g.lineTo(l + w - 34, t + 5.5); g.stroke();
  }

  function drawFan(x, y, v) {  // y は下の面。目立つように、光の輪の中で赤と金の扇子がくるくる回る
    var r = 34, a0 = -2.5, a1 = -0.64, n = 6, i, s = (a1 - a0) / n;
    g.save(); g.translate(x, y - C.FANR - 3); g.lineJoin = 'round';
    circ(0, 0, 27 + Math.sin(S.t * 14) * 3); g.fillStyle = 'rgba(255,240,120,.75)'; g.fill();
    g.rotate(S.t * 11 * (v > 0 ? 1 : -1)); g.translate(0, 17);
    for (i = 0; i < n; i++) { g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, a0 + s * i, a0 + s * (i + 1)); g.closePath(); g.fillStyle = i % 2 ? '#ffd23f' : '#e3202f'; g.fill(); }
    g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 13, a0, a1); g.closePath(); g.fillStyle = '#fff6e0'; g.fill();
    g.lineWidth = 1.5; g.strokeStyle = INK; for (i = 1; i < n; i++) { g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a0 + s * i) * r, Math.sin(a0 + s * i) * r); g.stroke(); }
    g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r, a0, a1); g.closePath(); ink(null, 3.2);
    circ(0, 0, 3.5); ink('#fff', 2.2); g.restore();
  }

  function drawMan(x, y, sq, up, dead) {  // y は座っている面
    g.save(); g.translate(x, y); if (S.rot) { g.translate(0, -36); g.rotate(S.rot); g.translate(0, 36); }
    g.scale(1 + sq * 0.6, 1 - sq * 0.6); g.lineJoin = 'round'; g.lineCap = 'round';
    if (up) { [-11, 11].forEach(function (d) { rr(d - 6, -4, 12, 11, 5); ink('#fff'); }); }  // 足袋
    // そで（とぶと上がる）
    [-1, 1].forEach(function (d) {
      g.beginPath();
      if (up) { g.moveTo(d * 12, -42); g.lineTo(d * 37, -62); g.lineTo(d * 43, -46); g.lineTo(d * 20, -22); }
      else { g.moveTo(d * 13, -42); g.quadraticCurveTo(d * 34, -30, d * 29, -10); g.lineTo(d * 12, -8); g.lineTo(d * 10, -28); }
      g.closePath(); ink('#1f5f8b');
      circ(up ? d * 42 : d * 15, up ? -58 : -11, 5.5); ink('#ffd9b8');
    });
    // 着物（三角の体）
    g.beginPath(); g.moveTo(-14, -46); g.lineTo(14, -46); g.quadraticCurveTo(22, -20, 33, -3); g.quadraticCurveTo(0, 3, -33, -3); g.quadraticCurveTo(-22, -20, -14, -46); g.closePath(); ink('#2b7bb0');
    g.beginPath(); g.moveTo(-8, -46); g.lineTo(0, -28); g.lineTo(8, -46); g.closePath(); ink('#fff', 2.5);
    g.fillStyle = '#ffc93c'; g.fillRect(-17.5, -25, 35, 7); g.strokeStyle = INK; g.lineWidth = 2; g.strokeRect(-17.5, -25, 35, 7);
    if (up) { g.save(); g.translate(45, -62); g.rotate(0.5); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 19, -2.3, -0.8); g.closePath(); ink('#fff6e0', 2.5); circ(0, -12.5, 3.6); g.fillStyle = '#d9482f'; g.fill(); g.restore(); }  // せんす
    // 顔
    circ(0, -65, 22); ink('#ffd9b8');
    g.beginPath(); g.arc(0, -65, 22, Math.PI * 1.03, Math.PI * 1.97); g.quadraticCurveTo(10, -79, 0, -77); g.quadraticCurveTo(-10, -79, -21.9, -67); g.closePath(); ink(INK, 2);
    g.fillStyle = 'rgba(235,110,90,.5)'; circ(-13, -58, 4); g.fill(); circ(13, -58, 4); g.fill();
    g.strokeStyle = g.fillStyle = INK; g.lineWidth = 2.6;
    if (dead) [-8, 8].forEach(function (d) { g.beginPath(); g.moveTo(d - 3, -68); g.lineTo(d + 3, -62); g.moveTo(d + 3, -68); g.lineTo(d - 3, -62); g.stroke(); });
    else if (!up && (S.t % 3) < 0.12) [-8, 8].forEach(function (d) { g.beginPath(); g.moveTo(d - 3, -64); g.lineTo(d + 3, -64); g.stroke(); });
    else if (up) [-8, 8].forEach(function (d) { g.beginPath(); g.arc(d, -63, 3.6, Math.PI, 0); g.stroke(); });
    else { var lk = S.pad ? (S.pad.x > 0 ? 1.6 : -1.6) : 0;[-8, 8].forEach(function (d) { circ(d + lk, -65, 2.6); g.fill(); }); }
    if (dead) { circ(0, -54, 3.5); ink('#8c2b2b', 2); } else if (up) { g.beginPath(); g.arc(0, -57, 6, 0, Math.PI); g.closePath(); ink('#c33b3b', 2); } else { g.beginPath(); g.arc(0, -58, 5, 0.25, Math.PI - 0.25); g.stroke(); }
    g.restore();
  }

  function cloud(x, y, s, col) { g.fillStyle = col || 'rgba(255,255,255,.92)'; g.beginPath(); g.arc(x, y, 17 * s, 0, 7); g.arc(x + 20 * s, y - 9 * s, 21 * s, 0, 7); g.arc(x + 44 * s, y, 16 * s, 0, 7); g.rect(x, y, 44 * s, 16 * s); g.fill(); }
  var stars = []; for (var i = 0; i < 90; i++) stars.push([Math.random() * 360, Math.random(), Math.random() * 1.4 + 0.6]);

  // 空の色：[高さ, 上の色, 下の色]。1枚＝高さ20（300枚＝6000）
  var SKY = [[0, [92, 184, 232], [255, 226, 168]], [560, [74, 168, 230], [190, 230, 246]], [840, [84, 160, 220], [255, 224, 170]], [1060, [214, 104, 110], [255, 190, 92]], [1400, [96, 58, 128], [240, 120, 96]],
    [1640, [16, 18, 56], [70, 58, 130]], [2250, [10, 12, 44], [38, 34, 96]], [2450, [5, 6, 20], [14, 16, 48]], [3050, [8, 6, 30], [30, 16, 66]], [3300, [34, 14, 84], [116, 44, 138]], [3800, [60, 24, 110], [190, 84, 160]],
    [4050, [255, 176, 200], [255, 236, 214]], [4800, [255, 190, 180], [255, 240, 190]], [5100, [240, 168, 40], [255, 226, 130]], [5900, [226, 140, 24], [255, 214, 90]], [6200, [196, 40, 44], [255, 200, 80]]];
  function skyAt(c) {
    for (var i = 1; i < SKY.length; i++) if (c < SKY[i][0]) { var a = SKY[i - 1], b = SKY[i], k = Math.max(0, (c - a[0]) / (b[0] - a[0])); return [mix(a[1], b[1], k), mix(a[2], b[2], k)]; }
    var z = SKY[SKY.length - 1]; return [mix(z[1], z[1], 0), mix(z[2], z[2], 0)];
  }
  function ramp(c, a, b, d, e) { return Math.max(0, Math.min(1, (c - a) / (b - a), (e - c) / (e - d))); }  // a→b で出て、d→e で消える

  function kite(x, y, col) { var s = calm ? 0 : Math.sin(S.t * 1.5 + x) * 5; g.save(); g.translate(x + s, y); g.rotate(s * 0.02); g.beginPath(); g.moveTo(-8, 24); g.quadraticCurveTo(-18, 50, -6, 70); g.moveTo(8, 24); g.quadraticCurveTo(0, 50, 12, 70); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); rr(-19, -25, 38, 50, 2); ink('#fff'); circ(0, 0, 12); g.fillStyle = col; g.fill(); g.restore(); }
  function crane(x, y, s) { var f = calm ? 0 : Math.sin(S.t * 5 + x) * 9; g.save(); g.translate(x, y); g.scale(s, 1); g.lineJoin = 'round'; g.beginPath(); g.moveTo(-26, 4); g.quadraticCurveTo(0, -6, 18, 0); g.lineTo(40, -9); g.lineTo(20, 6); g.quadraticCurveTo(0, 12, -26, 4); g.closePath(); ink('#fff', 2.5); g.beginPath(); g.moveTo(-8, 0); g.lineTo(-18, -24 + f); g.lineTo(10, 0); g.closePath(); ink('#fff', 2.5); circ(33, -8, 3); g.fillStyle = '#d9482f'; g.fill(); g.restore(); }
  function firework(x, y, col, o) { var k = calm ? 0.6 : (S.t * 0.5 + o) % 1, n = 14; g.save(); g.globalAlpha = Math.min(1, (1 - k) * 1.6); g.fillStyle = col; for (var i = 0; i < n; i++) { var a = i / n * 6.283, r = 58 * Math.sqrt(k); circ(x + Math.cos(a) * r, y + Math.sin(a) * r + k * k * 14, 3.4); g.fill(); circ(x + Math.cos(a + 0.2) * r * 0.55, y + Math.sin(a + 0.2) * r * 0.55 + k * k * 14, 2.4); g.fill(); } g.restore(); }
  function planet(x, y, r, col, ring) { if (ring) { g.save(); g.translate(x, y); g.rotate(-0.3); g.beginPath(); g.ellipse(0, 0, r * 1.75, r * 0.45, 0, Math.PI, 6.283); g.lineWidth = 7; g.strokeStyle = ring; g.stroke(); g.restore(); } circ(x, y, r); ink(col); g.save(); circ(x, y, r - 1.5); g.clip(); g.fillStyle = 'rgba(255,255,255,.28)'; g.fillRect(x - r, y - r * 0.5, r * 2, r * 0.26); g.fillRect(x - r, y + r * 0.2, r * 2, r * 0.18); g.restore(); if (ring) { g.save(); g.translate(x, y); g.rotate(-0.3); g.beginPath(); g.ellipse(0, 0, r * 1.75, r * 0.45, 0, 0, Math.PI); g.lineWidth = 7; g.strokeStyle = ring; g.stroke(); g.restore(); } }
  function earth(x, y, r) { circ(x, y, r); ink('#3d9be0'); g.save(); circ(x, y, r - 1.5); g.clip(); g.fillStyle = '#5dbb63'; [[-0.4, -0.3, 0.42], [0.35, 0.15, 0.36], [-0.2, 0.6, 0.3], [0.5, -0.6, 0.2]].forEach(function (q) { circ(x + q[0] * r, y + q[1] * r, q[2] * r); g.fill(); }); cloud(x - r * 0.7, y - 2, 0.6); g.restore(); }
  function ufo(x, y) { x += calm ? 0 : Math.sin(S.t * 1.2) * 16; g.beginPath(); g.arc(x, y - 4, 15, Math.PI, 0); g.closePath(); ink('#bff3ff'); g.beginPath(); g.ellipse(x, y, 34, 10, 0, 0, 7); ink('#b9b9cc'); [-18, 0, 18].forEach(function (d) { circ(x + d, y + 1, 3); g.fillStyle = '#ffd84a'; g.fill(); }); }
  function rocket(x, y) { g.beginPath(); g.moveTo(x - 7, y + 26); g.lineTo(x, y + 44 + (calm ? 0 : Math.sin(S.t * 30) * 5)); g.lineTo(x + 7, y + 26); g.closePath(); ink('#ff9a2e', 2); g.beginPath(); g.moveTo(x - 11, y + 8); g.lineTo(x - 21, y + 28); g.lineTo(x + 21, y + 28); g.lineTo(x + 11, y + 8); g.closePath(); ink('#d9482f'); g.beginPath(); g.moveTo(x, y - 34); g.quadraticCurveTo(x + 20, y - 6, x + 11, y + 26); g.lineTo(x - 11, y + 26); g.quadraticCurveTo(x - 20, y - 6, x, y - 34); g.closePath(); ink('#fff'); circ(x, y - 4, 6); ink('#5cb8e8', 2.5); }
  function lotus(x, y, s) { g.save(); g.translate(x, y); g.scale(s, s); g.beginPath(); g.ellipse(0, 12, 40, 9, 0, 0, 7); ink('#5fae6a'); [[-0.95, '#ff9dbb'], [0.95, '#ff9dbb'], [-0.5, '#ffb7cd'], [0.5, '#ffb7cd'], [0, '#ffd3e0']].forEach(function (q) { g.save(); g.translate(0, 10); g.rotate(q[0]); g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(-15, -20, 0, -40); g.quadraticCurveTo(15, -20, 0, 0); g.closePath(); ink(q[1], 2.5); g.restore(); }); g.restore(); }
  function bigFan(x, y, r, col) { g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, -2.6, -0.54); g.closePath(); ink(col); circ(x, y - r * 0.62, r * 0.22); g.fillStyle = '#d9482f'; g.fill(); g.lineWidth = 2; g.strokeStyle = 'rgba(43,26,18,.45)'; [-2.2, -1.8, -1.34, -0.94].forEach(function (a) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); g.stroke(); }); }
  function lantern(x, y, col) { g.beginPath(); g.ellipse(x, y, 19, 24, 0, 0, 7); ink(col); g.fillStyle = INK; g.fillRect(x - 9, y - 26, 18, 5); g.fillRect(x - 9, y + 21, 18, 5); }
  function koban(x, y) { g.save(); g.translate(x, y); g.rotate(calm ? 0.3 : S.t * 0.8 + x); g.beginPath(); g.ellipse(0, 0, 11, 18, 0, 0, 7); ink('#ffe27a'); g.lineWidth = 1.8; g.beginPath(); g.moveTo(-6, -6); g.lineTo(6, -6); g.moveTo(-7, 0); g.lineTo(7, 0); g.moveTo(-6, 6); g.lineTo(6, 6); g.stroke(); g.restore(); }

  // 空に置くもの：[高さ, 上下の余白, 描き方]
  var P = '#ffd9e6', O = '#ffd2a0', AU = '#fff0b8';
  var THINGS = [
    [640, 60, function (y) { cloud(30, y, 1); }], [730, 60, function (y) { cloud(250, y, 1.2); }], [800, 90, function (y) { kite(70, y, '#d9482f'); }], [870, 60, function (y) { cloud(110, y, .8); }], [930, 60, function (y) { crane(290, y, -1); }], [990, 60, function (y) { cloud(262, y, .9); }], [1040, 90, function (y) { kite(310, y, '#2f6fb0'); }], [1080, 60, function (y) { cloud(14, y, 1.1); }],
    [1260, 60, function (y) { crane(70, y, 1); }], [1310, 60, function (y) { crane(120, y, 1); }], [1330, 70, function (y) { cloud(250, y, 1.2, O); }], [1450, 70, function (y) { circ(80, y, 46); g.fillStyle = '#ffdf70'; g.fill(); circ(80, y, 36); g.fillStyle = '#fff0a8'; g.fill(); }], [1540, 60, function (y) { cloud(20, y, 1.1, O); }], [1620, 60, function (y) { cloud(270, y, .9, '#d79ab0'); }],
    [1890, 90, function (y) { firework(75, y, '#ff7a6b', 0); }], [1990, 90, function (y) { firework(292, y, '#7fe3ff', .4); }], [2090, 90, function (y) { firework(70, y, '#ffe36b', .7); }],
    [2290, 70, function (y) { circ(280, y, 44); ink('#ffe9a8'); g.fillStyle = 'rgba(200,160,70,.35)'; circ(266, y - 10, 9); g.fill(); circ(292, y + 12, 12); g.fill(); }], [2430, 60, function (y) { cloud(20, y, .9, 'rgba(150,150,210,.5)'); }],
    [2700, 80, function (y) { earth(66, y, 52); }], [2850, 60, function (y) { ufo(290, y); }], [3010, 80, function (y) { planet(75, y, 30, '#e8b04e', '#f7dfa0'); }], [3130, 70, function (y) { rocket(300, y); }], [3270, 70, function (y) { planet(60, y, 24, '#d9684a'); }], [3380, 70, function (y) { planet(300, y, 34, '#6b8fe0'); }],
    [4330, 70, function (y) { lotus(66, y, 1); }], [4430, 60, function (y) { cloud(255, y, 1.2, '#fff'); }], [4520, 60, function (y) { crane(300, y, -1); }], [4600, 60, function (y) { cloud(14, y, 1.1, P); }], [4700, 70, function (y) { lotus(300, y, .9); }], [4800, 60, function (y) { crane(66, y, 1); }], [4900, 60, function (y) { cloud(262, y, 1, P); }], [5000, 70, function (y) { lotus(60, y, 1.1); }], [5110, 60, function (y) { cloud(20, y, 1, '#fff'); }],
    [5340, 60, function (y) { koban(60, y); }], [5400, 60, function (y) { koban(310, y); }], [5480, 90, function (y) { bigFan(70, y, 60, '#fff6e0'); }], [5570, 60, function (y) { cloud(256, y, 1.1, AU); }], [5650, 60, function (y) { koban(290, y); }], [5720, 60, function (y) { koban(50, y); }], [5800, 90, function (y) { bigFan(292, y, 60, '#ffb7a8'); }], [5880, 60, function (y) { cloud(14, y, 1.1, AU); }], [5960, 60, function (y) { crane(300, y, -1); }]
  ];

  function drawBack(Y) {  // Y(h)：高さ h の画面の位置
    var c = S.cam, q = skyAt(c), i, k;
    var sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, q[0]); sky.addColorStop(1, q[1]); g.fillStyle = sky; g.fillRect(0, 0, C.W, H);
    // 富士山（夕焼け）
    var fy = Y(1190);
    if (fy < H && c < 1500) { g.save(); g.globalAlpha = ramp(c, 700, 900, 1300, 1500); g.beginPath(); g.moveTo(-60, fy + 260); g.quadraticCurveTo(110, fy + 130, 150, fy); g.lineTo(166, fy + 5); g.lineTo(182, fy - 3); g.lineTo(198, fy + 5); g.lineTo(212, fy); g.quadraticCurveTo(250, fy + 130, 420, fy + 260); g.lineTo(420, H + 40); g.lineTo(-60, H + 40); g.closePath(); ink('#6b5a9a'); g.beginPath(); g.moveTo(150, fy); g.lineTo(166, fy + 5); g.lineTo(182, fy - 3); g.lineTo(198, fy + 5); g.lineTo(212, fy); g.quadraticCurveTo(220, fy + 36, 238, fy + 66); g.lineTo(212, fy + 50); g.lineTo(196, fy + 74); g.lineTo(178, fy + 50); g.lineTo(160, fy + 72); g.lineTo(146, fy + 50); g.lineTo(122, fy + 66); g.quadraticCurveTo(142, fy + 36, 150, fy); g.closePath(); ink('#fff'); g.restore(); }
    // 天の川
    k = ramp(c, 3000, 3300, 3750, 4000);
    if (k > 0) { g.save(); g.globalAlpha = k; g.translate(180, H / 2); g.rotate(-0.55); [[150, .13], [95, .16], [46, .22]].forEach(function (w) { g.fillStyle = 'rgba(220,200,255,' + w[1] + ')'; g.fillRect(-w[0], -H, w[0] * 2, H * 2); }); g.fillStyle = '#fff'; stars.forEach(function (s, i) { circ((s[0] - 180) * 0.6, ((s[1] * 1400 + c * 0.2) % 1400) - 700, i % 6 ? 1.3 : 2.6); g.fill(); }); g.restore(); }
    // 星・流れ星
    k = ramp(c, 1450, 1800, 3850, 4050);
    if (k > 0) { g.fillStyle = 'rgba(255,255,230,' + k + ')'; stars.forEach(function (s) { circ(s[0], ((s[1] * 900 + c * 0.12) % 900) / 900 * H, s[2]); g.fill(); }); var m = (S.t * 0.35) % 1; if (!calm && c > 2300 && m < 0.18) { var mx = 330 - m * 1500, myy = 60 + m * 700; g.strokeStyle = 'rgba(255,255,255,' + k * (1 - m / 0.18) + ')'; g.lineWidth = 3; g.lineCap = 'round'; g.beginPath(); g.moveTo(mx, myy); g.lineTo(mx + 46, myy - 21); g.stroke(); } }
    // 極楽の虹
    k = ramp(c, 3950, 4150, 4850, 5050);
    if (k > 0) { g.save(); g.globalAlpha = k * 0.6; g.lineWidth = 11; ['#ff8f8f', '#ffc46b', '#fff08a', '#9be39b', '#8fc8ff', '#c9a4f0'].forEach(function (cl, i) { g.strokeStyle = cl; g.beginPath(); g.arc(180, H * 0.62, 196 - i * 11, Math.PI, 0); g.stroke(); }); g.restore(); }
    // 黄金の光
    k = ramp(c, 4950, 5200, 1e9, 2e9);
    if (k > 0) { g.save(); g.globalAlpha = k * 0.35; g.translate(180, H * 0.5); if (!calm) g.rotate(S.t * 0.06); g.fillStyle = '#fff6c0'; for (i = 0; i < 12; i++) { g.rotate(Math.PI / 6); g.beginPath(); g.moveTo(0, 0); g.lineTo(-H * 0.13, -H); g.lineTo(H * 0.13, -H); g.closePath(); g.fill(); } g.restore(); }
    THINGS.forEach(function (o) { var y = Y(o[0]); if (y > -o[1] && y < H + o[1]) o[2](y); });
    // 天の高座（300枚）：ちょうちんと「満員御礼」。その先も、ちょうちんと小判がずっと続く
    var gy = Y(6330);
    if (gy > -80 && gy < H + 60) { g.fillStyle = INK; g.fillRect(0, gy - 62, C.W, 4); for (i = 0; i < 5; i++) { g.fillStyle = INK; g.fillRect(35 + i * 72, gy - 60, 2, 36); lantern(36 + i * 72, gy, i % 2 ? '#fff6e0' : '#e8503a'); } }
    var by = Y(6190); if (by > -60 && by < H + 60) { [[0, '満員'], [1, '御礼']].forEach(function (z) { var x = z[0] ? 276 : 12; rr(x, by - 24, 72, 48, 4); ink('#d9202f', 4); g.font = '400 27px "Potta One","Zen Maru Gothic",sans-serif'; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(z[1], x + 36, by + 10); }); }
    if (c > 5600) for (i = Math.max(0, Math.floor((c - 6700) / 170)); i < (c - 5600) / 170; i++) { var ey = Y(6480 + i * 170); if (ey < -50 || ey > H + 50) continue; if (i % 2) { lantern(36, ey, '#e8503a'); koban(318, ey + 40); } else { koban(44, ey + 40); lantern(324, ey, '#fff6e0'); } }
    // 寄席の中（金の屏風・ちょうちん・屋根）
    var roof = Y(470), floor = Y(0);
    if (roof < H) {
      g.fillStyle = '#a8412f'; g.fillRect(0, roof, C.W, H - roof);
      g.fillStyle = '#8f3325'; for (var x = 0; x < C.W; x += 40) g.fillRect(x, roof, 4, floor - roof);
      for (var b = 0; b < 4; b++) { var bx = 40 + b * 70; g.beginPath(); g.moveTo(bx, Y(210) + (b % 2 ? 8 : 0)); g.lineTo(bx + 70, Y(210) + (b % 2 ? 0 : 8)); g.lineTo(bx + 70, floor); g.lineTo(bx, floor); g.closePath(); ink(b % 2 ? '#f0c14e' : '#f7d06a'); }
      g.fillStyle = 'rgba(255,255,255,.35)';[[78, 170], [180, 140], [282, 172]].forEach(function (q) { g.beginPath(); g.ellipse(q[0], Y(q[1]), 26, 7, 0, 0, 7); g.fill(); });
      for (var l = 0; l < 5; l++) { var lx = 36 + l * 72, ly = Y(372) + (calm ? 0 : Math.sin(S.t * 1.6 + l) * 2); g.beginPath(); g.moveTo(lx, Y(425)); g.lineTo(lx, ly - 24); ink(null, 2); g.beginPath(); g.ellipse(lx, ly, 19, 24, 0, 0, 7); ink(l % 2 ? '#fff6e0' : '#e8503a'); g.fillStyle = INK; g.fillRect(lx - 9, ly - 26, 18, 5); g.fillRect(lx - 9, ly + 21, 18, 5); }
      g.fillStyle = '#5a2418'; g.fillRect(0, Y(440), C.W, 15);
      g.beginPath(); g.moveTo(-10, roof + 26); g.quadraticCurveTo(60, roof - 6, 180, roof - 44); g.quadraticCurveTo(300, roof - 6, 370, roof + 26); g.closePath(); ink('#46566b', 4);
    }
    if (floor < H) { g.fillStyle = '#c98b4e'; g.fillRect(0, floor, C.W, H - floor); g.fillStyle = INK; g.fillRect(0, floor - 1.5, C.W, 3); g.fillStyle = '#b1753b'; for (var f = 1; f < 9; f++) g.fillRect(0, floor + f * 26, C.W, 2.5); }
    // めくり
    if (floor < H + 170 && floor > 0) { rr(13, floor - 122, 44, 104, 2); ink('#fff'); g.fillStyle = INK; g.fillRect(10, floor - 126, 50, 6); g.fillRect(33, floor - 18, 4, 18); g.fillRect(18, floor - 3, 34, 4); g.font = '400 17px "Potta One","Zen Maru Gothic",sans-serif'; g.textAlign = 'center'; 'ざぶ亭'.split('').forEach(function (ch, i) { g.fillText(ch, 35, floor - 97 + i * 18); }); g.fillText('重', 35, floor - 97 + 54); g.fillText('ね', 35, floor - 97 + 71); }
  }

  function draw() {
    g.setTransform(scale, 0, 0, scale, 0, 0);
    var ground = H - Math.max(118, Math.min(170, H * 0.24)), cam = S.cam, Y = function (h) { return ground - h + cam; };
    drawBack(Y);
    g.translate(C.W / 2, 0);  // ここから下は、画面のまんなかが 0
    S.pads.forEach(function (p, i) { var y = Y(i * C.PADH); if (y > -30 && y < H + 40) drawPad(p.x, y, p.c); });
    if (S.pad) {
      if (S.pad.fan) drawFan(S.pad.x, Y(top()), S.pad.v); else drawPad(S.pad.x, Y(top()), S.pad.c);
      if (!calm && !S.pad.fan) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; var d = S.pad.v > 0 ? -1 : 1, bx = S.pad.x + d * (C.PADW / 2 + 12); [5, 13].forEach(function (o, i) { g.beginPath(); g.moveTo(bx, Y(top()) - o); g.lineTo(bx + d * (18 + i * 8), Y(top()) - o); g.stroke(); }); }
    }
    drawMan(S.x, Y(S.y), S.sq, S.air, S.mode === 'dead');
    S.fx.forEach(function (f) { g.globalAlpha = Math.min(1, f.l * 3); g.fillStyle = f.gold ? '#ffd84a' : '#fff'; circ(f.x, Y(f.y), f.gold ? 3.5 : 4.5); g.fill(); }); g.globalAlpha = 1;
    if (S.msg) { var a = S.msg.max - S.msg.life; g.globalAlpha = Math.min(1, S.msg.life * 4); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '400 ' + (S.msg.big ? 46 : 25) + 'px "Potta One","Zen Maru Gothic",sans-serif'; g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = S.msg.big ? '#ffd84a' : '#fff'; var ty = Y(top()) - 175 - Math.min(14, a * 60); g.strokeText(S.msg.t, 0, ty); g.fillText(S.msg.t, 0, ty); if (S.msg.sub) { g.font = g.font.replace(/\d+px/, '25px'); g.fillStyle = '#fff'; g.strokeText(S.msg.sub, 0, ty + 36); g.fillText(S.msg.sub, 0, ty + 36); } g.globalAlpha = 1; }
  }
  var prev = 0, acc = 0, DT = 1 / 120;
  function loop(now) {
    acc += Math.min(0.1, (now - prev) / 1000 || 0); prev = now;
    while (acc >= DT) { step(DT); acc -= DT; }
    draw(); requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ---------- 操作：画面のどこでもタップ・ボタン・スペース ---------- */
  function on(b) { b.classList.add('on'); setTimeout(function () { b.classList.remove('on'); }, 110); }
  stage.addEventListener('pointerdown', function (e) {
    if (S.mode !== 'play' || e.target.closest('#snd') || e.button > 0) return;
    e.preventDefault(); on($('jump')); jump();
  });
  document.addEventListener('keydown', function (e) {
    if (e.code !== 'Space' && e.key !== 'ArrowUp' && e.key !== 'Enter') return;
    if (S.mode === 'play') { if (document.activeElement === $('snd') && e.key !== 'ArrowUp') return; e.preventDefault(); if (!e.repeat) { on($('jump')); jump(); } }
    else if (e.code === 'Space' && document.activeElement !== $('snd') && !e.repeat) { if (S.mode === 'title' || !$('over').hidden) { e.preventDefault(); start(); } }
  });
  $('start').addEventListener('click', start); $('again').addEventListener('click', start);
  $('snd').addEventListener('click', function () { sound = !sound; this.textContent = '音 ' + (sound ? 'ON' : 'OFF'); this.setAttribute('aria-pressed', String(sound)); this.blur(); if (!sound && ac) ac.suspend(); else audio(); });
  document.addEventListener('contextmenu', function (e) { if (S.mode === 'play') e.preventDefault(); });
  if (best) { $('best0').hidden = false; $('best0').textContent = '最高 ' + best + '枚'; }
  if (/[?&]debug\b/.test(location.search)) window.__zabuton = { C: C, get S() { return S; }, top: top, step: step, jump: jump };  // 自動プレイの確認用
})();
