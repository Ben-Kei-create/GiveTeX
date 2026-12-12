/* relics 企画ブース：連絡の黒板
   ・だれでも書けて、みんなが見られる。書いたものは残る（管理人だけ「まっさらにする」で消せる）
   ・黒板は 1200×1200（スマホ4台分くらい）。開くと全体が見え、2本指で拡大・移動できる
   ・チョークは白・黄・赤、黒板消し、文字。線は書き終わったら少しずつまとめて送る
   ・同期は得点板が先。黒板は黒板を開いているとき2.5秒ごと、メニューでは6秒ごとに読み、ほかの画面では読まない */
(function () {
  'use strict';
  var W = 1200, R = 2, COLORS = ['#f4f1e8', '#f6d94a', '#ef6a5b'], CHALK = 3.5, ERASER = 18;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = $('.bb'); if (!root) return;
  var view = $('.bb-view'), sheet = $('.bb-sheet'), cv = $('.bb-cv'), cx = cv.getContext('2d');
  var live = document.createElement('canvas'); live.className = 'bb-live'; live.width = cv.width; live.height = cv.height; sheet.appendChild(live);
  var lx = live.getContext('2d');
  cx.setTransform(R, 0, 0, R, 0, 0); lx.setTransform(R, 0, 0, R, 0, 0);
  var mini = $('.m-bb-mini canvas'), mx = mini ? mini.getContext('2d') : null;
  var hint = $('.bb-hint'), form = $('.bb-text'), fIn = $('.bb-text input');
  var FONT = getComputedStyle(document.body).fontFamily || 'serif';

  /* ---------- 書いたものを描く ---------- */
  var all = [], mine = {}, queue = [], pend = [];   // all＝黒板に残っている分、pend＝自分が書いてまだ黒板から返ってきていない分
  function path(g, p) {
    g.beginPath(); g.moveTo(p[0], p[1]);
    if (p.length === 2) { g.lineTo(p[0] + .01, p[1] + .01); return; }
    for (var i = 2; i < p.length - 2; i += 2) g.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    g.lineTo(p[p.length - 2], p[p.length - 1]);
  }
  function draw(g, it, preview) {
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    if (it.k === 's') {
      if (it.c === 3) {
        if (preview) { g.strokeStyle = '#0b1a1299'; g.lineWidth = it.w; path(g, it.p); g.stroke(); }
        else { g.globalCompositeOperation = 'destination-out'; g.strokeStyle = '#000'; g.lineWidth = it.w; path(g, it.p); g.stroke(); }
      } else {
        var col = COLORS[it.c] || COLORS[0];
        g.strokeStyle = col; path(g, it.p);
        g.globalAlpha = .28; g.lineWidth = it.w * 1.6; g.stroke();                       // チョークのにじみ
        g.globalAlpha = .9; g.lineWidth = it.w; g.shadowColor = col; g.shadowBlur = 2 * R; g.stroke();
      }
    } else if (it.k === 't') {
      g.fillStyle = COLORS[it.c] || COLORS[0]; g.shadowColor = g.fillStyle; g.shadowBlur = 2 * R; g.globalAlpha = .92;
      g.font = '700 ' + it.z + 'px ' + FONT; g.textBaseline = 'middle'; g.fillText(it.s, it.x, it.y);
    }
    g.restore();
  }
  function rebuild() {
    cx.clearRect(0, 0, W, W);
    all.forEach(function (it) { draw(cx, it); });
    pend.forEach(function (it) { draw(cx, it); });
    paintMini();
  }
  var miniT = 0;
  function paintMini() {
    if (!mx || miniT) return;
    miniT = setTimeout(function () { miniT = 0; mx.clearRect(0, 0, mini.width, mini.height); mx.drawImage(cv, 0, 0, mini.width, mini.height); }, 300);
  }

  /* ---------- 読む（得点板より後回し） ---------- */
  var gen = null, n = 0, at = 0, off = 0, pulling = false, lastPull = 0;
  function mode() { return document.body.getAttribute('data-mode'); }
  function pull(force) {
    if (pulling || document.hidden) return;
    pulling = true; lastPull = Date.now();
    fetch('/api/quiz?bb=' + n + '&t=' + Math.floor(Date.now() / 1000) + (force ? '&f=' + Math.random().toString(36).slice(2, 7) : ''), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        pulling = false;
        if (!j || !j.ok) return;
        if (j.now) off = j.now - Date.now();
        if (gen !== null && j.e !== gen) { gen = j.e; n = 0; all = []; queue = []; pend = []; mine = {}; rebuild(); at = j.at || at; paintAgo(); pull(true); return; }
        gen = j.e;
        if (j.from === n && j.items) {
          j.items.forEach(function (it) {
            all.push(it);
            if (mine[it.i]) pend = pend.filter(function (x) { return x.i !== it.i; }); else draw(cx, it);
          });
          n += j.items.length;
          if (j.items.length) paintMini();
        }
        at = Math.max(at, j.at || 0); paintAgo();
        if (j.n > n) setTimeout(function () { pull(true); }, 60);   // まだ続きがある
      })
      .catch(function () { pulling = false; });
  }
  setInterval(function () {
    var m = mode(), every = m === 'bb' ? 2500 : m === 'menu' ? 6000 : 0;
    if (every && Date.now() - lastPull >= every) pull();
  }, 500);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && (mode() === 'bb' || mode() === 'menu')) pull(); });

  /* ---------- 送る（少しずつまとめて） ---------- */
  var sending = false, sendT = 0;
  function rid() { return (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).replace(/[^a-z0-9]/g, '').slice(0, 10); }
  function add(it) { it.i = rid(); mine[it.i] = 1; queue.push(it); pend.push(it); draw(cx, it); paintMini(); clearTimeout(sendT); sendT = setTimeout(send, 300); }
  function send() {
    if (sending || !queue.length) return;
    sending = true;
    var batch = queue.slice(0, 20);
    fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ act: 'bb', items: batch }) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { st: r.status, j: j }; }); })
      .then(function (x) {
        sending = false;
        if (x.st === 200 && x.j.ok) {
          queue = queue.slice(batch.length); at = x.j.at || at; paintAgo();
        } else if (x.st >= 400 && x.st < 500) {   // 書きすぎ・黒板がいっぱい：残せなかった分は消す
          var ids = {}; batch.forEach(function (it) { ids[it.i] = 1; });
          queue = queue.filter(function (it) { return !ids[it.i]; });
          pend = pend.filter(function (it) { return !ids[it.i]; });
          say(x.j.error || '書けませんでした。');
          rebuild();
          return;
        } else { setTimeout(send, 2000); return; }
        if (queue.length) setTimeout(send, 150);
      })
      .catch(function () { sending = false; setTimeout(send, 2000); });
  }

  /* ---------- 見た目：拡大・移動 ---------- */
  var s = 1, tx = 0, ty = 0, fitS = 1;
  function vsize() { return { w: view.clientWidth, h: view.clientHeight }; }
  function clamp() {
    var v = vsize(), sw = W * s, m = 48;
    tx = sw <= v.w ? (v.w - sw) / 2 : Math.min(m, Math.max(v.w - sw - m, tx));
    ty = sw <= v.h ? (v.h - sw) / 2 : Math.min(m, Math.max(v.h - sw - m, ty));
  }
  function apply() { clamp(); sheet.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')'; }
  function fit() {
    var v = vsize(); if (!v.w) return;
    fitS = Math.min(v.w, v.h) / W * .97; s = fitS; apply();
  }
  function zoomAt(ns, px, py) {
    ns = Math.max(fitS * .9, Math.min(3, ns));
    var bx = (px - tx) / s, by = (py - ty) / s;
    s = ns; tx = px - bx * s; ty = py - by * s; apply();
  }
  window.addEventListener('resize', function () { if (mode() === 'bb') { var was = s <= fitS * 1.01; var v = vsize(); fitS = Math.min(v.w, v.h) / W * .97; if (was) fit(); else apply(); } });
  document.addEventListener('quiz:mode', function (e) {
    if (e.detail === 'bb') { requestAnimationFrame(fit); say('2本指で拡大・移動できます', 3000); pull(true); }
    else if (e.detail === 'menu') pull();
    closeText();
  });

  /* ---------- 道具 ---------- */
  var tool = '0';
  Array.prototype.forEach.call(document.querySelectorAll('.bb-chalks [data-tool]'), function (b) {
    b.addEventListener('click', function () {
      tool = b.getAttribute('data-tool');
      Array.prototype.forEach.call(document.querySelectorAll('.bb-chalks [data-tool]'), function (o) { o.setAttribute('aria-checked', o === b ? 'true' : 'false'); });
      root.setAttribute('data-tool', /^\d$/.test(tool) ? 'chalk' : tool);
      if (tool !== 'text') closeText();
      if (tool === 'text') say('文字を書きたい場所を押してください', 2500);
      if (tool === 'hand') say('1本指で動かせます', 2000);
    });
  });
  root.setAttribute('data-tool', 'chalk');
  $('.bb-fit').addEventListener('click', fit);
  var hintT = 0;
  function say(t, ms) { hint.textContent = t; hint.classList.add('on'); clearTimeout(hintT); hintT = setTimeout(function () { hint.classList.remove('on'); }, ms || 3500); }

  /* ---------- 指の動き ---------- */
  var pts = new Map(), cur = null, pinch = null, pan = null, lock = false, tap = null, raf = 0;
  function local(e) { var r = view.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  function toBoard(p) { return { x: Math.round((p.x - tx) / s), y: Math.round((p.y - ty) / s) }; }
  function liveDraw() { raf = 0; lx.clearRect(0, 0, W, W); if (cur) draw(lx, cur, true); }
  function startPinch() {
    var a = Array.from(pts.values());
    pinch = { d: Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1, mx: (a[0].x + a[1].x) / 2, my: (a[0].y + a[1].y) / 2, s: s, tx: tx, ty: ty };
  }
  function endStroke(keep) {
    if (!cur) return;
    var it = cur; cur = null; lx.clearRect(0, 0, W, W);
    if (keep) add(it);
  }
  view.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    view.setPointerCapture && view.setPointerCapture(e.pointerId);
    var p = local(e); pts.set(e.pointerId, p);
    if (pts.size === 2) {
      if (cur && cur.p.length <= 12) endStroke(false); else endStroke(true);   // 2本目の指が来たら、拡大・移動に切りかえ
      pan = null; tap = null; lock = true; startPinch(); return;
    }
    if (pts.size > 2 || lock) return;
    if (tool === 'hand') { pan = { x: p.x, y: p.y }; return; }
    if (tool === 'text') { tap = { x: p.x, y: p.y }; return; }
    var b = toBoard(p), c = tool === 'erase' ? 3 : +tool;
    // 線の太さは、いまの拡大率で画面上の見た目がそろうように決める（全体表示で書いても縮小図で読める太さ）
    cur = { k: 's', c: c, w: c === 3 ? Math.max(24, Math.min(80, Math.round(ERASER / s))) : Math.max(4, Math.min(14, Math.round(CHALK / s))), p: [b.x, b.y] };
    if (!raf) raf = requestAnimationFrame(liveDraw);
  });
  view.addEventListener('pointermove', function (e) {
    if (!pts.has(e.pointerId)) return;
    var p = local(e); pts.set(e.pointerId, p);
    if (pinch && pts.size >= 2) {
      var a = Array.from(pts.values()), d = Math.hypot(a[0].x - a[1].x, a[0].y - a[1].y) || 1;
      var mx2 = (a[0].x + a[1].x) / 2, my2 = (a[0].y + a[1].y) / 2;
      var ns = Math.max(fitS * .9, Math.min(3, pinch.s * d / pinch.d));
      var bx = (pinch.mx - pinch.tx) / pinch.s, by = (pinch.my - pinch.ty) / pinch.s;
      s = ns; tx = mx2 - bx * s; ty = my2 - by * s; apply(); return;
    }
    if (pan) { tx += p.x - pan.x; ty += p.y - pan.y; pan = { x: p.x, y: p.y }; apply(); return; }
    if (!cur) return;
    var evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    if (!evs.length) evs = [e];
    evs.forEach(function (ev) {
      var b = toBoard(local(ev)), q = cur.p, lxp = q[q.length - 2], lyp = q[q.length - 1];
      if (Math.hypot(b.x - lxp, b.y - lyp) < 2) return;
      q.push(b.x, b.y);
      if (q.length >= 1200) { var last = [b.x, b.y], c = cur.c, w = cur.w; endStroke(true); cur = { k: 's', c: c, w: w, p: last }; }   // 長い線は分けて送る
    });
    if (!raf) raf = requestAnimationFrame(liveDraw);
  });
  function up(e) {
    if (!pts.has(e.pointerId)) return;
    var p = pts.get(e.pointerId); pts.delete(e.pointerId);
    if (pts.size < 2) pinch = null;
    if (tap && pts.size === 0 && e.type === 'pointerup' && Math.hypot(p.x - tap.x, p.y - tap.y) < 12) openText(toBoard(tap));
    if (pts.size === 0) { endStroke(e.type === 'pointerup' || (cur && cur.p.length > 12)); pan = null; tap = null; lock = false; }
  }
  view.addEventListener('pointerup', up);
  view.addEventListener('pointercancel', up);
  view.addEventListener('wheel', function (e) {
    e.preventDefault();
    var p = local(e);
    if (e.ctrlKey || Math.abs(e.deltaY) > Math.abs(e.deltaX) * 2 && !e.shiftKey) zoomAt(s * Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), p.x, p.y);
    else { tx -= e.deltaX; ty -= e.deltaY; apply(); }
  }, { passive: false });
  ['gesturestart', 'gesturechange'].forEach(function (t) { root.addEventListener(t, function (e) { e.preventDefault(); }); });

  /* ---------- 文字 ---------- */
  var tpos = null;
  function openText(b) {
    tpos = b; hint.classList.remove('on');
    form.hidden = false; fIn.value = ''; setTimeout(function () { fIn.focus(); }, 30);
  }
  function closeText() { form.hidden = true; tpos = null; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = fIn.value.replace(/\s+/g, ' ').trim().slice(0, 60);
    if (t && tpos) {
      var z = Math.max(16, Math.min(120, Math.round(20 / s)));
      add({ k: 't', c: lastChalk, z: z, x: Math.max(0, Math.min(W - 10, tpos.x)), y: Math.max(z / 2, Math.min(W - z / 2, tpos.y)), s: t });
    }
    fIn.blur(); closeText();
  });
  $('.bb-text-x').addEventListener('click', closeText);
  var lastChalk = 0;
  Array.prototype.forEach.call(document.querySelectorAll('.bb-chalks [data-tool]'), function (b) {
    b.addEventListener('click', function () { var t = b.getAttribute('data-tool'); if (/^\d$/.test(t)) lastChalk = +t; root.style.setProperty('--chalk', COLORS[lastChalk]); });
  });

  /* ---------- 管理人：まっさらにする ---------- */
  $('.bb-clear').addEventListener('click', function () {
    var pin = ''; try { pin = localStorage.getItem('relics-quiz-admin') || ''; } catch (e) {}
    if (!pin) return;
    if (!window.confirm('黒板をまっさらにします。みんなの画面からも消えて、元にもどせません。よろしいですか？')) return;
    fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ act: 'bbclear', pin: pin }) })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j && j.ok) { gen = j.e; n = 0; all = []; queue = []; pend = []; mine = {}; at = j.e; rebuild(); paintAgo(); say('黒板をまっさらにしました'); } else say((j && j.error) || '消せませんでした。'); })
      .catch(function () { say('消せませんでした。'); });
  });

  /* ---------- 最終更新 ---------- */
  function ago(ms) {
    var t = Math.max(0, Math.floor(ms / 1000));
    if (t < 60) return t + '秒前';
    if (t < 3600) return Math.floor(t / 60) + '分前';
    if (t < 86400) return Math.floor(t / 3600) + '時間前';
    return Math.floor(t / 86400) + '日前';
  }
  var agoEls = document.querySelectorAll('.bb-ago');
  function paintAgo() { var t = at ? ago(Date.now() + off - at) : 'まだありません'; Array.prototype.forEach.call(agoEls, function (el) { el.textContent = t; }); }
  setInterval(paintAgo, 1000);
  paintAgo();
  if (mode() === 'bb') requestAnimationFrame(fit);
  pull(true);
})();
