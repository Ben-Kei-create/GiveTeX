/* マンガブース：紙のページめくり（canvas 2D・自作）
   しくみ
   - めくる紙（leaf）の「つかんだ点 C」と「いまの指の点 P」を結ぶ線の、垂直二等分線が折り目。
     折り目より C 側の紙は、折り目で折り返されて（鏡にうつして）上にかぶさる＝めくれた部分（flap）。
   - 紙は伸びないので、P は「とじ側の上と下の角」から、C までの距離より遠くへは行けない（円の中に押しもどす）。
   - めくれた裏：見開きなら、めくり終わったときに反対側に来るページ（back）を、ちょうどよい向きで描く。
     1ページ表示なら、紙の色の上に表のページがうっすら透ける（裏うつり）。
   - 影：めくれた紙が下のページに落とす影、折り目のふくらみの陰と光、めくれた紙のまわりのぼかし影。
   - はなしたとき：位置と速さで、めくり切る／もどるを決めて、ばね（少しはねる）で動かす。
   使い方：MGCurl.flip(stage, conf) → { move(x, y), release(vx), auto() }。終わると conf.done(めくれたか) */
(function () {
  'use strict';
  var DPR = Math.min(2, window.devicePixelRatio || 1);
  var PAPER = '#fbf8f1';

  function sub(a, b) { return { x: a.x - b.x, y: a.y - b.y }; }
  function dot(a, b) { return a.x * b.x + a.y * b.y; }
  function len(a) { return Math.hypot(a.x, a.y); }
  /* 長方形を「(x - M)・n >= 0 の側」で切った多角形 */
  function clipRect(r, M, n, keepPos) {
    var pts = [{ x: r.x, y: r.y }, { x: r.x + r.w, y: r.y }, { x: r.x + r.w, y: r.y + r.h }, { x: r.x, y: r.y + r.h }], out = [];
    for (var i = 0; i < 4; i++) {
      var a = pts[i], b = pts[(i + 1) % 4], da = dot(sub(a, M), n) * (keepPos ? 1 : -1), db = dot(sub(b, M), n) * (keepPos ? 1 : -1);
      if (da >= 0) out.push(a);
      if ((da >= 0) !== (db >= 0)) { var t = da / (da - db); out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t }); }
    }
    return out;
  }
  function path(c, pts) { c.beginPath(); pts.forEach(function (p, i) { if (i) c.lineTo(p.x, p.y); else c.moveTo(p.x, p.y); }); c.closePath(); }
  function reflectM(M, n) { // 折り目（M を通り、法線 n）で鏡にうつす変換
    var d = 2 * dot(M, n);
    return [1 - 2 * n.x * n.x, -2 * n.x * n.y, -2 * n.x * n.y, 1 - 2 * n.y * n.y, d * n.x, d * n.y];
  }
  function refl(p, M, n) { var k = 2 * dot(sub(p, M), n); return { x: p.x - k * n.x, y: p.y - k * n.y }; }
  function img(c, im, r) { if (im && im.complete && im.naturalWidth) c.drawImage(im, r.x, r.y, r.w, r.h); else { c.fillStyle = '#fff'; c.fillRect(r.x, r.y, r.w, r.h); } }

  /* 紙をめくる音（雑音を短く。サイトの音の設定 gt-click が ON のときだけ） */
  var AC = null;
  function rustle(strong) {
    try { if (localStorage.getItem('gt-click') !== 'on') return; } catch (e) { return; }
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      var dur = strong ? .28 : .16, n = Math.floor(AC.sampleRate * dur), b = AC.createBuffer(1, n, AC.sampleRate), d = b.getChannelData(0);
      for (var i = 0; i < n; i++) { var t = i / n; d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * t) * (0.55 + 0.45 * Math.sin(t * 40)); }
      var s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = 1800; g.gain.value = strong ? .22 : .12;
      s.connect(f); f.connect(g); g.connect(AC.destination); s.start();
    } catch (e) {}
  }

  function flip(stage, conf) {
    var sr = stage.getBoundingClientRect();
    var cv = document.createElement('canvas'); cv.className = 'rd-curl';
    cv.width = Math.round(sr.width * DPR); cv.height = Math.round(sr.height * DPR);
    cv.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none';
    stage.appendChild(cv);
    var c = cv.getContext('2d');
    var L = conf.leaf, O = conf.otherRect || null, freeLeft = conf.freeLeft;
    var hx = freeLeft ? L.x + L.w : L.x;                       // とじ側の x
    var H1 = { x: hx, y: L.y }, H2 = { x: hx, y: L.y + L.h };   // とじ側の上と下の角
    var gy = Math.max(L.y + 2, Math.min(L.y + L.h - 2, conf.grabY == null ? L.y + L.h * .82 : conf.grabY));
    var C = { x: freeLeft ? L.x : L.x + L.w, y: gy };          // つかんだ点（はしの、指の高さ）
    var T = { x: 2 * hx - C.x, y: C.y };                        // めくり切ったときに C が来る点
    var r1 = len(sub(C, H1)), r2 = len(sub(C, H2));
    var P = { x: C.x, y: C.y }, V = { x: 0, y: 0 }, raf = 0, ended = false, last = 0;

    function constrain(p) { // 紙は伸びない
      [[H1, r1], [H2, r2]].forEach(function (h) { var d = sub(p, h[0]), l = len(d); if (l > h[1]) { p.x = h[0].x + d.x / l * h[1]; p.y = h[0].y + d.y / l * h[1]; } });
      return p;
    }
    function progress() { return Math.max(0, Math.min(1, (C.x - P.x) / (C.x - T.x))); }
    function draw() {
      c.setTransform(DPR, 0, 0, DPR, 0, 0); c.clearRect(0, 0, sr.width, sr.height);
      // 反対側のページ（見開き）と、めくった下から出てくるページ
      if (O) img(c, conf.otherImg, O);
      img(c, conf.under, L);
      var d = sub(P, C), dl = len(d);
      if (dl < .5) { img(c, conf.front, L); return; }
      var n = { x: d.x / dl, y: d.y / dl }, M = { x: (C.x + P.x) / 2, y: (C.y + P.y) / 2 };
      var keep = clipRect(L, M, n, true), gone = clipRect(L, M, n, false), flap = gone.map(function (p) { return refl(p, M, n); });
      var pr = progress(), w = Math.min(L.w, dl);
      // 下のページに落ちる影（折り目から、めくれた側へ）
      if (gone.length > 2) {
        c.save(); path(c, gone); c.clip();
        var g0 = c.createLinearGradient(M.x, M.y, M.x - n.x * w * .5, M.y - n.y * w * .5);
        g0.addColorStop(0, 'rgba(0,0,0,' + (.38 * (1 - pr * .6)) + ')'); g0.addColorStop(1, 'rgba(0,0,0,0)');
        c.fillStyle = g0; c.fillRect(0, 0, sr.width, sr.height); c.restore();
      }
      // まだめくれていない表の部分
      if (keep.length > 2) {
        c.save(); path(c, keep); c.clip(); img(c, conf.front, L);
        var g1 = c.createLinearGradient(M.x, M.y, M.x + n.x * Math.min(60, w * .4), M.y + n.y * Math.min(60, w * .4)); // 折り目の近くは紙が持ち上がって少し暗い
        g1.addColorStop(0, 'rgba(0,0,0,.18)'); g1.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g1; c.fillRect(0, 0, sr.width, sr.height);
        c.restore();
      }
      if (flap.length < 3) return;
      // めくれた紙：まわりのぼかし影 → 裏の紙 → 裏のページ（または裏うつり）→ 折り目の陰と光
      c.save(); c.shadowColor = 'rgba(0,0,0,' + (.28 + .12 * Math.sin(Math.PI * pr)) + ')'; c.shadowBlur = 18 + 22 * Math.sin(Math.PI * pr); c.shadowOffsetX = (freeLeft ? -1 : 1) * 4;
      path(c, flap); c.fillStyle = PAPER; c.fill(); c.restore();
      c.save(); path(c, flap); c.clip();
      var m = reflectM(M, n);
      if (conf.back && O) { // 見開き：裏は、めくり切ると反対側に来るページ
        c.setTransform(DPR * m[0], DPR * m[1], DPR * m[2], DPR * m[3], DPR * m[4], DPR * m[5]);
        c.transform(-1, 0, 0, 1, 2 * hx, 0); // とじ目で鏡にうつした位置に描くと、めくり切ったときにちょうど反対側でまっすぐになる
        img(c, conf.back, O);
      } else { // 1ページ：紙の色に、表がうっすら透ける
        c.setTransform(DPR * m[0], DPR * m[1], DPR * m[2], DPR * m[3], DPR * m[4], DPR * m[5]);
        c.globalAlpha = .1; img(c, conf.front, L); c.globalAlpha = 1;
      }
      c.setTransform(DPR, 0, 0, DPR, 0, 0);
      // 折り目のふくらみ：折り目のきわは暗く、少し先で光り、外へ向かってまた少し暗く
      var span = Math.max(30, w * .9), g2 = c.createLinearGradient(M.x, M.y, M.x + n.x * span, M.y + n.y * span); // めくれた紙は、折り目から P の側にある
      g2.addColorStop(0, 'rgba(60,40,20,.24)'); g2.addColorStop(.08, 'rgba(60,40,20,.06)'); g2.addColorStop(.16, 'rgba(255,255,255,.28)'); g2.addColorStop(.45, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(0,0,0,.05)');
      c.fillStyle = g2; c.fillRect(0, 0, sr.width, sr.height);
      // 紙のふち
      path(c, flap); c.strokeStyle = 'rgba(0,0,0,.08)'; c.lineWidth = 1; c.stroke();
      c.restore();
    }
    function finish(done) {
      if (ended) return; ended = true; cancelAnimationFrame(raf);
      if (done) rustle(true);
      conf.done(done, function () { if (cv.parentNode) cv.parentNode.removeChild(cv); });
    }
    /* ばね：目的地 Q へ。少しだけ行きすぎて、はねて止まる */
    function spring(Q, done) {
      var k = 170, damp = 17;
      cancelAnimationFrame(raf); last = performance.now();
      (function step(now) {
        var dt = Math.min(.034, (now - last) / 1000); last = now;
        V.x += (k * (Q.x - P.x) - damp * V.x) * dt; V.y += (k * (Q.y - P.y) - damp * V.y) * dt;
        P.x += V.x * dt; P.y += V.y * dt;
        if (!done) constrain(P);
        draw();
        if (Math.hypot(Q.x - P.x, Q.y - P.y) < .6 && Math.hypot(V.x, V.y) < 8) { P.x = Q.x; P.y = Q.y; draw(); return finish(done); }
        // めくり切るときは、紙が反対側にぴったり重なったら終わり
        if (done && progress() > .995) { draw(); return finish(true); }
        raf = requestAnimationFrame(step);
      })(last);
    }
    draw();
    return {
      move: function (x, y) {
        var t = performance.now();
        if (last) { var dt = Math.max(1, t - last) / 1000; V.x = V.x * .6 + ((x - P.x) / dt) * .4; V.y = V.y * .6 + ((y - P.y) / dt) * .4; }
        last = t; P.x = x; P.y = y; constrain(P);
        if (!raf) raf = requestAnimationFrame(function () { raf = 0; draw(); });
      },
      grab: C,
      release: function () {
        var toward = (T.x - C.x) > 0 ? V.x : -V.x;   // めくる向きの速さ（px/秒）
        var go = progress() > .38 || toward > 650;
        if (progress() < .04 && toward < 120) go = false;
        if (go) rustle(false);
        spring(go ? { x: T.x, y: T.y } : { x: C.x, y: C.y }, go);
      },
      cancel: function () { finish(false); },
      auto: function () { // タップ・キーでめくるとき：はしを持ち上げて、弧をえがいてめくる
        rustle(false);
        var t0 = performance.now(), D = 560;
        (function step(now) {
          var t = Math.min(1, (now - t0) / D), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          P.x = C.x + (T.x - C.x) * e; P.y = C.y - Math.sin(Math.PI * e) * L.h * .16;
          constrain(P); draw();
          if (t < 1) raf = requestAnimationFrame(step); else finish(true);
        })(t0);
      }
    };
  }
  window.MGCurl = { flip: flip };
})();
