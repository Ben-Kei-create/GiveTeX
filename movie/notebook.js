/* 映画ブース「マイノート」
   C-Log の観た／観たい／評価／感想を、ログインなしでこのブラウザに残す。
   保存：localStorage clog-notebook。バックアップは JSON の書き出し／読みこみ。
   既存の mv-best・clog-keys・管理人の鑑賞記録（/api/watched）はそのまま。 */
(function () {
  'use strict';
  var KEY = 'clog-notebook';
  var MAX_NOTE = 2000;
  var root = document.getElementById('notebook');
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ga(n, p) { try { if (window.gtag) gtag('event', n, p || {}); } catch (e) {} }
  function C() { return window.CLog || null; }
  function yearOf(m) { return String((m && (m.year || m.y || (m.date || '').slice(0, 4))) || '').slice(0, 4); }
  function posterOf(m) { return (m && (m.poster || m.p)) || ''; }
  function titleOf(m) { return String((m && (m.title || m.t)) || '').slice(0, 120); }
  function idOf(v) { var n = parseInt(v, 10); return n > 0 && n < 1e9 ? n : 0; }
  function now() { return Date.now(); }
  function toast(t) { if (window.GTUI && GTUI.toast) GTUI.toast(t); else live(t); }
  function live(t) { var n = $('#nb-live'); if (n) n.textContent = t; }

  function empty() { return { v: 1, movies: {} }; }
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && raw.movies && typeof raw.movies === 'object') return { v: 1, movies: raw.movies };
    } catch (e) {}
    return empty();
  }
  var S = load();
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast('保存できませんでした。ブラウザの保存容量を確かめてください。'); }
    paintAll();
  }
  function rec(id) { return S.movies[String(id)] || null; }
  function ensure(m) {
    var id = idOf(m && (m.id || m.i)); if (!id) return null;
    var k = String(id), cur = S.movies[k] || { id: id, title: '', poster: '', date: '', year: '', watched: false, watchlist: false, liked: false, rating: 0, note: '', watchedAt: 0, watchlistAt: 0, noteAt: 0, updatedAt: 0 };
    cur.title = titleOf(m) || cur.title;
    cur.poster = posterOf(m) || cur.poster;
    cur.date = String(m.date || cur.date || '').slice(0, 10);
    cur.year = yearOf(m) || cur.year;
    S.movies[k] = cur;
    return cur;
  }
  function prune(cur) {
    if (!cur) return;
    if (!cur.watched && !cur.watchlist && !cur.liked && !cur.rating && !cur.note) delete S.movies[String(cur.id)];
  }
  function touch(cur) { cur.updatedAt = now(); }

  function snapshot(m) {
    return { id: idOf(m.id || m.i), title: titleOf(m), poster: posterOf(m), date: m.date || '', year: yearOf(m), score: m.score || m.s || null };
  }

  function toggle(m, field) {
    var cur = ensure(m); if (!cur) return;
    cur[field] = !cur[field];
    if (field === 'watched') {
      cur.watchedAt = cur.watched ? now() : 0;
      if (cur.watched) cur.watchlist = false;
    }
    if (field === 'watchlist') cur.watchlistAt = cur.watchlist ? now() : 0;
    touch(cur); prune(cur); save();
    ga('clog_note_' + field, { id: cur.id, on: !!cur[field] });
    live((cur.title || 'この映画') + 'を' + (field === 'watched' ? (cur.watched ? '観たにしました' : '観たを外しました') : field === 'watchlist' ? (cur.watchlist ? '観たいに入れました' : '観たいから外しました') : (cur.liked ? '好きにしました' : '好きを外しました')));
  }
  function setRating(m, n) {
    var cur = ensure(m); if (!cur) return;
    cur.rating = Math.max(0, Math.min(5, n | 0)); touch(cur); prune(cur); save();
    ga('clog_note_rate', { id: cur.id, r: cur.rating });
  }
  function setNote(m, text) {
    var cur = ensure(m); if (!cur) return;
    cur.note = String(text || '').slice(0, MAX_NOTE); cur.noteAt = cur.note ? now() : 0; touch(cur); prune(cur); save();
    ga('clog_note_write', { id: cur.id });
  }

  function wrapCard(card, m) {
    if (!card || !m) return card;
    if (card.parentNode && card.parentNode.classList && card.parentNode.classList.contains('mc-wrap')) return card.parentNode;
    var wrap = el('div', 'mc-wrap');
    var id = idOf(m.id); if (id) card.setAttribute('data-mid', String(id));
    if (card.parentNode) card.parentNode.insertBefore(wrap, card);
    wrap.appendChild(card);
    wrap.appendChild(quick(m));
    return wrap;
  }
  function quick(m) {
    var box = el('div', 'nb-quick');
    [['watched', '観た'], ['watchlist', '観たい']].forEach(function (pair) {
      var b = el('button', null, pair[1]); b.type = 'button';
      b.setAttribute('aria-pressed', rec(m.id) && rec(m.id)[pair[0]] ? 'true' : 'false');
      b.setAttribute('aria-label', titleOf(m) + 'を' + pair[1]);
      b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); toggle(snapshot(m), pair[0]); });
      box.appendChild(b);
    });
    return box;
  }
  function paintQuick() {
    $$('.mc-wrap').forEach(function (wrap) {
      var card = wrap.querySelector('.mc'); if (!card) return;
      var id = idOf(card.getAttribute('data-mid')); var r = rec(id); var q = wrap.querySelector('.nb-quick'); if (!q) return;
      var btns = q.querySelectorAll('button');
      if (btns[0]) btns[0].setAttribute('aria-pressed', r && r.watched ? 'true' : 'false');
      if (btns[1]) btns[1].setAttribute('aria-pressed', r && r.watchlist ? 'true' : 'false');
    });
  }

  function paintDetail(box, m) {
    if (!box || !m) return;
    var old = box.querySelector('.nb-detail'); if (old) old.remove();
    var cur = rec(m.id) || { watched: false, watchlist: false, liked: false, rating: 0, note: '' };
    var d = el('div', 'nb-detail');
    d.appendChild(el('p', 'nb-meta', 'このノートはこのブラウザだけに残ります。ログインはいりません。'));
    var acts = el('div', 'nb-acts');
    [['watched', '観た'], ['watchlist', '観たい'], ['liked', '好き']].forEach(function (pair) {
      var b = el('button', null, pair[1]); b.type = 'button';
      b.setAttribute('aria-pressed', cur[pair[0]] ? 'true' : 'false');
      b.addEventListener('click', function () { toggle(snapshot(m), pair[0]); paintDetail(box, m); });
      acts.appendChild(b);
    });
    d.appendChild(acts);
    var rate = el('div', 'nb-rate'); rate.setAttribute('role', 'radiogroup'); rate.setAttribute('aria-label', '自分の評価');
    for (var i = 0; i <= 5; i++) (function (n) {
      var b = el('button', n && n <= cur.rating ? 'on' : '', n ? '★' : 'なし'); b.type = 'button';
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', n === cur.rating ? 'true' : 'false');
      b.setAttribute('aria-label', n ? '★' + n : '評価なし');
      b.addEventListener('click', function () { setRating(snapshot(m), n); paintDetail(box, m); });
      rate.appendChild(b);
    })(i);
    d.appendChild(rate);
    var ta = el('textarea'); ta.maxLength = MAX_NOTE; ta.rows = 4; ta.placeholder = '観たあとの感想を、自分用に残せます。'; ta.value = cur.note || '';
    ta.setAttribute('aria-label', '自分の感想');
    d.appendChild(ta);
    var saveBtn = el('button', 'nb-save', '感想をノートに残す'); saveBtn.type = 'button';
    saveBtn.addEventListener('click', function () { setNote(snapshot(m), ta.value); toast('マイノートに残しました'); paintDetail(box, m); });
    d.appendChild(saveBtn);
    box.appendChild(d);
  }

  var filt = 'all', sort = 'recent', qv = '';
  function items() {
    return Object.keys(S.movies).map(function (k) { return S.movies[k]; }).filter(function (m) {
      if (filt === 'watched' && !m.watched) return false;
      if (filt === 'watchlist' && !m.watchlist) return false;
      if (filt === 'liked' && !m.liked) return false;
      if (filt === 'rated' && !m.rating) return false;
      if (filt === 'noted' && !m.note) return false;
      if (qv && String(m.title || '').toLowerCase().indexOf(qv) < 0) return false;
      return true;
    }).sort(function (a, b) {
      if (sort === 'rating') return (b.rating || 0) - (a.rating || 0) || (b.updatedAt || 0) - (a.updatedAt || 0);
      if (sort === 'year') return String(b.year || '').localeCompare(String(a.year || '')) || String(a.title).localeCompare(String(b.title), 'ja');
      if (sort === 'title') return String(a.title).localeCompare(String(b.title), 'ja');
      return (b.updatedAt || 0) - (a.updatedAt || 0);
    });
  }
  function stats() {
    var all = Object.keys(S.movies).map(function (k) { return S.movies[k]; });
    var watched = all.filter(function (m) { return m.watched; });
    var rated = all.filter(function (m) { return m.rating; });
    var avg = rated.length ? (rated.reduce(function (s, m) { return s + m.rating; }, 0) / rated.length) : 0;
    var dist = [0, 0, 0, 0, 0, 0]; rated.forEach(function (m) { dist[m.rating]++; });
    var years = {};
    watched.forEach(function (m) {
      var y = m.watchedAt ? new Date(m.watchedAt).getFullYear() : (m.year || '不明');
      years[y] = (years[y] || 0) + 1;
    });
    return { watched: watched.length, watchlist: all.filter(function (m) { return m.watchlist; }).length, liked: all.filter(function (m) { return m.liked; }).length, notes: all.filter(function (m) { return m.note; }).length, avg: avg, dist: dist, years: years, rated: rated.length };
  }

  function render() {
    if (!root) return;
    var st = stats();
    $('#nb-n-w').textContent = String(st.watched);
    $('#nb-n-l').textContent = String(st.watchlist);
    $('#nb-n-k').textContent = String(st.liked);
    $('#nb-n-a').textContent = st.rated ? st.avg.toFixed(1) : '—';
    var bars = $('#nb-bars'); bars.textContent = '';
    var max = Math.max.apply(null, st.dist.slice(1).concat([1]));
    for (var i = 5; i >= 1; i--) {
      var row = el('div', 'nb-bar');
      row.appendChild(el('span', null, '★' + i));
      var track = el('i'); var fill = el('b'); fill.style.width = Math.round(st.dist[i] / max * 100) + '%'; track.appendChild(fill); row.appendChild(track);
      row.appendChild(el('span', null, String(st.dist[i])));
      bars.appendChild(row);
    }
    var ys = $('#nb-years'); ys.textContent = '';
    var yk = Object.keys(st.years).sort().reverse();
    if (!yk.length) ys.appendChild(el('span', null, 'まだ年ごとの記録はありません'));
    yk.forEach(function (y) { ys.appendChild(el('span', null, y + '年　' + st.years[y] + '本')); });

    var list = $('#nb-list'); list.textContent = '';
    var show = items();
    if (!show.length) {
      var e = el('div', 'nb-empty');
      e.appendChild(el('b', null, Object.keys(S.movies).length ? '条件に合う映画がありません' : 'まだノートは空です'));
      e.appendChild(el('span', null, Object.keys(S.movies).length ? 'しぼりこみや検索を変えてみてください。' : '話題の映画や検索から「観た」「観たい」を押すと、ここに並びます。'));
      list.appendChild(e); return;
    }
    show.forEach(function (m) {
      var art = el('article', 'nb-item');
      if (C()) art.appendChild(C().poster(m.title, m.poster, m.year)); else art.appendChild(el('div', 'poster', m.title));
      var tx = el('div');
      var h = el('h3'); var open = el('button', null, m.title || '（題名なし）'); open.type = 'button';
      open.addEventListener('click', function () { if (C()) C().openMovie({ id: m.id, title: m.title, poster: m.poster, date: m.date || m.year }); });
      h.appendChild(open); tx.appendChild(h);
      tx.appendChild(el('p', 'nb-meta', [m.year, m.rating ? '自分 ★' + m.rating : '', m.watchedAt ? new Date(m.watchedAt).toISOString().slice(0, 10).replace(/-/g, '.') + ' に観た' : ''].filter(Boolean).join('　')));
      var tags = el('div', 'nb-tags');
      if (m.watched) tags.appendChild(el('span', 'on-w', '観た'));
      if (m.watchlist) tags.appendChild(el('span', null, '観たい'));
      if (m.liked) tags.appendChild(el('span', null, '好き'));
      tx.appendChild(tags);
      if (m.note) tx.appendChild(el('p', null, m.note));
      var acts = el('div', 'nb-item-acts');
      [['watched', m.watched ? '観たを外す' : '観た'], ['watchlist', m.watchlist ? '観たいを外す' : '観たい']].forEach(function (pair) {
        var b = el('button', null, pair[1]); b.type = 'button';
        b.addEventListener('click', function () { toggle(m, pair[0]); });
        acts.appendChild(b);
      });
      var del = el('button', null, 'ノートから消す'); del.type = 'button';
      del.addEventListener('click', function () { if (!confirm('「' + m.title + '」をマイノートから消しますか？')) return; delete S.movies[String(m.id)]; save(); });
      acts.appendChild(del); tx.appendChild(acts); art.appendChild(tx); list.appendChild(art);
    });
  }

  function paintAll() { paintQuick(); render(); }

  function exportJSON() {
    var blob = new Blob([JSON.stringify({ app: 'GiveTeX-CLog-notebook', exportedAt: new Date().toISOString(), data: S }, null, 2)], { type: 'application/json' });
    var a = el('a'); a.href = URL.createObjectURL(blob); a.download = 'clog-notebook-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '.json';
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
    toast('マイノートを書き出しました'); ga('clog_note_export');
  }
  function importJSON(file) {
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var raw = JSON.parse(String(reader.result || ''));
        var movies = (raw && raw.data && raw.data.movies) || (raw && raw.movies) || null;
        if (!movies || typeof movies !== 'object') throw new Error('bad');
        if (!confirm('いまのマイノートに、読みこんだ記録を重ねますか？')) return;
        Object.keys(movies).forEach(function (k) {
          var m = movies[k]; if (!m || !idOf(m.id || k)) return;
          var id = idOf(m.id || k); var cur = ensure({ id: id, title: m.title, poster: m.poster, date: m.date, year: m.year });
          cur.watched = !!m.watched; cur.watchlist = !!m.watchlist; cur.liked = !!m.liked;
          cur.rating = Math.max(0, Math.min(5, parseInt(m.rating, 10) || 0));
          cur.note = String(m.note || '').slice(0, MAX_NOTE);
          cur.watchedAt = +m.watchedAt || cur.watchedAt; cur.watchlistAt = +m.watchlistAt || cur.watchlistAt;
          cur.noteAt = +m.noteAt || cur.noteAt; cur.updatedAt = +m.updatedAt || now();
        });
        save(); toast('マイノートを読みこみました'); ga('clog_note_import');
      } catch (e) { toast('このファイルはマイノートとして読めませんでした'); }
    };
    reader.readAsText(file);
  }

  function bind() {
    if (!root) return;
    $$('.nb-filters button', root).forEach(function (b) {
      b.addEventListener('click', function () {
        filt = b.getAttribute('data-f');
        $$('.nb-filters button', root).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        render();
      });
    });
    var q = $('#nb-q'); if (q) q.addEventListener('input', function () { qv = q.value.trim().toLowerCase(); render(); });
    var so = $('#nb-sort'); if (so) so.addEventListener('change', function () { sort = so.value; render(); });
    var ex = $('#nb-export'); if (ex) ex.addEventListener('click', exportJSON);
    var im = $('#nb-import'); if (im) im.addEventListener('change', function () { importJSON(im.files && im.files[0]); im.value = ''; });
    render();
  }

  function decorateExisting() {
    $$('.mc[data-mid]').forEach(function (card) {
      if (card.closest('.mc-wrap')) return;
      wrapCard(card, { id: card.getAttribute('data-mid'), title: (card.querySelector('.mc-tx b') || {}).textContent || '', poster: '', date: '' });
    });
    paintQuick();
  }

  window.CLogNote = {
    wrapCard: wrapCard,
    paintDetail: paintDetail,
    decorateExisting: decorateExisting,
    refresh: function () { decorateExisting(); render(); },
    toggle: toggle,
    rec: rec,
    key: KEY
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind); else bind();
})();
