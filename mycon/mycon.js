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

  /* ---- 入場：見出しは時間差で ---- */
  [].forEach.call(d.querySelectorAll('.hero .rv'), function (el, i) { el.style.setProperty('--d', (.1 + i * .12).toFixed(2) + 's'); });
  build();
  requestAnimationFrame(function () { requestAnimationFrame(function () { d.body.classList.add('is-in'); }); });
})();
