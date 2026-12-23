/* マンガブース：本棚と「続きから」。しおりは localStorage（mg-pos-<id> = 読んだページ、mg-done-<id> = 読了） */
(function () {
  'use strict';
  var W = (window.MANGA || []).filter(function (w) { return !w.hidden; });
  var shelf = document.getElementById('mg-shelf'), cnt = document.getElementById('mg-count'), cont = document.getElementById('mg-cont');
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function url(w, p) { return '/manga/read/?id=' + encodeURIComponent(w.id) + (p ? '&p=' + (p + 1) : ''); }
  /* 本をひらく：表紙が画面のまん中まで出てきて、3D でぱたんとひらいてから、リーダーへ。
     日本のマンガ（右から左）は右側がとじ目なので、表紙は右を軸にひらく */
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function openBook(e, a, w) {
    if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    e.preventDefault(); if (document.querySelector('.mg-open')) return;
    var im = a.querySelector('.mg-cover img'), r = im.getBoundingClientRect(), rtl = w.dir !== 'ltr';
    var ov = el('div', 'mg-open' + (rtl ? ' rtl' : '')), bk = el('div', 'mg-book'), pg = el('div', 'mg-pg'), cv = el('div', 'mg-cv');
    var first = el('img'); first.src = w.pages[1] || w.pages[0]; first.alt = ''; pg.appendChild(first);
    var front = el('img'); front.src = im.src; front.alt = ''; cv.appendChild(front); cv.appendChild(el('span', 'mg-cv-back'));
    bk.appendChild(pg); bk.appendChild(cv); ov.appendChild(bk); document.body.appendChild(ov);
    var H = Math.min(innerHeight * .72, 560), W = H * r.width / r.height;
    bk.style.cssText = 'left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;height:' + r.height + 'px';
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      ov.classList.add('in');
      bk.style.cssText = 'left:' + (innerWidth - W) / 2 + 'px;top:' + (innerHeight - H) / 2 + 'px;width:' + W + 'px;height:' + H + 'px';
      setTimeout(function () { ov.classList.add('flip'); }, 380);
      setTimeout(function () { location.href = a.href; }, 1050);
    }); });
  }
  addEventListener('pageshow', function (e) { if (e.persisted) { var o = document.querySelector('.mg-open'); if (o) o.parentNode.removeChild(o); } });
  /* コミケ出展のお知らせ：期限を過ぎたら隠す。1行に収めたい行（data-fit）は、はみ出すときだけ文字を小さくする */
  var EV = window.MANGA_EVENT, now = Date.now();
  if (EV && !(Date.parse(EV.until) > now)) EV = null;
  var evBox = document.getElementById('mg-event');
  if (evBox && !(Date.parse(evBox.getAttribute('data-until')) > now)) evBox.hidden = true;
  function fit() {
    if (!evBox || evBox.hidden) return;
    [].forEach.call(evBox.querySelectorAll('[data-fit]'), function (e) {
      e.style.fontSize = '';
      var f = parseFloat(getComputedStyle(e).fontSize), n = 0;
      while (e.scrollWidth > e.clientWidth + 1 && f > 10 && n++ < 40) { f -= .5; e.style.fontSize = f + 'px'; }
    });
  }
  fit(); addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  if (cnt) cnt.textContent = W.length + ' 作品';
  var last = null;
  W.forEach(function (w, i) {
    var pos = parseInt(get('mg-pos-' + w.id), 10), done = get('mg-done-' + w.id) === '1', n = w.pages.length;
    var a = el('a', 'mg-card'); a.href = url(w, pos > 0 && !done ? pos : 0); a.style.animationDelay = Math.min(i, 8) * .06 + 's';
    var cv = el('span', 'mg-cover'); cv.style.setProperty('--ar', (w.w || 840) + ' / ' + (w.h || 1188));
    var im = el('img'); im.src = w.cover || w.pages[0]; im.alt = w.title + 'の表紙'; im.loading = 'lazy'; im.decoding = 'async'; cv.appendChild(im);
    if (done) cv.appendChild(el('span', 'mg-badge done', 'READ!'));
    else if (pos > 0) { cv.appendChild(el('span', 'mg-badge', 'p.' + (pos + 1))); var bar = el('span', 'mg-bar'), f = el('i'); f.style.width = Math.round((pos + 1) / n * 100) + '%'; bar.appendChild(f); cv.appendChild(bar); }
    else if (w.date && Date.now() - Date.parse(w.date) < 14 * 864e5) cv.appendChild(el('span', 'mg-badge', 'NEW'));
    a.appendChild(cv);
    var inf = el('span', 'mg-info'); inf.appendChild(el('b', null, w.title)); inf.appendChild(el('small', null, (w.author || 'GiveTex') + '　・　' + n + ' ページ' + (w.dir === 'ltr' ? '　・　左→右' : '')));
    if (w.tags && w.tags.length) { var tg = el('span', 'mg-tags'); w.tags.forEach(function (t) { tg.appendChild(el('span', null, t)); }); inf.appendChild(tg); }
    if (EV && EV.ids.indexOf(w.id) >= 0) inf.appendChild(el('span', 'mg-ev-tag', EV.tag));
    if (w.desc) inf.appendChild(el('span', 'mg-desc', w.desc));
    a.appendChild(inf); shelf.appendChild(a);
    a.addEventListener('click', function (e) { openBook(e, a, w); });
    var at = parseInt(get('mg-at-' + w.id), 10) || 0;
    if (pos > 0 && !done && (!last || at > last.at)) last = { w: w, pos: pos, at: at };
  });
  if (!W.length) shelf.appendChild(el('p', 'mg-note', '最初の作品を準備中です。'));
  if (last && cont) {
    var a = el('a', 'mg-cont'); a.href = url(last.w, last.pos);
    var im = el('img'); im.src = last.w.cover || last.w.pages[0]; im.alt = ''; a.appendChild(im);
    var t = el('span', 't'); t.appendChild(el('small', null, 'CONTINUE')); t.appendChild(el('b', null, last.w.title)); t.appendChild(el('span', null, (last.pos + 1) + ' / ' + last.w.pages.length + ' ページまで読みました')); a.appendChild(t);
    a.appendChild(el('span', 'go', '続きから読む'));
    cont.appendChild(a); cont.hidden = false;
  }
})();
