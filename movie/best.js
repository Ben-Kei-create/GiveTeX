/* 映画ブース「とっておきの20本」：〇〇な時に観たい映画を20本えらんで、画像・PDF に保存
   - 登録なし。中身はこのブラウザ（localStorage mv-best）と、URL の #best=… の両方に入る（リンクを送れば、同じリストが見られる）
   - 映画の検索は /api/clog?r=search（C-Log のサーバー）。ポスターは image.tmdb.org（CORS 可なので、canvas に描ける）
   - 画像：1200×1650 の JPEG（5列×4段のポスター＋順位＋題名）。PDF：jsPDF（cdnjs・SRI つき）で A4 2ページ（ポスターの表と、題名の一覧） */
(function () {
  'use strict';
  var root = document.getElementById('best'); if (!root) return;
  var $ = function (s) { return root.querySelector(s); };
  var MAX = 20, KEY = 'mv-best', IMG = 'https://image.tmdb.org/t/p/w342/';
  var JSPDF = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', JSPDF_SRI = 'sha512-qZvrmS2ekKPF2mSznTQsxqPgnpkI4DNTlrdUmTzrDgektczlKNRRhy5X5AAOnx5S09ydFYWWNSfcEqDTTHgtNA==';
  var S = { t: '', m: [] }, viewing = false; // viewing = 人から送られたリストを見ている
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function ev(n, o) { try { if (window.gtag) gtag('event', n, o || {}); } catch (e) {} }
  function toast(t) { if (window.GTUI && GTUI.toast) GTUI.toast(t); else { var o = $('#bt-out'); o.textContent = t; } }

  /* ---------- 保存（localStorage と URL） ---------- */
  function b64(u8) { var s = ''; for (var i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function pipe(u8, stream) { return new Response(new Blob([u8]).stream().pipeThrough(stream)).arrayBuffer().then(function (b) { return new Uint8Array(b); }); }
  function encode(st) {
    var u8 = new TextEncoder().encode(JSON.stringify({ t: st.t, m: st.m.map(function (x) { return [x.i, x.t, x.p, x.y]; }) }));
    if (window.CompressionStream) return pipe(u8, new CompressionStream('deflate-raw')).then(function (z) { return 'z' + b64(z); }).catch(function () { return 'j' + b64(u8); });
    return Promise.resolve('j' + b64(u8));
  }
  function decode(s) {
    var k = s.charAt(0), body = s.slice(1);
    var p = k === 'z' ? (window.DecompressionStream ? pipe(unb64(body), new DecompressionStream('deflate-raw')) : Promise.reject(new Error('old'))) : Promise.resolve(unb64(body));
    return p.then(function (u8) {
      var o = JSON.parse(new TextDecoder().decode(u8));
      return { t: String(o.t || '').slice(0, 30), m: (o.m || []).slice(0, MAX).map(function (a) { return { i: +a[0] || 0, t: String(a[1] || '').slice(0, 80), p: /^[\w-]+\.(jpg|png)$/.test(a[2] || '') ? a[2] : '', y: String(a[3] || '').slice(0, 4) }; }) };
    });
  }
  var saveT = 0;
  function save() {
    if (viewing) return;
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    clearTimeout(saveT); saveT = setTimeout(function () {
      if (!S.m.length && !S.t) { if (/#best=/.test(location.hash)) history.replaceState(null, '', location.pathname + location.search); return; }
      encode(S).then(function (h) { try { history.replaceState(null, '', location.pathname + location.search + '#best=' + h); } catch (e) {} });
    }, 400);
  }

  /* ---------- 表示 ---------- */
  var theme = $('#bt-theme'), list = $('#bt-list');
  function title() { return (S.t || '〇〇な時') + 'に観たい映画'; }
  function render() {
    theme.value = S.t; $('#bt-ttl').textContent = title(); $('#bt-n').textContent = S.m.length + ' / ' + MAX;
    root.classList.toggle('viewing', viewing);
    list.innerHTML = '';
    for (var i = 0; i < MAX; i++) {
      var m = S.m[i], li = el('li', 'bt-slot' + (m ? ' on' : ''));
      li.appendChild(el('b', 'bt-rank', String(i + 1)));
      if (m) {
        var im = el('img'); im.src = m.p ? IMG + m.p : ''; im.alt = m.t; im.loading = 'lazy'; if (!m.p) im.className = 'nop'; li.appendChild(im);
        li.appendChild(el('span', 'bt-t', m.t + (m.y ? '（' + m.y + '）' : '')));
        if (!viewing) {
          var ctl = el('span', 'bt-ctl');
          [['‹', -1, '前へ'], ['×', 0, 'はずす'], ['›', 1, '後ろへ']].forEach(function (c) { var b = el('button', null, c[0]); b.type = 'button'; b.setAttribute('aria-label', m.t + 'を' + c[2]); b.setAttribute('data-i', i); b.setAttribute('data-d', c[1]); ctl.appendChild(b); });
          li.appendChild(ctl); li.draggable = true; li.setAttribute('data-i', i);
        }
      }
      list.appendChild(li);
    }
    var full = S.m.length > 0; ['#bt-png', '#bt-pdf', '#bt-link', '#bt-share'].forEach(function (s) { var b = $(s); if (b) b.disabled = !full; });
  }
  list.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-i]'); if (!b) return;
    var i = +b.getAttribute('data-i'), d = +b.getAttribute('data-d');
    if (d === 0) S.m.splice(i, 1);
    else { var j = i + d; if (j < 0 || j >= S.m.length) return; var t = S.m[i]; S.m[i] = S.m[j]; S.m[j] = t; }
    render(); save();
  });
  // ドラッグで並べかえ（PC）
  var dragI = -1;
  list.addEventListener('dragstart', function (e) { var li = e.target.closest('li[data-i]'); if (!li) return; dragI = +li.getAttribute('data-i'); li.classList.add('drag'); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(dragI)); } catch (er) {} });
  list.addEventListener('dragover', function (e) { if (dragI >= 0) e.preventDefault(); });
  list.addEventListener('drop', function (e) {
    e.preventDefault(); var li = e.target.closest('li'); if (dragI < 0 || !li) return;
    var to = Array.prototype.indexOf.call(list.children, li); to = Math.min(to, S.m.length - 1);
    var x = S.m.splice(dragI, 1)[0]; S.m.splice(to, 0, x); dragI = -1; render(); save();
  });
  list.addEventListener('dragend', function () { dragI = -1; render(); });

  theme.addEventListener('input', function () { S.t = theme.value.trim().slice(0, 24); $('#bt-ttl').textContent = title(); save(); });
  Array.prototype.forEach.call(root.querySelectorAll('.bt-ideas button'), function (b) {
    b.addEventListener('click', function () { if (viewing) return; S.t = b.textContent; render(); save(); });
  });

  /* ---------- 検索して足す ---------- */
  var q = $('#bt-q'), found = $('#bt-found'), seq = 0, qT = 0;
  function search() {
    var v = q.value.trim(); if (v.length < 1) { found.innerHTML = ''; return; }
    var my = ++seq; found.innerHTML = '<p class="bt-msg">さがしています…</p>';
    fetch('/api/clog?r=search&q=' + encodeURIComponent(v)).then(function (r) { return r.json(); }).then(function (j) {
      if (my !== seq) return; found.innerHTML = '';
      if (!j.ok) { found.appendChild(el('p', 'bt-msg', j.message || j.error || 'さがせませんでした。少し待ってから、もう一度どうぞ。')); return; }
      if (!j.results.length) { found.appendChild(el('p', 'bt-msg', '見つかりませんでした。題名を短くしたり、ひらがなにしてみてください。')); return; }
      j.results.slice(0, 12).forEach(function (m) {
        var b = el('button', 'bt-hit'); b.type = 'button';
        var pf = (m.poster || '').split('/').pop(); var im = el('img'); im.src = pf ? IMG + pf : ''; im.alt = ''; im.loading = 'lazy'; if (!pf) im.className = 'nop'; b.appendChild(im);
        b.appendChild(el('span', null, m.title)); b.appendChild(el('small', null, (m.date || '').slice(0, 4)));
        var has = S.m.some(function (x) { return x.i === m.id; }); if (has) b.classList.add('in');
        b.addEventListener('click', function () {
          if (viewing) return;
          if (S.m.some(function (x) { return x.i === m.id; })) { toast('もう入っています'); return; }
          if (S.m.length >= MAX) { toast('20本まで。どれかをはずしてから足してね'); return; }
          S.m.push({ i: m.id, t: m.title, p: pf, y: (m.date || '').slice(0, 4) }); b.classList.add('in', 'pop');
          render(); save(); ev('best_add');
          if (S.m.length === MAX) toast('20本そろいました！ 画像か PDF で保存できます');
        });
        found.appendChild(b);
      });
    }).catch(function () { if (my === seq) found.innerHTML = '<p class="bt-msg">つながりませんでした。</p>'; });
  }
  q.addEventListener('input', function () { clearTimeout(qT); qT = setTimeout(search, 450); });
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); clearTimeout(qT); search(); } });

  /* ---------- 画像（canvas）を描く ---------- */
  function loadImg(src) {
    // ふつうの <img> で読んだポスターは「CORS なし」で一時保存されているので、書き出し用は ?gt=cors をつけて別に読む
    return new Promise(function (ok) { if (!src) return ok(null); var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src + (src.indexOf('?') < 0 ? '?gt=cors' : ''); });
  }
  function fonts() { try { return Promise.all(['700 60px "Shippori Mincho"', '400 40px "Bebas Neue"', '700 20px "Noto Sans JP"'].map(function (f) { return document.fonts.load(f); })).catch(function () {}); } catch (e) { return Promise.resolve(); } }
  function wrap(ctx, text, x, y, w, lh, lines) {
    var out = [], cur = '';
    Array.from(text).forEach(function (ch) { if (ctx.measureText(cur + ch).width > w && cur) { out.push(cur); cur = ch; } else cur += ch; });
    if (cur) out.push(cur);
    if (out.length > lines) { out = out.slice(0, lines); var last = out[lines - 1]; while (last && ctx.measureText(last + '…').width > w) last = last.slice(0, -1); out[lines - 1] = last + '…'; }
    out.forEach(function (l, k) { ctx.fillText(l, x, y + k * lh); });
  }
  var SANS = '"Noto Sans JP","Hiragino Sans","Hiragino Kaku Gothic ProN",sans-serif', SERIF = '"Shippori Mincho","Hiragino Mincho ProN","Noto Serif JP",serif', EN = '"Bebas Neue",' + SANS;
  function draw() {
    var W = 1200, COLS = 5, PW = 200, PH = 300, GX = 24, TOP = 250, ROWH = PH + 78, H = TOP + 4 * ROWH + 90;
    var cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    return fonts().then(function () { return Promise.all(S.m.map(function (m) { return loadImg(m.p ? IMG + m.p : ''); })); }).then(function (ims) {
      c.fillStyle = '#0b0b0b'; c.fillRect(0, 0, W, H);
      var g = c.createRadialGradient(W / 2, -80, 40, W / 2, -80, 900); g.addColorStop(0, 'rgba(255,209,51,.28)'); g.addColorStop(1, 'rgba(255,209,51,0)'); c.fillStyle = g; c.fillRect(0, 0, W, 520);
      // フィルムの穴
      c.fillStyle = '#1d1d1d'; for (var x = 14; x < W; x += 34) { c.fillRect(x, 14, 18, 12); c.fillRect(x, H - 26, 18, 12); }
      c.textAlign = 'center';
      c.fillStyle = '#ffd133'; c.font = '400 34px ' + EN; c.fillText('MY BEST 20  ・  とっておきの20本', W / 2, 82);
      c.fillStyle = '#faf0d1'; var t = title(), fs = 62; c.font = '700 ' + fs + 'px ' + SERIF; while (c.measureText(t).width > W - 120 && fs > 34) { fs -= 2; c.font = '700 ' + fs + 'px ' + SERIF; }
      c.fillText(t, W / 2, 170);
      c.fillStyle = '#ffd133'; c.fillRect(W / 2 - 60, 196, 120, 4);
      var x0 = (W - (COLS * PW + (COLS - 1) * GX)) / 2;
      for (var i = 0; i < MAX; i++) {
        var col = i % COLS, row = Math.floor(i / COLS), x = x0 + col * (PW + GX), y = TOP + row * ROWH, m = S.m[i], im = ims[i];
        c.fillStyle = '#1a1a1a'; c.fillRect(x, y, PW, PH);
        if (m && im) { var r = Math.max(PW / im.width, PH / im.height), w = im.width * r, h = im.height * r; c.save(); c.beginPath(); c.rect(x, y, PW, PH); c.clip(); c.drawImage(im, x + (PW - w) / 2, y + (PH - h) / 2, w, h); c.restore(); }
        else if (m) { c.fillStyle = '#2a2a2a'; c.fillRect(x, y, PW, PH); c.fillStyle = '#d6d3cf'; c.font = '700 22px ' + SANS; wrap(c, m.t, x + PW / 2, y + PH / 2 - 20, PW - 30, 30, 3); }
        else { c.strokeStyle = '#333'; c.setLineDash([6, 6]); c.strokeRect(x + .5, y + .5, PW - 1, PH - 1); c.setLineDash([]); }
        // 順位
        c.fillStyle = i < 3 ? '#ffd133' : '#faf0d1'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 54, y); c.lineTo(x, y + 54); c.closePath(); c.fill();
        c.fillStyle = '#0b0b0b'; c.font = '400 30px ' + EN; c.textAlign = 'left'; c.fillText(String(i + 1), x + 6, y + 30); c.textAlign = 'center';
        if (m) { c.fillStyle = '#e9e4da'; c.font = '700 19px ' + SANS; wrap(c, m.t, x + PW / 2, y + PH + 30, PW, 24, 2); }
      }
      c.fillStyle = '#8a857c'; c.font = '400 24px ' + EN; c.fillText('GIVETEX.ORG / MOVIE', W / 2, H - 46);
      return cv;
    });
  }
  function drawList() { // PDF の2ページ目：題名の一覧
    var W = 1200, H = 1650, cv = document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    c.fillStyle = '#faf6ec'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#1c1b19'; c.textAlign = 'left'; c.font = '700 48px ' + SERIF; wrap(c, title(), 90, 140, W - 180, 60, 2);
    c.fillStyle = '#c99a1e'; c.fillRect(90, 190, 120, 4);
    S.m.forEach(function (m, i) {
      var y = 270 + i * 64; c.fillStyle = i < 3 ? '#c99a1e' : '#8a857c'; c.font = '400 40px ' + EN; c.textAlign = 'right'; c.fillText(String(i + 1), 160, y);
      c.textAlign = 'left'; c.fillStyle = '#1c1b19'; c.font = '700 30px ' + SANS; wrap(c, m.t, 190, y, W - 400, 36, 1);
      if (m.y) { c.fillStyle = '#8a857c'; c.font = '400 28px ' + EN; c.textAlign = 'right'; c.fillText(m.y, W - 90, y); }
      c.fillStyle = '#e2dccd'; c.fillRect(190, y + 20, W - 280, 2);
    });
    c.textAlign = 'center'; c.fillStyle = '#8a857c'; c.font = '400 24px ' + EN; c.fillText('GIVETEX.ORG / MOVIE  ・  MY BEST 20', W / 2, H - 60);
    return Promise.resolve(cv);
  }
  function fname(ext) { return 'best20-' + (S.t || 'movie').replace(/[\\/:*?"<>|\s]+/g, '_').slice(0, 20) + '.' + ext; }
  function busy(b, on, label) { b.disabled = on; if (on) { b.dataset.l = b.textContent; b.textContent = label; } else if (b.dataset.l) b.textContent = b.dataset.l; }
  function download(blob, name) { var a = el('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000); }

  $('#bt-png').addEventListener('click', function () {
    var b = this; busy(b, true, '描いています…');
    draw().then(function (cv) { cv.toBlob(function (bl) { busy(b, false); if (!bl) { toast('画像にできませんでした'); return; } download(bl, fname('jpg')); toast('画像を保存しました'); ev('best_png'); }, 'image/jpeg', .9); })
      .catch(function () { busy(b, false); toast('画像にできませんでした'); });
  });
  var pdfLib = null;
  function jspdf() {
    if (window.jspdf) return Promise.resolve(window.jspdf);
    if (pdfLib) return pdfLib;
    pdfLib = new Promise(function (ok, ng) { var s = document.createElement('script'); s.src = JSPDF; s.integrity = JSPDF_SRI; s.crossOrigin = 'anonymous'; s.onload = function () { ok(window.jspdf); }; s.onerror = function () { pdfLib = null; ng(new Error('load')); }; document.head.appendChild(s); });
    return pdfLib;
  }
  $('#bt-pdf').addEventListener('click', function () {
    var b = this; busy(b, true, 'PDF にしています…');
    Promise.all([jspdf(), draw(), drawList()]).then(function (r) {
      var doc = new r[0].jsPDF({ unit: 'mm', format: 'a4', compress: true }), PW = 210, PH = 297;
      [r[1], r[2]].forEach(function (cv, k) {
        if (k) doc.addPage();
        doc.setFillColor(k ? 250 : 11, k ? 246 : 11, k ? 236 : 11); doc.rect(0, 0, PW, PH, 'F');
        var ar = cv.width / cv.height, w = PW - 16, h = w / ar; if (h > PH - 16) { h = PH - 16; w = h * ar; }
        doc.addImage(cv.toDataURL('image/jpeg', .9), 'JPEG', (PW - w) / 2, (PH - h) / 2, w, h);
      });
      doc.save(fname('pdf')); busy(b, false); toast('PDF を保存しました'); ev('best_pdf');
    }).catch(function () { busy(b, false); toast('PDF にできませんでした。通信を確かめて、もう一度どうぞ'); });
  });
  function link() { return encode(S).then(function (h) { return location.origin + '/movie/#best=' + h; }); }
  $('#bt-link').addEventListener('click', function () {
    link().then(function (u) { return navigator.clipboard.writeText(u).then(function () { toast('リンクをコピーしました（中身ごと入っています）'); ev('best_link'); }); })
      .catch(function () { toast('コピーできませんでした。アドレスバーの URL をそのまま使えます'); });
  });
  var share = $('#bt-share');
  if (share && navigator.share) {
    share.hidden = false;
    share.addEventListener('click', function () {
      var b = this; busy(b, true, '用意しています…');
      Promise.all([draw(), link()]).then(function (r) {
        r[0].toBlob(function (bl) {
          busy(b, false);
          var f = bl && new File([bl], fname('jpg'), { type: 'image/jpeg' }), data = { title: title(), text: title() + '（とっておきの20本）', url: r[1] };
          if (f && navigator.canShare && navigator.canShare({ files: [f] })) data.files = [f];
          navigator.share(data).then(function () { ev('best_share'); }).catch(function () {});
        }, 'image/jpeg', .9);
      }).catch(function () { busy(b, false); });
    });
  }
  $('#bt-clear').addEventListener('click', function () { if (!S.m.length && !S.t) return; if (!confirm('リストを空にしますか？（この操作はもどせません）')) return; S = { t: '', m: [] }; render(); save(); });
  $('#bt-mine').addEventListener('click', function () { if (!confirm('いまの自分のリストを、このリストで上書きしますか？')) return; viewing = false; render(); save(); toast('自分のリストにしました。好きに入れかえてね'); });
  $('#bt-back').addEventListener('click', function () { viewing = false; load(true); });

  /* ---------- はじめ ---------- */
  function load(localOnly) {
    var h = (location.hash.match(/#best=([\w-]+)/) || [])[1];
    var local = null; try { local = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) {}
    if (h && !localOnly) {
      return decode(h).then(function (st) {
        S = st;
        var same = local && JSON.stringify(local) === JSON.stringify(st);
        viewing = !same && !!(local && local.m && local.m.length); // 自分のリストがあって、ちがうリストのリンクを開いたら「見せてもらう」画面
        if (!viewing) { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
        render(); root.scrollIntoView({ block: 'start' });
      }).catch(function () { S = local && local.m ? local : S; render(); toast('リンクを読めませんでした（ブラウザが古いかも）'); });
    }
    if (local && local.m) S = { t: String(local.t || ''), m: local.m.slice(0, MAX) };
    render(); if (localOnly) save();
  }
  load(false);
})();
