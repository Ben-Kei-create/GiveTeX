/* マンガブースのリーダー
   - /manga/read/?id=<作品>&p=<ページ（1から）>
   - めくる：左右のタップ・スワイプ・矢印キー・スペース。右から左（rtl）の作品は、左へ進む
   - 見開き：横に広い画面では2ページずつ（自動。ボタンで切りかえ、選んだ形は覚える）
   - ズーム：まん中のダブルタップ（ダブルクリック）か、ズームボタン。ドラッグで動かす
   - しおり：localStorage mg-pos-<id>（ページ）・mg-at-<id>（読んだ時刻）・mg-done-<id>（読了） */
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var body = document.body, rd = $('rd'), stage = $('rd-stage');
  var q = new URLSearchParams(location.search), id = q.get('id') || '';
  var ALL = window.MANGA || [], W = null;
  for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) W = ALL[i];
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function ev(n, o) { try { if (window.gtag) gtag('event', n, o || {}); } catch (e) {} }
  if (!W) {
    stage.innerHTML = '<div class="rd-miss"><p>この作品は見つかりませんでした。<br><a href="/manga/">本棚へもどる</a></p></div>';
    document.querySelector('.rd-bot').hidden = true; return;
  }
  var N = W.pages.length, RTL = W.dir !== 'ltr', calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.title = W.title + ' | マンガブース | GiveTex';
  $('rd-title').textContent = W.title;
  if (RTL) $('rd-range').parentNode.classList.add('rtl');
  $('rd-range').max = N;

  /* ---------- 見開きの組み方 ---------- */
  var pref = get('mg-spread');   // '1' 見開き / '0' 1ページ / null 自動
  function wantTwo() { return pref === '1' ? innerWidth >= 560 : pref === '0' ? false : innerWidth > innerHeight * 1.05 && innerWidth >= 720; }
  var views = [], two = false;
  function build() {
    two = wantTwo(); views = [];
    if (!two) for (var i = 0; i < N; i++) views.push([i]);
    else {
      // single：見開きでも1枚で出すページ（0から数える）。紙の本の見開きどおりに組むため
      var one = {}; (W.single || []).forEach(function (k) { one[k] = 1; });
      if (W.firstSingle !== false) one[0] = 1;
      for (var j = 0; j < N;) {
        if (one[j] || j + 1 >= N || one[j + 1]) { views.push([j]); j += 1; }
        else { views.push([j, j + 1]); j += 2; }
      }
    }
    views.push('end');
    $('rd-spread').setAttribute('aria-pressed', two ? 'true' : 'false');
  }
  function viewOf(p) { for (var i = 0; i < views.length; i++) if (views[i] !== 'end' && views[i].indexOf(p) >= 0) return i; return 0; }

  /* ---------- 表示 ---------- */
  var cur = 0, curEl = null, busy = false, CACHE = {};
  function img(p) { var im = pageImg(p); im.alt = W.title + '　' + (p + 1) + 'ページ'; im.draggable = false; return im; }
  function pageImg(p) { var im = CACHE[p]; if (!im) { im = CACHE[p] = new Image(); im.decoding = 'async'; im.src = W.pages[p]; } return im; }
  function preload(v) { var x = views[v]; if (x && x !== 'end') x.forEach(pageImg); }
  function makeView(v) {
    var el = document.createElement('div'), x = views[v];
    if (x === 'end') { el.className = 'rd-view'; el.appendChild(endCard()); return el; }
    el.className = 'rd-view' + (RTL ? ' rtl' : '') + (x.length === 2 ? ' two' : '');
    x.forEach(function (p, k) {
      var pg = document.createElement('div'), left = x.length === 2 && (RTL ? k === 1 : k === 0);
      pg.className = 'rd-page' + (x.length === 2 ? (left ? ' pl' : ' pr') : '');
      pg.appendChild(img(p));
      if (x.length === 2) { var g = document.createElement('i'); g.className = 'gut'; pg.appendChild(g); }
      el.appendChild(pg);
    });
    return el;
  }
  function show(v, dir) {
    v = Math.max(0, Math.min(views.length - 1, v));
    if (curEl && v === cur) return;
    resetZoom();
    var nx = makeView(v), old = curEl;
    // 進む向き：rtl では次のページが左から来る
    if (old && dir && !calm) {
      var fromLeft = (dir > 0) === RTL;
      nx.classList.add(fromLeft ? 'in-l' : 'in-r'); old.classList.add(fromLeft ? 'out-r' : 'out-l');
      busy = true; setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); busy = false; }, 320);
    } else if (old && old.parentNode) old.parentNode.removeChild(old);
    stage.appendChild(nx); curEl = nx; cur = v;
    preload(v + 1); preload(v - 1); preload(v + 2);
    status();
  }
  function status() {
    var x = views[cur], end = x === 'end';
    $('rd-no').textContent = end ? 'おしまい' : (x.length === 2 ? (x[0] + 1) + '-' + (x[1] + 1) : (x[0] + 1)) + ' / ' + N;
    $('rd-range').value = end ? N : x[0] + 1;
    $('rd-prev').disabled = cur === 0; $('rd-next').disabled = end;
    if (end) { set('mg-done-' + W.id, '1'); set('mg-pos-' + W.id, null); ev('manga_end', { id: W.id }); }
    else {
      if (x[0] > 0) { set('mg-pos-' + W.id, String(x[0])); set('mg-at-' + W.id, String(Date.now())); } else set('mg-pos-' + W.id, null);
      try { history.replaceState(null, '', '/manga/read/?id=' + encodeURIComponent(W.id) + (x[0] > 0 ? '&p=' + (x[0] + 1) : '')); } catch (e) {}
    }
  }
  /* ---------- 紙のめくり（curl.js） ---------- */
  function canCurl(to) {
    if (calm || !window.MGCurl || Z > 1 || !curEl || to < 0 || to >= views.length) return false;
    var a = views[cur], b = views[to];
    return a !== 'end' && b !== 'end' && a.length === b.length && Math.abs(to - cur) === 1 && curEl.querySelectorAll('img').length === a.length;
  }
  function flipTo(to, grabY) {
    var sr = stage.getBoundingClientRect(), next = to > cur, leafLeft = next === RTL, a = views[cur], b = views[to];
    function rect(el) { var r = el.getBoundingClientRect(); return { x: r.left - sr.left, y: r.top - sr.top, w: r.width, h: r.height }; }
    var ims = curEl.querySelectorAll('img'), conf = { freeLeft: leafLeft, grabY: grabY };
    if (a.length === 2) {
      var li = RTL ? 1 : 0, ri = 1 - li;                 // 見開きの、左のページ・右のページの番号（views の中の位置）
      var curL = ims[0].closest('.pl') ? ims[0] : ims[1], curR = curL === ims[0] ? ims[1] : ims[0];
      var lr = rect(curL), rr = rect(curR);
      conf.leaf = leafLeft ? lr : rr; conf.otherRect = leafLeft ? rr : lr;
      conf.front = leafLeft ? curL : curR; conf.otherImg = leafLeft ? curR : curL;
      conf.under = pageImg(leafLeft ? b[li] : b[ri]); conf.back = pageImg(leafLeft ? b[ri] : b[li]);
    } else {
      conf.leaf = rect(ims[0]); conf.front = ims[0]; conf.under = pageImg(b[0]);
    }
    busy = true;
    conf.done = function (ok, cleanup) {
      if (ok) {
        show(to, 0);
        var ims2 = Array.prototype.slice.call(curEl.querySelectorAll('img'));
        Promise.all(ims2.map(function (im) { return im.decode ? im.decode().catch(function () {}) : null; })).then(function () { requestAnimationFrame(cleanup); });
      } else { curEl.style.visibility = ''; cleanup(); }
      busy = false;
    };
    var eng = MGCurl.flip(stage, conf);
    curEl.style.visibility = 'hidden';
    return eng;
  }
  function go(d) { if (busy) return; if (cur + d < 0 || cur + d >= views.length) { hint(cur + d < 0 ? 'ここが最初のページです' : ''); return; } if (canCurl(cur + d)) { flipTo(cur + d, null).auto(); return; } show(cur + d, d); }

  /* ---------- おしまい ---------- */
  function endCard() {
    var list = ALL.filter(function (w) { return !w.hidden; }), k = list.indexOf(W), nx = list[k + 1] || null;
    var d = document.createElement('div'); d.className = 'rd-end';
    d.innerHTML = '<div class="box"><p class="big">おしまい</p><p>「' + esc(W.title) + '」を最後まで読んでくれて、ありがとう！</p>' + evLine() + '<div class="acts">' +
      (nx ? '<a class="main" href="/manga/read/?id=' + encodeURIComponent(nx.id) + '">次の作品：' + esc(nx.title) + '</a>' : '') +
      '<button type="button" data-again>もう一度、最初から</button><a href="/manga/"' + (nx ? '' : ' class="main"') + '>本棚へもどる</a></div></div>';
    d.querySelector('[data-again]').addEventListener('click', function (e) { e.stopPropagation(); set('mg-done-' + W.id, null); show(0, -1); });
    d.addEventListener('click', function (e) { if (e.target.closest('a,button')) e.stopPropagation(); });
    return d;
  }
  function evLine() {
    var E = window.MANGA_EVENT;
    if (!E || !(Date.parse(E.until) > Date.now()) || E.ids.indexOf(W.id) < 0) return '';
    return '<p class="ev"><b>' + esc(E.tag) + '</b>' + esc(E.text) + '</p>';
  }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- バー・ヒント ---------- */
  var hideT = 0;
  function ui(on) { body.classList.toggle('ui', on); }
  var hintT = 0;
  function hint(t) { if (!t) return; var h = $('rd-hint'); h.textContent = t; h.classList.add('on'); clearTimeout(hintT); hintT = setTimeout(function () { h.classList.remove('on'); }, 1600); }

  /* ---------- ズーム ---------- */
  var Z = 1, zx = 0, zy = 0;
  function applyZoom() { if (curEl) curEl.style.transform = Z > 1 ? 'translate(' + zx + 'px,' + zy + 'px) scale(' + Z + ')' : ''; rd.classList.toggle('zoom', Z > 1); $('rd-zoom').setAttribute('aria-pressed', Z > 1 ? 'true' : 'false'); }
  function resetZoom() { Z = 1; zx = zy = 0; applyZoom(); }
  function zoomAt(cx, cy) {
    if (Z > 1) { resetZoom(); return; }
    Z = 2.2; var r = stage.getBoundingClientRect(); zx = (r.width / 2 - (cx - r.left)) * (Z - 1); zy = (r.height / 2 - (cy - r.top)) * (Z - 1); clamp(); applyZoom();
  }
  function clamp() { var r = stage.getBoundingClientRect(), mx = r.width * (Z - 1) / 2, my = r.height * (Z - 1) / 2; zx = Math.max(-mx, Math.min(mx, zx)); zy = Math.max(-my, Math.min(my, zy)); }

  /* ---------- さわる：タップ・ダブルタップ・スワイプ・ドラッグ ---------- */
  var down = null, lastTap = 0, tapT = 0;
  stage.addEventListener('pointerdown', function (e) { if (e.target.closest('.rd-end a, .rd-end button')) return; down = { x: e.clientX, y: e.clientY, t: Date.now(), zx: zx, zy: zy, id: e.pointerId }; try { stage.setPointerCapture(e.pointerId); } catch (er) {} });
  stage.addEventListener('pointermove', function (e) {
    if (down && Z === 1) {
      var mx = e.clientX - down.x, my = e.clientY - down.y;
      if (!down.curl && !busy && Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(my) * 1.1) {
        var to = cur + ((mx > 0) === RTL ? 1 : -1);
        if (canCurl(to)) { var sr = stage.getBoundingClientRect(); down.curl = flipTo(to, down.y - sr.top); down.gx = down.curl.grab.x; down.gy = down.curl.grab.y; }
      }
      if (down.curl) { down.curl.move(down.gx + mx, down.gy + my); return; }
    }
    if (!down || Z === 1) return;
    zx = down.zx + (e.clientX - down.x); zy = down.zy + (e.clientY - down.y); clamp(); applyZoom();
  });
  stage.addEventListener('pointerup', function (e) {
    if (!down) return;
    var dx = e.clientX - down.x, dy = e.clientY - down.y, dt = Date.now() - down.t, d = down; down = null;
    if (d.curl) { d.curl.release(); return; }
    if (Z > 1) { if (Math.abs(dx) + Math.abs(dy) < 8) tap(e, true); return; }
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2 && dt < 800) { go((dx > 0) === RTL ? 1 : -1); return; } // rtl：右へスワイプで次へ
    if (Math.abs(dx) + Math.abs(dy) < 10) tap(e, false);
  });
  stage.addEventListener('pointercancel', function () { if (down && down.curl) down.curl.release(); down = null; });
  function tap(e, zoomed) {
    if (e.target.closest('.rd-end')) return;
    var r = stage.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, now = Date.now();
    var center = fx > .3 && fx < .7;
    if ((center || zoomed) && now - lastTap < 300) { clearTimeout(tapT); lastTap = 0; zoomAt(e.clientX, e.clientY); return; }
    lastTap = now;
    if (zoomed) return;
    if (center) { clearTimeout(tapT); tapT = setTimeout(function () { ui(!body.classList.contains('ui')); }, 300); return; }
    go((fx < .3) === RTL ? 1 : -1); // rtl：左をタップで次へ
  }

  /* ---------- キーボード・ボタン ---------- */
  addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT' && e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    var k = e.key;
    if (k === 'ArrowLeft') { e.preventDefault(); go(RTL ? 1 : -1); }
    else if (k === 'ArrowRight') { e.preventDefault(); go(RTL ? -1 : 1); }
    else if (k === ' ' || k === 'PageDown') { e.preventDefault(); go(e.shiftKey ? -1 : 1); }
    else if (k === 'PageUp') { e.preventDefault(); go(-1); }
    else if (k === 'Home') show(0, -1);
    else if (k === 'End') show(views.length - 2, 1);
    else if (k === 'f') fs();
    else if (k === 'Escape' && Z > 1) resetZoom();
  });
  $('rd-prev').addEventListener('click', function () { go(-1); });
  $('rd-next').addEventListener('click', function () { go(1); });
  $('rd-range').addEventListener('input', function () { var p = +this.value - 1, v = viewOf(p); if (v === cur || busy) return; if (canCurl(v)) flipTo(v, null).auto(); else show(v, v > cur ? 1 : -1); });
  $('rd-spread').addEventListener('click', function () {
    pref = two ? '0' : '1'; set('mg-spread', pref);
    var p = views[cur] === 'end' ? N - 1 : views[cur][0]; build(); curEl = null; stage.innerHTML = ''; show(views[cur] === 'end' ? views.length - 1 : viewOf(p));
    hint(two ? '見開きで表示' : '1ページずつ表示');
    if (pref === '1' && !two) hint('画面がせまいので1ページずつ表示します');
  });
  $('rd-zoom').addEventListener('click', function () { var r = stage.getBoundingClientRect(); zoomAt(r.left + r.width / 2, r.top + r.height / 3); });
  function fs() {
    var d = document, el = d.documentElement;
    try { if (d.fullscreenElement) d.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); else hint('このブラウザは全画面にできません'); } catch (e) {}
  }
  $('rd-fs').addEventListener('click', fs);
  if (!document.documentElement.requestFullscreen) $('rd-fs').hidden = true;

  /* 画面の向きが変わったら、見開きを組みなおす */
  var rT = 0;
  addEventListener('resize', function () {
    clearTimeout(rT); rT = setTimeout(function () {
      if (wantTwo() === two) { resetZoom(); return; }
      var p = views[cur] === 'end' ? -1 : views[cur][0]; build(); curEl = null; stage.innerHTML = ''; show(p < 0 ? views.length - 1 : viewOf(p));
    }, 150);
  });

  /* ---------- はじめ ---------- */
  build();
  var start = parseInt(q.get('p'), 10); start = isNaN(start) ? 0 : Math.max(0, Math.min(N - 1, start - 1));
  show(viewOf(start));
  ev('manga_open', { id: W.id });
  hideT = setTimeout(function () { ui(false); }, 2600);
  hint(RTL ? '左をタップ（右へスワイプ）で次のページ' : '右をタップ（左へスワイプ）で次のページ');
})();
