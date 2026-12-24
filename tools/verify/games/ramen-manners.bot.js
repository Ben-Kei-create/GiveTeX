// ラーメンマナーを、人と同じ操作で最後まで遊ぶボット（ページの中で動く）。
// 「どこを見るか・いつ押すか」はゲームの中身（?debug の window.__game）から決めるが、
// 見る・押す・歩く・選ぶは、本物の操作と同じ道を通す：
//   PC：マウスのドラッグで見回す・クリックで使う・スペース長押し・W キーで歩く・数字キーで選ぶ
//   スマホ：画面のドラッグで見回す・右下「使う」ボタン・左下「歩く」ボタン・選択肢をタップ
// 見回しでどうしても狙えないときだけ、ゲームの中から向きを合わせて先へ進め、そのことを記録する（＝不具合の候補）。
// 元にしたのは itch-games/11_ramen-manners/source/tools/drive.mjs（ゲームの中身だけで遊ぶボット）。
window.__startBot = function (opts) {
  const G = window.__game, S = G.S, D = G.debug, R = D.R;
  const touch = !!opts.touch;
  const canvas = document.getElementById('scene');
  const B = window.__bot = { done: false, stuck: null, events: [], shots: [], checks: {}, frames: 0, assists: [], err: null };
  const ev = (m) => { B.events.push(`${fmt(S.time)} ${m}`); };
  const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const cx = () => window.innerWidth / 2, cy = () => window.innerHeight / 2;

  // ----------------------------------------------------------- 本物と同じ入り口へ操作を送る
  const key = (type, code, k) => window.dispatchEvent(new KeyboardEvent(type, { code, key: k, bubbles: true, cancelable: true }));
  const mouse = (type, x, y, extra = {}) => canvas.dispatchEvent(new MouseEvent(type, { clientX: x, clientY: y, button: 0, buttons: type === 'mouseup' ? 0 : 1, bubbles: true, cancelable: true, ...extra }));
  const tch = (type, el, id, x, y) => {
    const t = new Touch({ identifier: id, target: el, clientX: x, clientY: y, radiusX: 8, radiusY: 8, force: 1 });
    el.dispatchEvent(new TouchEvent(type, { touches: type === 'touchend' ? [] : [t], targetTouches: type === 'touchend' ? [] : [t], changedTouches: [t], bubbles: true, cancelable: true }));
  };
  const center = (el) => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
  const visible = (el) => { const r = el.getBoundingClientRect(), st = getComputedStyle(el); return r.width > 0 && r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden' && +st.opacity > 0.05; };
  const inView = (el) => { const r = el.getBoundingClientRect(); return r.left >= 0 && r.top >= 0 && r.right <= window.innerWidth + 0.5 && r.bottom <= window.innerHeight + 0.5; };

  const useBtn = document.getElementById('useBtn'), walkBtn = document.getElementById('walkBtn');
  const sens = () => { try { return JSON.parse(localStorage.getItem('ramenmanners.settings') || '{}').sens || 1; } catch (e) { return 1; } };

  // PC：マウスが画面に固定されている（ポインタロック）ときは、動かすだけで見回し、押すだけで使う
  const locked = () => !touch && document.pointerLockElement === canvas;
  // 見回し（ドラッグ）の状態
  let drag = null; // {x, y}
  function dragStart() {
    if (drag) return;
    if (locked()) { drag = { x: cx(), y: cy(), lock: true }; B.checks.pcLocked = true; return; }
    if (!touch) B.checks.pcFree = true;
    drag = { x: cx(), y: cy() };
    if (touch) tch('touchstart', canvas, 2, drag.x, drag.y);
    else {
      mouse('mousemove', drag.x, drag.y);
      mouse('mousedown', drag.x, drag.y);
      // ドラッグとして数えられる（6px を超える）ように、行って戻る。
      // PC ではマウスの位置（カーソル）が狙いになるので、カーソルは画面の真ん中に置いたまま、動いた量だけを送る
      mouse('mousemove', drag.x, drag.y, { movementX: 8 }); mouse('mousemove', drag.x, drag.y, { movementX: -8 });
    }
  }
  const sent = { x: 0, y: 0, n: 0 };
  function dragBy(dx, dy) {
    dragStart();
    sent.x += dx; sent.y += dy; sent.n++;
    drag.x += dx; drag.y += dy;
    if (touch) tch('touchmove', canvas, 2, drag.x, drag.y);
    else mouse('mousemove', cx(), cy(), { movementX: dx, movementY: dy });
  }
  function dragEnd() {
    if (!drag) return;
    if (drag.lock) { drag = null; return; }
    if (touch) tch('touchend', canvas, 2, drag.x, drag.y);
    else mouse('mouseup', cx(), cy());
    drag = null;
  }
  // 見たい向きへ、1コマに少しずつドラッグする。向けたら true
  const yawPitchTo = (f, t) => { const d = [t[0] - f[0], t[1] - f[1], t[2] - f[2]], l = Math.hypot(d[0], d[2]); return [Math.atan2(-d[0], -d[2]), Math.atan2(d[1], l)]; };
  const angDiff = (a, b) => { let d = (b - a) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  function lookToward(p, onlyYaw = false, wantPitch = null) {
    const st = S.station, [yy, pp] = yawPitchTo(S.cam.pos, p);
    let ty = angDiff(st.yaw, yy); if (!st.free) ty = clamp(ty, st.ylim[0], st.ylim[1]);
    let tp = wantPitch !== null ? wantPitch : pp - st.pitch; tp = clamp(tp, st.plim[0], st.plim[1]);
    if (onlyYaw && wantPitch === null) tp = S.look.p;
    const dyaw = angDiff(S.look.y, ty), dp = tp - S.look.p;
    if (Math.abs(dyaw) < 0.004 && Math.abs(dp) < 0.004) return true;
    // ゲームの中：look.y -= dYaw。タッチは 1px=0.006×感度、マウスのドラッグは 1px=0.0022×感度×1.6
    const k = touch ? 0.006 * sens() : 0.0022 * sens() * 1.6;
    const lim = 50;
    const dx = clamp(-dyaw / k, -lim, lim), dy = clamp(-dp / k, -lim, lim);
    dragBy(Math.abs(dx) < 1 ? Math.sign(dx) : dx, Math.abs(dy) < 1 ? Math.sign(dy) : dy);
    return false;
  }

  // 使う（1回）・長押し
  let tapPhase = 0, holding = false;
  function tapUse() {
    if (touch) { const [x, y] = center(useBtn); tch('touchstart', useBtn, 1, x, y); tapPhase = 1; }
    // PC：その場ですばやくクリック（押してから離すまで 0.4 秒以内でないとクリックにならないので、同じコマで離す）
    else { mouse('mousemove', cx(), cy()); mouse('mousedown', cx(), cy()); mouse('mouseup', cx(), cy()); tapPhase = 1; }
  }
  function tapUseEnd() {
    if (!tapPhase) return;
    if (touch) { const [x, y] = center(useBtn); tch('touchend', useBtn, 1, x, y); }
    tapPhase = 0;
  }
  function hold(on) {
    if (on === holding) return;
    holding = on;
    if (touch) { const [x, y] = center(useBtn); tch(on ? 'touchstart' : 'touchend', useBtn, 1, x, y); }
    else key(on ? 'keydown' : 'keyup', 'Space', ' ');
  }
  // 歩く（長押し）
  let walking = false;
  function walk(on) {
    if (on === walking) return;
    walking = on;
    if (touch) { const [x, y] = center(walkBtn); tch(on ? 'touchstart' : 'touchend', walkBtn, 3, x, y); }
    else key(on ? 'keydown' : 'keyup', 'KeyW', 'w');
  }
  function choose(i) {
    const btns = document.querySelectorAll('#choices button');
    if (!btns[i]) return false;
    if (!visible(btns[i]) || !inView(btns[i])) B.checks['選択肢が画面の外'] = (B.checks['選択肢が画面の外'] || 0) + 1;
    if (touch) btns[i].click(); else key('keydown', 'Digit' + (i + 1), String(i + 1)), key('keyup', 'Digit' + (i + 1), String(i + 1));
    return true;
  }

  // ----------------------------------------------------------- 何をするか（drive.mjs と同じ答え）
  function answer(k) {
    const p = D.P();
    if (k === 'name') return p.name ?? 0;
    if (k === 'w2') return p.who;
    if (['q1', 'q2', 'q3'].includes(k)) return p.prefs ? p.prefs[+k[1] - 1] : 1;
    if (k === 'hashi') return 0;
    if (k.startsWith('gochi')) return p.gochiAns;
    return 0;
  }
  const tpos = (id) => { const t = D.targets().find((x) => x.id === id); return t && t.p; };

  let aimT = 0, aimFor = '', choiceT = 0, wipeDir = 1, stuckT = 0, lastKey = '', lastStep = '', secret = { phase: opts.secret ? 'go' : 'skip', t: 0, from: null, best: 1e9, noGain: 0 };
  let banSeen = false;
  // 狙う：ドラッグで向けて、狙いが合ったら使う。8秒合わなければゲームの中から向けて、そのことと理由を記録する
  const r2 = (v) => Math.round(v * 100) / 100;
  function assist(id, p) {
    const reached = lookToward(p) === true; dragEnd();
    const before = S.aim ? S.aim.id : 'なし';
    D.aimAt(p);
    const ok = !!(S.aim && S.aim.id === id);
    const [yy, pp] = yawPitchTo(S.cam.pos, p), want = `y${r2(angDiff(S.station.yaw, yy))} p${r2(pp - S.station.pitch)}`;
    const why = reached ? `向きは合っているのに、狙いが「${before}」に取られる` : `その向きまで見回せない（今の向き y${r2(S.look.y)} p${r2(S.look.p)}、見たい向き ${want}、上下の範囲 ${S.station.plim ? S.station.plim.map(r2).join('〜') : '-'}、送ったドラッグ ${Math.round(sent.x)},${Math.round(sent.y)}px／${sent.n}回）`;
    B.assists.push(`${S.bowl}杯目 ${S.stepId}：「${id}」を狙えなかった。${why}${ok ? '' : '（ゲームの中から向けても狙えない）'}`);
    ev(`assist ${id} ${why}`);
  }
  function aimAndUse(id, dt) {
    const p = tpos(id); if (!p) return;
    if (aimFor !== id) { aimFor = id; aimT = 0; sent.x = sent.y = sent.n = 0; }
    if (S.auto || S.tween) { aimT = 0; dragEnd(); return; } // 自動で歩いている・カメラが動いている間は待つ
    if (S.aim && S.aim.id === id) { aimT = 0; dragEnd(); if (!tapPhase) { tapUse(); B.taps = (B.taps || 0) + 1; B.lastTap = `${id}×${B.taps}`; } return; }
    aimT += dt;
    if (aimT > 8) { assist(id, p); aimT = 0; return; }
    lookToward(p);
  }
  const aimed = (id) => !!(S.aim && S.aim.id === id);
  function aimOnly(id, dt) {
    const p = tpos(id); if (!p) return;
    if (aimFor !== id) { aimFor = id; aimT = 0; sent.x = sent.y = sent.n = 0; }
    if (aimed(id)) { dragEnd(); aimT = 0; return; }
    aimT += dt;
    if (aimT > 8) { assist(id, p); aimT = 0; return; }
    lookToward(p);
  }

  function frame(dt) {
    B.frames++;
    if (tapPhase) tapUseEnd();
    const e = S.expect, id = S.stepId;
    // 画面を撮る合図：各杯の各ステップの始め、出禁、エンディング
    const sk = `${S.ura ? 'u' : 'b'}${S.bowl}_${id}`;
    if (S.mode === 'play' && sk !== lastStep) { lastStep = sk; B.shots.push(sk); ev(`step ${sk}`); }
    if (S.mode === 'ban' && !banSeen) { banSeen = true; B.shots.push(`ban_${sk}`); ev(`出禁 ${sk}：${(document.getElementById('banWhy') || {}).textContent || ''}`); dragEnd(); hold(false); walk(false); }
    if (S.mode !== 'ban') banSeen = false;
    if (S.mode === 'end') { if (!B.done) { B.done = true; dragEnd(); hold(false); walk(false); ev('end'); } return; }
    if (S.mode !== 'play') { dragEnd(); hold(false); walk(false); return; }

    // スマホ：歩ける場面で「歩く」ボタンが見えて押せるか
    if (touch && S.walk) {
      const ok = visible(walkBtn) && inView(walkBtn), r = walkBtn.getBoundingClientRect();
      B.checks.walkBtn = B.checks.walkBtn || { seen: 0, hidden: 0, small: 0 };
      if (ok) B.checks.walkBtn.seen++; else B.checks.walkBtn.hidden++;
      if (ok && (r.width < 44 || r.height < 44)) B.checks.walkBtn.small++;
    }
    // スマホ：下のテロップが「歩く」「使う」ボタンに重なっていないか
    if (touch) {
      const tl = document.getElementById('telop');
      if (tl.classList.contains('show')) {
        const a = tl.querySelector('#telopText').getBoundingClientRect();
        for (const [name, b] of [['歩く', walkBtn], ['使う', useBtn]]) {
          if (!visible(b)) continue;
          const r = b.getBoundingClientRect();
          if (a.width && a.left < r.right && a.right > r.left && a.top < r.bottom && a.bottom > r.top) {
            const k = `テロップが「${name}」ボタンに重なる`; if (!B.checks[k]) { B.checks[k] = `${S.bowl}杯目 ${S.stepId}`; B.shots.push(`overlap_${name === '歩く' ? 'walk' : 'use'}`); }
          }
        }
      }
    }
    if (touch && e && (e.target || e.hold) && !document.querySelector('#choices.show')) {
      const ok = visible(useBtn) && inView(useBtn);
      B.checks.useBtn = B.checks.useBtn || { seen: 0, hidden: 0 };
      if (ok) B.checks.useBtn.seen++; else B.checks.useBtn.hidden++;
    }

    // 1杯目、名前を書く前に、グンマー看板の下の階段口まで自分の足で歩いて、地下の店へ
    if (id === 'board' && S.bowl === 1 && !S.ura && secret.phase !== 'skip' && secret.phase !== 'done' && S.walk && !S.tween && !S.inSecret && S.special !== 'secret') {
      const hp = tpos('hatch');
      if (hp) {
        const d = Math.hypot(hp[0] - S.cam.pos[0], hp[2] - S.cam.pos[2]);
        if (secret.phase === 'go') {
          secret.t += dt;
          if (secret.from === null) { secret.from = S.walk.moved; ev(`看板の下へ歩く（あと ${d.toFixed(1)}m）`); }
          if (d < secret.best - 0.05) { secret.best = d; secret.noGain = 0; } else secret.noGain += dt;
          if (d > 1.3 && secret.noGain < 4 && secret.t < 40) {
            const faced = lookToward(hp, false, -0.15);
            walk(faced || Math.abs(angDiff(S.look.y, angDiff(S.station.yaw, yawPitchTo(S.cam.pos, hp)[0]))) < 0.25);
            return;
          }
          walk(false); dragEnd();
          B.checks.walked = +(S.walk.moved - secret.from).toFixed(2);
          if (d > 1.8) { B.checks.secret = `看板の下まで歩けなかった（残り ${d.toFixed(1)}m）`; secret.phase = 'skip'; ev(B.checks.secret); }
          else { secret.phase = 'use'; secret.t = 0; ev(`歩いた ${B.checks.walked}m`); }
        }
        if (secret.phase === 'use') { secret.t += dt; if (secret.t > 10) { B.checks.secret = '階段口を使えなかった'; secret.phase = 'skip'; } else { aimAndUse('hatch', dt); return; } }
      }
    }
    if (S.inSecret || S.special === 'secret') { if (secret.phase === 'use') { secret.phase = 'done'; ev('地下の店へ'); B.shots.push('secret'); } }
    if (S.secretFound && !B.checks.secretFound) { B.checks.secretFound = true; B.shots.push('secret_out'); }

    const ch = document.querySelector('#choices.show');
    if (ch && e && e.choice) {
      dragEnd(); hold(false);
      choiceT += dt;
      if (choiceT > 0.6) { choiceT = 0; choose(answer(e.choice)); }
      return;
    }
    choiceT = 0;
    if (!e) { dragEnd(); hold(false); return; }

    if (e.act === 'brake') {
      const front = S.carZ - 2.07, stop = R.spot.local.z + 0.12;
      if (front - stop < 0.6 && !tapPhase) { tapUse(); B.lastTap = 'brake'; }
    } else if (e.target) {
      hold(false);
      if (id === 'finish' && e.target === 'bowlUp' && S.lift > 0.3) { dragEnd(); }
      else aimAndUse(e.target, dt);
    } else if (e.hold === 'cup') {
      aimOnly('cup', dt);
      const lvl = R.water.local.sy / 0.095;
      hold(lvl < e.upTo && aimed('cup'));
    } else if (e.hold === 'noodles') {
      aimOnly('noodles', dt);
      const inWin = S.rh.ph < S.rh.win - 0.08 && S.rh.ph > 0.03;
      hold(aimed('noodles') && (S.endless ? !S.cutSaid : (!S.freeze && inWin)));
    } else if (e.hold === 'drink') {
      if (S.meters.soup > 0) { if (!holding) aimOnly('drink', dt); else dragEnd(); hold(holding || aimed('drink')); } else hold(false);
    } else if (e.wipe) {
      // ふきんで拭く：押したまま左右に動かす
      hold(true);
      if (Math.abs(S.look.y) > 0.5) wipeDir = -Math.sign(S.look.y);
      dragBy(touch ? -wipeDir * 6 : -wipeDir * 9, 0);
    } else if (e.wait) {
      hold(false);
      if (e.avoid === 'kitchen') {
        // 厨房を見ない：正面より下を向く
        const st = S.station, p = [S.cam.pos[0] - Math.sin(st.yaw) * 2, S.cam.pos[1] - 0.4, S.cam.pos[2] - Math.cos(st.yaw) * 2];
        lookToward(p, false, -0.2);
      } else dragEnd();
    }

    // 同じ場面で40秒進まなければ、詰んだとみなす
    const k = `${S.bowl}:${id}:${JSON.stringify(e)}`;
    if (k === lastKey) stuckT += dt; else { stuckT = 0; lastKey = k; }
    if (stuckT > 40 && !B.stuck) { B.stuck = `${S.bowl}杯目の ${id} で40秒進まない（期待：${JSON.stringify(e)}、狙い：${S.aim ? S.aim.id : 'なし'}、向き y${r2(S.look.y)} p${r2(S.look.p)}）`; B.shots.push('stuck'); ev(B.stuck); }
  }

  let lastT = null;
  function tick(t) {
    try { const dt = lastT === null ? 0 : Math.min(0.05, (t - lastT) / 1000); lastT = t; frame(dt); } catch (err) { B.err = String(err && err.stack || err).slice(0, 400); return; }
    if (!B.done && !B.stuck) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
  return true;
};
