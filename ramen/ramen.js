/* 食ブース（もとラーメンブース）— 食べたものを食券に。スクロールで麺がのびる */
(function () {
  'use strict';
  var P = ((window.FOOD || window.RAMEN || {}).posts || []).slice().sort(function (a, b) { return String(b.date || '').localeCompare(String(a.date || '')) || (b.no || 0) - (a.no || 0); });
  function $(s) { return document.querySelector(s); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 食券 ---------- */
  var box = $('#tickets');
  /* しぼりこみ：上の段は「なに」（ラーメン・定食…）、ラーメンなどを選ぶと下の段に「味」（しょうゆ・みそ…） */
  function kindOf(p) { return p.kind || 'ラーメン'; }
  var kSel = 'ぜんぶ', tSel = '';
  function paint() {
    Array.prototype.forEach.call(box.querySelectorAll('.ticket'), function (t) {
      t.hidden = (kSel !== 'ぜんぶ' && t.getAttribute('data-kind') !== kSel) || (tSel && t.getAttribute('data-tag') !== tSel);
    });
  }
  if (P.length) {
    var kinds = []; P.forEach(function (p) { if (kinds.indexOf(kindOf(p)) < 0) kinds.push(kindOf(p)); });
    var bar = el('div', 'rm-filter'); bar.setAttribute('role', 'group'); bar.setAttribute('aria-label', '食べたものでしぼりこむ');
    bar.appendChild(el('p', 'rm-count', 'これまでに ' + P.length + ' 品'));
    var row1 = el('div', 'rm-row'), row2 = el('div', 'rm-row rm-sub'); row2.hidden = true; bar.appendChild(row1); bar.appendChild(row2);
    function press(row, b) { Array.prototype.forEach.call(row.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }
    function subRow(k) {
      row2.innerHTML = ''; tSel = '';
      var tags = []; P.forEach(function (p) { if (kindOf(p) === k && p.tag && p.tag !== k && tags.indexOf(p.tag) < 0) tags.push(p.tag); });
      row2.hidden = tags.length < 2; if (row2.hidden) return;
      ['ぜんぶの味'].concat(tags).forEach(function (tg, i) { var b = el('button', null, tg); b.type = 'button'; b.setAttribute('aria-pressed', i ? 'false' : 'true');
        b.addEventListener('click', function () { press(row2, b); tSel = i ? tg : ''; paint(); }); row2.appendChild(b); });
    }
    ['ぜんぶ'].concat(kinds).forEach(function (k, i) { var b = el('button', null, k); b.type = 'button'; b.setAttribute('aria-pressed', i ? 'false' : 'true');
      b.addEventListener('click', function () { press(row1, b); kSel = k; if (i) subRow(k); else { row2.hidden = true; tSel = ''; } paint(); }); row1.appendChild(b); });
    var mainEl = box.parentNode; mainEl.parentNode.insertBefore(bar, mainEl); // main の外に置く（箸や麺より手前に出すため）
  }
  /* 半券：食券の下の「きりとり線」から下を、タップ（クリック）でちぎれる。もう一度押すと、新しい半券が出てくる */
  var AC = null;
  function rip() { // 紙をやぶく音（雑音を短く。サイトの音の設定 gt-click が ON のときだけ）
    try { if (localStorage.getItem('gt-click') !== 'on') return; } catch (e) { return; }
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var n = AC.sampleRate * .22, b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
      for (var k = 0; k < n; k++) d[k] = (Math.random() * 2 - 1) * Math.pow(1 - k / n, 1.6) * (Math.random() < .3 ? 1 : .4);
      var src = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); src.buffer = b; f.type = 'bandpass'; f.frequency.value = 2600; f.Q.value = .7; g.gain.value = .5;
      src.connect(f); f.connect(g); g.connect(AC.destination); src.start();
    } catch (e) {}
  }
  function stub(t, no) {
    var sb = el('button', 'rm-stub'); sb.type = 'button'; sb.setAttribute('aria-label', '半券をちぎる');
    sb.appendChild(el('span', 'cut', '✂ きりとり線')); sb.appendChild(el('b', null, '半券')); sb.appendChild(el('span', 'no', 'No.' + no));
    sb.addEventListener('click', function () {
      if (t.classList.contains('torn')) { t.classList.remove('torn'); var dn = t.querySelector('.rm-done'); if (dn) t.removeChild(dn); sb.setAttribute('aria-label', '半券をちぎる'); return; }
      var r = sb.getBoundingClientRect(), fly = sb.cloneNode(true); fly.className = 'rm-stub rm-fly'; fly.removeAttribute('aria-label'); fly.setAttribute('aria-hidden', 'true');
      fly.style.left = r.left + 'px'; fly.style.top = r.top + 'px'; fly.style.width = r.width + 'px'; fly.style.setProperty('--rot', (Math.random() < .5 ? -1 : 1) * (14 + Math.random() * 16) + 'deg');
      document.body.appendChild(fly); t.classList.add('torn'); t.appendChild(el('span', 'rm-done', '受付済')); sb.setAttribute('aria-label', '新しい半券を出す'); rip(); if (navigator.vibrate) try { navigator.vibrate(12); } catch (e) {}
      setTimeout(function () { if (fly.parentNode) fly.parentNode.removeChild(fly); }, 1100);
      try { if (window.gtag) gtag('event', 'ramen_stub'); } catch (e) {}
    });
    t.appendChild(sb);
  }
  if (!P.length) {
    var t = el('article', 'ticket empty'); var h = el('div', 'head'); h.appendChild(el('b', null, '食券')); h.appendChild(el('span', null, 'No.0000')); t.appendChild(h);
    t.appendChild(el('h3', null, 'まだひと品も記録していません')); t.appendChild(el('p', null, '食べたものを、ここに食券として並べていきます。\nスクロールして、麺だけでもすすっていってください。'));
    box.appendChild(t);
  } else P.forEach(function (p, i) {
    var t = el('article', 'ticket'); t.setAttribute('data-tag', p.tag || ''); t.setAttribute('data-kind', kindOf(p)); var h = el('div', 'head'); h.appendChild(el('b', null, '食券 No.' + String(P.length - i).padStart(4, '0')));
    var lab = kindOf(p) + (p.tag && p.tag !== kindOf(p) ? '・' + p.tag : ''); h.appendChild(el('span', null, (p.date ? String(p.date).replace(/-/g, '.') + '　' : '') + lab + (p.area ? '　' + p.area : ''))); t.appendChild(h);
    t.appendChild(el('h3', null, p.title || p.shop || '')); var sub = [p.shop ? 'お店：' + p.shop : '', p.menu].filter(Boolean).join('　'); if (sub) t.appendChild(el('p', 'menu', sub));
    if (p.img) { var im = el('img'); im.src = p.img; im.alt = (p.title || p.menu || p.shop || '') + 'の写真'; im.decoding = 'async'; im.loading = 'lazy'; t.appendChild(im); }
    if (p.text) t.appendChild(el('p', null, p.text));
    var mp = window.GTPlace && GTPlace.chip(p, { query: p.shop ? p.shop + (p.area ? ' ' + p.area : '') : '', label: p.shop ? p.shop + (p.area ? '（' + p.area + '）' : '') : '' }); if (mp) { var mw = el('p', 'place'); mw.appendChild(mp); t.appendChild(mw); }
    if (p.score) { // ラーメンは 麺・スープ・具。ほかは見出しを自由に（{ "味": 5, "量": 4 } など）
      var sc = el('div', 'score'), NAME = { men: '麺', soup: 'スープ', gu: '具' };
      Object.keys(p.score).forEach(function (k) {
        var v = +p.score[k], nm = NAME[k] || k; if (!(v >= 1)) return; sc.appendChild(el('span', null, nm)); var d = el('span'); d.setAttribute('aria-label', nm + ' ' + v + '/5');
        for (var j = 1; j <= 5; j++) d.appendChild(el('i', j <= v ? 'on' : '')); sc.appendChild(d);
      });
      t.appendChild(sc);
    }
    if (p.url) { var a = el('a', null, 'お店のページ ↗'); a.href = p.url; a.target = '_blank'; a.rel = 'noopener'; t.appendChild(a); }
    stub(t, String(P.length - i).padStart(4, '0'));
    box.appendChild(t);
  });

  /* 広い画面は左右2列（左に奇数番、右に偶数番。それぞれ上につめて、すきまを作らない） */
  (function () {
    var mq = window.matchMedia && matchMedia('(min-width: 900px)'); if (!mq || !P.length) return;
    var all = Array.prototype.slice.call(box.querySelectorAll('.ticket')), cols = null;
    function lay() {
      if (mq.matches && !cols) {
        cols = [el('div', 'rm-col'), el('div', 'rm-col')];
        all.forEach(function (t, i) { cols[i % 2].appendChild(t); }); box.appendChild(cols[0]); box.appendChild(cols[1]); box.classList.add('two');
      } else if (!mq.matches && cols) {
        all.forEach(function (t) { box.appendChild(t); }); cols.forEach(function (c) { c.remove(); }); cols = null; box.classList.remove('two');
      }
    }
    lay(); if (mq.addEventListener) mq.addEventListener('change', function () { lay(); if (typeof build === 'function') setTimeout(build, 50); });
  })();

  /* ---------- 麺 ---------- */
  var NS = 'http://www.w3.org/2000/svg';
  var svg = $('.noodles'), chop = $('.chopsticks'), meterB = $('.meter b'), bowl = $('.bowl');
  var strands = [], startY = 0, endY = 0, mid = null;
  var DEFS = [{ off: -16, amp: 34, per: 170, ph: 0, w: 11 }, { off: 0, amp: 46, per: 210, ph: 1.7, w: 12 }, { off: 16, amp: 30, per: 150, ph: 3.1, w: 11 }];
  function build() {
    svg.style.height = '0px'; svg.setAttribute('height', '0'); // 前の麺の高さがページを長いままにしないよう、いったん0にしてから測る
    var docH = document.documentElement.scrollHeight, W = document.documentElement.clientWidth;
    var br = bowl.getBoundingClientRect(); startY = br.top + scrollY + br.height * 0.42; var cx = br.left + br.width / 2;
    endY = docH - 30;
    svg.setAttribute('width', W); svg.setAttribute('height', docH); svg.setAttribute('viewBox', '0 0 ' + W + ' ' + docH); svg.style.height = docH + 'px';
    svg.innerHTML = ''; strands = [];
    DEFS.forEach(function (d, k) {
      var pts = [], cum = [0], y = startY, x0 = cx + d.off, amp = Math.min(d.amp, W * 0.12);
      for (; y <= endY; y += 4) { var ramp = Math.min(1, (y - startY) / 140); pts.push([x0 + Math.sin((y - startY) / d.per * Math.PI * 2 + d.ph) * amp * ramp, y]); }
      for (var i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
      var dstr = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
      var under = document.createElementNS(NS, 'path'); under.setAttribute('d', dstr); under.setAttribute('stroke', '#c99428'); under.setAttribute('stroke-width', d.w + 4);
      var top = document.createElementNS(NS, 'path'); top.setAttribute('d', dstr); top.setAttribute('stroke', k === 1 ? '#f6d77a' : '#f1cb63'); top.setAttribute('stroke-width', d.w);
      var hl = document.createElementNS(NS, 'path'); hl.setAttribute('d', dstr); hl.setAttribute('stroke', 'rgba(255,255,255,.55)'); hl.setAttribute('stroke-width', 2.5); hl.setAttribute('transform', 'translate(-2,-1)');
      [under, top, hl].forEach(function (p) { p.style.strokeDasharray = cum[cum.length - 1] + ' ' + (cum[cum.length - 1] + 10); svg.appendChild(p); });
      var s = { pts: pts, cum: cum, total: cum[cum.length - 1], paths: [under, top, hl] }; strands.push(s); if (k === 1) mid = s;
    });
    update();
  }
  function lenAtY(s, y) { var i = Math.max(0, Math.min(s.pts.length - 1, Math.round((y - startY) / 4))); return { len: s.cum[i], pt: s.pts[i] }; }
  var maxLen = 0, finished = false;
  function update() {
    if (!mid) return;
    var atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 6;
    var target = (calm || atBottom) ? endY : Math.min(endY, scrollY + innerHeight * 0.72);
    strands.forEach(function (s) { var r = lenAtY(s, target); s.paths.forEach(function (p) { p.style.strokeDashoffset = (s.total - r.len); }); });
    var r = lenAtY(mid, target);
    chop.style.left = r.pt[0] + 'px'; chop.style.top = r.pt[1] + 'px';
    var m = (r.len * 3) / 1000; maxLen = Math.max(maxLen, m);   // 1px = 3mm くらいの見立て
    meterB.textContent = m.toFixed(2) + 'm';
    if (!finished && atBottom) { finished = true; $('.done').classList.add('show'); try { if (window.gtag) window.gtag('event', 'ramen_kanshoku'); } catch (e) {} }
  }
  var raf = 0;
  window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; update(); }); }, { passive: true });
  var rt = 0; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 150); });
  window.addEventListener('load', build);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
  build();
  $('.done button').addEventListener('click', function () {
    var b = this; b.textContent = '替え玉 入りまーす！';
    setTimeout(function () { window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' }); b.textContent = '替え玉する'; finished = false; $('.done').classList.remove('show'); }, 600);
  });
})();
