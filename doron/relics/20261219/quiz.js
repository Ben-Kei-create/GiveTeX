/* relics 企画ブース — 早押し100問クイズ（2026.12.19）
   ・メニュー（縦長）→ 100マス／得点板（横向き。縦持ちのスマホでは画面ごと90°まわす）
   ・マスを押すと、全画面の問題。問題文はカラオケのように1文字ずつ流れて出る
   ・開いたマスは、とじると番号が消えて押せなくなる（メニューの「記録をリセット」で戻る）
   ・正解したチームを押すと、その問題の配点（questions.js の pt）が入る
   ・得点・開いたマス・チーム名は、この端末だけに保存（localStorage: relics-quiz-20261219） */
(function () {
  'use strict';
  var D = window.RELICS_QUIZ || { teams: [], questions: [] };
  var N = 100, KEY = 'relics-quiz-20261219';
  var ARTS = ['ghost', 'candle', 'cat', 'moon', 'owl', 'crystal', 'bat', 'wisp'];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- 記録 ---------- */
  var S = { scores: [0, 0, 0, 0], names: (D.teams || []).slice(0, 4), opened: {}, sound: true };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) { for (var k in saved) S[k] = saved[k]; } } catch (e) {}
  for (var t = 0; t < 4; t++) { S.scores[t] = Number(S.scores[t]) || 0; if (!S.names[t]) S.names[t] = 'チーム' + 'ABCD'.charAt(t); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function q(n) {
    var x = (D.questions || [])[n - 1] || {};
    var media = x.video ? { kind: 'video', src: String(x.video) } : x.img ? { kind: 'img', src: String(x.img) } : null;
    return { text: x.q != null ? String(x.q) : 'サンプルテキスト', pt: Number(x.pt) > 0 ? Number(x.pt) : 10, media: media,
      art: ARTS.indexOf(x.art) >= 0 ? x.art : ARTS[(n - 1) % ARTS.length] };
  }
  // 得点の付けかえ用：マスごとに入れた点（古い記録は配点で数える）
  if (!S.gave) S.gave = {};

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
    if (mode !== 'board' && mode !== 'score') mode = 'menu';
    closeQ(true);
    document.body.setAttribute('data-mode', mode);
    if (mode === 'menu') { unlock(); paintMenu(); window.scrollTo(0, 0); } else lockLandscape();
    if (history.replaceState) history.replaceState(null, '', mode === 'menu' ? location.pathname : '#' + mode);
    paintTeams();
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-go]');
    if (b) { SND.tap(); go(b.getAttribute('data-go')); }
  });

  /* ---------- チームの得点（どの画面にも出す） ---------- */
  var bTeams = $('.b-teams'), mList = $('.m-list');
  function rank(t) { var r = 1; for (var u = 0; u < 4; u++) if (S.scores[u] > S.scores[t]) r++; return r; }
  function paintTeams(bumpT) {
    var editing = mList.contains(document.activeElement) && document.activeElement.tagName === 'INPUT';
    bTeams.innerHTML = ''; if (!editing) mList.innerHTML = '';
    var anyScore = S.scores.some(function (v) { return v !== 0; });
    for (var t = 0; t < 4; t++) {
      (editing ? [bTeams] : [bTeams, mList]).forEach(function (box) {
        var li = document.createElement('li'); li.style.setProperty('--tc', 'var(--t' + t + ')');
        if (box === mList) {
          var r = document.createElement('i'); r.className = 'm-rank';
          if (anyScore) { r.textContent = rank(t) + '位'; li.appendChild(r); if (rank(t) === 1) li.className = 'top'; }
        }
        var s;
        if (box === mList) { s = nameInput(t); s.className = 'm-name'; }
        else { s = document.createElement('span'); s.textContent = S.names[t]; }
        var b = document.createElement('b'); b.textContent = S.scores[t];
        if (bumpT === t && !reduce) b.className = 'bump';
        li.appendChild(s); li.appendChild(b);
        if (box === mList) { var u = document.createElement('small'); u.textContent = '点'; li.appendChild(u); }
        box.appendChild(li);
      });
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
    var n = Object.keys(S.opened).length;
    $('.m-prog').textContent = '開いたマス ' + n + '／' + N;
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
  $('.qd-close').addEventListener('click', function () { closeQ(); });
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

  /* ---------- メニューの道具 ---------- */
  $('.m-sound').addEventListener('click', function () { S.sound = !S.sound; save(); paintMenu(); SND.tap(); });
  var armed = 0, rb = $('.m-reset');
  rb.addEventListener('click', function () {
    if (!armed) { rb.classList.add('armed'); rb.textContent = 'もう一度押すと消えます'; armed = setTimeout(function () { armed = 0; rb.classList.remove('armed'); rb.textContent = '記録をリセット'; }, 3000); return; }
    clearTimeout(armed); armed = 0; rb.classList.remove('armed'); rb.textContent = '消しました';
    S.scores = [0, 0, 0, 0]; S.opened = {}; S.gave = {}; save(); paintCells(); paintTeams(); paintMenu();
    nums.forEach(function (n) { n.textContent = '0'; });
    setTimeout(function () { rb.textContent = '記録をリセット'; }, 1600);
  });

  paintCells(); paintTeams(); paintMenu();
  var h = location.hash.slice(1);
  if (h === 'board' || h === 'score') document.body.setAttribute('data-mode', h);
})();
