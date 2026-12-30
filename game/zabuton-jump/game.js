/* 座布団ジャンプ — 左右からすべってくる座布団に、落語家がジャンプで乗るワンタップゲーム */
(function () {
  'use strict';
  /* ---------- 変えない数（むずかしさはここで調整） ---------- */
  var C = {
    W: 360,            // 画面の横幅（ゲームの中の単位）
    PADW: 108, PADH: 20,        // 座布団の大きさ
    JUMP: 640, GRAV: 2050,      // とぶ強さ・重さ（宙にいるのは約0.6秒）
    V0: 165, VUP: 3.2, VMAX: 270, // 座布団の速さ：はじめ・1枚ごとの増え・上限
    BODY: 22, FOOT: 9,          // 体の半分の幅（ぶつかる）・足の半分の幅（乗れる）
    GRACE: 9,                   // 座布団の上の面より、これだけ下でも乗れたことにする
    CENTER: 11,                 // ど真ん中とみなすズレ
    KEY: 'zabuton-jump-best'
  };
  var RANK = [[0, '見習い'], [5, '前座'], [10, '二ツ目'], [20, '真打'], [35, '名人'], [50, '生ける伝説']];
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
    good: function () { tone('triangle', 988, 988, 0.12, 0.13, 0.03); tone('triangle', 1319, 1319, 0.2, 0.13, 0.11); },
    ten: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone('square', f, f, 0.14, 0.05, i * 0.09); }); },
    hit: function () { tone('sawtooth', 300, 70, 0.3, 0.14); tone('sine', 120, 45, 0.25, 0.5); tone('triangle', 392, 392, 0.12, 0.16, 0.5); tone('triangle', 294, 294, 0.3, 0.16, 0.66); }
  };

  /* ---------- 状態 ---------- */
  var S;
  function reset(mode) {
    S = { mode: mode, t: 0, pads: [], y: 0, vy: 0, air: false, sq: 0, pad: null, wait: 0.7, cam: 0, chain: 0, last: 0, side: 1, fx: [], msg: null, dead: 0, vx: 0, x: 0, rot: 0, buf: 0 };
  }
  reset('title');
  function top() { return S.pads.length * C.PADH; }

  function spawn() {
    var n = S.pads.length;
    S.side = n < 1 ? 1 : (Math.random() < 0.5 ? -1 : 1);
    var v = Math.min(C.VMAX, C.V0 + n * C.VUP) * (n < 4 ? 1 : 0.86 + Math.random() * 0.3);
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
  function say(t, big) { S.msg = { t: t, life: big ? 1.5 : 0.8, max: big ? 1.5 : 0.8, big: big }; }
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
    if (n % 10 === 0) { SE.ten(); say(n + '枚！', true); puff(26, 0, S.y, true); }
    else if (mid) { SE.good(); say(S.chain > 1 ? 'お見事 ×' + S.chain : 'お見事！'); puff(9, 0, S.y, true); }
    if (S.buf > 0) jump();
  }
  function hit(p) {
    S.mode = 'dead'; S.dead = 0; S.vx = (p.v > 0 ? 1 : -1) * 190; S.vy = 430; S.air = true; SE.hit();
    var n = S.pads.length, rec = n > best; if (rec) { best = n; try { localStorage.setItem(C.KEY, String(n)); } catch (e) {} }
    var r = RANK[0][1]; RANK.forEach(function (k) { if (n >= k[0]) r = k[1]; });
    $('why').textContent = 'おあとがよろしいようで'; $('res').textContent = n; $('rank').textContent = 'あなたは「' + r + '」';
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
      S.dead += dt; S.vy -= C.GRAV * 0.6 * dt; S.y += S.vy * dt; S.x += S.vx * dt; S.rot += S.vx * 0.03 * dt;
      if (S.pad) S.pad.x += S.pad.v * dt;
      if (S.dead > 1 && $('over').hidden) { $('over').hidden = false; $('hud').hidden = $('jump').hidden = true; document.body.classList.remove('playing'); }
      return;
    }
    var base = top(), p = S.pad;
    if (S.air) { S.vy -= C.GRAV * dt; S.y += S.vy * dt; }
    if (p) {
      p.x += p.v * dt;
      var near = Math.abs(p.x), feet = S.y - base;
      if (S.air && S.vy <= 0 && near < C.PADW / 2 + C.FOOT && feet <= C.PADH && feet >= C.PADH - C.GRACE - 6) { land(p); return; }
      if (near < C.PADW / 2 + C.BODY - 6 && feet < C.PADH - C.GRACE && p.x * p.v < 0) { hit(p); return; }  // 近づいてくる側だけ
      if (p.x * p.v > 0 && near > C.W / 2 + C.PADW / 2 + 6) { S.pad = null; S.wait = 0.35; }  // とびこえて素通り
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

  function cloud(x, y, s) { g.fillStyle = 'rgba(255,255,255,.92)'; g.beginPath(); g.arc(x, y, 17 * s, 0, 7); g.arc(x + 20 * s, y - 9 * s, 21 * s, 0, 7); g.arc(x + 44 * s, y, 16 * s, 0, 7); g.rect(x, y, 44 * s, 16 * s); g.fill(); }
  var stars = []; for (var i = 0; i < 60; i++) stars.push([Math.random() * 360, Math.random(), Math.random() * 1.4 + 0.6]);

  function drawBack(Y) {  // Y(h)：高さ h の画面の位置
    var c = S.cam, k = Math.max(0, Math.min(1, (c - 520) / 600));
    var sky = g.createLinearGradient(0, 0, 0, H); sky.addColorStop(0, mix([92, 184, 232], [16, 18, 56], k)); sky.addColorStop(1, mix([255, 226, 168], [70, 58, 130], k)); g.fillStyle = sky; g.fillRect(0, 0, C.W, H);
    if (k > 0.25) { g.fillStyle = 'rgba(255,255,230,' + Math.min(1, k * 1.2 - 0.3) + ')'; stars.forEach(function (s) { circ(s[0], ((s[1] * 900 + c * 0.12) % 900) / 900 * H, s[2]); g.fill(); }); }
    var my = Y(1330); if (my > -70 && my < H + 70) { circ(278, my, 44); ink('#ffe9a8'); g.fillStyle = 'rgba(200,160,70,.35)'; circ(264, my - 10, 9); g.fill(); circ(290, my + 12, 12); g.fill(); }
    [[30, 640, 1], [250, 730, 1.2], [110, 850, .8], [270, 960, .9], [20, 1060, 1.1]].forEach(function (q) { var y = Y(q[1]); if (y > -50 && y < H + 50) cloud(q[0], y, q[2]); });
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
      drawPad(S.pad.x, Y(top()), S.pad.c);
      if (!calm) { g.strokeStyle = 'rgba(255,255,255,.8)'; g.lineWidth = 3; var d = S.pad.v > 0 ? -1 : 1, bx = S.pad.x + d * (C.PADW / 2 + 12); [5, 13].forEach(function (o, i) { g.beginPath(); g.moveTo(bx, Y(top()) - o); g.lineTo(bx + d * (18 + i * 8), Y(top()) - o); g.stroke(); }); }
    }
    drawMan(S.x, Y(S.y), S.sq, S.air, S.mode === 'dead');
    S.fx.forEach(function (f) { g.globalAlpha = Math.min(1, f.l * 3); g.fillStyle = f.gold ? '#ffd84a' : '#fff'; circ(f.x, Y(f.y), f.gold ? 3.5 : 4.5); g.fill(); }); g.globalAlpha = 1;
    if (S.msg) { var a = S.msg.max - S.msg.life; g.globalAlpha = Math.min(1, S.msg.life * 4); g.textAlign = 'center'; g.lineJoin = 'round'; g.font = '400 ' + (S.msg.big ? 46 : 25) + 'px "Potta One","Zen Maru Gothic",sans-serif'; g.lineWidth = 7; g.strokeStyle = INK; g.fillStyle = S.msg.big ? '#ffd84a' : '#fff'; var ty = Y(top()) - 175 - Math.min(14, a * 60); g.strokeText(S.msg.t, 0, ty); g.fillText(S.msg.t, 0, ty); g.globalAlpha = 1; }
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
  if (/[?&]debug\b/.test(location.search)) window.__zabuton = { C: C, get S() { return S; }, top: top };  // 自動プレイの確認用
})();
