/* relics 企画ブース — 早押し60問クイズ（2026.12.19）
   ・メニュー（縦長）→ 50マス（横10×縦5）／得点板（横向き。縦持ちのスマホでは画面ごと90°まわす）
   ・マスの中身は開いた順番で決まる（35番は写真の問題。ほかは1枚目は問題、カードは10枚ごとに3・4・5・5・6回。くわしくは questions.js）
   ・管理人の 📦 で、前の問題とカード（アーカイブ）からランダムに1つ出す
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
  var N = 50, SH = 1, COLS = 10, KEY = 'relics-quiz-20261219';   // 50マス（横10×縦5）。2026-12-14 シート2・3はなくした（オーナーの指示）
  var PH = Number(D.photoCell) || 35, ARC = 1000, FMT = 3;   // PH：写真の問題のマス。ARC：アーカイブを開くときの番号（1000＋何番目）。FMT：記録の形（前の形の記録は使わない）
  var ARTS = ['ghost', 'candle', 'cat', 'moon', 'owl', 'crystal', 'bat', 'wisp'];
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- 記録 ---------- */
  var S = { scores: [0, 0, 0, 0], names: (D.teams || []).slice(0, 4), opened: {}, sound: true, game: 0, custom: '' };
  try { var saved = JSON.parse(localStorage.getItem(KEY) || 'null'); if (saved) { for (var k in saved) S[k] = saved[k]; } } catch (e) {}
  for (var t = 0; t < 4; t++) { S.scores[t] = Number(S.scores[t]) || 0; if (!S.names[t]) S.names[t] = 'チーム' + 'ABCD'.charAt(t); }
  // チームの色：管理人が得点板の色の丸から変えられる。同じ色は2チームに使えない（オーナーの指示）
  var DEF_COLS = ['#e0563b', '#4f8ed8', '#5fae6e', '#b77be0'];
  var PAL = ['#e0563b', '#f08a2c', '#e8c53a', '#9cc63f', '#5fae6e', '#38b39f', '#46b6e4', '#4f8ed8', '#6b6fe2', '#b77be0', '#e46fae', '#d8d0c0'];
  function okCols(c) { return Array.isArray(c) && c.length === 4 && c.every(function (x) { return /^#[0-9a-f]{6}$/i.test(x); }) && c.filter(function (x, i) { return c.indexOf(x) === i; }).length === 4; }
  if (!okCols(S.cols)) S.cols = DEF_COLS.slice();
  function applyCols() { for (var t = 0; t < 4; t++) document.documentElement.style.setProperty('--t' + t, S.cols[t]); }
  applyCols();
  // 得点と開いたマスは、最初に点が入る（マスを開く）と始まり、12時間たつと自動で消える
  var LIFE = 12 * 60 * 60 * 1000;
  // チームのマーク（トランプのように意味はない、ただの印。2026-12-16 オーナーの指示で格付けはやめた）。チームの並び（A〜D）で固定、順位で一緒に動くだけ
  var MARKS = ['spade', 'club', 'diamond', 'heart'], MARK_JA = ['スペード', 'クラブ', 'ダイヤ', 'ハート'];
  function markImg(t) { return '<img src="marks/' + MARKS[t] + '.png" alt="" width="256" height="256" decoding="async" draggable="false">'; }
  delete S.rank; delete S.radj; delete S.rup;
  // 問題文が流れる速さ（1 とてもゆっくり 〜 5 とてもはやい）。管理人が問題画面で変え、「確定」でみんなの画面もそろう
  var SPDS = ['かなり遅い', '遅め', 'ふつう', '速め', 'かなり速い'], SPF = [4.2, 2.9, 2, 1.4, .9];   // 2026-12-13 オーナー「速すぎるので今の1/2」で、全段階を半分の速さに
  S.spd = Math.max(1, Math.min(5, Math.round(Number(S.spd)) || 3));
  // カウントダウンの秒数（2026-12-18 オーナーの指示「15秒デフォルト。管理者モードで秒数は変えられる。60秒まで」）。5秒きざみで5〜60秒、確定でみんなの画面もそろう
  var CDS_MIN = 5, CDS_MAX = 60, CDS_DEF = 15, CDS_STEP = 5;
  S.cds = Math.max(CDS_MIN, Math.min(CDS_MAX, Math.round(Number(S.cds)) || CDS_DEF));
  function used() { return S.scores.some(function (v) { return v !== 0; }) || Object.keys(S.opened || {}).length > 0; }
  function expired() { return used() && Number(S.since) > 0 && Date.now() - Number(S.since) > LIFE; }
  function clearGame() { S.scores = [0, 0, 0, 0]; S.opened = {}; S.gave = {}; S.since = 0; S.seed = 0; S.ord = {}; S.fz = []; }
  // マスの番号は 1〜50。S.ord はマスごとの「何枚目に開いたか」。前の形（30マス×シート3つ）の記録は消す
  if (S.v !== FMT) { clearGame(); S.v = FMT; }
  if (!S.ord || typeof S.ord !== 'object') S.ord = {};
  // S.fz：管理人の⚡ボタンで「青天の霹靂」にしたマスの番号（2026-12-16 オーナーの指示。このカードはランダムには出さず、ボタンを押したときだけ次に開くマスに出る）
  function okFz(a) { return Array.isArray(a) ? a.map(Number).filter(function (v, i, A) { return v >= 1 && v <= 100 && v === Math.round(v) && A.indexOf(v) === i; }) : []; }
  S.fz = okFz(S.fz);
  S.sheet = 1;   // シートは1つだけ（2026-12-14 オーナーの指示でシート2・3は削除）
  function save(fromServer) {
    if (!used()) S.since = 0; else if (!Number(S.since)) S.since = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
    if (!fromServer && admin) markPending();
  }

  /* ---------- 管理人とみんなの画面 ---------- */
  var AKEY = 'relics-quiz-admin', pin = '', admin = false;
  try { pin = localStorage.getItem(AKEY) || ''; } catch (e) {}
  admin = !!pin;
  function setRole() { document.body.setAttribute('data-role', admin ? 'admin' : 'viewer'); }
  setRole();
  var lastV = -1, pushing = false, pushT = 0, dirty = false, srv = { at: 0, off: 0, here: 0 };
  var qs = 0, rq = 0, rqs = -1, an = 0;   // an：答えを出している問題の番号（0＝出していない。管理人が「答えを出す」で決め、みんなの画面にも出る）   // qs：問題を開く・もう一度読むたびに増やす（みんなの画面で同じ演出を出す合図）
  function snapshot() { return { scores: S.scores, names: S.names, opened: S.opened, gave: S.gave, game: S.game, custom: S.custom, since: S.since, seed: S.seed || 0, cols: S.cols, q: cur, qs: qs, spd: S.spd, cds: S.cds, ord: S.ord, fz: S.fz, an: an && an === cur ? an : 0, cdl: cdOn ? Math.min(CD, Math.round(cdNow())) : 0, cdr: cdOn && cdRun ? 1 : 0, vw: vw, vs: vs, cn: corners && !corners.hidden ? 1 : 0, pf: cur === PH && phS && phS.full ? 1 : 0, pk: phS ? phS.k : 0, pp: phS && phS.play ? 1 : 0, phv: phV, rv: rV, cv: cV, lv: live ? 1 : 0, se: S.se === 0 ? 0 : 1, qr: qrOpen() ? 1 : 0, gh: S.gh === 1 ? 1 : 0, pz: pz && cur ? 1 : 0, fmt: FMT }; }
  // PCの画面をスマホの管理人に合わせる（2026-12-18 オーナーの指示「基本はすべてスマホから操作。見せる画面はPC画面」）。
  // 管理人がメニュー・50マス・得点板・その他企画・連絡を切りかえると、確定（すぐ反映）で見る人の画面も同じ画面に移る
  // 連絡は 2026-12-19 オーナーの指示「すぐ反映モードにしてる時は、連絡ボタンを押したらその画面に行ったり、リスト追加したらそれも反映する」で足した。連絡を書いている途中の人は動かさない
  var VIEWS = { menu: 1, board: 1, score: 1, kikaku: 1, ren: 1 }, vw = 'menu', vs = 0, rvs = null, rcn = null;
  // 連絡の合図：すぐ反映のとき、管理人が連絡を足す・なおす・消す・並べかえるたびに rV を増やす。見る人の画面はそれが変わったら連絡をすぐ読みなおす
  var rV = 0, rrv = -1;
  // QRコード（2026-12-19 オーナーの指示「管理者モードQRコードだすならPC版でも出すように」）：管理人がメニューのQRコードを開く・閉じると、確定（すぐ反映）で見る人も同じにする
  var qrDlg = document.querySelector('.qr-dlg'), rqr = null;
  function qrOpen() { return !!(qrDlg && qrDlg.open); }
  function qrSet(on) {
    if (!qrDlg || on === qrOpen()) return;
    if (on) { if (typeof qrDlg.showModal === 'function') qrDlg.showModal(); else qrDlg.setAttribute('open', ''); }
    else if (qrDlg.close) qrDlg.close(); else qrDlg.removeAttribute('open');
  }
  if (qrDlg) {
    var qrb = document.querySelector('.m-qrb');
    if (qrb) qrb.addEventListener('click', function () { if (admin) setTimeout(markPending, 0); });
    qrDlg.addEventListener('close', function () { if (admin) markPending(); });
  }
  // カウントダウンの合図（2026-12-19）：管理人がカウントダウンを止める・動かす・秒数を変えたときだけ cV を増やす。見る人の画面はそのときだけ管理人の残り秒数に合わせる
  var cV = 0, rcv = -1;
  document.addEventListener('ren:changed', function () { if (admin && live) { rV++; markPending(); } });
  var phV = 0, rphv = -1;   // 35番の写真の全画面：管理人が操作するたびに phV を増やし、見る人の画面はそれが変わったときだけ合わせる
  // 管理人の操作は、この端末だけに入れておき、「確定」を押したときにまとめてみんなの画面へ送る（オーナーの指示）
  var PKEY = 'relics-quiz-pending', okBtn = null;
  try { dirty = admin && localStorage.getItem(PKEY) === '1'; } catch (e) {}
  // 「すぐ反映」をオンにすると、押したそばからみんなの画面へ送る（遠くのPCを、管理人がスマホで動かすとき用。オーナーの指示）
  var LKEY = 'relics-quiz-live', live = false, liveBtn = null, mOk = null, mLive = null;   // mOk・mLive：メニューにも置いた「確定」「すぐ反映」（管理人だけ）
  try { live = localStorage.getItem(LKEY) === '1'; } catch (e) {}
  // zeroHold：得点板の「全チーム0」を押して、まだ確定していないとき（前の点を入れておく）。この間はすぐ反映を止め、確定を押したときだけ送る（2026-12-19 オーナーの指示）
  var zeroHold = null;
  function liveNow() { return live && !zeroHold; }
  function markPending() { dirty = true; try { localStorage.setItem(PKEY, '1'); } catch (e) {} paintOk(); if (liveNow() && admin) { clearTimeout(pushT); pushT = setTimeout(push, 120); } }
  function setLive(v) {
    if (zeroHold) return;   // 全チーム0の確定待ちの間は切りかえない
    live = !!v; try { if (live) localStorage.setItem(LKEY, '1'); else localStorage.removeItem(LKEY); } catch (e) {}
    paintLiveBtn(); paintOk();
    if (live && dirty) { clearTimeout(pushT); push(); }
  }
  function paintLiveBtn() {
    if (mLive) { mLive.setAttribute('aria-checked', live ? 'true' : 'false'); mLive.querySelector('small').textContent = live ? 'ON' : 'OFF'; }
    if (!liveBtn) return;
    liveBtn.setAttribute('aria-checked', live ? 'true' : 'false');
    liveBtn.querySelector('small').textContent = live ? 'ON' : 'OFF';
    liveBtn.setAttribute('aria-label', live ? 'すぐ反映：オン（押したそばからみんなの画面に出ます）' : 'すぐ反映：オフ（「確定」を押すまでみんなの画面に出ません）');
    document.body.classList.toggle('is-live', live);
    paintPz();
  }
  function clearPending() { dirty = false; try { localStorage.removeItem(PKEY); } catch (e) {} paintOk(); }
  function paintOk() {
    if (mOk) { mOk.classList.toggle('on', admin && dirty); mOk.disabled = !(admin && dirty) && !pushing; mOk.setAttribute('aria-label', dirty ? 'みんなの画面に反映する（まだ反映していない変更があります）' : 'みんなの画面に反映済み'); }
    if (!okBtn) return;
    okBtn.classList.toggle('on', admin && dirty);
    okBtn.disabled = !(admin && dirty) && !pushing;
    okBtn.setAttribute('aria-label', dirty ? 'みんなの画面に反映する（まだ反映していない変更があります）' : 'みんなの画面に反映済み');
  }
  function confirmPush() {
    if (!admin || !dirty) return;
    if (zeroHold) { zeroHold = null; paintZero(); }   // 全チーム0は、ここで初めてみんなの画面へ
    if (mOk) { mOk.classList.remove('sent'); void mOk.offsetWidth; mOk.classList.add('sent'); }
    okBtn.classList.remove('sent'); void okBtn.offsetWidth; okBtn.classList.add('busy');
    clearTimeout(pushT); push();
  }
  function push() {
    if (!admin || pushing) return;
    pushing = true; dirty = false; paintOk();
    fetch('/api/quiz', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pin: pin, v: lastV, s: snapshot() }) })
      .then(function (r) { return r.json().then(function (j) { return { st: r.status, j: j }; }); })
      .then(function (x) {
        pushing = false;
        if (x.st === 403) { logout(); return; }
        if (!x.j.ok) throw 0;
        lastV = Math.max(lastV, x.j.v); srv.at = Date.now() + srv.off; paintLive();
        if (!dirty) { try { localStorage.removeItem(PKEY); } catch (e) {} }
        if (okBtn) { okBtn.classList.remove('busy'); if (!dirty) { void okBtn.offsetWidth; okBtn.classList.add('sent'); } }
        paintOk();
        if (liveNow() && dirty) { clearTimeout(pushT); pushT = setTimeout(push, 60); }   // 送っている間に増えた変更も、すぐ送る
      })
      .catch(function () {   // 送れなかったら、未確定のまま残す（もう一度「確定」を押せばよい）
        pushing = false; dirty = true; if (okBtn) okBtn.classList.remove('busy'); paintOk();
        if (liveNow()) { clearTimeout(pushT); pushT = setTimeout(push, 2500); }   // すぐ反映のときは、少しおいて送りなおす
      });
  }
  // サーバーの中身を、この画面に入れる（見る人の画面、または管理人が入ったとき）
  function applyRemote(j) {
    var m = j.meta || {}, g = j.game, before = S.scores.slice(), beforeOpen = S.opened || {};
    if (Array.isArray(m.names) && m.names.length === 4) S.names = m.names.slice();
    if (okCols(m.cols) && m.cols.join() !== S.cols.join()) { S.cols = m.cols.slice(); applyCols(); }
    if (typeof m.game === 'number') S.game = Math.max(0, Math.min(KN - 1, m.game));
    if (typeof m.custom === 'string') S.custom = m.custom;
    if (m.spd >= 1 && m.spd <= 5) setSpd(m.spd, true);
    if (m.cds >= CDS_MIN && m.cds <= CDS_MAX) setCds(m.cds, true);
    if (m.se === 0 || m.se === 1) setSe(m.se, true);
    setGhosts(m.gh, true);
    if (g && g.fmt !== FMT) g = null;   // 前の形（30マス×シート3つ）の記録は使わない
    if (g && Array.isArray(g.scores)) { S.scores = g.scores.map(Number); S.opened = g.opened || {}; S.gave = g.gave || {}; S.since = Number(g.since) || 0; S.seed = Number(g.seed) || 0; S.ord = g.ord && typeof g.ord === 'object' ? g.ord : {}; S.fz = okFz(g.fz); }
    else clearGame();
    if (!g || !g.ord) { S.opened = {}; S.gave = {}; S.fz = []; }   // 前の70マスの記録は使わない
    save(true);
    var ci = track.querySelector('.kk-custom'); if (ci && document.activeElement !== ci) ci.value = S.custom || '';
    var changed = [];
    for (var t = 0; t < 4; t++) if (before[t] !== S.scores[t]) { changed.push(t); roll(t, before[t], S.scores[t]); }
    rolling = changed.length ? changed : -1; paintTeams(changed); rolling = -1;
    paintCells(); paintGame();
    paintCorners();
    if (document.body.getAttribute('data-mode') === 'kikaku') snapGame(!reduce);
    if (!admin) remoteFx(m, beforeOpen, changed.length > 0);
  }
  // 見る人の画面：管理人の操作と同じ演出を出す（問題を開く・もう一度読む・正解・とじる）
  function remoteFx(m, beforeOpen, scored) {
    var stale = !m.at || Date.now() + srv.off - m.at > 30 * 60e3;
    var q2 = stale ? 0 : Number(m.q) || 0, qs2 = Number(m.qs) || 0, first = rqs < 0;
    // 管理人が画面を切りかえたら、同じ画面に移る（連絡を見ている人は動かさない）。四隅の得点も管理人に合わせる（PCだけに出る）
    var vw2 = String(m.vw || ''), vs2 = Number(m.vs) || 0, md = document.body.getAttribute('data-mode');
    var writing = md === 'ren' && !!document.querySelector('.ren-sheet:not([hidden])');   // 連絡を書いている途中なら動かさない
    if (!stale && VIEWS[vw2] && (first || vs2 !== rvs) && md !== vw2 && !writing) { go(vw2, true); rq = -1; }
    if (m.vs != null) rvs = vs2;
    var rv2 = Number(m.rv) || 0;
    if (rrv >= 0 && rv2 !== rrv) { try { document.dispatchEvent(new CustomEvent('ren:pull')); } catch (e) {} }   // 管理人が連絡を変えたので、すぐ読みなおす
    rrv = rv2;
    if (m.qr != null) { var qr2 = m.qr ? 1 : 0; if (!stale && (first || qr2 !== rqr)) qrSet(!!qr2); rqr = qr2; }
    if (m.cn != null) { var cn2 = m.cn ? 1 : 0; if (!stale && (first || cn2 !== rcn) && corners && corners.hidden === !!cn2) setCorners(!!cn2, true); rcn = cn2; }
    var wins = [];
    for (var k in S.opened) { var t = S.opened[k]; if (t >= 0 && beforeOpen[k] !== t) wins.push([Number(k), t]); }
    if (!first) { if (wins.length) SND.win(); else if (scored) SND.up(); }
    wins.forEach(function (w) {
      if (cur === w[0] && !qd.hidden) showWin(w[0], w[1], function () { closeQ(true); burst(w[0], w[1]); });
      else if (!first) burst(w[0], w[1]);
    });
    var fresh = false;   // この画面で問題文を最初から流しはじめたか
    if (!first && !winning) {
      if (q2 && (q2 !== rq || qs2 !== rqs)) {
        fresh = true;
        if (q2 === cur && !qd.hidden) { karaoke(q(q2).text); playVoice(q(q2).voice); }     // もう一度読む
        else openQ(q2, onBoard() ? cellOf(q2) : null);
      } else if (!q2 && rq && cur === rq) closeQ(true);   // 自分で開いた出題ずみの問題は、管理人がとじても閉じない
    } else if (first && q2 && document.body.getAttribute('data-mode') !== 'menu') openQ(q2, null);
    // 一時停止（管理人がすぐ反映オンのときだけ押せる）：問題文の流れを止める・続きから流す。カウントダウンは cv で合わせる
    var pz2 = !stale && m.pz && q2 && cur === q2 ? 1 : 0;
    if (pz2 && first) showAll();   // 一時停止中に開きなおした画面は、問題文を全部出しておく
    if (!!pz2 !== pz) setPz(!!pz2, true);
    // カウントダウン：管理人が開いている問題を見ているときだけ出す
    // 2026-12-19 オーナーの指摘「問題は確かにスタートするが、シンキングタイムまで手元の時間を反映してる」：
    // 本人の補足「同期オンならそれでいいが、確定→つまりみんなにとっていまからシンキングタイム」：
    // すぐ反映オフで確定して、この画面で問題文を最初から流したときは、管理人の経過は持ちこまず、秒数いっぱいから数えはじめる。すぐ反映オン（lv）のときは管理人のスマホと連動。
    // そのあとは、管理人が止める・動かす・秒数を変えたとき（cv が変わったとき）だけ、管理人の残り秒数に合わせる（送られてからの時間を引く）
    var cv2 = Number(m.cv) || 0;
    if (q2 && cur === q2 && cdFor(q(q2))) {
      if (fresh && !m.lv) cdSet(CD + (reduce ? 0 : 480), true);
      else if ((fresh || first || cv2 !== rcv || !cdOn) && m.cdl != null) {
        var lag = Math.max(0, Date.now() + srv.off - Number(m.at || 0));
        cdSet(m.cdr ? Math.max(0, Number(m.cdl) - lag) : Number(m.cdl), !!m.cdr);
      }
    } else cdHide();
    rcv = cv2;
    var an2 = stale ? 0 : Number(m.an) || 0;
    paintAns(!!cur && an2 === cur, !first && an2 !== ran);
    // 35番の写真の全画面：管理人のスマホの操作（全画面のオンオフ・再生/一時停止・早送り・巻き戻し）にPCを合わせる
    if (!stale && q2 === PH && cur === PH && phS) {
      var pf2 = m.pf ? 1 : 0, phv2 = Number(m.phv) || 0, entered = false;
      if (pf2 && !phS.full) { enterFs(); entered = true; }
      else if (!pf2 && phS.full) exitFs();
      if (pf2 && (entered || phv2 !== rphv)) fsSet(Math.max(0, Math.min(phS.steps.length - 1, Number(m.pk) || 0)), !!m.pp);
      rphv = phv2;
    }
    rq = q2; rqs = qs2; ran = an2;
  }
  var ran = 0;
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
        if (admin && !j.v && lastV < 0) { lastV = 0; if (used()) markPending(); }   // まだだれも書いていなければ、この端末の記録を「確定」で出せるようにする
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
  // n はマスの番号（1〜50）。35番は写真の問題。ほかは「何枚目に開いたか」（S.ord）で中身が決まる。1000〜 は 📦 アーカイブ
  function q(n) {
    if (n >= ARC) return mk((D.archive || [])[n - ARC] || {}, 0, true);
    if (n === PH) return mk(D.photo || {}, 0);
    if (MAN && S.fz.indexOf(n) >= 0) return mk(MAN, 0);
    var k = slotOf(n), it = k ? seq()[k - 1] : null, x = it ? it.x : {};
    if (x.copy) return mk(copyX(n, x), k);
    return mk(x, k);
  }
  // ⚡ボタンでだけ出すカード（questions.js で manual: true。いまは青天の霹靂）。ランダムの中には入れない
  var MAN = (D.cards || []).filter(function (c) { return c && c.manual; })[0] || null;
  function rawX(n) { if (n === PH || n >= ARC) return null; if (MAN && S.fz.indexOf(n) >= 0) return MAN; var k = slotOf(n), it = k ? seq()[k - 1] : null; return it ? it.x : null; }
  // 「1つ前に引いたカードと同じ効果」のカード（questions.js で copy: true）。⚡のカードと、同じ copy のカードは飛ばして、その前のカードの効果を使う
  function copyX(n, x) {
    var o = Number(S.ord[n]) || 0, best = 0, pv = null;
    for (var key in S.ord) {
      var m = Number(key), om = Number(S.ord[key]) || 0;
      if (om >= o || om <= best || S.opened[m] === undefined) continue;
      var y = rawX(m);
      if (!y || !y.card || y.manual || y.copy) continue;
      best = om; pv = y;
    }
    var r = {}; for (var a in x) r[a] = x[a];
    if (pv) {
      r.pt = pv.pt; r.gift = pv.gift; r.rest = pv.rest; r.card = pv.card;
      r.q = String(x.q || '') + '\n→ 前のカード「' + String(pv.q || '').split('\n')[0] + '」と同じ効果';
    } else r.q = String(x.q || '') + '\n→ 前に引いたカードがないので、効果なし';
    return r;
  }
  function mk(x, k, arc) {
    var media = x.video ? { kind: 'video', src: String(x.video) } : x.img ? { kind: 'img', src: String(x.img) } : null;
    var card = x.card === 'jama' || x.card === 'tasuke' ? x.card : '', gift = card ? Math.max(0, Number(x.gift) || 0) : 0;
    var ph = Array.isArray(x.photos) && x.photos.length ? { src: x.photos.map(String), faces: Array.isArray(x.faces) ? x.faces : [] } : null;
    var rk = Math.round(Number(x.rank)) || 0; rk = Math.max(-2, Math.min(2, rk));
    return { text: x.q != null ? String(x.q) : '', pt: card ? (gift ? gift * 3 : Number(x.pt) || 0) : Number(x.pt) > 0 ? Number(x.pt) : 10, media: media, ph: ph, card: card, dbl: !!x.double, rk: rk,
      gift: gift, rest: card ? Math.max(0, Math.round(Number(x.rest)) || 0) : 0, no: Number(x.no) || 0, arc: !!arc,
      ans: !arc && !card && x.a != null ? String(x.a) : '', pic: x.pic ? String(x.pic) : '', voice: x.voice ? String(x.voice) : '', art: ARTS.indexOf(x.art) >= 0 ? x.art : '', sp: '', gh: k % GN, k: k };
  }
  // 写真のマス（35番）は数えないので、それより後に開いたマスは1つ前の中身になる
  // ⚡で青天の霹靂にしたマスも数えない（差しこみなので、ほかのマスの中身はずれない）
  function slotOf(n) {
    var o = Number(S.ord && S.ord[n]) || 0; if (!o) return 0;
    var p = Number(S.ord[PH]) || 0, k = p && p < o ? o - 1 : o;
    for (var j = 0; j < S.fz.length; j++) { var f = Number(S.ord[S.fz[j]]) || 0; if (f && f < o) k--; }
    return Math.max(1, k);
  }
  /* ---------- 開いた順番で中身を決める（ゲームごとの数 S.seed で決まるので、管理人と見る人で同じになる） ---------- */
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function mix(a, r) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(r() * (j + 1)), x = a[j]; a[j] = a[k]; a[k] = x; } return a; }
  var GN = 50, SP = { jump: '指定ジャンプアップ', card: 'ジャンプアップ' }, sq = { seed: -1, s: null };
  function seq() {
    var sd = Number(S.seed) || 1;
    if (sq.seed === sd && sq.s) return sq.s;
    var r = rng(sd * 31 + 7919), L = N - 1, ty = [], k, i;
    for (k = 0; k < L; k++) ty.push('q');
    // 1) カードの場所と順番：cardPlan.blocks の区切りごとに、決まったカードを1枚ずつ（区切りの中の場所も順番もゲームごとにばらばら）。
    //    1枚目は問題。書いた枚数だけ出して、出しきったらあとは問題だけ（循環しない）。⚡のカード（manual）はここに入れない
    var plan = D.cardPlan || {}, blocks = Array.isArray(plan.blocks) ? plan.blocks : [];
    var C = (D.cards || []).filter(function (c) { return c && c.no && !c.manual; }), byNo = {}, order = [], from = 0;
    C.forEach(function (c) { byNo[c.no] = c; });
    blocks.forEach(function (bk) {
      var lo = from, hi = Math.min(L, Number(bk.to) || 0); from = Math.max(from, hi);
      var nos = (bk.cards || []).filter(function (no) { return byNo[no]; }), cand = [];
      for (i = lo; i < hi; i++) if (i > 0) cand.push(i);
      var cnt = Math.min(cand.length, nos.length), best = [], bs = 1e9;
      for (var tr = 0; tr < 80 && bs > 0; tr++) {   // カードがなるべく続かない置きかたを選ぶ
        var pk = mix(cand, r).slice(0, cnt).sort(function (x, y) { return x - y; }), sc = 0;
        pk.forEach(function (p, j) { if (j ? pk[j - 1] === p - 1 : p > 0 && ty[p - 1] === 'c') sc++; });
        if (sc < bs) { bs = sc; best = pk; }
      }
      best.forEach(function (p) { ty[p] = 'c'; });
      mix(nos, r).slice(0, cnt).forEach(function (no) { order.push(no); });
    });
    // 3) 問題：70問をばらばらの順で
    var qq = mix(D.questions || [], r), qi = 0, ci = 0, res = [];
    for (k = 0; k < L; k++) res.push(ty[k] === 'c' ? { x: byNo[order[ci++]] || {}, t: 'c' } : { x: qq[qi++] || {}, t: 'q' });
    sq = { seed: sd, s: res };
    return res;
  }
  function nextOrd() { var m = 0; for (var key in S.ord) m = Math.max(m, Number(S.ord[key]) || 0); return Math.min(N, m + 1); }
  // カードでお休みのチーム（仮病・1泊旅行）。引いたあと、その数の問題が開いて、次の問題が開くまで「お休み」
  function resting(t) {
    for (var key in S.opened) {
      if (S.opened[key] !== t) continue;
      var n = Number(key), d = q(n); if (!d.rest) continue;
      var k0 = Number(S.ord[n]) || 0, c = 0;
      for (var m in S.ord) if (Number(S.ord[m]) > k0 && S.opened[m] !== undefined && !q(Number(m)).card) c++;
      if (c <= d.rest) return true;
    }
    return false;
  }
  var GC = ['#fff8ec', '#e6f2ff', '#f1e6ff', '#e6fbe8', '#ffeef3', '#fffadc', '#eef0f3', '#ffe8d4', '#dcf6f3', '#f7ecdc'];
  function ghost(i) {
    var bt = i % 5, ey = (i * 3) % 8, mo = (i * 5 + 2) % 7, ac = (i * 7 + 3) % 11, ar = Math.floor(i / 5) % 3, col = GC[(i * 3 + 1) % 10];
    var P = [{ r: 28, cy: 48, h: 84, s: 1 }, { r: 22, cy: 40, h: 87, s: .85 }, { r: 33, cy: 52, h: 85, s: 1.15 }, { r: 28, cy: 48, h: 84, s: 1 }, { r: 28, cy: 47, h: 0, s: 1 }][bt];
    var r = P.r, cy = P.cy, x0 = 60 - r, x1 = 60 + r, top = cy - r, sk = ' stroke="#2a1a0c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    var o = '<ellipse cx="60" cy="95" rx="' + (r - 2) + '" ry="4" fill="#000" opacity=".28"/>';
    o += bt === 3 ? '<g transform="rotate(-11 60 64)">' : '<g>';
    var body;
    if (bt === 4) body = 'M32 ' + cy + 'A28 28 0 0 1 88 ' + cy + 'C88 64 81 75 71 81C62 87 65 95 77 93C63 101 44 95 40 83C35 75 32 64 32 ' + cy + 'Z';
    else {
      var n = 3 + (i >> 1) % 4, w = (x1 - x0) / n, zig = (i >> 2) % 2;
      body = 'M' + x0 + ' ' + P.h + 'V' + cy + 'A' + r + ' ' + r + ' 0 0 1 ' + x1 + ' ' + cy + 'V' + P.h;
      for (var k = 0; k < n; k++) { var xa = x1 - w * k, xb = xa - w; body += zig ? 'L' + (xa - w / 2).toFixed(1) + ' ' + (P.h - 7) + 'L' + xb.toFixed(1) + ' ' + P.h : 'Q' + (xa - w / 2).toFixed(1) + ' ' + (P.h - 10) + ' ' + xb.toFixed(1) + ' ' + P.h; }
      body += 'Z';
    }
    o += '<path d="' + body + '" fill="' + col + '"' + sk + '/>';
    var ay = cy + 10;
    if (ar === 0) o += '<path d="M' + x0 + ' ' + ay + 'c-8 2-12 8-12 13 6 0 10-3 12-6M' + x1 + ' ' + ay + 'c8 2 12 8 12 13-6 0-10-3-12-6" fill="' + col + '"' + sk + '/>';
    else if (ar === 1) o += '<path d="M' + (x0 + 1) + ' ' + (ay - 2) + 'c-9-2-13-10-11-17 6 2 10 7 12 11M' + (x1 - 1) + ' ' + (ay - 2) + 'c9-2 13-10 11-17-6 2-10 7-12 11" fill="' + col + '"' + sk + '/>';
    var s = P.s, lx = 60 - 10 * s, rx = 60 + 10 * s, yy = cy + 2, ink = '#2a1a0c', ln = ' fill="none" stroke="' + ink + '" stroke-width="2.8" stroke-linecap="round"';
    function dot(x, big) { return '<ellipse cx="' + x + '" cy="' + yy + '" rx="' + (big ? 5 : 4) + '" ry="' + (big ? 7 : 5.5) + '" fill="' + ink + '"/><circle cx="' + (x + 1.6) + '" cy="' + (yy - (big ? 2.6 : 2)) + '" r="' + (big ? 2.2 : 1.5) + '" fill="#fff"/>'; }
    function arc(x, up) { return '<path d="M' + (x - 5) + ' ' + (yy + (up ? 2 : -1)) + 'q5 ' + (up ? -7 : 6) + ' 10 0"' + ln + '/>'; }
    if (ey === 0) o += dot(lx) + dot(rx);
    else if (ey === 1) o += dot(lx, 1) + dot(rx, 1);
    else if (ey === 2) o += arc(lx, 1) + arc(rx, 1);
    else if (ey === 3) [lx, rx].forEach(function (x) { o += '<path d="M' + (x - 4) + ' ' + (yy - 4) + 'l8 8m0-8l-8 8"' + ln + '/>'; });
    else if (ey === 4) o += dot(lx) + arc(rx, 1);
    else if (ey === 5) o += arc(lx, 0) + arc(rx, 0);
    else if (ey === 6) [lx, rx].forEach(function (x) { o += '<circle cx="' + x + '" cy="' + yy + '" r="5.5"' + ln + ' stroke-width="2.2"/><circle cx="' + x + '" cy="' + yy + '" r="2" fill="' + ink + '"/>'; });
    else [lx, rx].forEach(function (x) { o += '<circle cx="' + x + '" cy="' + yy + '" r="6.5" fill="#fff" stroke="' + ink + '" stroke-width="2.2"/><circle cx="' + (x + 2.4) + '" cy="' + (yy + 1) + '" r="3" fill="' + ink + '"/>'; });
    if ((i % 4) !== 1) o += '<ellipse cx="' + (lx - 7) + '" cy="' + (cy + 12) + '" rx="5" ry="3" fill="#ff9a9a" opacity=".8"/><ellipse cx="' + (rx + 7) + '" cy="' + (cy + 12) + '" rx="5" ry="3" fill="#ff9a9a" opacity=".8"/>';
    var my = cy + 13;
    if (mo === 0) o += '<path d="M55 ' + my + 'q5 5 10 0"' + ln + '/>';
    else if (mo === 1) o += '<ellipse cx="60" cy="' + (my + 1) + '" rx="3.5" ry="4.5" fill="' + ink + '"/>';
    else if (mo === 2) o += '<path d="M53 ' + (my - 1) + 'h14q0 9-7 9t-7-9z" fill="' + ink + '"/><path d="M56.5 ' + (my + 5) + 'q3.5-4 7 0q-3.5 3-7 0z" fill="#ff7b8f"/>';
    else if (mo === 3) o += '<path d="M52 ' + (my + 1) + 'q2-3 4 0t4 0 4 0 4 0"' + ln + ' stroke-width="2.4"/>';
    else if (mo === 4) o += '<path d="M53 ' + my + 'q7 6 14 0"' + ln + '/><path d="M55.5 ' + (my + 1.6) + 'l1.5 4 1.5-3.4zM61.5 ' + (my + 2) + 'l1.5 3.4 1.5-4z" fill="#fff" stroke="' + ink + '" stroke-width="1.2" stroke-linejoin="round"/>';
    else if (mo === 6) o += '<ellipse cx="60" cy="' + (my + 2) + '" rx="4.5" ry="7" fill="' + ink + '"/><ellipse cx="60" cy="' + (my + 5) + '" rx="2.6" ry="2.4" fill="#ff7b8f"/>';
    var hk = ' stroke="#2a1a0c" stroke-width="2.4" stroke-linejoin="round"';
    if (ac === 1) o += '<path d="M45 ' + (top + 3) + 'L58 ' + (top - 24) + 'Q64 ' + (top - 29) + ' 71 ' + (top - 21) + 'L66 ' + (top - 16) + 'L75 ' + (top + 3) + 'Z" fill="#4a3470"' + hk + '/><rect x="47" y="' + (top - 4) + '" width="26" height="5" rx="1" fill="#e0b25a"/><ellipse cx="60" cy="' + (top + 3) + '" rx="24" ry="5" fill="#3b2a5c"' + hk + '/>';
    else if (ac === 2) { var bx = 60 + r * .62, by = top + r * .32; o += '<path d="M' + bx + ' ' + by + 'l-10-7v14zM' + bx + ' ' + by + 'l10-7v14z" fill="#ff6b8a"' + hk + '/><circle cx="' + bx + '" cy="' + by + '" r="3.4" fill="#ff8fa6"' + hk + '/>'; }
    else if (ac === 3) o += '<path d="M47 ' + (top + 5) + 'L45 ' + (top - 10) + 'L53 ' + (top - 2) + 'L60 ' + (top - 14) + 'L67 ' + (top - 2) + 'L75 ' + (top - 10) + 'L73 ' + (top + 5) + 'Z" fill="#ffd23f"' + hk + '/><circle cx="60" cy="' + (top - 1) + '" r="2.2" fill="#e0563b"/>';
    else if (ac === 4) o += '<rect x="48" y="' + (top - 21) + '" width="24" height="23" rx="2" fill="#2b2b33"' + hk + '/><rect x="48" y="' + (top - 6) + '" width="24" height="5" fill="#c1502e"/><rect x="40" y="' + (top) + '" width="40" height="5" rx="2.5" fill="#2b2b33"' + hk + '/>';
    else if (ac === 5) o += '<ellipse cx="60" cy="' + (top - 9) + '" rx="17" ry="4.5" fill="none" stroke="#ffd23f" stroke-width="3.4"/>';
    else if (ac === 6) o += '<path d="M49 ' + (top + 4) + 'L60 ' + (top - 22) + 'L71 ' + (top + 4) + 'Z" fill="#5fc8ff"' + hk + '/><circle cx="56" cy="' + (top - 4) + '" r="2" fill="#fff"/><circle cx="63" cy="' + (top - 10) + '" r="2" fill="#fff"/><circle cx="62" cy="' + (top + 0) + '" r="2" fill="#ffd23f"/><circle cx="60" cy="' + (top - 23) + '" r="4" fill="#ff6b8a"' + hk + '/>';
    else if (ac === 7) { var fx = 60 - r * .6, fy = top + r * .32, f = ''; for (var q2 = 0; q2 < 5; q2++) { var an = q2 / 5 * Math.PI * 2; f += '<circle cx="' + (fx + Math.cos(an) * 4.6).toFixed(1) + '" cy="' + (fy + Math.sin(an) * 4.6).toFixed(1) + '" r="3.8" fill="#ffb3c8" stroke="#2a1a0c" stroke-width="1.6"/>'; } o += f + '<circle cx="' + fx + '" cy="' + fy + '" r="2.8" fill="#ffd23f" stroke="#2a1a0c" stroke-width="1.6"/>'; }
    else if (ac === 8) o += '<circle cx="' + lx + '" cy="' + yy + '" r="8" fill="#bfe6ff" fill-opacity=".3" stroke="#2a1a0c" stroke-width="2.4"/><circle cx="' + rx + '" cy="' + yy + '" r="8" fill="#bfe6ff" fill-opacity=".3" stroke="#2a1a0c" stroke-width="2.4"/><path d="M' + (lx + 8) + ' ' + yy + 'h' + (rx - lx - 16) + '"' + ln + ' stroke-width="2.4"/>';
    else if (ac === 9) { var sy = cy + 20; o += '<path d="M' + (x0 + 1) + ' ' + sy + 'Q60 ' + (sy + 9) + ' ' + (x1 - 1) + ' ' + sy + 'V' + (sy + 7) + 'Q60 ' + (sy + 16) + ' ' + (x0 + 1) + ' ' + (sy + 7) + 'Z" fill="#e0563b"' + hk + '/><path d="M' + (x1 - 12) + ' ' + (sy + 6) + 'l3 14 7-2-3-13z" fill="#e0563b"' + hk + '/>'; }
    else if (ac === 10) o += '<path d="M60 ' + (top + 1) + 'q0-8-1-12" fill="none" stroke="#3f8a3c" stroke-width="2.6" stroke-linecap="round"/><path d="M59 ' + (top - 10) + 'q-10-6-15 1q8 5 15-1zM59 ' + (top - 10) + 'q9-7 15-2q-7 6-15 2z" fill="#6cc46a"' + hk + '/>';
    return o + '</g>';
  }
  // 特別なマスの絵
  var SPART = {
    jump: '<ellipse cx="60" cy="95" rx="30" ry="4" fill="#000" opacity=".28"/><circle cx="60" cy="52" r="34" fill="#e0563b" stroke="#2a1a0c" stroke-width="3"/><circle cx="60" cy="52" r="24" fill="#fff8ec"/><circle cx="60" cy="52" r="14" fill="#e0563b"/><circle cx="60" cy="52" r="5" fill="#fff8ec"/><path d="M14 92Q22 30 56 49" fill="none" stroke="#ffd23f" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/><path d="M47 40l11 10-14 5z" fill="#ffd23f" stroke="#2a1a0c" stroke-width="2.4" stroke-linejoin="round"/>',
    card: '<ellipse cx="60" cy="95" rx="28" ry="4" fill="#000" opacity=".28"/><g transform="rotate(-8 60 50)"><rect x="34" y="10" width="52" height="78" rx="7" fill="#fff4cf" stroke="#2a1a0c" stroke-width="3"/><rect x="39" y="15" width="42" height="68" rx="4" fill="none" stroke="#e0b25a" stroke-width="2"/><path d="M60 26l4.2 8.6 9.4 1.4-6.8 6.6 1.6 9.4-8.4-4.4-8.4 4.4 1.6-9.4-6.8-6.6 9.4-1.4z" fill="#ffd23f" stroke="#2a1a0c" stroke-width="2.2" stroke-linejoin="round"/><path d="M48 76V64h-6l18-12 18 12h-6v12z" fill="#5fae6e" stroke="#2a1a0c" stroke-width="2.4" stroke-linejoin="round"/></g><path d="M18 30l3 6 6 1-4.5 4 1 6-5.5-3-5.5 3 1-6-4.5-4 6-1zM100 66l2 4 4 .6-3 3 .7 4-3.7-2-3.7 2 .7-4-3-3 4-.6z" fill="#ffd23f"/>'
  };
  // 得点の付けかえ用：マスごとに入れた点（古い記録は配点で数える）
  if (!S.gave) S.gave = {};
  if (used() && !Number(S.since)) S.since = Date.now();   // 前の版の記録は、いまから12時間
  if (expired()) { clearGame(); save(); }

  /* ---------- 音（問題を開く・正解・点が入ったときだけ。メニューやボタンの音は出さない：オーナーの指示）Web Audio。ファイルは使わない ---------- */
  var ac = null;
  // 見る人の端末だけの音のオン・オフ（2026-12-19 オーナーの指示「ユーザー側も、音のオンオフできるように」）。この端末にだけ効き、PCやほかの人には届かない
  var SEL_KEY = 'relics-quiz-se-local', seLocal = true;
  try { seLocal = localStorage.getItem(SEL_KEY) !== '0'; } catch (e) {}
  function muted() { return !admin && !seLocal; }
  function tone(freqs, len, type, vol) {
    if (muted()) return;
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
  /* ---------- 効果音（2026-12-19 オーナーの指示「問題出題時に効果音を出すように…チャンスカード時も同様でいい。管理者モードで音はオンオフにできる」）
     音源は OtoLogic（https://otologic.jp、CC BY 4.0）。se/ に置いた mp3 を WebAudio で鳴らす。クレジットはメニューの下に表記。
     本人「順番にループでいいと思う」：問題は q01〜q14（ホラーアクセント01〜14）、チャンスカードは c01〜c02（上昇01・02）を、開いた順に1つずつ進めてループ。
     何番目の音かは「その種類のマスが何枚目に開いたか」（S.ord）で決めるので、管理人のスマホとPCで同じ音になる。対応は se/README.md
     管理人のメニューの「効果音」でオン・オフ（S.se、確定・すぐ反映でPCにも届く）。ブラウザは画面を一度押すまで音を出さないので、PCには案内を出す */
  var SE_SRC = { q: [], card: ['se/c01.mp3', 'se/c02.mp3'] }, seBuf = {}, seHint = null, seNow = null;
  for (var si = 1; si <= 14; si++) SE_SRC.q.push('se/q' + (si < 10 ? '0' : '') + si + '.mp3');
  if (S.se !== 0) S.se = 1;
  function seLoad(k) {   // k は mp3 の場所
    if (seBuf[k] !== undefined) return; seBuf[k] = null;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      fetch(k).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); })
        .then(function (b) { return new Promise(function (ok, ng) { ac.decodeAudioData(b, ok, ng); }); })
        .then(function (buf) { seBuf[k] = buf; }).catch(function () { seBuf[k] = false; });
    } catch (e) { seBuf[k] = false; }
  }
  // 鳴らせたら true（音源がない・オフのときは false。そのときは今までの短い音を鳴らす）
  function seKind(d) { return d.arc || d.sp ? '' : d.card === 'tasuke' ? 'card' : !d.card ? 'q' : ''; }
  // そのマスが、同じ種類（問題／チャンスカード）の中で何枚目に開いたか（0から）。まだ開いていなければ0
  function seIdx(n, k) {
    var o = Number(S.ord && S.ord[n]) || 0, c = 0; if (!o) return 0;
    for (var m in S.ord) { if (Number(S.ord[m]) < o && seKind(q(Number(m))) === k) c++; }
    return c;
  }
  function stopSe() {
    var x = seNow; seNow = null; if (!x || !ac) return;
    try { x.g.gain.setTargetAtTime(0, ac.currentTime, .12); x.src.stop(ac.currentTime + .6); } catch (e) {}
  }
  function playSe(k, n) {
    if (S.se === 0 || muted()) return true;   // オフのとき（管理人のオフ・この端末のオフ）は何も鳴らさない
    var list = SE_SRC[k], path = list[seIdx(n, k) % list.length], b = seBuf[path];
    if (!b) { seLoad(path); b = seBuf[list[0]]; }   // まだ読みこめていなければ、最初の音で代わりに鳴らす
    if (!b || !ac) return false;
    try {
      if (ac.state === 'suspended') ac.resume();
      stopSe();
      var src = ac.createBufferSource(), g = ac.createGain(); g.gain.value = .9;
      src.buffer = b; src.connect(g); g.connect(ac.destination); src.start();
      seNow = { src: src, g: g };
      return true;
    } catch (e) { return false; }
  }
  function paintSeHint() { if (seHint) seHint.hidden = admin || S.se === 0 || !seLocal || !ac || ac.state === 'running' || !seBuf[SE_SRC.q[0]]; }
  function seUnlock() { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume().then(paintSeHint, paintSeHint); } catch (e) {} paintSeHint(); }
  document.addEventListener('pointerdown', seUnlock, { capture: true });
  document.addEventListener('keydown', seUnlock, { capture: true });
  var mSe = null;
  function setSe(v, fromServer) {
    v = v ? 1 : 0;
    if (v !== S.se) { S.se = v; if (!fromServer) save(); if (!v) stopSe(); }
    paintSeBtn(); paintSeHint();
  }
  // 管理人：みんなの効果音（S.se）／見る人：この端末だけ（seLocal）
  function paintSeBtn() {
    if (!mSe) return;
    var on = admin ? S.se !== 0 : seLocal;
    mSe.setAttribute('aria-checked', on ? 'true' : 'false'); mSe.querySelector('small').textContent = on ? 'ON' : 'OFF';
    mSe.setAttribute('aria-label', admin ? '効果音（問題とチャンスカードのとき。みんなの画面にも届きます）' : '音（この端末だけ。ほかの人の画面は変わりません）');
    var lb = mSe.firstChild; if (lb && lb.nodeType === 3) lb.textContent = admin ? '効果音 ' : '音 ';
  }
  // 1MBほどなので、最初の2つはすぐ、残りは少しおいて読みこんでおく
  seLoad(SE_SRC.q[0]); seLoad(SE_SRC.card[0]);
  setTimeout(function () { SE_SRC.q.concat(SE_SRC.card).forEach(seLoad); }, 3000);
  /* ---------- 問題の声（questions.js の voice に mp3 を書いた問題だけ。開くと流れ、「もう一度読む」でもう一度。2026-12-13 オーナーの指示） ---------- */
  var vo = null, voBtn = null, SILENT = 'data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';
  function voEl() { if (!vo) { vo = new Audio(); vo.preload = 'auto'; } return vo; }
  // スマホやPCのブラウザは、画面を一度も押していないと音を出させない。最初に押したときに、無音を鳴らして許可をもらっておく
  function voUnlock() {
    var a = voEl(); if (a.src && !/^data:/.test(a.src)) return;
    a.muted = true; a.src = SILENT;
    var p = a.play(); if (p && p.then) p.then(function () { if (a.src === SILENT) { a.pause(); a.muted = false; } }, function () { if (a.src === SILENT) a.muted = false; });
  }
  document.addEventListener('pointerdown', voUnlock, { once: true, capture: true });
  document.addEventListener('keydown', voUnlock, { once: true, capture: true });
  function stopVoice() { if (vo) { try { vo.pause(); } catch (e) {} } if (voBtn) voBtn.hidden = true; }
  function playVoice(src) {
    stopVoice();
    if (!src) return;
    var a = voEl(); a.muted = false;
    if (a.getAttribute('data-src') !== src) { a.src = src; a.setAttribute('data-src', src); }
    try { a.currentTime = 0; } catch (e) {}
    var p = a.play();
    // 流せなかったとき（まだ画面を押していない見る人の画面など）は、問題の右上に「声を流す」ボタンを出す
    if (p && p.catch) p.catch(function () { if (voBtn && cur && !qd.hidden) voBtn.hidden = false; });
  }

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
  function go(mode, remote) {
    if (mode !== 'board' && mode !== 'score' && mode !== 'kikaku' && mode !== 'ren') mode = 'menu';
    if (admin && !remote && VIEWS[mode] && mode !== vw) { vw = mode; vs = Date.now(); setTimeout(markPending, 0); }   // 管理人が切りかえた画面を、見る人の画面にも送る
    closeQ(true);
    document.body.setAttribute('data-mode', mode);
    if (mode === 'menu') { unlock(); paintMenu(); window.scrollTo(0, 0); requestAnimationFrame(fitTitle); }
    else if (mode === 'ren') { unlock(); window.scrollTo(0, 0); }   // 連絡は縦のまま
    else lockLandscape();
    try { document.dispatchEvent(new CustomEvent('quiz:mode', { detail: mode })); } catch (e) {}
    if (history.replaceState) history.replaceState(null, '', mode === 'menu' ? location.pathname : '#' + mode);
    paintTeams();
    if (mode === 'kikaku') requestAnimationFrame(function () { snapGame(false); });
    if (mode === 'board' && !reduce) waveIn();
  }
  // 30マスを開いたとき、左上から斜めに波のように並べる
  var waveT = 0;
  function waveIn() {
    cells.forEach(function (c, n) { if (c) { var i = n - 1; c.style.setProperty('--d', (((i % COLS) + Math.floor(i / COLS)) * 0.035).toFixed(3) + 's'); } });
    grid.classList.remove('enter'); void grid.offsetWidth; grid.classList.add('enter');
    clearTimeout(waveT); waveT = setTimeout(function () { grid.classList.remove('enter'); }, 900);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-go]');
    if (b) go(b.getAttribute('data-go'));
  });

  /* ---------- チームの得点（どの画面にも出す） ---------- */
  var bTeams = $('.b-teams');
  var barShown = S.scores.slice();
  /* 見る人の作戦メモ：チームをえらんでマスを押すと、そのチームの色の印がつく（4チーム分とも残る）。自分の画面だけで、だれにも送らない。更新ボタンで消える */
  var vSel = -1, memo = [{}, {}, {}, {}];
  bTeams.addEventListener('click', function (e) {
    var bt = e.target.closest('button[data-t]'); if (!bt || admin) return;
    var t = Number(bt.getAttribute('data-t'));
    vSel = vSel === t ? -1 : t;
    paintTeams(); paintCells();
  });
  function nudgeTeams() { bTeams.classList.remove('ask'); void bTeams.offsetWidth; bTeams.classList.add('ask'); setTimeout(function () { bTeams.classList.remove('ask'); }, 900); }
  function paintTeams(bumpT) {
    var bumps = Array.isArray(bumpT) ? bumpT : bumpT === undefined || bumpT === null ? [] : [bumpT];
    bTeams.innerHTML = '';
    for (var t = 0; t < 4; t++) {
      var li = document.createElement('li'); li.style.setProperty('--tc', 'var(--t' + t + ')');
      li.classList.toggle('pick', !admin && vSel === t);
      var bt = document.createElement('button'); bt.type = 'button'; bt.setAttribute('data-t', t);
      bt.setAttribute('aria-pressed', !admin && vSel === t ? 'true' : 'false');
      bt.setAttribute('aria-label', S.names[t] + ' ' + S.scores[t] + '点（押すとこのチームで、マスに作戦の印をつけられます）');
      var s = document.createElement('span'); s.textContent = S.names[t];
      if (resting(t)) { li.classList.add('rest'); var rs = document.createElement('i'); rs.className = 'rest-b'; rs.textContent = 'お休み'; s.appendChild(rs); }
      var b = document.createElement('b'); b.textContent = S.scores[t];
      if (bumps.indexOf(t) >= 0 && !reduce) { b.className = 'bump'; count(b, barShown[t], S.scores[t], 700); }
      barShown[t] = S.scores[t];
      bt.appendChild(s); bt.appendChild(b); li.appendChild(bt); bTeams.appendChild(li);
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
  function paintMenu() {}

  /* ---------- 30マス（シート3つ） ---------- */
  var grid = $('.grid'), cells = [];
  for (var i = 1; i <= N; i++) (function (n) {
    var c = document.createElement('button'); c.type = 'button'; c.className = 'cell'; c.textContent = n; c.setAttribute('data-n', n);
    c.addEventListener('click', function () {
      var key = n;
      if (admin) { openQ(key, c); return; }   // 管理人はどのマスももう一度開ける（正解したチームの付けかえ・取り消しのため）
      if (S.opened[key] !== undefined) { openQ(key, c); return; }   // 出題ずみのマスは、見る人も問題を見られる
      if (vSel < 0) { nudgeTeams(); return; }                    // まだチームをえらんでいない
      if (memo[vSel][key]) delete memo[vSel][key]; else memo[vSel][key] = 1;
      paintCell(key);
      if (memo[vSel][key] && !reduce) { c.classList.remove('mpop'); void c.offsetWidth; c.classList.add('mpop'); }
    });
    grid.appendChild(c); cells[n] = c;
  })(i);
  function cellOf(key) { return key >= 1 && key <= N ? cells[key] : null; }
  function paintCell(n) {   // n はマスの番号（1〜50）
    var c = cellOf(n); if (!c) return;
    var o = S.opened[n], used = o !== undefined, cn = n;
    // 2026-12-17 オーナーの指示「35はユーザーと管理者モードどちらもカメラアイコンはなくす」：写真問題のマスにも印は付けない
    // c.classList.toggle('ph35', admin && n === PH);
    c.classList.toggle('done', o === -1);
    c.classList.toggle('won', o >= 0);
    c.disabled = false;                      // 管理人：どのマスももう一度開ける（押しまちがいの付けかえ）。見る人：出題ずみのマスは問題を見られる
    // 作戦の印は4チーム分とも残して見せる（チームを切りかえても消えない。消えるのは更新ボタンだけ：オーナーの指示）
    var mt = admin || used ? [] : [0, 1, 2, 3].filter(function (t) { return !!memo[t][n]; });
    c.classList.toggle('memo', mt.length > 0);
    if (mt.length > 1) {
      var st = [], w = 7;
      mt.forEach(function (t, k) { st.push('color-mix(in srgb,var(--t' + t + ') 42%,#efece6) ' + (k * w) + 'px ' + ((k + 1) * w) + 'px'); });
      c.style.background = 'repeating-linear-gradient(135deg,' + st.join(',') + ')';
    } else c.style.removeProperty('background');
    var spc = used && !!q(n).sp;
    c.classList.toggle('spc', spc);
    c.textContent = spc ? '★' : used ? '' : cn;   // 番号は消す。特別なマスは開いたあと★
    if (o >= 0) c.style.setProperty('--tc', 'var(--t' + o + ')'); else if (mt.length) c.style.setProperty('--tc', 'var(--t' + (mt.indexOf(vSel) >= 0 ? vSel : mt[0]) + ')'); else c.style.removeProperty('--tc');
    c.setAttribute('aria-label', cn + '番' + (spc ? '・' + SP[q(n).sp] : '') + (o >= 0 ? '（' + S.names[o] + 'が正解・開いたマス' + (admin ? '・押すと付けかえ・取り消しができます' : '') + '）' : o === -1 ? (admin ? '（開いたマス・押すともう一度開けます）' : '（開いたマス・押すと問題を見られます）') : c.classList.contains('memo') ? '（作戦の印）' : ''));
  }
  function paintCells() { grid.setAttribute('aria-label', '問題のマス（1〜' + N + '）'); for (var n = 1; n <= N; n++) paintCell(n); }
  // 📦 アーカイブ：前の問題とカードから、ランダムに1つ出す（管理人だけ。点は入らない。過去資料としてのこす：オーナーの指示）
  var arcBtn = $('.b-arc'), arcLast = -1;
  if (arcBtn) arcBtn.addEventListener('click', function () {
    var A = D.archive || []; if (!admin || !A.length || (cur && !qd.hidden)) return;
    var k; do { k = Math.floor(Math.random() * A.length); } while (A.length > 1 && k === arcLast);
    arcLast = k; openQ(ARC + k, arcBtn);
  });
  // ⚡：押すと、次に開く新しいマス（写真の35番はのぞく）が青天の霹靂になる。もう一度押すと取りやめ（管理人だけ・この端末だけ）
  var ZKEY = 'relics-quiz-zap', zap = false, zapBtn = $('.b-zap');
  try { zap = localStorage.getItem(ZKEY) === '1'; } catch (e) {}
  function setZap(v) {
    zap = !!v && !!MAN; try { if (zap) localStorage.setItem(ZKEY, '1'); else localStorage.removeItem(ZKEY); } catch (e) {}
    if (!zapBtn) return;
    zapBtn.setAttribute('aria-pressed', zap ? 'true' : 'false');
    zapBtn.setAttribute('aria-label', zap ? '次に開くマスは青天の霹靂（押すと取りやめ）' : '次に開くマスを青天の霹靂にする');
    zapBtn.title = zap ? '次は青天の霹靂（押すと取りやめ）' : '次に開くマスを青天の霹靂にする';
  }
  if (zapBtn) { if (!MAN) zapBtn.remove(); else zapBtn.addEventListener('click', function () { if (admin) setZap(!zap); }); }
  setZap(zap);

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
    var c = cellOf(n); if (!c || reduce) return;
    c.classList.remove('hit', 'claim'); void c.offsetWidth; c.classList.add('claim');
    setTimeout(function () { c.classList.remove('claim'); }, 900);
    sparks(c, 'var(--t' + t + ')');
  }

  /* ---------- 問題（全画面） ---------- */
  var qd = $('.qd'), qText = $('.qd-text'), cur = 0, timer = 0, opening = 0, lastFocus = null;
  function karaoke(text) {
    clearInterval(timer); pz = false; paintPz();
    qText.innerHTML = '';
    // 行頭に来てはいけない文字（、。？）ょ など）は前の文字と、行末に残してはいけない文字（「（ など）は次の文字と、
    // 英数字の単語はひとかたまりにして、途中で改行しないようにする
    var NOSTART = '、。，．,.!?！？」』）)】〕〉》・ーぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ々〜～…:：;；', NOEND = '「『（(【〔〈《';
    var spans = [], grp = null, prev = '';
    var chars = typeof Intl !== 'undefined' && Intl.Segmenter ? Array.from(new Intl.Segmenter('ja', { granularity: 'grapheme' }).segment(text), function (g) { return g.segment; }) : Array.from(text);   // 絵文字（👰‍♀️ など）を割らない
    chars.forEach(function (ch) {
      var s = document.createElement('span');
      if (ch === '\n' || /\s/.test(ch)) { s.className = ch === '\n' ? 'br' : 'sp'; qText.appendChild(s); grp = null; prev = ''; return; }
      s.className = 'ch'; s.textContent = ch; spans.push(s);
      var join = grp && (NOSTART.indexOf(ch) >= 0 || NOEND.indexOf(prev) >= 0 || (/[A-Za-z0-9]/.test(ch) && /[A-Za-z0-9]/.test(prev)));
      if (join) {
        if (grp.className !== 'kw') { var w = document.createElement('span'); w.className = 'kw'; qText.replaceChild(w, grp); w.appendChild(grp); grp = w; }
        grp.appendChild(s);
      } else { qText.appendChild(s); grp = s; }
      prev = ch;
    });
    qText.setAttribute('aria-label', text);
    fitQ();
    if (reduce) { spans.forEach(function (s) { s.classList.add('on', 'old'); }); return; }
    kar = { spans: spans, k: 0 }; runKar();
  }
  // 1文字ごとの間（ミリ秒）。ふつうは長い文ほど少し速く、速さの設定（S.spd）で全体をのばしたり縮めたりする
  var kar = null;
  function runKar() {
    clearInterval(timer); timer = 0;
    if (!kar || kar.k >= kar.spans.length) return;
    var spans = kar.spans, base = Math.max(60, Math.min(140, 2600 / Math.max(1, spans.length)));
    timer = setInterval(function () {
      if (kar.k >= spans.length) { clearInterval(timer); timer = 0; setTimeout(function () { spans.forEach(function (s) { s.classList.add('old'); }); }, 500); return; }
      var s = spans[kar.k++]; s.classList.add('on');
      setTimeout(function () { s.classList.add('old'); }, 420);
    }, Math.round(base * SPF[S.spd - 1]));
  }
  function setSpd(v, fromServer) {
    v = Math.max(1, Math.min(5, v));
    if (v === S.spd) { paintSpd(); return; }
    S.spd = v; paintSpd();
    if (timer && kar && kar.spans[0] && kar.spans[0].parentNode) runKar();   // 流れている途中なら、その場で速さを変える
    if (!fromServer) save();
  }
  var spdBox = $('.qd-spd');
  function paintSpd() {
    if (!spdBox) return;
    spdBox.querySelector('b').textContent = SPDS[S.spd - 1];
    spdBox.querySelector('.qd-spd-m').disabled = S.spd <= 1;
    spdBox.querySelector('.qd-spd-p').disabled = S.spd >= 5;
    spdBox.setAttribute('aria-label', '問題文の速さ：' + SPDS[S.spd - 1]);
  }
  if (spdBox) {
    spdBox.querySelector('.qd-spd-m').addEventListener('click', function () { if (admin) setSpd(S.spd - 1); });
    spdBox.querySelector('.qd-spd-p').addEventListener('click', function () { if (admin) setSpd(S.spd + 1); });
  }
  // 問題文を枠に収まる大きさにする（長い文は小さく）。最後の行が1〜2文字だけになるときも、もう少し小さくして前の行にまとめる
  function fitQ() {
    qText.style.fontSize = '';
    var chs = qText.querySelectorAll('.ch'); if (!chs.length || !qText.clientHeight) return;
    qText.classList.toggle('long', chs.length > 40);
    var size = parseFloat(getComputedStyle(qText).fontSize), min = 12, guard = 0;
    function over() { return qText.scrollHeight > qText.clientHeight + 1 || qText.scrollWidth > qText.clientWidth + 1; }
    function orphan() {   // 改行（\n）で区切ったどの段落でも、最後の行が1〜2文字だけなら縮める
      var segs = [[]], kids = qText.querySelectorAll('.ch, .br');
      for (var i = 0; i < kids.length; i++) { if (kids[i].classList.contains('br')) segs.push([]); else if (kids[i].classList.contains('ch')) segs[segs.length - 1].push(kids[i]); }
      return segs.some(function (g) {
        if (g.length < 2) return false;
        var lastTop = g[g.length - 1].offsetTop, n = 0;
        if (g[0].offsetTop === lastTop) return false;
        for (var j = g.length - 1; j >= 0 && g[j].offsetTop === lastTop; j--) n++;
        return n <= 2;
      });
    }
    while ((over() || orphan()) && size > min && guard++ < 60) { size = Math.max(min, size * 0.95); qText.style.fontSize = size + 'px'; }
  }
  window.addEventListener('resize', function () { if (cur && !qd.hidden) fitQ(); });
  function showAll() { clearInterval(timer); timer = 0; if (kar) kar.k = kar.spans.length; Array.prototype.forEach.call(qText.querySelectorAll('.ch'), function (s) { s.classList.add('on', 'old'); }); }
  function openQ(n, c) {
    if (opening) clearTimeout(opening), opening = 0;
    clearTimeout(winT); winning = false; $('.qd-win').hidden = true; pz = false;
    cur = n; lastFocus = c;
    if (c && !reduce) { c.classList.remove('hit'); void c.offsetWidth; c.classList.add('hit'); sparks(c); }
    if (admin) { qs++; if (!Number(S.seed)) S.seed = 1 + Math.floor(Math.random() * 2147483646); if (n < ARC && S.opened[n] === undefined) { S.opened[n] = -1; S.ord[n] = nextOrd(); if (zap && MAN && n !== PH) { S.fz.push(n); setZap(false); } } save(); if (n < ARC) paintTeams(); }
    var d = q(n);
    if (admin) an = 0;
    if (admin && cdFor(d)) cdSet(CD + (reduce ? 0 : c ? 710 : 480), true); else cdHide();
    // 効果音：問題（写真問題も）とチャンスカードのとき。鳴らせなければ今までの短い音
    var seK = seKind(d);
    if (!(seK && playSe(seK, n))) SND.open();   // 文字が流れはじめるときに決めた秒数（ふつう15）になる
    paintAns(false);
    $('.qd-no b').textContent = n >= ARC ? '📦' : n;
    $('.qd-pt b').textContent = d.pt;
    var pic = $('.qd-art img'), svg = $('.qd-art svg');
    if (d.sp) { svg.setAttribute('viewBox', '0 -24 120 124'); svg.innerHTML = SPART[d.sp]; }
    else if (d.art) { svg.setAttribute('viewBox', '0 0 120 100'); svg.innerHTML = '<use href="#a-' + d.art + '"/>'; }
    else { svg.setAttribute('viewBox', '0 -24 120 124'); svg.innerHTML = ghost(d.gh); }
    var qin = $('.qd-in'); qin.classList.toggle('sp', !!d.sp); qin.setAttribute('data-sp', d.sp);
    qin.classList.toggle('plain', !d.sp);   // ふつうの問題は上の帯（番号・点・イラスト）を出さず、問題文を大きく
    var kind = $('.qd-kind'); kind.hidden = !d.card && !d.dbl && !d.arc; kind.setAttribute('data-k', d.card || (d.dbl ? 'dbl' : 'lend'));
    kind.textContent = (d.arc ? '📦 アーカイブ' + (d.card || d.dbl ? '・' : '') : '') + (d.card === 'jama' ? 'お邪魔カード' : d.card === 'tasuke' ? 'チャンスカード' : d.dbl ? '正解で持ち点が倍' : '');
    $('.qd-tag').textContent = d.sp ? '特別' : '早押し';
    $('.qd-who').textContent = d.arc ? '📦 前の問題（点は入りません）' : d.sp ? 'もらうチーム' : d.card ? '引いたチーム' : '正解したチーム';
    if (d.pic) { pic.src = d.pic; pic.hidden = false; svg.style.display = 'none'; }
    else { pic.removeAttribute('src'); pic.hidden = true; svg.style.display = ''; }
    qText.innerHTML = '';
    if (d.ph) showPhotos(d.ph); else showMedia(d.media);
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
      setTimeout(function () { if (cur === n && !qd.hidden) { karaoke(d.text); playVoice(d.voice); } }, reduce ? 0 : 480);
    }, reduce || !c ? 0 : 230);
  }
  var qMedia = $('.qd-media');
  function showMedia(m) {
    dropPh(); qMedia.innerHTML = ''; qMedia.hidden = !m; $('.qd-in').classList.toggle('has-media', !!m); $('.qd-in').classList.remove('has-ph');
    if (!m) return;
    var el = document.createElement(m.kind === 'video' ? 'video' : 'img');
    el.src = m.src;
    if (m.kind === 'video') { el.controls = true; el.playsInline = true; el.preload = 'metadata'; }
    else { el.alt = ''; el.decoding = 'async'; }
    qMedia.appendChild(el);
  }
  /* ---------- 写真の問題：何枚かの写真をスワイプ（またはタップ）で次へ。「アニメ」でゆっくり拡大して、写っている人の顔を順に映す ---------- */
  var phS = null;   // { i, n, box, track, slides, faces, run, t }
  function stopPh() { if (phS) { clearTimeout(phS.t); phS.run = false; } }
  function dropPh() { if (phS) { stopPh(); clearTimeout(phS.ft); if (phS.box._ro) phS.box._ro.disconnect(); if (phS.box.parentNode && phS.box.parentNode !== qMedia) phS.box.parentNode.removeChild(phS.box); phS = null; } }
  function showPhotos(P) {
    dropPh(); qMedia.innerHTML = ''; qMedia.hidden = false;
    var qin = $('.qd-in'); qin.classList.add('has-media', 'has-ph');
    var box = document.createElement('div'); box.className = 'ph';
    var tr = document.createElement('div'); tr.className = 'ph-t'; box.appendChild(tr);
    var slides = P.src.map(function (src, i) {
      var sl = document.createElement('div'); sl.className = 'ph-s';
      var z = document.createElement('div'); z.className = 'ph-z';
      var im = document.createElement('img'); im.alt = '写真 ' + (i + 1); im.decoding = 'async'; im.draggable = false;
      im.addEventListener('load', function () { fitPh(sl); });
      im.addEventListener('error', function () { sl.classList.add('ph-none'); });   // 写真がまだないときは、枠と番号だけ
      im.src = src;
      var no = document.createElement('span'); no.className = 'ph-ph'; no.textContent = '写真 ' + (i + 1);
      z.appendChild(im); sl.appendChild(z); sl.appendChild(no); tr.appendChild(sl);
      return sl;
    });
    var nav = document.createElement('div'); nav.className = 'ph-nav';
    var dots = document.createElement('p'); dots.className = 'ph-dots';
    P.src.forEach(function (x, i) { var d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', '写真 ' + (i + 1)); d.addEventListener('click', function (e) { e.stopPropagation(); goPh(i); }); dots.appendChild(d); });
    var an = document.createElement('button'); an.type = 'button'; an.className = 'ph-an';
    an.addEventListener('click', function (e) { e.stopPropagation(); if (phS.run) { stopPh(); resetZ(phS.slides[phS.i], true); paintPh(); } else animPh(); });
    var fsb = document.createElement('button'); fsb.type = 'button'; fsb.className = 'ph-an ph-fsb'; fsb.innerHTML = '<i aria-hidden="true">▣</i>全画面';
    fsb.addEventListener('click', function (e) { e.stopPropagation(); if (!admin) return; SND.tap(); enterFs(); fsSet(phS.k, true); fsPush(); });
    var nr = document.createElement('span'); nr.className = 'ph-nr'; nr.appendChild(an); nr.appendChild(fsb);
    nav.appendChild(dots); nav.appendChild(nr); box.appendChild(nav);
    // 全画面のときの操作（管理人だけ）：巻き戻し・再生/一時停止・早送り・とじる
    var fc = document.createElement('div'); fc.className = 'ph-fc';
    function fbtn(cls, label, html, fn) { var b = document.createElement('button'); b.type = 'button'; b.className = 'ph-fb ' + cls; b.setAttribute('aria-label', label); b.innerHTML = html; b.addEventListener('click', function (e) { e.stopPropagation(); if (!admin || !phS) return; SND.tap(); fn(); fsPush(); }); fc.appendChild(b); return b; }
    fbtn('ph-rw', '巻き戻し', '<i aria-hidden="true">◀◀</i>', function () { fsSet(Math.max(0, phS.k - 1), phS.play); });
    var fpb = fbtn('ph-pl', '再生', '', function () { var L = phS.steps.length - 1; if (!phS.play && phS.k >= L) fsSet(0, true); else fsSet(phS.k, !phS.play); });
    fbtn('ph-ff', '早送り', '<i aria-hidden="true">▶▶</i>', function () { fsSet(Math.min(phS.steps.length - 1, phS.k + 1), phS.play); });
    var fst = document.createElement('span'); fst.className = 'ph-st'; fc.appendChild(fst);
    fbtn('ph-x', '全画面をとじる', '<i aria-hidden="true">✕</i>とじる', function () { exitFs(); });
    box.appendChild(fc);
    qMedia.appendChild(box);
    // 枠の大きさが決まってから・変わったときに、写真を枠に収め直す（ひらく演出中は大きさが0のことがある）
    if (window.ResizeObserver) { var ro = new ResizeObserver(function () { slides.forEach(fitPh); }); ro.observe(tr); box._ro = ro; }
    requestAnimationFrame(function () { slides.forEach(fitPh); });
    phS = { i: 0, n: slides.length, box: box, track: tr, slides: slides, faces: P.faces, run: false, t: 0, dots: dots, an: an,
      full: false, play: false, k: 0, ft: 0, steps: phSteps(P), fpb: fpb, fst: fst };
    // スワイプで前後、タップで次（最後の次は1枚目）
    var x0 = null, y0 = 0;
    tr.addEventListener('pointerdown', function (e) { x0 = e.clientX; y0 = e.clientY; });
    tr.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (phS.full) {   // 全画面：見る人は触れない。管理人はスワイプで前後の写真、タップで再生/一時停止
        if (!admin) return;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { fsSet(ovOf(Math.max(0, Math.min(phS.n - 1, phS.steps[phS.k].p + (dx < 0 ? 1 : -1)))), phS.play); fsPush(); }
        else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) { var L = phS.steps.length - 1; if (!phS.play && phS.k >= L) fsSet(0, true); else fsSet(phS.k, !phS.play); fsPush(); }
        return;
      }
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) goPh(phS.i + (dx < 0 ? 1 : -1));
      else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) goPh((phS.i + 1) % phS.n);
    });
    tr.addEventListener('pointercancel', function () { x0 = null; });
    paintPh();
    requestAnimationFrame(function () { slides.forEach(fitPh); });
  }
  function paintPh() {
    if (!phS) return;
    phS.track.style.transform = 'translateX(' + (-phS.i * 100) + '%)';
    Array.prototype.forEach.call(phS.dots.children, function (d, i) { d.setAttribute('aria-current', i === phS.i ? 'true' : 'false'); });
    phS.an.innerHTML = phS.run ? '<i aria-hidden="true">■</i>とめる' : '<i aria-hidden="true">▶</i>アニメ';
    phS.an.disabled = !(phS.faces[phS.i] || []).length;
  }
  function goPh(i) {
    if (!phS) return;
    i = Math.max(0, Math.min(phS.n - 1, i)); if (i === phS.i) return;
    stopPh(); resetZ(phS.slides[phS.i], false);
    phS.i = i; paintPh();
  }
  // 写真を枠の中に収める（縦横の比はそのまま）。顔の位置はこの箱の中の割合で決める
  function fitPh(sl) {
    var im = sl.querySelector('img'), z = sl.querySelector('.ph-z');
    if (!im.naturalWidth || !sl.clientWidth) return;
    var W = sl.clientWidth, H = sl.clientHeight, r = im.naturalWidth / im.naturalHeight, w = W, h = W / r;
    if (h > H) { h = H; w = H * r; }
    z.style.width = w + 'px'; z.style.height = h + 'px'; z.style.left = (W - w) / 2 + 'px'; z.style.top = (H - h) / 2 + 'px';
  }
  window.addEventListener('resize', function () { if (phS) phS.slides.forEach(fitPh); });
  function resetZ(sl, slow) { var z = sl.querySelector('.ph-z'); z.style.transition = slow ? 'transform 2.2s cubic-bezier(.45,0,.25,1)' : 'none'; z.style.transform = ''; }
  function focusZ(sl, f, zoom, dur) {
    var z = sl.querySelector('.ph-z'), W = sl.clientWidth, H = sl.clientHeight;
    var l = parseFloat(z.style.left) || 0, t = parseFloat(z.style.top) || 0, w = parseFloat(z.style.width) || W, h = parseFloat(z.style.height) || H;
    var tx = W / 2 - l - f[0] * w * zoom, ty = H / 2 - t - f[1] * h * zoom;
    if (w * zoom >= W) tx = Math.max(W - l - w * zoom, Math.min(-l, tx));   // 写真の外の黒いところが出ないように
    if (h * zoom >= H) ty = Math.max(H - t - h * zoom, Math.min(-t, ty));
    z.style.transition = reduce ? 'none' : 'transform ' + dur + 's cubic-bezier(.45,0,.25,1)';
    z.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + zoom + ')';
  }
  function animPh() {
    if (!phS) return;
    var sl = phS.slides[phS.i], F = phS.faces[phS.i] || [], i = 0;
    if (!F.length) return;
    var zoom = F.length > 3 ? 3.2 : 2.4;
    phS.run = true; paintPh();
    (function step() {
      if (!phS || !phS.run) return;
      if (i >= F.length) { resetZ(sl, true); phS.t = setTimeout(function () { phS.run = false; paintPh(); }, 2200); return; }
      var first = i === 0;
      focusZ(sl, F[i], zoom, first ? 3.6 : 2.4);   // 最初はゆ〜っくり寄る
      i++;
      phS.t = setTimeout(step, (first ? 3.6 : 2.4) * 1000 + 1500);
    })();
  }
  /* ---------- 35番の写真の全画面（2026-12-18 オーナーの指示「写真が全画面（アニメーション、一時停止、早送り、巻き戻し含めて）モードも欲しい」）----------
     流れ：写真1の全体 → 顔を順に → 写真2の全体 → … → 最後に全体。早送り・巻き戻しはこの1こまずつ。
     管理人のスマホの操作は確定（すぐ反映）でPCにも届く（pf 全画面か・pk いまのこま・pp 再生中か・phv 操作の合図） */
  function phSteps(P) {
    var st = [];
    P.src.forEach(function (x, p) { st.push({ p: p, f: -1 }); (P.faces[p] || []).forEach(function (f, j) { st.push({ p: p, f: j }); }); });
    st.push({ p: P.src.length - 1, f: -1 });
    return st;
  }
  function ovOf(p) { for (var k = 0; k < phS.steps.length; k++) if (phS.steps[k].p === p && phS.steps[k].f < 0) return k; return 0; }
  function phZoom(p) { return (phS.faces[p] || []).length > 3 ? 3.2 : 2.4; }
  // k こま目へ。anim なら動かしながら（写真がかわるときは横にすべる）
  function goStep(k, anim) {
    var s = phS.steps[k], prev = phS.steps[phS.k] || s;
    phS.k = k;
    if (s.p !== phS.i) { resetZ(phS.slides[phS.i], false); phS.i = s.p; phS.track.style.transition = anim ? '' : 'none'; paintPh(); if (!anim) { void phS.track.offsetWidth; phS.track.style.transition = ''; } }
    var sl = phS.slides[s.p];
    if (s.f < 0) resetZ(sl, anim && !reduce);
    else focusZ(sl, phS.faces[s.p][s.f], phZoom(s.p), anim ? (s.f === 0 ? 3.6 : 2.4) : 0);
    paintFs();
  }
  // そのこまにいる時間（動き＋止まって見せる時間）
  function dwell(k) {
    var s = phS.steps[k], prev = phS.steps[k - 1];
    if (s.f >= 0) return (s.f === 0 ? 3.6 : 2.4) + 1.5;
    if (!prev) return 2.5;
    return prev.p === s.p ? 2.2 + 2 : 0.5 + 2.5;
  }
  function fsTick() {
    clearTimeout(phS.ft);
    if (!phS.play) return;
    phS.ft = setTimeout(function () {
      if (!phS || !phS.play) return;
      if (phS.k >= phS.steps.length - 1) { phS.play = false; paintFs(); return; }   // 最後まで行ったら止まる
      goStep(phS.k + 1, true); fsTick();
    }, dwell(phS.k) * 1000);
  }
  // 動いている途中で止める：いまの見え方のまま固める
  function freezeZ() {
    var z = phS.slides[phS.i].querySelector('.ph-z'), tf = getComputedStyle(z).transform;
    z.style.transition = 'none'; z.style.transform = tf === 'none' ? '' : tf;
  }
  function fsSet(k, play) {
    if (!phS || !phS.full) return;
    var same = k === phS.k;
    if (same && play && phS.play) return;
    clearTimeout(phS.ft); phS.play = play;
    if (!same || play) goStep(k, true); else freezeZ();
    paintFs(); if (play) fsTick();
  }
  function fsPush() { phV++; markPending(); }
  function enterFs() {
    if (!phS || phS.full) return;
    stopPh(); phS.full = true; phS.play = false;
    var k = ovOf(phS.i);
    phS.box.classList.add('full'); qd.appendChild(phS.box);
    phS.slides.forEach(function (sl) { resetZ(sl, false); fitPh(sl); });
    phS.k = k; paintPh(); paintFs();
  }
  function exitFs() {
    if (!phS || !phS.full) return;
    clearTimeout(phS.ft); phS.full = false; phS.play = false;
    phS.box.classList.remove('full'); qMedia.appendChild(phS.box);
    phS.slides.forEach(function (sl) { resetZ(sl, false); fitPh(sl); });
    paintPh();
  }
  function paintFs() {
    if (!phS) return;
    phS.fpb.innerHTML = phS.play ? '<i aria-hidden="true">❚❚</i>' : '<i aria-hidden="true">▶</i>';
    phS.fpb.setAttribute('aria-label', phS.play ? '一時停止' : '再生');
    var s = phS.steps[phS.k];
    phS.fst.textContent = '写真' + (s.p + 1) + '　' + (phS.k + 1) + '/' + phS.steps.length;
  }
  function closeQ(silent) {
    clearTimeout(opening); opening = 0; clearInterval(timer); clearTimeout(winT); winning = false; $('.qd-win').hidden = true;
    var v = qMedia.querySelector('video'); if (v) try { v.pause(); } catch (e) {}
    dropPh(); stopVoice(); stopSe(); cdHide(); pz = false;
    if (admin) an = 0;
    paintAns(false);
    if (qd.hidden) { cur = 0; paintPz(); return; }
    qd.hidden = true; qd.classList.remove('open');
    var was = cur; cur = 0; paintPz();
    if (was) paintCell(was);
    if (was && admin) markPending();   // とじたことも「確定」でみんなに出す（自動では送らない）
    if (!silent) { var f = (lastFocus && !lastFocus.disabled) ? lastFocus : $('.b-menu'); if (f) f.focus({ preventScroll: true }); }
  }
  function paintQTeams() {
    var box = $('.qd-teams'); box.innerHTML = '';
    var ub = $('.qd-undo'); if (ub) ub.hidden = !(admin && cur && S.opened[cur] >= 0);
    if (cur >= ARC) return;   // 📦 アーカイブは見るだけ（点は入らない）
    for (var t = 0; t < 4; t++) (function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = S.names[t];
      b.style.setProperty('--tc', 'var(--t' + t + ')');
      b.setAttribute('aria-pressed', S.opened[cur] === t ? 'true' : 'false');
      var pt = cur ? q(cur).pt : 10, dq = cur ? q(cur) : {};
      b.setAttribute('aria-label', dq.sp || dq.card ? S.names[t] + 'が引いた（マスをこのチームの色にする）' : dq.dbl ? S.names[t] + 'が正解（持ち点が倍になり、マスをこのチームの色にする）' : S.names[t] + 'が正解（' + pt + '点たして、マスをこのチームの色にする）');
      b.addEventListener('click', function () {
        if (!cur || !admin || winning) return;
        var n = cur, prev = S.opened[n], p = q(n).pt;
        if (prev === t) return;
        var bt = [t];
        if (prev >= 0) { undoAward(n); bt.push(prev); }                               // 押しまちがいの付けかえ（前のチームの点を戻す）
        if (q(n).dbl) p = Math.max(0, S.scores[t]);                                   // 持ち点が倍になる問題
        S.scores[t] += p; S.gave[n] = p; S.opened[n] = t;
        var gf = q(n).gift;                                                           // 電撃結婚：ほかの3チームから gift 点ずつ
        if (gf) for (var u = 0; u < 4; u++) if (u !== t) { S.scores[u] -= gf; if (bt.indexOf(u) < 0) bt.push(u); }
        save(); SND.win();
        paintTeams(bt);
        showWin(n, t, function () { closeQ(); burst(n, t); });
      });
      box.appendChild(b);
    })(t);
  }
  // 正解をなかったことにする（点を戻し、マスは黒にもどす）。付けかえのときも、まずこれで前のチームの分を戻す
  function undoAward(n) {
    var o = S.opened[n]; if (!(o >= 0)) return;
    S.scores[o] -= S.gave[n] != null ? Number(S.gave[n]) || 0 : q(n).pt;
    var gf = q(n).gift; if (gf) for (var u = 0; u < 4; u++) if (u !== o) S.scores[u] += gf;   // 電撃結婚で払った分を戻す
    delete S.gave[n]; S.opened[n] = -1;
  }
  $('.qd-undo').addEventListener('click', function () {
    if (!cur || !admin || winning || !(S.opened[cur] >= 0)) return;
    var n = cur, o = S.opened[n], was = S.scores.slice(), ch = [];
    undoAward(n); save(); SND.down();
    for (var u = 0; u < 4; u++) if (was[u] !== S.scores[u]) { ch.push(u); roll(u, was[u], S.scores[u]); }
    rolling = ch; paintTeams(ch); rolling = -1; paintCell(n); paintCorners();
  });
  $('.qd-x').addEventListener('click', function () { closeQ(); });
  /* ---------- 答えを出す（2026-12-16 オーナーの指示。questions.js の a。📦 は出さない）。管理人が押すと、確定（すぐ反映）でみんなの画面にも出る ---------- */
  var ansEl = $('.qd-ans'), ansBtn = $('.qd-ansb');
  function paintAns(on, fx) {
    var d = cur ? q(cur) : null, has = !!(d && d.ans);
    if (ansBtn) { ansBtn.hidden = !(admin && has); ansBtn.textContent = on && has ? '答えをかくす' : '答えを出す'; ansBtn.setAttribute('aria-pressed', on && has ? 'true' : 'false'); }
    if (!ansEl) return;
    if (!(on && has)) { ansEl.hidden = true; ansEl.classList.remove('in'); return; }
    var b = ansEl.querySelector('b'); b.textContent = d.ans;
    var was = !ansEl.hidden; ansEl.hidden = false;
    if (!was || fx) { ansEl.classList.remove('in'); void ansEl.offsetWidth; ansEl.classList.add('in'); if (fx !== false) SND.up(); }
    b.style.fontSize = '';
    var size = parseFloat(getComputedStyle(b).fontSize), g = 0;
    while ((b.scrollHeight > b.clientHeight + 1 || b.scrollWidth > b.clientWidth + 1) && size > 11 && g++ < 40) { size *= 0.93; b.style.fontSize = size + 'px'; }
  }
  if (ansBtn) ansBtn.addEventListener('click', function () {
    if (!admin || !cur) return;
    an = an === cur ? 0 : cur; paintAns(an === cur, true); markPending();
  });
  window.addEventListener('resize', function () { if (cur && ansEl && !ansEl.hidden) paintAns(true, false); });
  // 2026-12-19 本人「問題で、一時停止ボタンを作成。ただし、同期モードがオンになってる時のみ活性」「管理モードね」：
  // 管理人だけ。問題文の流れと効果音・声を止め、カウントダウンも止める。もう一度押すと続きから流し、カウントダウンも止める前の状態にもどす。
  // すぐ反映オフのときは押せない（止めている途中でオフにしたときだけ、再開はできる）。みんなの画面にも pz で届く
  var pz = false, pzCd = false, pzBtn = $('.qd-pz');
  function setPz(v, fromServer) {
    v = !!v; if (v === pz) { paintPz(); return; }
    pz = v;
    if (pz) { clearInterval(timer); timer = 0; stopSe(); stopVoice(); }
    else if (kar && kar.spans[0] && kar.spans[0].parentNode && kar.k < kar.spans.length) runKar();
    if (!fromServer && admin && cdOn && cur) {
      var ms = cdNow();
      if (pz) { pzCd = cdRun; if (cdRun) { cdSet(ms, false); cV++; } }
      else if (pzCd && ms > 0) { cdSet(ms, true); cV++; }
    }
    paintPz();
    if (!fromServer && admin) markPending();
  }
  function paintPz() {
    if (!pzBtn) return;
    pzBtn.hidden = !(admin && cur);
    pzBtn.disabled = !pz && !liveNow();
    pzBtn.textContent = pz ? '▶ 再開' : '❚❚ 一時停止';
    pzBtn.setAttribute('aria-pressed', pz ? 'true' : 'false');
    pzBtn.setAttribute('aria-label', pz ? '再開する（問題文の続きとカウントダウンを動かす）' : liveNow() ? '一時停止（問題文とカウントダウンを止める）' : '一時停止（すぐ反映がオンのときだけ押せます）');
  }
  if (pzBtn) pzBtn.addEventListener('click', function () { if (!admin || !cur || (!pz && !liveNow())) return; SND.tap(); setPz(!pz); });
  $('.qd-again').addEventListener('click', function () { karaoke(q(cur).text); playVoice(q(cur).voice); if (admin) { qs++; if (cdFor(q(cur))) cdSet(CD, true); markPending(); } });
  /* ---------- カウントダウン（2026-12-17 オーナーの指示、はじめは20秒。2026-12-18 から15秒がふつうで、管理人が5〜60秒に変えられる）。問題の左下に大きく出す。カード・📦には出さない。
     管理人が押すと止まる／また動く（0のときは決めた秒数からやり直し）。0になっても「時間切れ」と出るだけで何も起きない。確定（すぐ反映）で、みんなの画面もだいたい同じ秒数で止まる ---------- */
  var CD = S.cds * 1000, cdOn = false, cdRun = false, cdEnd = 0, cdLeft = 0, cdRaf = 0, cdEl = $('.qd-cd');
  function cdFor(d) { return !!d && !d.card && !d.arc && !d.sp; }
  function cdNow() { return cdRun ? Math.max(0, cdEnd - Date.now()) : cdLeft; }
  function cdSet(ms, run) { if (!cdOn) { $('.qd-in').classList.add('cd'); if (cur && !qd.hidden) fitQ(); } cdOn = true; cdRun = !!run && ms > 0; cdLeft = Math.max(0, ms); cdEnd = Date.now() + cdLeft; cdPaint(); }
  function cdHide() { if (cdOn) { $('.qd-in').classList.remove('cd'); if (cur && !qd.hidden) fitQ(); } cdOn = false; cdRun = false; cancelAnimationFrame(cdRaf); cdRaf = 0; if (cdEl) cdEl.hidden = true; }
  function cdPaint() {
    cancelAnimationFrame(cdRaf); cdRaf = 0;
    if (!cdEl || !cdOn) return;
    var ms = cdNow(); if (cdRun && ms <= 0) { cdRun = false; cdLeft = 0; }
    var sec = Math.min(S.cds, Math.ceil(ms / 1000)), was = cdEl.hidden;
    cdEl.hidden = false;
    var b = cdEl.querySelector('b'); if (b.textContent !== String(sec)) b.textContent = sec;
    cdEl.querySelector('.qd-cd-r').style.strokeDashoffset = (100 - Math.min(1, ms / CD) * 100).toFixed(2);
    cdEl.setAttribute('data-st', ms <= 0 ? 'end' : !cdRun ? 'stop' : sec <= 5 ? 'hurry' : 'run');
    cdEl.querySelector('small').textContent = ms <= 0 ? '時間切れ' : !cdRun ? 'ストップ' : admin ? 'タップで止める' : '';
    cdEl.setAttribute('aria-label', 'のこり' + sec + '秒' + (!cdRun && ms > 0 ? '（止めています）' : '') + (admin ? '。押すと' + (ms <= 0 ? S.cds + '秒からやり直す' : cdRun ? '止める' : '動かす') : ''));
    if (was && !reduce) { cdEl.classList.remove('in'); void cdEl.offsetWidth; cdEl.classList.add('in'); }
    if (cdRun) cdRaf = requestAnimationFrame(cdPaint);
    paintPz();
  }
  if (cdEl) cdEl.addEventListener('click', function (e) {
    e.stopPropagation();
    if (!admin || !cur || !cdOn) return;
    var ms = cdNow();
    if (ms <= 0) cdSet(CD, true); else cdSet(ms, !cdRun);
    cV++; SND.tap(); markPending();
  });
  // 秒数を変える（管理人だけ）。問題を出しているときは、その問題のカウントダウンも新しい秒数からやり直す（止めていれば止めたまま）
  var cdsBox = $('.qd-cds');
  function setCds(v, fromServer) {
    v = Math.max(CDS_MIN, Math.min(CDS_MAX, Math.round(v)));
    if (v === S.cds) { paintCds(); return; }
    S.cds = v; CD = v * 1000; paintCds();
    if (!fromServer) { if (cdOn && cur) { cdSet(CD, cdRun); cV++; } save(); } else if (cdOn) cdPaint();
  }
  function paintCds() {
    if (!cdsBox) return;
    cdsBox.querySelector('b').textContent = S.cds + '秒';
    cdsBox.querySelector('.qd-cds-m').disabled = S.cds <= CDS_MIN;
    cdsBox.querySelector('.qd-cds-p').disabled = S.cds >= CDS_MAX;
    cdsBox.setAttribute('aria-label', 'カウントダウンの秒数：' + S.cds + '秒');
  }
  if (cdsBox) {
    cdsBox.querySelector('.qd-cds-m').addEventListener('click', function (e) { e.stopPropagation(); if (admin) { setCds(S.cds - CDS_STEP); SND.tap(); } });
    cdsBox.querySelector('.qd-cds-p').addEventListener('click', function (e) { e.stopPropagation(); if (admin) { setCds(S.cds + CDS_STEP); SND.tap(); } });
    paintCds();
  }
  voBtn = $('.qd-voice');
  if (voBtn) voBtn.addEventListener('click', function (e) { e.stopPropagation(); if (cur) { voBtn.hidden = true; playVoice(q(cur).voice); } });
  // 正解の発表：チームの色で「正解！」が大きく出てから、問題がとじる
  var winT = 0, winning = false;
  function showWin(n, t, done) {
    if (phS && phS.full) exitFs();
    var w = $('.qd-win'); winning = true;
    w.style.setProperty('--tc', 'var(--t' + t + ')');
    $('.qd-win-t').textContent = S.names[t];
    var d = q(n), sp = d.sp || d.card, g = S.gave[n] != null ? Number(S.gave[n]) || 0 : d.pt;
    $('.qd-win-o').textContent = d.card === 'jama' ? 'ざんねん…' : sp ? 'ゲット！' : '正解！';
    // 正解は「○点」を大きく。カードは何が起きたか（点・お休み）
    $('.qd-win-p').textContent = d.dbl ? '×2' : !d.card ? g + '点' : d.gift ? '+' + g + '点' : (d.rest ? d.rest + '問お休み' : g > 0 ? '+' + g + '点' : g < 0 ? g + '点' : '');
    Array.prototype.forEach.call($('.qd-teams').children, function (b, i) { b.setAttribute('aria-pressed', i === t ? 'true' : 'false'); });
    w.hidden = false; w.classList.remove('go'); void w.offsetWidth; w.classList.add('go');
    clearTimeout(winT);
    winT = setTimeout(function () { winning = false; w.hidden = true; done(); }, reduce ? 300 : 1600);   // 2026-12-19 読みやすいよう1.1秒→1.6秒
  }
  qText.addEventListener('click', showAll);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !qd.hidden) { e.preventDefault(); if (phS && phS.full) { exitFs(); if (admin) fsPush(); } else closeQ(); }
  });

  /* ---------- 得点板 ---------- */
  var panels = $('.sc-panels'), sel = 0, nums = [], rolling = -1, step = 10;
  for (var p = 0; p < 4; p++) (function (t) {
    var d = document.createElement('div'); d.className = 'sc-p'; d.setAttribute('role', 'radio'); d.tabIndex = t === 0 ? 0 : -1;
    d.style.setProperty('--tc', 'var(--t' + t + ')');
    var name = nameInput(t); name.classList.add('sc-name');
    name.addEventListener('click', function (e) { e.stopPropagation(); pick(t); });
    var num = document.createElement('div'); num.className = 'sc-num'; num.textContent = S.scores[t];
    var cb = document.createElement('button'); cb.type = 'button'; cb.className = 'sc-col'; cb.setAttribute('aria-label', 'チームの色を変える');
    cb.addEventListener('click', function (e) { e.stopPropagation(); if (admin) openCol(t, cb); });
    var rk = document.createElement('span'); rk.className = 'sc-rank'; rk.setAttribute('aria-hidden', 'true'); rk.innerHTML = markImg(t);
    d.appendChild(name); d.appendChild(rk); d.appendChild(num); d.appendChild(cb); nums[t] = num;
    d.addEventListener('click', function (e) { if (admin) { pick(t); return; } if (!e.target.closest('.sc-col')) puyo(d); });
    d.addEventListener('keydown', function (e) {
      if (e.target !== d) return;
      var m = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (m) { e.preventDefault(); pick(curOrd[(curOrd.indexOf(t) + m + 4) % 4]); panels.children[sel].focus(); }
      else if (e.key === '+') { e.preventDefault(); add(step); }
      else if (e.key === '-') { e.preventDefault(); add(-step); }
    });
    panels.appendChild(d);
  })(p);
  function pick(t) { if (!admin) return; sel = t; paintScore(); }
  /* ---------- PC のメニュー：四隅に4チームの得点（得点板と同じ並び・同じマーク。2026-12-17 から A→D で固定、点が変わると数字だけ動く） ---------- */
  var corners = $('.m-corners'), cBtn = $('.m-scb'), cCards = [], cShown = [], CKEY = 'relics-20261219-corners';
  if (corners) for (var ci0 = 0; ci0 < 4; ci0++) (function (t) {
    var d = document.createElement('div'); d.className = 'mc'; d.style.setProperty('--tc', 'var(--t' + t + ')');
    d.innerHTML = '<p class="mc-top"><b class="mc-pos"></b><span class="mc-name"></span></p><span class="mc-rk" aria-hidden="true">' + markImg(t) + '</span><b class="mc-num">0</b>';
    corners.appendChild(d); cCards[t] = d; cShown[t] = S.scores[t];
  })(ci0);
  function paintCorners() {
    if (!corners || !cCards.length) return;
    var sc = S.scores, zero = sc.every(function (v) { return v === 0; }), ord = [0, 1, 2, 3];
    // 2026-12-17 オーナーの指示「点数によって順位が変わる機能をなくす」：並びはA〜Dで固定。戻すときは次の行のコメントを外す
    // if (!zero) ord.sort(function (a, b) { return sc[b] - sc[a] || a - b; });
    var live = !corners.hidden && corners.offsetWidth > 0;
    for (var t = 0; t < 4; t++) {
      var d = cCards[t], pos = zero ? 0 : 1 + sc.filter(function (v) { return v > sc[t]; }).length;
      d.setAttribute('data-q', ord.indexOf(t)); d.classList.toggle('rest', resting(t));
      d.querySelector('.mc-pos').textContent = 'ABCD'.charAt(t);   // 並びが固定なので「◯位」は出さない（戻すとき：zero ? 'ABCD'.charAt(t) : pos + '位'）
      d.querySelector('.mc-name').textContent = S.names[t];
      d.setAttribute('aria-label', S.names[t] + ' ' + sc[t] + '点' + (zero ? '' : '・' + pos + '位'));
      var num = d.querySelector('.mc-num');
      if (cShown[t] !== sc[t]) {
        if (live && !reduce) {
          d.classList.remove('gain', 'loss'); void d.offsetWidth; d.classList.add(sc[t] > cShown[t] ? 'gain' : 'loss');
          count(num, cShown[t], sc[t], 900);
        } else num.textContent = sc[t];
        cShown[t] = sc[t];
      } else if (!num._raf) num.textContent = sc[t];
    }
  }
  function setCorners(on, keep) {
    if (!corners || !cBtn) return;
    corners.hidden = !on; cBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    document.body.classList.toggle('corners-on', on);
    if (!keep) try { localStorage.setItem(CKEY, on ? '1' : '0'); } catch (e) {}
    corners.classList.remove('ready');   // 出した直後は角から角へすべらせない（順位が変わったときだけ動かす）
    if (on) { paintCorners(); corners.classList.remove('in'); void corners.offsetWidth; corners.classList.add('in'); requestAnimationFrame(function () { requestAnimationFrame(function () { corners.classList.add('ready'); }); }); }
  }
  if (cBtn) {
    cBtn.addEventListener('click', function () { setCorners(corners.hidden); if (admin) markPending(); });   // 管理人が押すと、PCの見る人の画面にも出す（スマホの管理人画面にもこのボタンを出す）
    var cOn = false; try { cOn = localStorage.getItem(CKEY) === '1'; } catch (e) {}
    setCorners(cOn, true);
  }
  // 見る人が得点板を押すと、ぷよんと弾む
  function puyo(d) {
    try { if (navigator.vibrate) navigator.vibrate(10); } catch (e) {}
    if (reduce) return;
    d.classList.remove('puyo'); void d.offsetWidth; d.classList.add('puyo');
    clearTimeout(d._pt); d._pt = setTimeout(function () { d.classList.remove('puyo'); }, 650);
  }
  // 色えらび（管理人だけ）。ほかのチームが使っている色は押せない
  var colPop = null;
  function closeCol() { if (colPop) { colPop.remove(); colPop = null; } }
  function openCol(t, from) {
    closeCol();
    var box = document.createElement('div'); box.className = 'colpop'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', S.names[t] + 'の色');
    box.style.setProperty('--tc', S.cols[t]);
    var h = document.createElement('p'); h.className = 'colpop-t'; h.textContent = S.names[t] + 'の色'; box.appendChild(h);
    var g = document.createElement('div'); g.className = 'colpop-g';
    PAL.forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', c);
      var mine = S.cols[t] === c, other = !mine && S.cols.indexOf(c) >= 0;
      if (mine) b.setAttribute('aria-pressed', 'true');
      if (other) { b.disabled = true; b.className = 'taken'; b.textContent = 'ABCD'.charAt(S.cols.indexOf(c)); }
      b.setAttribute('aria-label', other ? 'ほかのチームが使っている色' : mine ? 'いまの色' : 'この色にする');
      b.addEventListener('click', function () {
        if (other) return;
        S.cols[t] = c; applyCols(); save(); paintTeams(); paintCells(); closeCol();
      });
      g.appendChild(b);
    });
    box.appendChild(g);
    $('#stage').appendChild(box); colPop = box;   // 得点板と一緒にまわるよう、横向きの画面の中に出す
    setTimeout(function () { document.addEventListener('pointerdown', outCol, true); }, 0);
  }
  function outCol(e) { if (colPop && !colPop.contains(e.target)) { e.preventDefault(); e.stopPropagation(); document.removeEventListener('pointerdown', outCol, true); closeCol(); } else if (!colPop) document.removeEventListener('pointerdown', outCol, true); }
  function paintScore() {
    Array.prototype.forEach.call(panels.children, function (d, t) {
      d.setAttribute('aria-checked', admin && t === sel ? 'true' : 'false'); d.tabIndex = t === sel ? 0 : -1;
      d.setAttribute('aria-label', S.names[t] + ' ' + S.scores[t] + '点');
      var inp = d.querySelector('input'); if (document.activeElement !== inp) inp.value = S.names[t];
      inp.readOnly = !admin; inp.tabIndex = admin ? 0 : -1;   // 見る人は名前を書きかえられない（押すとぷよんだけ）
      if (t !== rolling && !(Array.isArray(rolling) && rolling.indexOf(t) >= 0) && !nums[t]._raf) nums[t].textContent = S.scores[t];
      d.classList.toggle('rest', resting(t));             // カードでお休み中
    });
    $('.sc-sel').textContent = S.names[sel] + 'をえらんでいます'; // 読み上げ用（画面には出さない）
    paintCorners();
    rankPanels();
  }
  // 得点板の並び：2026-12-17 から A→D で固定（左上A・右上B・左下C・右下D）。もとは順位順（1位 左上…、同点は A→D、全チーム0点は元の並び）
  var curOrd = [0, 1, 2, 3], lastOrd = '';
  function rankPanels() {
    var sc = S.scores, zero = sc.every(function (v) { return v === 0; });
    var ord = [0, 1, 2, 3];
    // 2026-12-17 オーナーの指示「点数によって順位が変わる機能をなくす」：並びはA〜Dで固定。戻すときは次の行のコメントを外す
    // if (!zero) ord.sort(function (a, b) { return sc[b] - sc[a] || a - b; });
    var key = ord.join(), kids = Array.prototype.slice.call(panels.children);
    var flip = lastOrd && key !== lastOrd && !reduce && panels.offsetWidth > 0 && kids[0].animate;
    var first = flip ? kids.map(function (d) { return d.getBoundingClientRect(); }) : null;
    kids.forEach(function (d, t) {
      var rank = zero ? 0 : 1 + sc.filter(function (v) { return v > sc[t]; }).length;
      d.style.order = ord.indexOf(t);
      d.setAttribute('aria-label', S.names[t] + ' ' + sc[t] + '点' + (zero ? '' : '・' + rank + '位'));
    });
    if (flip) kids.forEach(function (d, t) {
      var a = first[t], z = d.getBoundingClientRect(), dx = a.left - z.left, dy = a.top - z.top;
      if (dx || dy) d.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)', zIndex: 2 }, { transform: 'none', zIndex: 2 }], { duration: 700, easing: 'cubic-bezier(.2,.9,.25,1)' });
    });
    curOrd = ord; lastOrd = key;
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
    try { if (navigator.vibrate) navigator.vibrate(8); } catch (e) {}
    roll(sel, from, S.scores[sel]);
    rolling = sel; paintTeams(sel); rolling = -1;
  }
  // 全チーム0（2026-12-19 オーナーの指示「この点数の左に、全チーム0にリセットボタンがほしい。その場合のみ、すぐに反映は非活性。確定ボタン押さないと反応しないことにする」）
  // 押しまちがい対策：1回目は「もう一度押すと0」、3秒以内にもう一度で0にする。確定するまでは「取り消す」で元の点にもどせる
  var zeroBtn = $('.sc-zero'), zeroArm = 0;
  function paintZero() {
    document.body.classList.toggle('zero-hold', !!zeroHold); paintPz();
    if (zeroBtn) {
      zeroBtn.classList.toggle('arm', !!zeroArm && !zeroHold); zeroBtn.classList.toggle('hold', !!zeroHold);
      zeroBtn.textContent = zeroHold ? '取り消す' : zeroArm ? 'もう一度で0' : '全チーム0';
      zeroBtn.setAttribute('aria-label', zeroHold ? '全チーム0を取り消して、元の点にもどす（確定を押すと0がみんなの画面に出ます）' : zeroArm ? 'もう一度押すと全チームの点が0になります' : '全チームの点を0にする（2回押す。確定を押すまでみんなの画面には出ません）');
    }
    [liveBtn, mLive].forEach(function (b) { if (b) { b.disabled = !!zeroHold; b.setAttribute('aria-disabled', zeroHold ? 'true' : 'false'); } });
    if (liveBtn) { var lb = liveBtn.querySelector('b'); if (lb) lb.textContent = zeroHold ? '確定待ち' : 'すぐ反映'; }
  }
  function setAll(to) {
    for (var t = 0; t < 4; t++) { var from = S.scores[t]; S.scores[t] = to[t]; roll(t, from, to[t]); }
    rolling = -1; paintTeams(); save(true); paintCorners();
  }
  if (zeroBtn) zeroBtn.addEventListener('click', function () {
    if (!admin) return;
    clearTimeout(zeroArm);
    if (zeroHold) { var back = zeroHold; zeroHold = null; zeroArm = 0; setAll(back); SND.tap(); paintZero(); markPending(); return; }   // 取り消す（元の点にもどす。すぐ反映なら元の点をそのまま送りなおすだけ）
    if (!zeroArm) { zeroArm = setTimeout(function () { zeroArm = 0; paintZero(); }, 3000); SND.tap(); paintZero(); return; }
    zeroArm = 0; zeroHold = S.scores.slice();
    setAll([0, 0, 0, 0]); clearTimeout(pushT); SND.down();
    markPending(); paintZero();
  });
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
    x.addEventListener('click', function () { setStep(Number(x.getAttribute("data-step"))); });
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
    i = Math.max(0, Math.min(KN - 1, i)); if (!admin) i = S.game; if (i !== S.game) { S.game = i; save(); }
    snapGame(smooth);
  }
  var kTimer = 0;
  track.addEventListener('scroll', function () {
    clearTimeout(kTimer);
    kTimer = setTimeout(function () {
      var w = track.clientWidth; if (!w) return;
      var i = Math.round(track.scrollLeft / w);
      if (!admin) { if (i !== S.game) snapGame(false); return; }
      if (i !== S.game) { S.game = Math.max(0, Math.min(KN - 1, i)); save(); }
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
    try { var v = JSON.parse(e.newValue); ['scores', 'names', 'opened', 'gave', 'game', 'custom', 'since', 'seed', 'cols', 'spd', 'cds', 'ord', 'fz'].forEach(function (k) { if (v[k] !== undefined) S[k] = v[k]; }); S.fz = okFz(S.fz); if (!okCols(S.cols)) S.cols = DEF_COLS.slice(); applyCols(); CD = S.cds * 1000; paintCorners(); paintSpd(); paintCds(); } catch (x) { return; }
    var ci = track.querySelector('.kk-custom'); if (ci && document.activeElement !== ci) ci.value = S.custom || '';
    paintCells(); paintTeams();
    if (document.body.getAttribute('data-mode') === 'kikaku') snapGame(false);
  });

  /* ---------- メニューの道具 ---------- */
  var armed = 0, rb = $('.m-reset');
  rb.addEventListener('click', function () {
    if (!admin) return;
    if (!armed) { rb.classList.add('armed'); rb.textContent = 'もう一度押すと消えます'; armed = setTimeout(function () { armed = 0; rb.classList.remove('armed'); rb.textContent = '記録をリセット'; }, 3000); return; }
    clearTimeout(armed); armed = 0; rb.classList.remove('armed'); rb.textContent = '消しました';
    clearGame(); save(); paintCells(); paintTeams(); paintMenu(); paintCorners();
    nums.forEach(function (n) { n.textContent = '0'; });
    setTimeout(function () { rb.textContent = '記録をリセット'; }, 1600);
  });

  // 開いたままでも、12時間たったら消す
  function checkLife() {
    if (!expired()) return;
    closeQ(true); clearGame(); save(!admin); paintCells(); paintTeams(); paintMenu(); paintCorners();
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
    setRole(); paintOk(); paintPz();
    aBtn.textContent = admin ? '管理人モード中（押すと解除）' : '管理人';
    aBtn.setAttribute('aria-expanded', !admin && !aForm.hidden ? 'true' : 'false');
    Array.prototype.forEach.call(document.querySelectorAll('.tname, .kk-custom'), function (x) { x.readOnly = !admin; x.tabIndex = admin ? 0 : -1; });
    paintCells(); paintScore(); paintCorners(); paintSpd(); paintQTeams();
  }
  function logout() { admin = false; pin = ''; try { localStorage.removeItem(AKEY); } catch (e) {} lastV = -1; clearPending(); paintAdmin(); poll(); }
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
        aForm.hidden = true; aMsg.textContent = ''; lastV = -1; paintAdmin(); poll();
      })
      .catch(function () { aMsg.textContent = 'つながりませんでした。もう一度どうぞ。'; });
  });

  /* ---------- 見る人の画面の左上：更新ボタン（押すと最新を読み、演出を必ず出す） ---------- */
  mOk = $('.m-sok'); mLive = $('.m-slive'); mSe = $('.m-sse'); seHint = $('.se-hint');
  if (mSe) mSe.addEventListener('click', function () {
    if (admin) { setSe(S.se === 0 ? 1 : 0); if (S.se) playSe('q', 0); else stopSe(); return; }
    seLocal = !seLocal; try { localStorage.setItem(SEL_KEY, seLocal ? '1' : '0'); } catch (e) {}
    if (seLocal) { seUnlock(); if (S.se !== 0) playSe('q', 0); } else stopSe();
    paintSeBtn(); paintSeHint();
  });
  setSe(S.se, true);
  var mGhost = $('.m-ghost');
  function setGhosts(value, fromServer) {
    var on = value === 1;
    S.gh = on ? 1 : 0;
    mGhost.setAttribute('aria-checked', String(on));
    mGhost.querySelector('small').textContent = on ? 'ON' : 'OFF';
    if (window.RelicGhosts) window.RelicGhosts.setEnabled(on);
    if (!fromServer) save();
  }
  mGhost.addEventListener('click', function () { if (admin) setGhosts(S.gh === 1 ? 0 : 1); });
  setGhosts(S.gh, true);
  if (mOk) mOk.addEventListener('click', function () { confirmPush(); });
  if (mLive) mLive.addEventListener('click', function () { if (admin) setLive(!live); });
  okBtn = $('.st-ok'); paintOk();
  liveBtn = $('.st-live');
  if (liveBtn) { paintLiveBtn(); liveBtn.addEventListener('click', function () { if (admin) setLive(!live); }); }
  okBtn.addEventListener('click', function () { confirmPush(); });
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
  }
  rBtn.addEventListener('click', function () {
    if (rBusy) return;
    memo = [{}, {}, {}, {}]; paintCells();   // 作戦メモは消して、管理人が確定した形にもどす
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
  if (h === 'board' || h === 'score' || h === 'kikaku' || h === 'ren') document.body.setAttribute('data-mode', h);
  if (VIEWS[h]) vw = h;
  paintGame();
  if (h === 'kikaku') requestAnimationFrame(function () { snapGame(false); });
})();

