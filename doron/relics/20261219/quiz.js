/* relics 企画ブース — 早押し100問クイズ（2026.12.19）
   ・メニュー（縦長）→ 100マス／得点板（横向き。縦持ちのスマホでは画面ごと90°まわす）
   ・マスを押すと、全画面の問題。問題文はカラオケのように1文字ずつ流れて出る
   ・開いたマスは、とじると番号が消えて押せなくなる（メニューの「記録をリセット」で戻る）
   ・正解したチームを押すと、その問題の配点（questions.js の pt）が入る
   ・企画：競技のタイトル（questions.js の games、最後はカスタム入力）と得点板。得点はどの画面でも同じ
   ・得点・開いたマス・チーム名・タイトルは、この端末だけに保存（localStorage: relics-quiz-20261219） */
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
  function save() {
    if (!used()) S.since = 0; else if (!Number(S.since)) S.since = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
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
  function paintTeams(bumpT) {
    bTeams.innerHTML = '';
    for (var t = 0; t < 4; t++) {
      var li = document.createElement('li'); li.style.setProperty('--tc', 'var(--t' + t + ')');
      var s = document.createElement('span'); s.textContent = S.names[t];
      var b = document.createElement('b'); b.textContent = S.scores[t];
      if (bumpT === t && !reduce) b.className = 'bump';
      li.appendChild(s); li.appendChild(b); bTeams.appendChild(li);
    }
    paintScore(); paintQTeams();
  }
  // チーム名は、名前を押すとその場で書きかえられる（メニューと得点板）
  function nameInput(t) {
    var name = document.createElement('input'); name.type = 'text'; name.maxLength = 12; name.value = S.names[t];
    name.setAttribute('aria-label', (t + 1) + '番目のチームの名前（押すと変えられます）');
    name.addEventListener('change', function () { setName(t, name.value); });
    name.addEventListener('keydown', function (e) { if (e.key === 'Enter') name.blur(); });
    name.addEventListener('blur', function () { setTimeout(function () { paintTeams(); }, 0); });
    return name;
  }
  function setName(t, v) {
    S.names[t] = String(v).trim() || 'チーム' + 'ABCD'.charAt(t); save(); paintTeams(); paintCells();
  }
  function paintMenu() {
    var sb = $('.m-sound'); sb.textContent = S.sound ? '♪ 音 オン' : '♪ 音 オフ'; sb.setAttribute('aria-pressed', S.sound ? 'true' : 'false');
  }

  /* ---------- 100マス ---------- */
  var grid = $('.grid'), cells = [];
  for (var i = 1; i <= N; i++) (function (n) {
    var c = document.createElement('button'); c.type = 'button'; c.className = 'cell'; c.textContent = n; c.setAttribute('data-n', n);
    c.addEventListener('click', function () { if (S.opened[n] === undefined || n === cur) openQ(n, c); });
    grid.appendChild(c); cells[n] = c;
  })(i);
  function paintCell(n) {
    var c = cells[n], o = S.opened[n], used = o !== undefined;
    c.classList.toggle('done', o === -1);
    c.classList.toggle('won', o >= 0);
    c.disabled = used;                       // 開いたマスは、もう押せない
    c.textContent = used ? '' : n;           // 番号も消す
    if (o >= 0) c.style.setProperty('--tc', 'var(--t' + o + ')'); else c.style.removeProperty('--tc');
    c.setAttribute('aria-label', n + '番' + (o >= 0 ? '（' + S.names[o] + 'が正解・開いたマス）' : o === -1 ? '（開いたマス）' : ''));
  }
  function paintCells() { for (var n = 1; n <= N; n++) paintCell(n); }

  function sparks(c) {
    if (reduce) return;
    var stage = $('#stage'), x = c.offsetLeft + c.offsetWidth / 2, y = c.offsetTop + c.offsetHeight / 2;
    for (var k = 0; k < 12; k++) {
      var s = document.createElement('i'); s.className = 'spark';
      var a = k / 12 * Math.PI * 2, r = 40 + Math.random() * 40;
      s.style.left = x - 4 + 'px'; s.style.top = y - 4 + 'px';
      s.style.setProperty('--dx', Math.cos(a) * r + 'px'); s.style.setProperty('--dy', Math.sin(a) * r + 'px');
      stage.appendChild(s); setTimeout(function (s) { s.remove(); }.bind(null, s), 700);
    }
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
    if (opening) return;
    cur = n; lastFocus = c;
    SND.open();
    if (c && !reduce) { c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit'); sparks(c); }
    if (S.opened[n] === undefined) { S.opened[n] = -1; save(); }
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
    clearTimeout(opening); opening = 0; clearInterval(timer);
    var v = qMedia.querySelector('video'); if (v) try { v.pause(); } catch (e) {}
    if (qd.hidden) { cur = 0; return; }
    qd.hidden = true; qd.classList.remove('open');
    var was = cur; cur = 0;
    if (was) paintCell(was);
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
        if (!cur) return;
        var prev = S.opened[cur], p = q(cur).pt;
        if (prev === t) return;
        if (prev >= 0) S.scores[prev] -= (Number(S.gave[cur]) || p); // 押しまちがいの付けかえ
        S.scores[t] += p; S.gave[cur] = p; S.opened[cur] = t; save(); SND.win();
        paintTeams(t); closeQ();
      });
      box.appendChild(b);
    })(t);
  }
  $('.qd-x').addEventListener('click', function () { closeQ(); });
  $('.qd-again').addEventListener('click', function () { karaoke(q(cur).text); });
  qText.addEventListener('click', showAll);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !qd.hidden) { e.preventDefault(); closeQ(); }
  });

  /* ---------- 得点板 ---------- */
  var panels = $('.sc-panels'), sel = 0, nums = [], rolling = -1, step = 10;
  for (var p = 0; p < 4; p++) (function (t) {
    var d = document.createElement('div'); d.className = 'sc-p'; d.setAttribute('role', 'radio'); d.tabIndex = t === 0 ? 0 : -1;
    d.style.setProperty('--tc', 'var(--t' + t + ')');
    var name = nameInput(t); name.className = 'sc-name';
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
  function pick(t) { sel = t; paintScore(); }
  function paintScore() {
    Array.prototype.forEach.call(panels.children, function (d, t) {
      d.setAttribute('aria-checked', t === sel ? 'true' : 'false'); d.tabIndex = t === sel ? 0 : -1;
      d.setAttribute('aria-label', S.names[t] + ' ' + S.scores[t] + '点');
      var inp = d.querySelector('input'); if (document.activeElement !== inp) inp.value = S.names[t];
      if (t !== rolling) nums[t].textContent = S.scores[t];
    });
    $('.sc-sel').textContent = S.names[sel] + 'をえらんでいます'; // 読み上げ用（画面には出さない）
  }
  function roll(t, from, to) {
    var el = nums[t];
    if (reduce || from === to) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 380;
    (function step(now) { var k = Math.max(0, Math.min(1, (now - t0) / dur)), v = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); el.textContent = v; if (k < 1) requestAnimationFrame(step); })(t0);
    var tk = document.createElement('span'); tk.className = 'tick ' + (to > from ? 'up' : 'down'); tk.textContent = (to > from ? '+' : '−') + Math.abs(to - from);
    el.parentNode.appendChild(tk); setTimeout(function () { tk.remove(); }, 850);
  }
  function add(d) {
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
      inp.addEventListener('input', function () { S.custom = inp.value; save(); });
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
    i = Math.max(0, Math.min(KN - 1, i)); if (i !== S.game) { S.game = i; save(); SND.tap(); }
    snapGame(smooth);
  }
  var kTimer = 0;
  track.addEventListener('scroll', function () {
    clearTimeout(kTimer);
    kTimer = setTimeout(function () {
      var w = track.clientWidth; if (!w) return;
      var i = Math.round(track.scrollLeft / w);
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
    if (!armed) { rb.classList.add('armed'); rb.textContent = 'もう一度押すと消えます'; armed = setTimeout(function () { armed = 0; rb.classList.remove('armed'); rb.textContent = '記録をリセット'; }, 3000); return; }
    clearTimeout(armed); armed = 0; rb.classList.remove('armed'); rb.textContent = '消しました';
    clearGame(); save(); paintCells(); paintTeams(); paintMenu();
    nums.forEach(function (n) { n.textContent = '0'; });
    setTimeout(function () { rb.textContent = '記録をリセット'; }, 1600);
  });

  // 開いたままでも、12時間たったら消す
  function checkLife() {
    if (!expired()) return;
    closeQ(true); clearGame(); save(); paintCells(); paintTeams(); paintMenu();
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

  paintCells(); paintTeams(); paintMenu();
  var h = location.hash.slice(1);
  if (h === 'board' || h === 'score' || h === 'kikaku') document.body.setAttribute('data-mode', h);
  paintGame();
  if (h === 'kikaku') requestAnimationFrame(function () { snapGame(false); });
})();
