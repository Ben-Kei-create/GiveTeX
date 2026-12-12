/* relics 企画ブース — 早押し100問クイズ（2026.12.19）
   ・メニュー（縦長）→ 100マス／得点板（横向き。縦持ちのスマホでは画面ごと90°まわす）
   ・マスを押すと、全画面の問題。問題文はカラオケのように1文字ずつ流れて出る
   ・開いたマスは、とじると番号が消えて押せなくなる（メニューの「記録をリセット」で戻る）
   ・正解したチームを押すと、その問題の配点（questions.js の pt）が入る
   ・企画：競技のタイトル（questions.js の games、最後はカスタム入力）と得点板。得点はどの画面でも同じ
   ・得点・開いたマス・チーム名・タイトルは /api/quiz でみんなの画面にそろえる（2秒ごとに読む）
     書きかえられるのは管理人（メニューの「管理人」で番号を入れた端末）だけ。ほかの人は見るだけ
   ・メニューの上に、このページを開いている人数と、最後に得点が変わってからの時間を出す */
(function () {
  'use strict';
  var D = window.RELICS_QUIZ || { teams: [], questions: [] };
  var N = 100, KEY = 'relics-quiz-20261219';
  var ARTS = ['ghost', 'candle', 'cat', 'moon', 'owl', 'crystal', 'bat', 'wisp'];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- 記録 ---------- */
  var S = { scores: [0, 0, 0, 0], names: (D.teams || []).slice(0, 4), opened: {}, sound: true, game: 0, custom: '' };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) { for (var k in saved) S[k] = saved[k]; } } catch (e) {}
  for (var t = 0; t < 4; t++) { S.scores[t] = Number(S.scores[t]) || 0; if (!S.names[t]) S.names[t] = 'チーム' + 'ABCD'.charAt(t); }
  // 得点と開いたマスは、最初に点が入る（マスを開く）と始まり、12時間たつと自動で消える
  var LIFE = 12 * 60 * 60 * 1000;
  function used() { return S.scores.some(function (v) { return v !== 0; }) || Object.keys(S.opened || {}).length > 0; }
  function expired() { return used() && Number(S.since) > 0 && Date.now() - Number(S.since) > LIFE; }
  function clearGame() { S.scores = [0, 0, 0, 0]; S.opened = {}; S.gave = {}; S.since = 0; }
  function save(fromServer) {
    if (!used()) S.since = 0; else if (!Number(S.since)) S.since = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    if (!fromServer && admin) schedulePush();
  }

  /* ---------- 管理人とみんなの画面 ---------- */
  var AKEY = 'relics-quiz-admin', pin = '', admin = false;
  try { pin = localStorage.getItem(AKEY) || ''; } catch (e) {}
  admin = !!pin;
  function setRole() { document.body.setAttribute('data-role', admin ? 'admin' : 'viewer'); }
  setRole();
  var lastV = -1, pushing = false, pushT = 0, dirty = false, srv = { at: 0, off: 0, here: 0 };
  var qs = 0, rq = 0, rqs = -1;   // qs：問題を開く・もう一度読むたびに増やす（みんなの画面で同じ演出を出す合図）
  function snapshot() { return { scores: S.scores, names: S.names, opened: S.opened, gave: S.gave, game: S.game, custom: S.custom, since: S.since, q: cur, qs: qs }; }
  function schedulePush() { dirty = true; clearTimeout(pushT); pushT = setTimeout(push, 250); }
  function push() {
    if (!admin || pushing) return;
    pushing = true; dirty = false;
    fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pin: pin, v: lastV, s: snapshot() }) })
      .then(function (r) { return r.json().then(function (j) { return { st: r.status, j: j }; }); })
      .then(function (x) {
        pushing = false;
        if (x.st === 403) { logout(); return; }
        if (!x.j.ok) throw 0;
        lastV = Math.max(lastV, x.j.v); srv.at = Date.now() + srv.off; paintLive();
        if (dirty) push();
      })
      .catch(function () { pushing = false; dirty = true; clearTimeout(pushT); pushT = setTimeout(push, 3000); });
  }
  // サーバーの中身を、この画面に入れる（見る人の画面、または管理人が入ったとき）
  function applyRemote(j) {
    var m = j.meta || {}, g = j.game, before = S.scores.slice(), beforeOpen = S.opened || {};
    if (Array.isArray(m.names) && m.names.length === 4) S.names = m.names.slice();
    if (typeof m.game === 'number') S.game = Math.max(0, Math.min(KN - 1, m.game));
    if (typeof m.custom === 'string') S.custom = m.custom;
    if (g && Array.isArray(g.scores)) { S.scores = g.scores.map(Number); S.opened = g.opened || {}; S.gave = g.gave || {}; S.since = Number(g.since) || 0; }
    else clearGame();
    save(true);
    var ci = track.querySelector('.kk-custom'); if (ci && document.activeElement !== ci) ci.value = S.custom || '';
    var changed = [];
    for (var t = 0; t < 4; t++) if (before[t] !== S.scores[t]) { changed.push(t); roll(t, before[t], S.scores[t]); }
    rolling = changed.length ? changed : -1; paintTeams(changed); rolling = -1;
    paintCells(); paintGame();
    if (document.body.getAttribute('data-mode') === 'kikaku') snapGame(!reduce);
    if (!admin) remoteFx(m, beforeOpen, changed.length > 0);
  }
  // 見る人の画面：管理人の操作と同じ演出を出す（問題を開く・もう一度読む・正解・とじる）
  function remoteFx(m, beforeOpen, scored) {
    var stale = !m.at || Date.now() + srv.off - m.at > 30 * 60e3;
    var q2 = stale ? 0 : Number(m.q) || 0, qs2 = Number(m.qs) || 0, first = rqs < 0;
    var wins = [];
    for (var k in S.opened) { var t = S.opened[k]; if (t >= 0 && beforeOpen[k] !== t) wins.push([Number(k), t]); }
    if (!first) { if (wins.length) SND.win(); else if (scored) SND.up(); }
    wins.forEach(function (w) {
      if (cur === w[0] && !qd.hidden) showWin(w[0], w[1], function () { closeQ(true); burst(w[0], w[1]); });
      else if (!first) burst(w[0], w[1]);
    });
    if (!first && !winning) {
      if (q2 && (q2 !== rq || qs2 !== rqs)) {
        if (q2 === cur && !qd.hidden) karaoke(q(q2).text);     // もう一度読む
        else openQ(q2, onBoard() ? cells[q2] : null);
      } else if (!q2 && rq && cur) closeQ(true);
    } else if (first && q2 && document.body.getAttribute('data-mode') !== 'menu') openQ(q2, null);
    rq = q2; rqs = qs2;
  }
  function onBoard() { return document.body.getAttribute('data-mode') === 'board'; }
  var polling = false, lastChange = 0, tickN = 0;
  // ふだんは2秒ごと。問題を開いている間と、変わってから30秒は1秒ごと（Redis の回数を増やしすぎない）
  function tickPoll() { tickN++; if (!qd.hidden || Date.now() - lastChange < 30000 || tickN % 2 === 0) poll(); }
  function poll() {
    if (polling || document.hidden) return;
    polling = true;
    fetch('/api/quiz?t=' + Math.floor(Date.now() / 1000), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        polling = false;
        if (!j || !j.ok) return;
        if (j.now) srv.off = j.now - Date.now();
        srv.at = (j.meta && j.meta.at) || srv.at; setHere(j.here);
        if (admin && !j.v && lastV < 0) { lastV = 0; schedulePush(); }   // まだだれも書いていなければ、この端末の記録を出す
        else if (j.v > lastV && !(admin && (pushing || dirty))) { lastV = j.v; lastChange = Date.now(); applyRemote(j); }
        paintLive();
      })
      .catch(function () { polling = false; });
  }
  // このページを開いている人の合図（ページごとの乱数だけ。名前などは送らない）
  var hereId = '';
  try { hereId = sessionStorage.getItem('relics-quiz-here') || ''; } catch (e) {}
  if (!/^[a-z0-9]{8,24}$/.test(hereId)) { hereId = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 16).replace(/[^a-z0-9]/g, 'x'); try { sessionStorage.setItem('relics-quiz-here', hereId); } catch (e) {} }
  function ping(act) {
    var body = JSON.stringify({ act: act || 'here', id: hereId });
    if (act === 'bye') { try { navigator.sendBeacon('/api/quiz', new Blob([body], { type: 'application/json' })); } catch (e) {} return; }
    fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body })
      .then(function (r) { return r.ok ? r.json() : null; }).then(function (j) { if (j && j.ok) setHere(j.here); }).catch(function () {});
  }
  function q(n) {
    var x = (D.questions || [])[n - 1] || {};
    var media = x.video ? { kind: 'video', src: String(x.video) } : x.img ? { kind: 'img', src: String(x.img) } : null;
    return { text: x.q != null ? String(x.q) : 'サンプルテキスト', pt: Number(x.pt) > 0 ? Number(x.pt) : 10, media: media,
      pic: x.pic ? String(x.pic) : '',
      art: ARTS.indexOf(x.art) >= 0 ? x.art : ARTS[(n - 1) % ARTS.length] };
  }
  // 得点の付けかえ用：マスごとに入れた点（古い記録は配点で数える）
  if (!S.gave) S.gave = {};
  if (used() && !Number(S.since)) S.since = Date.now();   // 前の版の記録は、いまから12時間
  if (expired()) { clearGame(); save(); }

  /* ---------- 音（押したときだけ・Web Audio。ファイルは使わない） ---------- */
  var ac = null;
  function tone(freqs, len, type, vol) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      var t0 = ac.currentTime;
      freqs.forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain();
        o.type = type || 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0, t0 + i * len); g.gain.linearRampToValueAtTime(vol || .18, t0 + i * len + .01);
        g.gain.exponentialRampToValueAtTime(.0001, t0 + i * len + len * 1.8);
        o.connect(g); g.connect(ac.destination); o.start(t0 + i * len); o.stop(t0 + i * len + len * 2);
      });
    } catch (e) {}
  }
  var SND = { open: function () { tone([880, 1318.5], .11, 'triangle', .2); }, tap: function () { tone([660], .05, 'sine', .12); },
    up: function () { tone([784, 1046.5], .07, 'triangle', .16); }, down: function () { tone([392, 311], .08, 'sine', .14); },
    win: function () { tone([784, 988, 1318.5], .09, 'triangle', .18); } };

  /* ---------- 画面の切りかえ ---------- */
  var fsByUs = false;
  function lockLandscape() {
    // 向きを固定できるブラウザ（Android の Chrome など）では、全画面にして横に固定。できなければ CSS で90°まわす
    var el = document.documentElement;
    if (!window.screen || !screen.orientation || !screen.orientation.lock || !el.requestFullscreen) return;
    if (!matchMedia('(pointer: coarse)').matches) return;
    var p = document.fullscreenElement ? Promise.resolve() : el.requestFullscreen().then(function () { fsByUs = true; });
    p.then(function () { return screen.orientation.lock('landscape'); }).catch(function () {});
  }
  function unlock() {
    try { if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); } catch (e) {}
    if (fsByUs && document.fullscreenElement && document.exitFullscreen) document.exitFullscreen().catch(function () {});
    fsByUs = false;
  }
  function go(mode) {
    if (mode !== 'board' && mode !== 'score' && mode !== 'kikaku') mode = 'menu';
    closeQ(true);
    document.body.setAttribute('data-mode', mode);
    if (mode === 'menu') { unlock(); paintMenu(); window.scrollTo(0, 0); requestAnimationFrame(fitTitle); } else lockLandscape();
    if (history.replaceState) history.replaceState(null, '', mode === 'menu' ? location.pathname : '#' + mode);
    paintTeams();
    if (mode === 'kikaku') requestAnimationFrame(function () { snapGame(false); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-go]');
    if (b) { SND.tap(); go(b.getAttribute('data-go')); }
  });

  /* ---------- チームの得点（どの画面にも出す） ---------- */
  var bTeams = $('.b-teams');
  var barShown = S.scores.slice();
  function paintTeams(bumpT) {
    var bumps = Array.isArray(bumpT) ? bumpT : bumpT === undefined || bumpT === null ? [] : [bumpT];
    bTeams.innerHTML = '';
    for (var t = 0; t < 4; t++) {
      var li = document.createElement('li'); li.style.setProperty('--tc', 'var(--t' + t + ')');
      var s = document.createElement('span'); s.textContent = S.names[t];
      var b = document.createElement('b'); b.textContent = S.scores[t];
      if (bumps.indexOf(t) >= 0 && !reduce) { b.className = 'bump'; count(b, barShown[t], S.scores[t], 700); }
      barShown[t] = S.scores[t];
      li.appendChild(s); li.appendChild(b); bTeams.appendChild(li);
    }
    paintScore(); paintQTeams();
  }
  // 数字をなめらかに数えて変える（はじめ速く、最後にふわっと止まる）
  function count(el, from, to, dur, done) {
    if (el._raf) cancelAnimationFrame(el._raf);
    if (reduce || from === to) { el.textContent = to; if (done) done(); return; }
    var t0 = performance.now();
    (function step(now) {
      var k = Math.max(0, Math.min(1, (now - t0) / dur)), e = k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
      el.textContent = Math.round(from + (to - from) * e);
      if (k < 1) el._raf = requestAnimationFrame(step); else { el._raf = 0; if (done) done(); }
    })(t0);
  }
  // チーム名は、名前を押すとその場で書きかえられる（メニューと得点板）
  function nameInput(t) {
    var name = document.createElement('input'); name.type = 'text'; name.maxLength = 12; name.value = S.names[t]; name.className = 'tname';
    name.setAttribute('aria-label', (t + 1) + '番目のチームの名前（押すと変えられます）');
    name.addEventListener('change', function () { setName(t, name.value); });
    name.addEventListener('keydown', function (e) { if (e.key === 'Enter') name.blur(); });
    name.addEventListener('blur', function () { setTimeout(function () { paintTeams(); }, 0); });
    return name;
  }
  function setName(t, v) {
    if (!admin) return;
    S.names[t] = String(v).trim() || 'チーム' + 'ABCD'.charAt(t); save(); paintTeams(); paintCells();
  }
  function paintMenu() {
    var sb = $('.m-sound'); sb.textContent = S.sound ? '♪ 音 オン' : '♪ 音 オフ'; sb.setAttribute('aria-pressed', S.sound ? 'true' : 'false');
  }

  /* ---------- 100マス ---------- */
  var grid = $('.grid'), cells = [];
  for (var i = 1; i <= N; i++) (function (n) {
    var c = document.createElement('button'); c.type = 'button'; c.className = 'cell'; c.textContent = n; c.setAttribute('data-n', n);
    c.addEventListener('click', function () { if (admin && (S.opened[n] === undefined || S.opened[n] === -1 || n === cur)) openQ(n, c); });
    grid.appendChild(c); cells[n] = c;
  })(i);
  function paintCell(n) {
    var c = cells[n], o = S.opened[n], used = o !== undefined;
    c.classList.toggle('done', o === -1);
    c.classList.toggle('won', o >= 0);
    c.disabled = o >= 0;                     // 正解が決まったマスは押せない。黒いマス（正解なし）はもう一度開ける（見る人の画面は CSS で押せなくする）
    c.textContent = used ? '' : n;           // 番号は消す
    if (o >= 0) c.style.setProperty('--tc', 'var(--t' + o + ')'); else c.style.removeProperty('--tc');
    c.setAttribute('aria-label', n + '番' + (o >= 0 ? '（' + S.names[o] + 'が正解・開いたマス）' : o === -1 ? '（開いたマス・押すともう一度開けます）' : ''));
  }
  function paintCells() { for (var n = 1; n <= N; n++) paintCell(n); }

  function sparks(c, tc) {
    if (reduce || !c.offsetWidth) return;
    var stage = $('#stage'), x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2;
    for (var k = 0; k < 12; k++) {
      var s = document.createElement('i'); s.className = 'spark'; if (tc) s.style.setProperty('--sc', tc);
      var a = k / 12 * Math.PI * 2, r = 40 + Math.random() * 40;
      s.style.left = x - 4 + 'px'; s.style.top = y - 4 + 'px';
      s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r + 'px');
      stage.appendChild(s); setTimeout(function (s) { s.remove(); }.bind(null, s), 700);
    }
  }

  // 正解が決まったマスが、チームの色ではじける
  function burst(n, t) {
    var c = cells[n]; if (!c || reduce) return;
    c.classList.remove('hit', 'claim'); void c.offsetWidth; c.classList.add('claim');
    setTimeout(function () { c.classList.remove('claim'); }, 900);
    sparks(c, 'var(--t' + t + ')');
  }

  /* ---------- 問題（全画面） ---------- */
  var qd = $('.qd'), qText = $('.qd-text'), cur = 0, timer = 0, opening = 0, lastFocus = null;
  function karaoke(text) {
    clearInterval(timer);
    qText.innerHTML = '';
    var spans = Array.from(text).map(function (ch) {
      var s = document.createElement('span');
      if (/\s/.test(ch)) s.className = 'sp'; else { s.className = 'ch'; s.textContent = ch; }
      qText.appendChild(s); return s;
    }).filter(function (s) { return s.className === 'ch'; });
    qText.setAttribute('aria-label', text);
    if (reduce) { spans.forEach(function (s) { s.classList.add('on', 'old'); }); return; }
    var k = 0, speed = Math.max(60, Math.min(140, 2600 / Math.max(1, spans.length)));
    timer = setInterval(function () {
      if (k >= spans.length) { clearInterval(timer); setTimeout(function () { spans.forEach(function (s) { s.classList.add('old'); }); }, 500); return; }
      var s = spans[k++]; s.classList.add('on');
      setTimeout(function () { s.classList.add('old'); }, 420);
    }, speed);
  }
  function showAll() { clearInterval(timer); Array.prototype.forEach.call(qText.children, function (s) { s.classList.add('on', 'old'); }); }
  function openQ(n, c) {
    if (opening) clearTimeout(opening), opening = 0;
    clearTimeout(winT); winning = false; $('.qd-win').hidden = true;
    cur = n; lastFocus = c;
    SND.open();
    if (c && !reduce) { c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit'); sparks(c); }
    if (admin) { qs++; if (S.opened[n] === undefined) S.opened[n] = -1; save(); }
    var d = q(n);
    $('.qd-no b').textContent = n;
    $('.qd-pt b').textContent = d.pt;
    $('.qd-art use').setAttribute('href', '#a-' + d.art);
    var pic = $('.qd-art img'), svg = $('.qd-art svg');
    if (d.pic) { pic.src = d.pic; pic.hidden = false; svg.style.display = 'none'; }
    else { pic.removeAttribute('src'); pic.hidden = true; svg.style.display = ''; }
    qText.innerHTML = '';
    showMedia(d.media);
    if (c) {
      var x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2;
      var st = $('#stage');
      qd.style.setProperty('--ox', (x / st.clientWidth * 100).toFixed(1) + '%'); qd.style.setProperty('--oy', (y / st.clientHeight * 100).toFixed(1) + '%');
      $('.qd-in').style.setProperty('--ox', (x / st.clientWidth * 100).toFixed(1) + '%'); $('.qd-in').style.setProperty('--oy', (y / st.clientHeight * 100).toFixed(1) + '%');
    }
    opening = setTimeout(function () {
      opening = 0;
      qd.hidden = false; qd.classList.remove('open'); void qd.offsetWidth; qd.classList.add('open');
      paintQTeams();
      $('.qd-x').focus({ preventScroll: true });
      setTimeout(function () { if (cur === n && !qd.hidden) karaoke(d.text); }, reduce ? 0 : 480);
    }, reduce || !c ? 0 : 230);
  }
  var qMedia = $('.qd-media');
  function showMedia(m) {
    qMedia.innerHTML = ''; qMedia.hidden = !m; $('.qd-in').classList.toggle('has-media', !!m);
    if (!m) return;
    var el = document.createElement(m.kind === 'video' ? 'video' : 'img');
    el.src = m.src;
    if (m.kind === 'video') { el.controls = true; el.playsInline = true; el.preload = 'metadata'; }
    else { el.alt = ''; el.decoding = 'async'; }
    qMedia.appendChild(el);
  }
  function closeQ(silent) {
    clearTimeout(opening); opening = 0; clearInterval(timer); clearTimeout(winT); winning = false; $('.qd-win').hidden = true;
    var v = qMedia.querySelector('video'); if (v) try { v.pause(); } catch (e) {}
    if (qd.hidden) { cur = 0; return; }
    qd.hidden = true; qd.classList.remove('open');
    var was = cur; cur = 0;
    if (was) paintCell(was);
    if (was && admin) schedulePush();
    if (!silent) { var f = (lastFocus && !lastFocus.disabled) ? lastFocus : $('.b-menu'); if (f) f.focus({ preventScroll: true }); }
  }
  function paintQTeams() {
    var box = $('.qd-teams'); box.innerHTML = '';
    for (var t = 0; t < 4; t++) (function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = S.names[t];
      b.style.setProperty('--tc', 'var(--t' + t + ')');
      b.setAttribute('aria-pressed', S.opened[cur] === t ? 'true' : 'false');
      var pt = cur ? q(cur).pt : 10;
      b.setAttribute('aria-label', S.names[t] + 'が正解（' + pt + '点たして、マスをこのチームの色にする）');
      b.addEventListener('click', function () {
        if (!cur || !admin || winning) return;
        var n = cur, prev = S.opened[n], p = q(n).pt;
        if (prev === t) return;
        var bt = [t];
        if (prev >= 0) { S.scores[prev] -= (Number(S.gave[n]) || p); bt.push(prev); } // 押しまちがいの付けかえ
        S.scores[t] += p; S.gave[n] = p; S.opened[n] = t; save(); SND.win();
        paintTeams(bt);
        showWin(n, t, function () { closeQ(); burst(n, t); });
      });
      box.appendChild(b);
    })(t);
  }
  $('.qd-x').addEventListener('click', function () { closeQ(); });
  $('.qd-again').addEventListener('click', function () { karaoke(q(cur).text); if (admin) { qs++; schedulePush(); } });
  // 正解の発表：チームの色で「正解！」が大きく出てから、問題がとじる
  var winT = 0, winning = false;
  function showWin(n, t, done) {
    var w = $('.qd-win'); winning = true;
    w.style.setProperty('--tc', 'var(--t' + t + ')');
    $('.qd-win-t').textContent = S.names[t];
    $('.qd-win-p').textContent = '+' + (Number(S.gave[n]) || q(n).pt);
    Array.prototype.forEach.call($('.qd-teams').children, function (b, i) { b.setAttribute('aria-pressed', i === t ? 'true' : 'false'); });
    w.hidden = false; w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
    clearTimeout(winT);
    winT = setTimeout(function () { winning = false; w.hidden = true; done(); }, reduce ? 300 : 1100);
  }
  qText.addEventListener('click', showAll);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !qd.hidden) { e.preventDefault(); closeQ(); }
  });

  /* ---------- 得点板 ---------- */
  var panels = $('.sc-panels'), sel = 0, nums = [], rolling = -1, step = 10;
  for (var p = 0; p < 4; p++) (function (t) {
    var d = document.createElement('div'); d.className = 'sc-p'; d.setAttribute('role', 'radio'); d.tabIndex = t === 0 ? 0 : -1;
    d.style.setProperty('--tc', 'var(--t' + t + ')');
    var name = nameInput(t); name.classList.add('sc-name');
    name.addEventListener('click', function (e) { e.stopPropagation(); pick(t); });
    var num = document.createElement('div'); num.className = 'sc-num'; num.textContent = S.scores[t];
    d.appendChild(name); d.appendChild(num); nums[t] = num;
    d.addEventListener('click', function () { pick(t); SND.tap(); });
    d.addEventListener('keydown', function (e) {
      if (e.target !== d) return;
      var m = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (m) { e.preventDefault(); pick((t + m + 4) % 4); panels.children[sel].focus(); }
      else if (e.key === '+') { e.preventDefault(); add(step); }
      else if (e.key === '-') { e.preventDefault(); add(-step); }
    });
    panels.appendChild(d);
  })(p);
  function pick(t) { if (!admin) return; sel = t; paintScore(); }
  function paintScore() {
    Array.prototype.forEach.call(panels.children, function (d, t) {
      d.setAttribute('aria-checked', t === sel ? 'true' : 'false'); d.tabIndex = t === sel ? 0 : -1;
      d.setAttribute('aria-label', S.names[t] + ' ' + S.scores[t] + '点');
      var inp = d.querySelector('input'); if (document.activeElement !== inp) inp.value = S.names[t];
      if (t !== rolling && !(Array.isArray(rolling) && rolling.indexOf(t) >= 0) && !nums[t]._raf) nums[t].textContent = S.scores[t];
    });
    $('.sc-sel').textContent = S.names[sel] + 'をえらんでいます'; // 読み上げ用（画面には出さない）
  }
  function roll(t, from, to) {
    var el = nums[t], card = el.parentNode;
    if (el._raf) from = Number(el.textContent) || from;   // 前の動きの途中なら、いま見えている数字から
    if (reduce || from === to) { el.textContent = to; return; }
    count(el, from, to, Math.min(1100, 520 + Math.abs(to - from) * 2));
    card.classList.remove('gain', 'loss'); void card.offsetWidth; card.classList.add(to > from ? 'gain' : 'loss');
    clearTimeout(card._gt); card._gt = setTimeout(function () { card.classList.remove('gain', 'loss'); }, 900);
    var tk = document.createElement('span'); tk.className = 'tick ' + (to > from ? 'up' : 'down'); tk.textContent = (to > from ? '+' : '−') + Math.abs(to - from);
    card.appendChild(tk); setTimeout(function () { tk.remove(); }, 1100);
  }
  function add(d) {
    if (!admin) return;
    var from = S.scores[sel]; S.scores[sel] = from + d; save();
    (d > 0 ? SND.up : SND.down)();
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
    roll(sel, from, S.scores[sel]);
    rolling = sel; paintTeams(sel); rolling = -1;
  }
  Array.prototype.forEach.call(document.querySelectorAll('.sc-pm'), function (b) {
    b.addEventListener('click', function () { add(Number(b.getAttribute('data-d')) * step); });
  });
  var steps = document.querySelectorAll('.sc-step button');
  function setStep(v) {
    step = v;
    Array.prototype.forEach.call(steps, function (x) { x.setAttribute('aria-checked', Number(x.getAttribute('data-step')) === v ? 'true' : 'false'); });
    $('.sc-minus').setAttribute('aria-label', '選んだチームを' + v + '点へらす');
    $('.sc-plus').setAttribute('aria-label', '選んだチームに' + v + '点たす');
  }
  Array.prototype.forEach.call(steps, function (x) {
    x.addEventListener('click', function () { setStep(Number(x.getAttribute('data-step'))); SND.tap(); });
  });

  /* ---------- 企画（タイトル＋得点板） ---------- */
  var GAMES = (D.games || []).map(String).filter(Boolean);
  var track = $('.kk-track'), kItems = [];
  GAMES.concat(['カスタム']).forEach(function (g, i) {
    var it = document.createElement('div'); it.className = 'kk-item';
    if (i < GAMES.length) { var h = document.createElement('p'); h.className = 'kk-name'; h.textContent = g; it.appendChild(h); }
    else {
      it.classList.add('kk-own');
      var inp = document.createElement('input'); inp.type = 'text'; inp.className = 'kk-name kk-custom'; inp.maxLength = 30;
      inp.placeholder = 'タイトルを入力'; inp.value = S.custom || ''; inp.setAttribute('aria-label', 'カスタムのタイトル');
      inp.addEventListener('input', function () { if (admin) { S.custom = inp.value; save(); } });
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') inp.blur(); });
      it.appendChild(inp);
    }
    track.appendChild(it); kItems.push(it);
  });
  var KN = kItems.length;
  S.game = Math.max(0, Math.min(KN - 1, Number(S.game) || 0));
  function paintGame() {
    kItems.forEach(function (it, i) { it.setAttribute('aria-hidden', i === S.game ? 'false' : 'true'); });
    $('.kk-pos').textContent = (S.game === KN - 1 ? 'カスタム　' : '') + (S.game + 1) + '／' + KN;
    $('.kk-prev').disabled = S.game === 0; $('.kk-next').disabled = S.game === KN - 1;
  }
  function snapGame(smooth) {
    var w = track.clientWidth; if (!w) return;
    track.scrollTo({ left: S.game * w, behavior: smooth && !reduce ? 'smooth' : 'auto' });
    paintGame();
  }
  function setGame(i, smooth) {
    i = Math.max(0, Math.min(KN - 1, i)); if (!admin) i = S.game; if (i !== S.game) { S.game = i; save(); SND.tap(); }
    snapGame(smooth);
  }
  var kTimer = 0;
  track.addEventListener('scroll', function () {
    clearTimeout(kTimer);
    kTimer = setTimeout(function () {
      var w = track.clientWidth; if (!w) return;
      var i = Math.round(track.scrollLeft / w);
      if (!admin) { if (i !== S.game) snapGame(false); return; }
      if (i !== S.game) { S.game = Math.max(0, Math.min(KN - 1, i)); save(); SND.tap(); }
      paintGame();
    }, 110);
  }, { passive: true });
  $('.kk-prev').addEventListener('click', function () { setGame(S.game - 1, true); });
  $('.kk-next').addEventListener('click', function () { setGame(S.game + 1, true); });
  track.addEventListener('keydown', function (e) {
    if (e.target !== track) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); setGame(S.game - 1, true); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); setGame(S.game + 1, true); }
  });
  window.addEventListener('resize', function () { if (document.body.getAttribute('data-mode') === 'kikaku') snapGame(false); });

  // 同じ端末で別のタブ・窓に開いていても、得点をそろえる
  window.addEventListener('storage', function (e) {
    if (e.key !== KEY || !e.newValue) return;
    try { var v = JSON.parse(e.newValue); ['scores', 'names', 'opened', 'gave', 'game', 'custom', 'since'].forEach(function (k) { if (v[k] !== undefined) S[k] = v[k]; }); } catch (x) { return; }
    var ci = track.querySelector('.kk-custom'); if (ci && document.activeElement !== ci) ci.value = S.custom || '';
    paintCells(); paintTeams();
    if (document.body.getAttribute('data-mode') === 'kikaku') snapGame(false);
  });

  /* ---------- メニューの道具 ---------- */
  $('.m-sound').addEventListener('click', function () { S.sound = !S.sound; save(); paintMenu(); SND.tap(); });
  var armed = 0, rb = $('.m-reset');
  rb.addEventListener('click', function () {
    if (!admin) return;
    if (!armed) { rb.classList.add('armed'); rb.textContent = 'もう一度押すと消えます'; armed = setTimeout(function () { armed = 0; rb.classList.remove('armed'); rb.textContent = '記録をリセット'; }, 3000); return; }
    clearTimeout(armed); armed = 0; rb.classList.remove('armed'); rb.textContent = '消しました';
    clearGame(); save(); paintCells(); paintTeams(); paintMenu();
    nums.forEach(function (n) { n.textContent = '0'; });
    setTimeout(function () { rb.textContent = '記録をリセット'; }, 1600);
  });

  // 開いたままでも、12時間たったら消す
  function checkLife() {
    if (!expired()) return;
    closeQ(true); clearGame(); save(!admin); paintCells(); paintTeams(); paintMenu();
    nums.forEach(function (n) { n.textContent = '0'; });
  }
  setInterval(checkLife, 60 * 1000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) checkLife(); });

  // タイトルは1行のまま。幅が足りないときは改行せず文字を小さくする
  function fitTitle() {
    var h1 = $('.m-event'), sp = h1 && h1.firstElementChild; if (!sp || !h1.clientWidth) return;
    h1.style.fontSize = '';
    var w = h1.clientWidth, fs = parseFloat(getComputedStyle(h1).fontSize);
    while (sp.scrollWidth > w && fs > 14) { fs -= 1; h1.style.fontSize = fs + 'px'; }
  }
  fitTitle(); window.addEventListener('resize', fitTitle);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitle);

  /* ---------- 管理人の入り口（メニューの下に小さく） ---------- */
  var aBtn = $('.m-admin'), aForm = $('.m-pin'), aIn = $('.m-pin input'), aMsg = $('.m-pin-msg');
  function paintAdmin() {
    setRole();
    aBtn.textContent = admin ? '管理人モード中（押すと解除）' : '管理人';
    aBtn.setAttribute('aria-expanded', !admin && !aForm.hidden ? 'true' : 'false');
    Array.prototype.forEach.call(document.querySelectorAll('.tname, .kk-custom'), function (x) { x.readOnly = !admin; x.tabIndex = admin ? 0 : -1; });
    paintCells(); paintScore();
  }
  function logout() { admin = false; pin = ''; try { localStorage.removeItem(AKEY); } catch (e) {} lastV = -1; paintAdmin(); poll(); }
  aBtn.addEventListener('click', function () {
    if (admin) { logout(); return; }
    aForm.hidden = !aForm.hidden; aMsg.textContent = ''; paintAdmin();
    if (!aForm.hidden) { aIn.value = ''; aIn.focus(); }
  });
  aForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = aIn.value.trim(); if (!v) return;
    aMsg.textContent = 'たしかめています…';
    fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ act: 'login', pin: v }) })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (x) {
        if (!x.ok) { aMsg.textContent = x.j.error || '入れませんでした。'; aIn.select(); return; }
        admin = true; pin = v; try { localStorage.setItem(AKEY, v); } catch (e) {}
        aForm.hidden = true; aMsg.textContent = ''; lastV = -1; paintAdmin(); poll(); SND.win();
      })
      .catch(function () { aMsg.textContent = 'つながりませんでした。もう一度どうぞ。'; });
  });

  /* ---------- 見る人の画面の左上：更新ボタン（押すと最新を読み、演出を必ず出す） ---------- */
  var rBtn = $('.st-refresh'), rBusy = false;
  function replayFx() {
    if (reduce) return;
    for (var t = 0; t < 4; t++) {
      if (S.scores[t]) roll(t, 0, S.scores[t]);
      else { var cd = nums[t].parentNode; cd.classList.remove('gain'); void cd.offsetWidth; cd.classList.add('gain'); setTimeout(function (cd) { cd.classList.remove('gain'); }.bind(null, cd), 900); }
    }
    barShown = [0, 0, 0, 0]; paintTeams([0, 1, 2, 3]);
    if (onBoard()) {
      var k = 0;
      for (var n = 1; n <= N; n++) if (S.opened[n] >= 0) (function (n, t, d) { setTimeout(function () { burst(n, t); }, d); })(n, S.opened[n], Math.min(k++, 30) * 45);
    }
    SND.win();
  }
  rBtn.addEventListener('click', function () {
    if (rBusy) return;
    rBusy = true; rBtn.classList.remove('spin'); void rBtn.offsetWidth; rBtn.classList.add('spin');
    fetch('/api/quiz?fresh=' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), { cache: 'no-store' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        rBusy = false;
        if (j && j.ok) {
          if (j.now) srv.off = j.now - Date.now();
          srv.at = (j.meta && j.meta.at) || srv.at; setHere(j.here); paintLive();
          if (j.v > lastV && !(admin && (pushing || dirty))) { lastV = j.v; lastChange = Date.now(); applyRemote(j); }
        }
        replayFx();
      })
      .catch(function () { rBusy = false; replayFx(); });
  });

  /* ---------- メニューの上：見ている人数と最終更新 ---------- */
  var liveN = $('.m-live-n'), liveAgo = $('.m-live-ago'), hereShown = -1;
  function setHere(n) {
    n = Math.max(1, Number(n) || 0);   // 自分も見ているので、最低1人
    if (n === hereShown) return;
    var from = hereShown < 0 ? n : hereShown; hereShown = n;
    count(liveN, from, n, 600);
    if (from !== n && !reduce) { liveN.classList.remove('pop'); void liveN.offsetWidth; liveN.classList.add('pop'); }
  }
  function ago(ms) {
    var s = Math.max(0, Math.floor(ms / 1000));
    if (s < 60) return s + '秒前';
    if (s < 3600) return Math.floor(s / 60) + '分前';
    if (s < 86400) return Math.floor(s / 3600) + '時間前';
    return Math.floor(s / 86400) + '日前';
  }
  function paintLive() { liveAgo.textContent = srv.at ? ago(Date.now() + srv.off - srv.at) : 'まだありません'; }
  setInterval(paintLive, 1000);
  setInterval(tickPoll, 1000);
  setInterval(function () { if (!document.hidden) ping(); }, 20000);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) { ping(); poll(); } });
  window.addEventListener('pagehide', function () { ping('bye'); });

  paintCells(); paintTeams(); paintMenu(); paintAdmin(); paintLive();
  ping(); poll();
  var h = location.hash.slice(1);
  if (h === 'board' || h === 'score' || h === 'kikaku') document.body.setAttribute('data-mode', h);
  paintGame();
  if (h === 'kikaku') requestAnimationFrame(function () { snapGame(false); });
})();