// PC のメニュー背景：写真の入れ替わりを時計に合わせる（どの端末でも同じ時刻に同じ写真、開くたび最初からにならない）
(function () {
  var bg = document.querySelector('.m-bg');
  if (bg) bg.style.setProperty('--off', (Date.now() / 1000 % 120).toFixed(1) + 's');
})();

// メニューの QR コード（連絡の下のボタン → このメニューを開く QR を大きく出す）
(function () {
  var btn = document.querySelector('.m-qrb'), dlg = document.querySelector('.qr-dlg');
  if (!btn || !dlg) return;
  function close() { if (dlg.open) dlg.close(); }
  btn.addEventListener('click', function () {
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  });
  dlg.querySelector('.qr-x').addEventListener('click', function () { if (dlg.close) close(); else dlg.removeAttribute('open'); });
  // カードの外（暗いところ）を押しても閉じる
  dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });
})();

// PC だけ：見出しの日にちを、今日の日にちと今の時刻（2行）に
(function () {
  var box = document.querySelector('.m-clock'); if (!box) return;
  var d = box.querySelector('.m-clock-d'), t = box.querySelector('.m-clock-t');
  var pc = window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:900px)');
  var timer = 0, lastD = '', lastT = '';
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var now = new Date();
    var ds = now.getFullYear() + '.' + p2(now.getMonth() + 1) + '.' + p2(now.getDate());
    var ts = p2(now.getHours()) + '<i>:</i>' + p2(now.getMinutes());
    if (ds !== lastD) { d.textContent = ds; lastD = ds; }
    if (ts !== lastT) { t.innerHTML = ts; lastT = ts; }
  }
  function sync() {
    clearInterval(timer); timer = 0;
    if (pc.matches) { tick(); timer = setInterval(tick, 1000); }
  }
  if (pc.addEventListener) pc.addEventListener('change', sync); else if (pc.addListener) pc.addListener(sync);
  sync();
})();
