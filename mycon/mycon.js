/* MyCon（マイコン）— 動き
   - ヒーロー：アイコンが奥行きをもって漂う。マウスで光とアイコンが少しついてくる（奥ほど小さく動く）
   - 背景の光のにじみ：スクロールとマウスにわずかに反応
   - ナビ：スクロールで縮んで、ぼかしが強まる
   動きを減らす設定の人には、漂い・追随を止める（見た目はそのまま） */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.add('js');
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var data = window.MYCON || [];
  var gal = data.filter(function (x) { return x.status === 'gallery'; });
  var shelf = data.filter(function (x) { return x.status === 'shelf'; });
  var $ = function (s) { return d.querySelector(s); };
  if ($('#n-gal')) $('#n-gal').textContent = gal.length;
  if ($('#n-shelf')) $('#n-shelf').textContent = shelf.length;

  /* ---- 漂うアイコンの配置（x, y は %、s は px、z は奥行き 0〜1） ---- */
  var WIDE = [
    [9, 20, 104, 1, -8], [19, 63, 132, 1, 6], [4, 82, 66, .45, -4], [26, 31, 54, .3, 10], [12, 44, 70, .6, 4],
    [35, 9, 46, .22, -6], [64, 10, 52, .28, 8], [89, 19, 116, 1, 7], [78, 60, 96, .75, -5], [95, 71, 72, .5, 6],
    [73, 31, 56, .34, -10], [85, 89, 62, .42, 3], [33, 91, 60, .5, 5], [69, 91, 80, .8, -7], [50, 4, 40, .18, 0]
  ];
  var NARROW = [
    [14, 17, 62, .8, -8], [40, 13, 40, .3, 6], [66, 16, 48, .45, -5], [88, 21, 66, .9, 7],
    [5, 30, 36, .25, 4], [95, 34, 34, .22, -6],
    [10, 90, 62, .8, 6], [33, 95, 42, .35, -6], [66, 93, 50, .5, 5], [90, 88, 58, .75, -7]
  ];
  var box = $('#float'), items = [];
  function build() {
    if (!box) return;
    box.innerHTML = '';
    items = [];
    var spots = innerWidth < 720 ? NARROW : WIDE;
    // ギャラリーを中心に、棚の見本もまぜる（「棚 → ギャラリー」の世界観）
    var pool = gal.slice();
    var shelfAt = innerWidth < 720 ? { 2: 1, 7: 1 } : { 2: 1, 11: 1 };
    spots.forEach(function (p, i) {
      var it = shelfAt[i] && shelf.length ? shelf[0] : pool[i % pool.length];
      var fl = d.createElement('div');
      fl.className = 'fl' + (p[3] < .36 ? ' far' : p[3] < .66 ? ' mid' : '');
      fl.style.zIndex = Math.round(p[3] * 10);
      var inner = d.createElement('div');
      inner.className = 'fl-in';
      inner.style.setProperty('--dur', (11 + (i * 37 % 9)) + 's');
      inner.style.setProperty('--dl', (-(i * 1.7)) + 's');
      inner.style.setProperty('--dx', ((i % 2 ? -1 : 1) * (6 + i % 5 * 2)) + 'px');
      inner.style.setProperty('--dy', (-(10 + i % 4 * 5) * (0.5 + p[3])) + 'px');
      inner.style.setProperty('--dr', ((i % 3 - 1) * 3) + 'deg');
      var pop = d.createElement('div');
      pop.className = 'fl-pop';
      pop.style.setProperty('--d', (.25 + (1 - p[3]) * .5 + i * .045).toFixed(2) + 's');
      var ic = d.createElement('div');
      ic.className = 'ic';
      ic.style.setProperty('--s', p[2] + 'px');
      ic.style.setProperty('--rot', p[4] + 'deg');
      var img = new Image();
      img.src = it.src; img.alt = ''; img.decoding = 'async'; img.width = p[2]; img.height = p[2];
      ic.appendChild(img); pop.appendChild(ic); inner.appendChild(pop); fl.appendChild(inner); box.appendChild(fl);
      items.push({ el: fl, x: p[0], y: p[1], s: p[2], z: p[3] });
    });
    place();
  }

  /* ---- マウス・スクロールへの追随（requestAnimationFrame でなめらかに） ---- */
  var mx = 0, my = 0, tx = 0, ty = 0, lx = innerWidth / 2, ly = innerHeight * .4, tlx = lx, tly = ly, sy = 0, raf = 0;
  var light = $('.hero-light'), blobs = [].slice.call(d.querySelectorAll('.amb i'));
  function place() {
    var hero = $('.hero'); if (!hero) return;
    var W = hero.clientWidth, H = hero.clientHeight;
    items.forEach(function (o) {
      var k = 10 + o.z * 34; // 手前ほど大きく動く
      var px = o.x / 100 * W - o.s / 2 + tx * k;
      var py = o.y / 100 * H - o.s / 2 + ty * k - sy * (0.12 + o.z * 0.35);
      var rx = -ty * 8 * o.z, ry = tx * 10 * o.z;
      o.el.style.transform = 'translate3d(' + px.toFixed(1) + 'px,' + py.toFixed(1) + 'px,0) perspective(700px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    });
    if (light) light.style.transform = 'translate3d(' + tlx.toFixed(1) + 'px,' + (tly - sy * .3).toFixed(1) + 'px,0)';
    blobs.forEach(function (b, i) {
      var f = (i + 1) * 6;
      b.style.transform = 'translate3d(' + (tx * f).toFixed(1) + 'px,' + (ty * f - sy * (.04 + i * .02)).toFixed(1) + 'px,0)';
    });
  }
  function tick() {
    tx += (mx - tx) * .06; ty += (my - ty) * .06;
    tlx += (lx - tlx) * .08; tly += (ly - tly) * .08;
    place();
    if (Math.abs(mx - tx) + Math.abs(my - ty) + Math.abs(lx - tlx) + Math.abs(ly - tly) > .002) raf = requestAnimationFrame(tick);
    else raf = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  if (!calm) {
    if (fine) addEventListener('pointermove', function (e) {
      mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5;
      lx = e.clientX; ly = e.clientY + scrollY; kick();
    }, { passive: true });
    addEventListener('scroll', function () { sy = scrollY; if (sy < innerHeight * 1.5) kick(); }, { passive: true });
  }

  /* ---- ナビ：スクロールで縮む ---- */
  var nav = $('#nav');
  function navState() { if (nav) nav.classList.toggle('is-small', scrollY > 40); }
  addEventListener('scroll', navState, { passive: true }); navState();

  var lastW = innerWidth;
  addEventListener('resize', function () {
    var narrowNow = innerWidth < 720, narrowWas = lastW < 720; lastW = innerWidth;
    if (narrowNow !== narrowWas) { build(); requestAnimationFrame(function () { d.body.classList.add('is-in'); }); } else place();
  });

  /* ================= コレクション（ギャラリー＋棚） ================= */
  var grid = $('#grid'), cells = [];
  var state = { mode: 'all', tag: '', limit: 24 };
  function esc(s) { return String(s || '').replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function no(it) { return 'No.' + it.id.replace(/^s-/, ''); }
  function buildGrid() {
    if (!grid) return;
    var html = '<div class="cell hd" data-st="gallery"><b>Gallery</b><span>' + gal.length + ' APPS</span><i></i><em>もうアプリになったアイコン</em></div>';
    gal.forEach(function (it) {
      html += '<div class="cell g" data-st="gallery"><a class="card" href="' + esc(it.appUrl) + '" aria-label="' + esc(it.title) + '（公開中）のページへ">' +
        '<div class="card-in"><span class="card-glow"></span><span class="badge">公開中</span><span class="go" aria-hidden="true">↗</span>' +
        '<div class="ic"><img src="' + esc(it.src) + '" alt="' + esc(it.title) + 'のアイコン" loading="lazy" decoding="async" width="124" height="124"></div><span class="plinth" aria-hidden="true"></span>' +
        '<p class="g-name">' + esc(it.title) + '</p><p class="g-kind">' + esc(it.kind) + '</p></div></a></div>';
    });
    html += '<div class="cell g slot" data-st="gallery"><a class="card" href="#how" aria-label="ここに、あなたのアプリ。しくみを見る"><div class="card-in"><span class="slot-ic" aria-hidden="true">+</span><p>ここに、<br>あなたのアプリ。</p></div></a></div>';
    html += '<div class="cell hd s2" data-st="shelf"><b>Shelf</b><span>' + shelf.length + ' ICONS</span><i></i><em>すべて1点もの・1点 ¥300・BOOTH で販売</em></div>';
    shelf.forEach(function (it, i) {
      html += '<div class="cell s" data-st="shelf" data-tags="' + esc((it.tags || []).join(' ')) + '"><button type="button" class="card" data-i="' + i + '" aria-haspopup="dialog" aria-label="棚のアイコン ' + no(it) + '、' + it.price + '円。くわしく見る">' +
        '<div class="card-in"><span class="card-glow"></span><div class="ic"><img src="' + esc(it.src) + '" alt="" loading="lazy" decoding="async" width="80" height="80"></div>' +
        '<p class="s-no">' + no(it) + '</p><p class="s-meta"><b>¥' + it.price + '</b><span>' + esc((it.tags || []).join('・')) + '</span></p></div></button></div>';
    });
    grid.innerHTML = html;
    cells = [].slice.call(grid.children);
    // タグのボタン
    var tags = [];
    shelf.forEach(function (it) { (it.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });
    var chips = $('.chips');
    if (chips) chips.innerHTML = ['<button type="button" class="chip" data-tag="" aria-pressed="true">ぜんぶ</button>'].concat(tags.map(function (t) { return '<button type="button" class="chip" data-tag="' + esc(t) + '" aria-pressed="false">' + esc(t) + '</button>'; })).join('');
  }
  function match(el) {
    var st = el.getAttribute('data-st');
    if (state.mode !== 'all' && st !== state.mode) return false;
    if (state.tag && el.classList.contains('hd')) return st === 'shelf';
    if (state.tag) return st === 'shelf' && (' ' + el.getAttribute('data-tags') + ' ').indexOf(' ' + state.tag + ' ') >= 0;
    return true;
  }
  var busy = null;
  function apply(animate) {
    // 棚は最初 24 点だけ。のこりは「もっと見る」で足す
    var on = new Set(), n = 0, more = $('#more');
    cells.forEach(function (el) { if (!match(el)) return; if (el.classList.contains('s')) { n++; if (n > state.limit) return; } on.add(el); });
    if (more) more.hidden = n <= state.limit;
    var leaving = cells.filter(function (el) { return !el.hidden && !on.has(el); });
    var entering = cells.filter(function (el) { return el.hidden && on.has(el); });
    var staying = cells.filter(function (el) { return !el.hidden && on.has(el); });
    if (!animate || calm || !grid.animate) {
      leaving.forEach(function (el) { el.hidden = true; }); entering.forEach(function (el) { el.hidden = false; el.classList.remove('pre'); }); return;
    }
    var first = new Map();
    staying.forEach(function (el) { first.set(el, el.getBoundingClientRect()); });
    var token = busy = {};
    var outs = leaving.map(function (el) {
      return el.animate([{ opacity: 1, transform: 'none', filter: 'blur(0)' }, { opacity: 0, transform: 'scale(.92)', filter: 'blur(8px)' }], { duration: 240, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).finished.catch(function () {});
    });
    Promise.all(outs).then(function () {
      if (token !== busy) return;
      leaving.forEach(function (el) { el.hidden = true; el.getAnimations().forEach(function (a) { a.cancel(); }); });
      entering.forEach(function (el) { el.hidden = false; el.classList.remove('pre'); });
      staying.forEach(function (el) {
        var a = first.get(el), b = el.getBoundingClientRect();
        var dx = a.left - b.left, dy = a.top - b.top;
        if (Math.abs(dx) + Math.abs(dy) < 1) return;
        el.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 820, easing: 'cubic-bezier(.22,1,.36,1)' });
      });
      entering.forEach(function (el, i) {
        el.animate([{ opacity: 0, transform: 'translateY(18px) scale(.94)', filter: 'blur(10px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 900, delay: 60 + Math.min(i, 18) * 35, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' });
      });
    });
  }
  function setMode(m, animate) {
    state.mode = m; state.limit = 24;
    if (m === 'gallery') setTag('', false);
    [].forEach.call(d.querySelectorAll('.seg button'), function (b) { b.setAttribute('aria-selected', b.getAttribute('data-mode') === m ? 'true' : 'false'); });
    var ch = $('.chips'); if (ch) ch.classList.toggle('off', m === 'gallery');
    movePill(); apply(animate);
  }
  function setTag(t, animate) {
    state.tag = t; state.limit = 24;
    [].forEach.call(d.querySelectorAll('.chip'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tag') === t ? 'true' : 'false'); });
    if (animate !== false) apply(animate);
  }
  function movePill() {
    var on = $('.seg button[aria-selected="true"]'), pill = $('.seg-pill');
    if (!on || !pill) return;
    pill.style.width = on.offsetWidth + 'px';
    pill.style.transform = 'translateX(' + on.offsetLeft + 'px)';
  }
  d.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return;
    if (t.closest('#more')) { state.limit += 48; apply(true); return; }
    var seg = t.closest('.seg button'); if (seg) { setMode(seg.getAttribute('data-mode'), true); return; }
    var chip = t.closest('.chip'); if (chip) { setTag(chip.getAttribute('data-tag'), true); return; }
    var a = t.closest('a[href^="#"]');
    if (a) {
      var h = a.getAttribute('href');
      if (h === '#gallery' || h === '#shelf') { e.preventDefault(); setMode(h.slice(1), true); goTo($('#collection')); history.replaceState(null, '', h); return; }
      if (h === '#order') { e.preventDefault(); toast(a.getAttribute('data-soon') || '準備中です'); return; }
    }
    var card = t.closest('button.card'); if (card) { openDlg(+card.getAttribute('data-i'), card); return; }
    var soon = t.closest('[data-soon]'); if (soon) { e.preventDefault(); toast(soon.getAttribute('data-soon')); }
  });
  function goTo(el) { if (!el) return; var y = el.getBoundingClientRect().top + scrollY - 70; scrollTo({ top: y, behavior: calm ? 'auto' : 'smooth' }); }

  /* カードの傾き（マウスのときだけ） */
  if (fine && !calm) {
    d.addEventListener('pointermove', function (e) {
      var card = e.target.closest && e.target.closest('.card'); if (!card) return;
      var inn = card.querySelector('.card-in'), r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      inn.style.transition = 'transform .25s cubic-bezier(.22,1,.36,1), box-shadow .7s cubic-bezier(.22,1,.36,1)';
      inn.style.transform = 'translateY(-6px) rotateX(' + ((.5 - y) * 9).toFixed(2) + 'deg) rotateY(' + ((x - .5) * 11).toFixed(2) + 'deg)';
      inn.style.setProperty('--mx', (x * 100).toFixed(1) + '%'); inn.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    }, { passive: true });
    d.addEventListener('pointerout', function (e) {
      var card = e.target.closest && e.target.closest('.card'); if (!card || card.contains(e.relatedTarget)) return;
      var inn = card.querySelector('.card-in'); inn.style.transition = ''; inn.style.transform = '';
    }, { passive: true });
  }

  /* ================= くわしく見る（棚） ================= */
  var dlg = $('#dlg'), body = $('#dlg-body'), cur = 0, opener = null;
  function buyBtn(it) {
    var u = it.boothUrl || '';
    if (/^https:\/\/([a-z0-9-]+\.)?booth\.pm\//.test(u)) return '<a class="btn btn-ink" href="' + esc(u) + '" target="_blank" rel="noopener">BOOTH で見る<span class="ext" aria-hidden="true">↗</span><span class="vh">（新しいタブで開きます）</span></a>';
    return '<a class="btn btn-ink is-soon" href="#order" aria-disabled="true" data-soon="BOOTH での販売は準備中です">BOOTH で見る<span class="soon">準備中</span></a>';
  }
  function shelfVisible() { return cells.filter(function (el) { return !el.hidden && el.querySelector('button.card'); }).map(function (el) { return +el.querySelector('button.card').getAttribute('data-i'); }); }
  function fill(i) {
    var it = shelf[i]; if (!it) return;
    var ph = '';
    var names = ['カメラ', '天気', 'メモ', '時計', '地図', '写真', '', '音楽', '計算機', '設定', 'ブック', ''];
    for (var k = 0; k < 12; k++) ph += k === 6 ? '<span class="me" style="--src:url(\'' + it.src + '\')"><i></i>あなたのアプリ</span>' : '<span><i></i>' + names[k] + '</span>';
    var sizes = (innerWidth < 720 ? [[1024, 84], [180, 58], [60, 40], [29, 29]] : [[1024, 120], [180, 72], [60, 44], [29, 29]]).map(function (s) {
      return '<figure><div class="ic" style="--s:' + s[1] + 'px"><img src="' + it.src + '" alt="" width="' + s[1] + '" height="' + s[1] + '"></div><figcaption>' + s[0] + 'px</figcaption></figure>';
    }).join('');
    body.innerHTML = '<div class="m-top"><div class="m-stage"><div class="ic"><img src="' + it.src + '" alt="棚のアイコン ' + no(it) + '" width="240" height="240"></div></div>' +
      '<div><p class="label">SHELF — ICON ONLY</p><h3 class="m-no" id="dlg-h">' + no(it) + '</h3>' +
      '<ul class="m-tags">' + (it.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<p class="m-price"><b>¥' + it.price + '</b><span>税込・1点もの</span></p>' +
      '<div class="m-buy">' + buyBtn(it) + '</div>' +
      '<p class="m-desc">アプリやゲームのアイコン、プロフィール画像、サイトのロゴなどに使える1点ものです。購入は BOOTH で、買われたら棚から消えます。表示は透かし入りの縮小見本で、購入後に 1024 px の元画像を受け取れます。</p></div></div>' +
      '<div class="m-sub"><div class="m-box"><p class="label">ON YOUR HOME SCREEN</p><div class="phone" aria-label="ホーム画面に置いたときの見え方" role="img">' + ph + '</div></div>' +
      '<div class="m-box"><p class="label">SIZES</p><div class="sizes">' + sizes + '</div></div></div>';
    var vis = shelfVisible(), pos = vis.indexOf(i);
    $('#dlg-count').textContent = (pos + 1) + ' / ' + vis.length;
  }
  function openDlg(i, from) {
    if (!dlg || !dlg.showModal) return;
    opener = from; cur = i; fill(i);
    dlg.showModal(); root.classList.add('lock');
    requestAnimationFrame(function () { requestAnimationFrame(function () { dlg.classList.add('on'); }); });
  }
  function closeDlg() {
    if (!dlg.open) return;
    dlg.classList.remove('on'); root.classList.remove('lock');
    setTimeout(function () { dlg.close(); if (opener) opener.focus({ preventScroll: true }); }, calm ? 0 : 420);
  }
  function step(dir) {
    var vis = shelfVisible(); if (!vis.length) return;
    var pos = vis.indexOf(cur); cur = vis[(pos + dir + vis.length) % vis.length];
    fill(cur);
    if (!calm) { body.style.setProperty('--sx', (dir * 24) + 'px'); body.classList.remove('swap'); void body.offsetWidth; body.classList.add('swap'); }
  }
  if (dlg) {
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); closeDlg(); });
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg || e.target.closest('[data-close]')) closeDlg();
      var pn = e.target.closest('.dlg-pn'); if (pn) step(+pn.getAttribute('data-step'));
    });
    dlg.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
  }

  /* ================= FAQ：なめらかに開け閉め ================= */
  [].forEach.call(d.querySelectorAll('.qa details'), function (det) {
    var sum = det.querySelector('summary'), ans = det.querySelector('.ans');
    sum.addEventListener('click', function (e) {
      if (calm || !ans.animate) return;
      e.preventDefault();
      if (det.open) {
        var h = ans.offsetHeight;
        det.classList.add('closing');
        var a = ans.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 480, easing: 'cubic-bezier(.65,0,.35,1)' });
        a.onfinish = function () { det.open = false; det.classList.remove('closing'); };
      } else {
        det.open = true;
        var h2 = ans.offsetHeight;
        ans.animate([{ height: '0px', opacity: 0 }, { height: h2 + 'px', opacity: 1 }], { duration: 620, easing: 'cubic-bezier(.22,1,.36,1)' });
      }
    });
  });

  /* ================= ひとこと（準備中など） ================= */
  var tt = 0;
  function toast(msg) { var el = $('#toast'); if (!el) return; el.textContent = msg; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { el.classList.remove('on'); }, 2400); }

  /* ================= スクロールで現れる ================= */
  function reveal() {
    var groups = [].slice.call(d.querySelectorAll('.sec .rv'));
    var prev = null, n = 0;
    groups.forEach(function (el) { var p = el.closest('.sec'); n = p === prev ? n + 1 : 0; prev = p; el.style.setProperty('--d', (n * .09).toFixed(2) + 's'); });
    if (!('IntersectionObserver' in window) || calm) { groups.forEach(function (el) { el.classList.add('is-on'); }); return; }
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-on'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .12 });
    groups.forEach(function (el) { io.observe(el); });
    // グリッドのカードは、見えたものから時間差で
    var cio = new IntersectionObserver(function (ents) {
      var k = 0;
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target; el.style.setProperty('--d', (k++ * .05).toFixed(2) + 's');
        el.classList.add('pop'); requestAnimationFrame(function () { el.classList.remove('pre'); });
        setTimeout(function () { el.classList.remove('pop'); el.style.removeProperty('--d'); }, 2200);
        cio.unobserve(el);
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: .08 });
    cells.forEach(function (el) { el.classList.add('pre'); cio.observe(el); });
  }

  buildGrid();
  var h0 = location.hash;
  setMode(h0 === '#gallery' || h0 === '#shelf' ? h0.slice(1) : 'all', false);
  addEventListener('resize', movePill);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(movePill);
  reveal();

  /* ---- 入場：見出しは時間差で ---- */
  [].forEach.call(d.querySelectorAll('.hero .rv'), function (el, i) { el.style.setProperty('--d', (.1 + i * .12).toFixed(2) + 's'); });
  build();
  requestAnimationFrame(function () { requestAnimationFrame(function () { d.body.classList.add('is-in'); }); });
})();
