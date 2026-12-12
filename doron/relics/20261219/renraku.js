/* relics 企画ブース：連絡（だれでも書けて、みんなが見られる掲示板）
   ・新しい連絡が上に積み重なる。横長のカードに文字・写真・イラスト（チョークで描く）
   ・カードをタップすると、だれでも書きかえられる（ロック中は外してから）。長押しで持ち上げて並べかえ。横にスワイプで消す（数秒は「もどす」で取り消せる）。ロック中はロックを外すまで消せない
   ・10回に1回くらい、書いた連絡が古びた紙になって出てくる（カードの番号で決まるので、みんなの画面で同じ）
   ・時刻は1時間までは「◯秒前・◯分前」、それより前は 18:24:35 の形（日がちがえば 12/19 18:24:35）
   ・写真は端末で縮小（長い辺1000pxの JPEG、約180KBまで）してから送る
   ・同期は得点板が先。連絡を開いているときは3秒ごと、メニューでは15秒ごとに読み、ほかの画面では読まない */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var root = $('.ren'); if (!root) return;
  var list = $('.ren-list'), empty = $('.ren-empty'), toastEl = $('.ren-toast'), sub = $('.m-ren-sub');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var COLORS = ['#f4f1e8', '#f6d94a', '#ef6a5b'], PINS = ['var(--t0)', 'var(--t1)', 'var(--t2)', 'var(--t3)'];
  var AKEY = 'relics-quiz-admin';

  var items = [], nodes = {}, srvAt = 0, off = 0, mode = 'menu', ops = 0, drag = null;

  function rid() {
    var a = 'abcdefghijklmnopqrstuvwxyz0123456789', s = '', r = new Uint8Array(12);
    (window.crypto || window.msCrypto).getRandomValues(r);
    for (var k = 0; k < 12; k++) s += a.charAt(r[k] % 36);
    return s;
  }
  function hash(s) { var h = 0; for (var k = 0; k < s.length; k++) h = (h * 31 + s.charCodeAt(k)) | 0; return Math.abs(h); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function when(ts) {
    var s = Math.max(0, Math.floor((now() - ts) / 1000));
    if (s < 10) return 'たった今';
    if (s < 60) return s + '秒前';
    if (s < 3600) return Math.floor(s / 60) + '分前';
    var d = new Date(ts), t = new Date(now());
    var hms = d.getHours() + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
    return d.toDateString() === t.toDateString() ? hms : (d.getMonth() + 1) + '/' + d.getDate() + ' ' + hms;
  }
  function now() { return Date.now() + off; }
  var toastT = 0;
  function toast(msg, act, fn, ms) {
    toastEl.textContent = msg;
    toastEl.classList.toggle('act', !!act);
    if (act) { var b = document.createElement('button'); b.type = 'button'; b.textContent = act; b.addEventListener('click', function () { toastEl.classList.remove('on'); fn(); }); toastEl.appendChild(b); }
    toastEl.classList.add('on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('on'); }, ms || 2600);
  }
  function api(body) {
    ops++;
    return fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); })
      .catch(function () { return { ok: false, error: '通信できませんでした。' }; })
      .then(function (j) { ops--; if (j.at) srvAt = j.at; return j; });
  }

  /* ---------- カード ---------- */
  function lockSvg(on) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" opacity="' + (on ? '1' : '.18') + '"/><path d="' + (on ? 'M8 11V8a4 4 0 0 1 8 0v3' : 'M8 11V8a4 4 0 0 1 7.6-1.8') + '" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
  }
  function build(it) {
    var li = document.createElement('li'); li.className = 'rc'; li.setAttribute('data-i', it.i);
    var h = hash(it.i);
    li.style.setProperty('--r', (((h % 15) - 7) / 10).toFixed(1) + 'deg');
    li.style.setProperty('--pin', PINS[h % 4]);
    if (hash(it.i + '~old') % 10 === 0) li.classList.add('old');   // 10回に1回くらい、古びた紙になって出てくる（だれの画面でも同じカード）
    li.innerHTML = '<div class="rc-card"><i class="rc-pin" aria-hidden="true"></i>' +
      '<button type="button" class="rc-img" aria-label="画像を大きく見る" hidden><img alt="" decoding="async"></button>' +
      '<p class="rc-t"></p>' +
      '<div class="rc-foot"><time class="rc-at"></time>' +
      '<button type="button" class="rc-lock" aria-pressed="false"></button></div>' +
      '<span class="rc-seal" aria-hidden="true">封</span></div>';
    return li;
  }
  function fill(li, it) {
    var img = $('.rc-img', li), pic = $('img', img);
    var src = it.src || (it.im ? '/api/quiz?im=' + it.im : '');
    img.hidden = !src;
    if (src && pic.getAttribute('src') !== src && !(it.im && pic.dataset.im === it.im)) {
      pic.src = src; pic.dataset.im = it.im || '';
      if (it.w && it.h) { pic.width = it.w; pic.height = it.h; }
    }
    li.classList.toggle('has-img', !!src);
    var t = $('.rc-t', li);
    if (t.textContent !== (it.t || '')) { t.textContent = it.t || ''; t.style.removeProperty('--fs'); fitQueue.push(t); }
    t.hidden = !it.t;
    li.classList.toggle('only-img', !it.t);
    li.classList.toggle('locked', !!it.lk);
    li.classList.toggle('pend', !!it.pend);
    var lb = $('.rc-lock', li);
    if (lb.getAttribute('data-k') !== String(!!it.lk)) { lb.setAttribute('data-k', String(!!it.lk));
    lb.setAttribute('aria-pressed', it.lk ? 'true' : 'false');
    lb.innerHTML = lockSvg(!!it.lk);
    lb.setAttribute('aria-label', it.lk ? 'ロックを外す' : 'ロックする（外すまで消せなくなる）'); }
    $('.rc-at', li).textContent = it.pend ? '貼っています…' : when(it.at);
  }
  /* 最後の行が2文字以下だけはみ出すときは、改行させずに文字を少し小さくする */
  var fitQueue = [];
  function lastLineShort(t) {
    var n = t.firstChild; if (!n || n.nodeType !== 3 || !n.length) return false;
    var r = document.createRange(), L = n.length, a = Math.max(0, L - 3);
    r.setStart(n, a); r.setEnd(n, L);
    var rs = r.getClientRects(); if (rs.length < 2) return false;
    var lastTop = rs[rs.length - 1].top, cnt = 0;
    for (var k = L - 1; k >= 0 && cnt < 4; k--) { r.setStart(n, k); r.setEnd(n, k + 1); var q = r.getClientRects()[0]; if (!q || Math.abs(q.top - lastTop) > 2) break; if (!/\s/.test(n.data.charAt(k))) cnt++; }
    return cnt > 0 && cnt <= 2;
  }
  function fitText() {
    var q = fitQueue; fitQueue = [];
    q.forEach(function (t) {
      if (!t.isConnected || t.hidden) return;
      for (var fs = 17; fs >= 14 && lastLineShort(t); fs -= .5) t.style.setProperty('--fs', (fs - .5) + 'px');
    });
  }
  function rects() { var m = {}; for (var k in nodes) m[k] = nodes[k].getBoundingClientRect().top; return m; }
  function render(enter) {
    var before = reduce ? null : rects();
    var seen = {};
    items.forEach(function (it) { seen[it.i] = 1; });
    for (var k in nodes) if (!seen[k]) { burn(nodes[k]); delete nodes[k]; }   // 消えたカードは、その場で燃えるように消す
    var cur = list.firstChild;
    items.forEach(function (it) {
      var li = nodes[it.i];
      if (!li) { li = nodes[it.i] = build(it); if (enter !== false && !reduce) li.classList.add('in'); }
      fill(li, it);
      while (cur && cur.classList.contains('out')) cur = cur.nextSibling;
      if (cur === li) cur = cur.nextSibling; else list.insertBefore(li, cur);
    });
    empty.hidden = items.length > 0;
    if (before) items.forEach(function (it) {   // 並びが変わったカードは、前の位置からすっと動かす
      var li = nodes[it.i], b = before[it.i]; if (b === undefined) return;
      var d = b - li.getBoundingClientRect().top; if (Math.abs(d) < 2) return;
      li.style.transition = 'none'; li.style.transform = 'translateY(' + d + 'px)';
      requestAnimationFrame(function () { requestAnimationFrame(function () { li.style.transition = ''; li.style.transform = ''; }); });
    });
    fitText();
    list.querySelectorAll('.rc.in').forEach(function (li) { setTimeout(function () { li.classList.remove('in'); }, 900); });
    paintSub();
  }
  function burn(li) {
    if (reduce) { li.remove(); return; }
    if (li.classList.contains('sw')) { li.style.height = li.offsetHeight + 'px'; li.classList.add('out', 'sw-out'); setTimeout(function () { li.remove(); }, 380); return; }
    li.style.height = li.offsetHeight + 'px'; li.classList.add('out');
    setTimeout(function () { li.remove(); }, 650);
  }
  function confetti(li) {
    if (reduce) return;
    var card = $('.rc-card', li), cols = ['#e0563b', '#4f8ed8', '#5fae6e', '#b77be0', '#f6d94a'];
    for (var k = 0; k < 18; k++) {
      var p = document.createElement('i'); p.className = 'rc-bit';
      p.style.cssText = '--x:' + (Math.random() * 100).toFixed(0) + '%;--dx:' + ((Math.random() - .5) * 140).toFixed(0) + 'px;--dy:' + (-30 - Math.random() * 70).toFixed(0) + 'px;--rr:' + ((Math.random() - .5) * 720).toFixed(0) + 'deg;background:' + cols[k % 5] + ';animation-delay:' + (Math.random() * .12).toFixed(2) + 's';
      card.appendChild(p);
      setTimeout(function (q) { q.remove(); }.bind(null, p), 1300);
    }
  }

  /* ---------- 読む ---------- */
  var pulling = false;
  function pull(fresh) {
    if (pulling) return; pulling = true;
    fetch('/api/quiz?ls=' + (fresh ? Date.now().toString(36) : Math.floor(Date.now() / 1000)), { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) return;
        if (j.now) off = j.now - Date.now();
        srvAt = j.at || srvAt;
        if (ops || drag) return;   // 自分の操作が届くまでは、手元の並びを優先する
        var pend = items.filter(function (it) { return it.pend; });
        items = pend.concat((j.items || []).filter(function (it) { return !(delQ && delQ.it.i === it.i); }));
        render();
      })
      .catch(function () {})
      .then(function () { pulling = false; });
  }
  var last = 0;
  setInterval(function () {
    if (document.hidden) return;
    var gap = mode === 'ren' ? 3000 : mode === 'menu' ? 15000 : 0;
    if (gap && Date.now() - last >= gap) { last = Date.now(); pull(); }
  }, 500);
  setInterval(function () {
    if (mode === 'ren') { items.forEach(function (it) { var li = nodes[it.i]; if (li && !it.pend) $('.rc-at', li).textContent = when(it.at); }); }
    paintAgo();
  }, 1000);
  function paintAgo() { $('.ren-ago').textContent = srvAt ? when(srvAt) : 'まだありません'; paintSub(); }
  function paintSub() {
    if (!sub) return;
    var n = items.filter(function (it) { return !it.pend; }).length;
    sub.textContent = n ? n + '件・' + (srvAt ? when(srvAt) : '') : 'まだありません';
  }
  document.addEventListener('quiz:mode', function (e) {
    mode = e.detail;
    if (mode === 'ren' || mode === 'menu') { last = Date.now(); pull(true); }
    if (mode !== 'ren') { closeSheet(); closePad(); closeView(); }
  });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && (mode === 'ren' || mode === 'menu')) pull(true); });
  mode = document.body.getAttribute('data-mode') || 'menu';

  /* ---------- カードの操作 ---------- */
  function find(i) { for (var k = 0; k < items.length; k++) if (items[k].i === i) return items[k]; return null; }
  list.addEventListener('click', function (e) {
    var li = e.target.closest('.rc'); if (!li || drag) return;
    var it = find(li.getAttribute('data-i')); if (!it || it.pend) return;
    if (e.target.closest('.rc-img')) { openView($('.rc-img img', li).src); return; }
    if (!e.target.closest('button') && !it.pend) {   // カードをタップすると、だれでも書きかえられる（ロック中は外してから）
      if (it.lk && !isAdm()) { toast('ロックを外すと書きかえられます'); li.classList.remove('shake'); void li.offsetWidth; li.classList.add('shake'); return; }
      openEdit(it); return;
    }
    if (e.target.closest('.rc-lock')) {
      var was = it.lk; it.lk = was ? 0 : 1; fill(li, it);
      if (it.lk && !reduce) { li.classList.remove('stamp'); void li.offsetWidth; li.classList.add('stamp'); }
      api({ act: 'ls_lock', i: it.i, lk: it.lk }).then(function (j) {
        if (!j.ok) { it.lk = was; fill(li, it); toast(j.error || 'ロックできませんでした。'); }
        pull(true);
      });
      return;
    }
  });
  function isAdm() { return document.body.getAttribute('data-role') === 'admin'; }

  /* ---------- スワイプで消す（数秒は「もどす」で取り消せる） ---------- */
  var delQ = null;
  function sendDel(q) {
    var body = { act: 'ls_del', i: q.it.i };
    if (q.it.lk) { try { body.pin = localStorage.getItem(AKEY) || ''; } catch (err) {} }
    return api(body).then(function (j) {
      if (!j.ok && j.status !== 404) {
        if (!find(q.it.i)) { items.push(q.it); items.sort(function (x, y) { return y.o - x.o; }); render(); }
        toast(j.error || '消せませんでした。');
      }
      pull(true);
    });
  }
  function flushDel() { if (!delQ) return; var q = delQ; delQ = null; clearTimeout(q.t); sendDel(q); }
  function swipeDel(it) {
    flushDel();
    items = items.filter(function (x) { return x !== it; }); render();
    var q = delQ = { it: it, t: setTimeout(flushDel, 4200) };
    toast('消しました', 'もどす', function () {
      if (delQ !== q) return;
      clearTimeout(q.t); delQ = null;
      items.push(it); items.sort(function (x, y) { return y.o - x.o; }); render();
    }, 4200);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) flushDel(); });
  window.addEventListener('pagehide', flushDel);
  document.addEventListener('quiz:mode', function (e) { if (e.detail !== 'ren') flushDel(); });
  var swipe = null;
  function swipeMove(e) {
    var w = swipe.li.offsetWidth, dx = e.clientX - swipe.x;
    if (swipe.it.lk && !isAdm()) dx = dx * .22;   // ロック中は少ししか動かない
    swipe.dx = dx;
    swipe.li.style.transform = 'translateX(' + dx + 'px) rotate(' + (dx / 40).toFixed(2) + 'deg)';
    swipe.li.style.opacity = String(Math.max(.25, 1 - Math.abs(dx) / w * .8));
  }
  function swipeEnd(ok) {
    var sw = swipe; swipe = null;
    var li = sw.li, it = sw.it, w = li.offsetWidth;
    root.classList.add('just'); setTimeout(function () { root.classList.remove('just'); }, 60);
    li.style.transition = '';
    var locked = it.lk && !isAdm();
    if (ok && !locked && Math.abs(sw.dx) > w * .32) {
      li.style.transition = 'transform .22s ease-in, opacity .22s';
      li.style.transform = 'translateX(' + (sw.dx > 0 ? 1 : -1) * w * 1.15 + 'px) rotate(' + (sw.dx > 0 ? 8 : -8) + 'deg)';
      li.style.opacity = '0';
      setTimeout(function () { swipeDel(it); }, 200);
      return;
    }
    li.style.transform = ''; li.style.opacity = '';
    setTimeout(function () { li.classList.remove('sw'); }, 300);
    if (locked && Math.abs(sw.dx) > 14) { toast('ロックを外すと消せます'); li.classList.remove('shake'); void li.offsetWidth; li.classList.add('shake'); }
  }
  list.addEventListener('contextmenu', function (e) { if (e.target.closest('.rc')) e.preventDefault(); });

  /* ---------- 長押しで並べかえ ---------- */
  var press = null;
  list.addEventListener('pointerdown', function (e) {
    if (e.button > 0 || drag) return;
    var li = e.target.closest('.rc'); if (!li || e.target.closest('button:not(.rc-img)')) return;
    var it = find(li.getAttribute('data-i')); if (!it || it.pend) return;
    var pid = e.pointerId;
    press = { li: li, it: it, id: pid, x: e.clientX, y: e.clientY, t: items.length < 2 ? 0 : setTimeout(function () { lift(pid); }, window.REN_HOLD >= 0 ? window.REN_HOLD : 420) };
  });
  function cancelPress() { if (press) { clearTimeout(press.t); press = null; } }
  function lift(pid) {
    if (!press || press.id !== pid) return;
    var li = press.li;
    var kids = items.map(function (it) { var n = nodes[it.i], r = n.getBoundingClientRect(); return { li: n, it: it, top: r.top, h: r.height }; });
    var from = items.indexOf(press.it);
    var gap = kids.length > 1 ? kids[1].top - (kids[0].top + kids[0].h) : 12;
    drag = { li: li, it: press.it, x: press.x, y: press.y, from: from, to: from, kids: kids, step: kids[from].h + gap };
    press = null;
    li.classList.add('lift'); root.classList.add('dragging');
    try { li.setPointerCapture(pid); } catch (e) {}
    if (navigator.vibrate) navigator.vibrate(12);
  }
  list.addEventListener('pointermove', function (e) {
    if (swipe && swipe.id === e.pointerId) { e.preventDefault(); swipeMove(e); return; }
    if (press && press.id === e.pointerId) {
      var mx = e.clientX - press.x, my = e.clientY - press.y;
      if (Math.abs(mx) > 10 && Math.abs(mx) > Math.abs(my) * 1.3) {   // 横に動かしたら、スワイプで消す
        swipe = { li: press.li, it: press.it, id: press.id, x: press.x, dx: 0 };
        cancelPress();
        swipe.li.classList.add('sw'); swipe.li.style.transition = 'none';
        try { swipe.li.setPointerCapture(swipe.id); } catch (x) {}
        swipeMove(e); return;
      }
      if (Math.abs(mx) > 8 || Math.abs(my) > 8) cancelPress();
    }
    if (!drag) return;
    e.preventDefault();
    if (drag.to === drag.from && Math.abs(e.clientX - drag.x) > 30 && Math.abs(e.clientX - drag.x) > Math.abs(e.clientY - drag.y) * 1.5) {   // 持ち上げたあと横に動かしたら、スワイプに切りかえる
      var dd = drag; drag = null;
      root.classList.remove('dragging'); dd.li.classList.remove('lift');
      dd.kids.forEach(function (o) { if (o.li !== dd.li) o.li.style.transform = ''; });
      swipe = { li: dd.li, it: dd.it, id: e.pointerId, x: dd.x, dx: 0 };
      dd.li.classList.add('sw'); dd.li.style.transition = 'none';
      swipeMove(e); return;
    }
    var dy = e.clientY - drag.y, k = drag.kids, me = k[drag.from];
    drag.li.style.transform = 'translateY(' + dy + 'px) scale(1.03) rotate(-1deg)';
    var mid = me.top + me.h / 2 + dy, to = drag.from;
    for (var n = 0; n < k.length; n++) {
      if (n === drag.from) continue;
      var c = k[n].top + k[n].h / 2;
      if (n < drag.from && mid < c) { to = Math.min(to, n); }
      if (n > drag.from && mid > c) { to = Math.max(to, n); }
    }
    drag.to = to;
    k.forEach(function (o, n) {
      if (n === drag.from) return;
      var s = 0;
      if (drag.from < to && n > drag.from && n <= to) s = -drag.step;
      if (drag.from > to && n < drag.from && n >= to) s = drag.step;
      o.li.style.transform = s ? 'translateY(' + s + 'px)' : '';
    });
    var sc = $('.ren-scroll'), r = sc.getBoundingClientRect();   // 端に近づいたら少しずつスクロール
    if (e.clientY < r.top + 60) sc.scrollTop -= 8; else if (e.clientY > r.bottom - 60) sc.scrollTop += 8;
  });
  list.addEventListener('touchmove', function (e) { if (drag || swipe) e.preventDefault(); }, { passive: false });
  function drop(e) {
    cancelPress();
    if (swipe) { swipeEnd(!e || e.type !== 'pointercancel'); return; }
    if (!drag) return;
    var d = drag; drag = null;
    root.classList.remove('dragging');
    d.kids.forEach(function (o) { o.li.style.transition = 'none'; o.li.style.transform = ''; });
    d.li.classList.remove('lift');
    requestAnimationFrame(function () { d.kids.forEach(function (o) { o.li.style.transition = ''; }); });
    if (d.to === d.from) return;
    var rest = items.filter(function (x) { return x !== d.it; });
    var above = rest[d.to - 1], below = rest[d.to], o;
    if (!above) o = Math.max(now(), (below ? below.o : 0) + 1);
    else if (!below) o = above.o > 2 ? above.o / 2 : above.o - .5;
    else o = (above.o + below.o) / 2;
    d.it.o = o;
    rest.splice(d.to, 0, d.it); items = rest;
    render(false);
    if (d.to === 0 && !reduce) { d.li.classList.add('rise'); setTimeout(function () { d.li.classList.remove('rise'); }, 700); }
    api({ act: 'ls_mv', i: d.it.i, o: o }).then(function (j) {
      if (!j.ok) toast(j.error || '並べかえできませんでした。');
      pull(true);
    });
  }
  list.addEventListener('pointerup', drop);
  list.addEventListener('pointercancel', drop);
  // 持ち上げた直後のクリック（指をはなしたとき）は、ボタンとして扱わない
  list.addEventListener('click', function (e) { if (root.classList.contains('just')) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
  list.addEventListener('pointerup', function () { if (list.querySelector('.rc.lift')) { root.classList.add('just'); setTimeout(function () { root.classList.remove('just'); }, 60); } }, true);

  /* ---------- 書く ---------- */
  var sheet = $('.ren-sheet'), form = $('.ren-form'), ta = $('textarea', form), count = $('.ren-count'), err = $('.ren-err');
  var prev = $('.ren-prev'), prevImg = $('img', prev), file = $('.ren-pick input'), shot = null;
  var editing = null, sheetT = $('.ren-sheet-t'), postBtn = $('.ren-post');
  function sheetMode(ed) {
    editing = ed;
    sheetT.textContent = ed ? '連絡をなおす' : '連絡を書く';
    postBtn.textContent = ed ? 'なおす' : '貼る';
  }
  function openEdit(it) {
    sheetMode(it);
    ta.value = it.t || ''; file.value = ''; paintCount();
    var src = it.src || (it.im ? '/api/quiz?im=' + it.im : '');
    setShot(src ? { url: src, w: it.w, h: it.h, keep: true } : null);
    openSheet();
  }
  function openSheet() {
    sheet.hidden = false; err.textContent = '';
    requestAnimationFrame(function () { sheet.classList.add('on'); });
    setTimeout(function () { ta.focus(); }, 60);
  }
  function closeSheet() {
    if (sheet.hidden) return; sheet.classList.remove('on');
    setTimeout(function () { sheet.hidden = true; if (editing) { sheetMode(null); resetForm(); } }, reduce ? 0 : 220);
  }
  function setShot(s) {
    shot = s; prev.hidden = !s;
    if (s) prevImg.src = s.url; else prevImg.removeAttribute('src');
  }
  function resetForm() { ta.value = ''; setShot(null); file.value = ''; paintCount(); }
  function paintCount() { var n = Array.from(ta.value).length; count.textContent = n + '/140'; count.classList.toggle('over', n > 140); }
  $('.ren-new').addEventListener('click', function () { if (editing) { sheetMode(null); resetForm(); } openSheet(); });
  $('.ren-cancel').addEventListener('click', closeSheet);
  sheet.addEventListener('click', function (e) { if (e.target === sheet) closeSheet(); });
  ta.addEventListener('input', paintCount);
  $('.ren-prev-x').addEventListener('click', function () { setShot(null); file.value = ''; });
  file.addEventListener('change', function () {
    var f = file.files && file.files[0]; if (!f) return;
    err.textContent = '写真を小さくしています…';
    var u = URL.createObjectURL(f), im = new Image();
    im.onload = function () { shrink(im, im.naturalWidth, im.naturalHeight).then(function (s) { URL.revokeObjectURL(u); err.textContent = ''; setShot(s); }); };
    im.onerror = function () { URL.revokeObjectURL(u); err.textContent = 'この写真は読みこめませんでした。'; };
    im.src = u;
  });
  // 長い辺1000pxの JPEG にして、約180KB をこえたら、さらに小さくする
  function shrink(src, w0, h0) {
    return new Promise(function (ok) {
      var max = 1000, q = .74, out;
      for (var k = 0; k < 7; k++) {
        var s = Math.min(1, max / Math.max(w0, h0)), w = Math.max(16, Math.round(w0 * s)), h = Math.max(16, Math.round(h0 * s));
        var c = document.createElement('canvas'); c.width = w; c.height = h;
        var g = c.getContext('2d'); g.fillStyle = '#120b05'; g.fillRect(0, 0, w, h); g.drawImage(src, 0, 0, w, h);
        out = { url: c.toDataURL('image/jpeg', q), w: w, h: h };
        if (out.url.length <= 230000) break;
        max = Math.round(max * .82); q = Math.max(.5, q - .06);
      }
      ok(out);
    });
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var t = ta.value.trim();
    if (Array.from(t).length > 140) { err.textContent = '140字までです。'; return; }
    if (!t && !shot) { err.textContent = '文字か画像を入れてください。'; ta.focus(); return; }
    if (editing) { saveEdit(editing, t); return; }
    var it = { i: rid(), t: t, im: '', src: shot ? shot.url : '', w: shot ? shot.w : 0, h: shot ? shot.h : 0, lk: 0, o: now() + 1e6, at: now(), pend: 1 };
    var draft = { t: ta.value, shot: shot };
    items.unshift(it); resetForm(); closeSheet();
    render();
    $('.ren-scroll').scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    var li = nodes[it.i]; setTimeout(function () { confetti(li); }, 260);
    var body = { act: 'ls_add', i: it.i, t: t };
    if (shot) { body.img = shot.url; body.w = shot.w; body.h = shot.h; }
    api(body).then(function (j) {
      if (j.ok && j.item) {
        var src = it.src;
        for (var k in j.item) it[k] = j.item[k];
        it.src = src;   // いま見えている画像はそのまま（読みなおさない）
        delete it.pend; fill(nodes[it.i], it); paintSub();
      } else {
        items = items.filter(function (x) { return x !== it; }); render();
        toast(j.error || '貼れませんでした。');
        ta.value = draft.t; setShot(draft.shot); paintCount();
      }
      pull(true);
    });
  });

  function saveEdit(it, t) {
    var had = !!(it.src || it.im), body = { act: 'ls_ed', i: it.i, t: t };
    var newImg = shot && !shot.keep, dropImg = !shot && had;
    if (t === (it.t || '') && !newImg && !dropImg) { closeSheet(); return; }   // 変わっていなければ閉じるだけ
    if (newImg) { body.img = shot.url; body.w = shot.w; body.h = shot.h; }
    if (dropImg) body.img = '';
    if (it.lk) { try { body.pin = localStorage.getItem(AKEY) || ''; } catch (err) {} }
    var keep = { t: it.t, src: it.src, im: it.im, w: it.w, h: it.h };
    it.t = t;
    if (newImg) { it.src = shot.url; it.im = ''; it.w = shot.w; it.h = shot.h; }
    if (dropImg) { it.src = ''; it.im = ''; it.w = 0; it.h = 0; }
    var li = nodes[it.i];
    if (li) { fill(li, it); fitText(); if (!reduce) { li.classList.remove('rise'); void li.offsetWidth; li.classList.add('rise'); setTimeout(function () { li.classList.remove('rise'); }, 700); } }
    closeSheet();
    api(body).then(function (j) {
      if (j.ok && j.item) { var src = it.src; for (var k in j.item) it[k] = j.item[k]; it.src = src; }
      else { for (var k2 in keep) it[k2] = keep[k2]; toast(j.error || '書きかえられませんでした。'); }
      if (nodes[it.i]) fill(nodes[it.i], it);
      pull(true);
    });
  }

  /* ---------- イラストを描く（チョーク） ---------- */
  var pad = $('.ren-pad'), pcv = $('.ren-pad-cv'), pg = pcv.getContext('2d'), pc = 0, pts = null, padDirty = false;
  function openPad() { pad.hidden = false; requestAnimationFrame(function () { pad.classList.add('on'); }); }
  function closePad() { if (pad.hidden) return; pad.classList.remove('on'); setTimeout(function () { pad.hidden = true; }, reduce ? 0 : 200); }
  $('.ren-draw-open').addEventListener('click', openPad);
  $('.ren-pad-x').addEventListener('click', closePad);
  $('.ren-pad-clr').addEventListener('click', function () { pg.clearRect(0, 0, pcv.width, pcv.height); padDirty = false; });
  pad.querySelectorAll('.ren-chalks button').forEach(function (b) {
    b.addEventListener('click', function () {
      pc = +b.getAttribute('data-c');
      pad.querySelectorAll('.ren-chalks button').forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
    });
  });
  function padPt(e) { var r = pcv.getBoundingClientRect(); return [(e.clientX - r.left) * pcv.width / r.width, (e.clientY - r.top) * pcv.height / r.height]; }
  function seg(a, b) {
    pg.save(); pg.lineCap = 'round'; pg.lineJoin = 'round';
    if (pc === 3) { pg.globalCompositeOperation = 'destination-out'; pg.lineWidth = 56; pg.strokeStyle = '#000'; pg.beginPath(); pg.moveTo(a[0], a[1]); pg.lineTo(b[0], b[1]); pg.stroke(); }
    else {
      var col = COLORS[pc]; pg.strokeStyle = col;
      pg.beginPath(); pg.moveTo(a[0], a[1]); pg.lineTo(b[0] + .01, b[1] + .01);
      pg.globalAlpha = .25; pg.lineWidth = 17; pg.stroke();
      pg.globalAlpha = .92; pg.lineWidth = 10; pg.shadowColor = col; pg.shadowBlur = 4; pg.stroke();
    }
    pg.restore();
  }
  pcv.addEventListener('pointerdown', function (e) { e.preventDefault(); try { pcv.setPointerCapture(e.pointerId); } catch (x) {} pts = padPt(e); seg(pts, pts); padDirty = true; });
  pcv.addEventListener('pointermove', function (e) { if (!pts) return; var p = padPt(e); seg(pts, p); pts = p; });
  pcv.addEventListener('pointerup', function () { pts = null; });
  pcv.addEventListener('pointercancel', function () { pts = null; });
  $('.ren-pad-ok').addEventListener('click', function () {
    if (!padDirty) { closePad(); return; }
    var c = document.createElement('canvas'); c.width = pcv.width; c.height = pcv.height;
    var g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, c.width, c.height);
    gr.addColorStop(0, '#2c4a3b'); gr.addColorStop(.55, '#1b3428'); gr.addColorStop(1, '#14281e');
    g.fillStyle = gr; g.fillRect(0, 0, c.width, c.height); g.drawImage(pcv, 0, 0);
    shrink(c, c.width, c.height).then(function (s) { setShot(s); closePad(); });
  });

  /* ---------- 画像を大きく ---------- */
  var view = $('.ren-view');
  function openView(src) { $('img', view).src = src; view.hidden = false; requestAnimationFrame(function () { view.classList.add('on'); }); }
  function closeView() { if (view.hidden) return; view.classList.remove('on'); setTimeout(function () { view.hidden = true; }, reduce ? 0 : 200); }
  view.addEventListener('click', closeView);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeView(); closePad(); closeSheet(); } });

  /* 豆電球（パーティの飾り） */
  var lights = $('.ren-lights');
  if (lights) for (var k = 0; k < 14; k++) { var b = document.createElement('i'); b.style.setProperty('--c', PINS[k % 4]); b.style.animationDelay = (-(k * 0.37) % 3).toFixed(2) + 's'; lights.appendChild(b); }

  function refit() { for (var k in nodes) { var t = $('.rc-t', nodes[k]); t.style.removeProperty('--fs'); fitQueue.push(t); } fitText(); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
  var rzT = 0; window.addEventListener('resize', function () { clearTimeout(rzT); rzT = setTimeout(refit, 200); });

  paintAgo();
  pull(true);
})();
