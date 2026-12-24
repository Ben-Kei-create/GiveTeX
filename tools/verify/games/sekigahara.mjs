// 関ヶ原 ― 生きて還れ（第一幕「霧の朝」）の通し方：タイトル → 出陣 → 約6分の合戦 → 第一幕 生還。
// 最後まで見るため ?god で傷を受けない（受けたはずの数は godHits に数える）。死ぬかどうかの試算は別にしている。
// 操作は本物の入り口から：PC はクリック・ドラッグ・キー、スマホは画面のタップと「替」「伏」ボタン。
import { fixedTime, drawEvery } from '../lib.mjs';

const LIMIT_MIN = 40;

export function open() {
  return { query: '?debug&god&lang=ja', init: [fixedTime(0.05), drawEvery(6)] };
}

export async function full(t) {
  const { page } = t;
  await page.waitForFunction(() => window.__game && !document.getElementById('title').classList.contains('hide'), null, { timeout: 60000 });
  await t.sleep(2500);
  await t.shot('title');

  // スマホは横画面で遊ぶ作り（オーナーの指示）。縦のときは「横向きにしてください」が出ることだけ確かめる
  const portrait = await page.evaluate(() => innerHeight > innerWidth);
  if (t.touch && portrait) {
    const shown = await page.evaluate(() => !document.getElementById('rotate').classList.contains('hide'));
    if (shown) t.note('縦画面では「横向きにしてください」が出る（横画面専用）'); else t.fail('縦画面なのに「横向きにしてください」が出ない');
    return;
  }

  if (t.touch) await page.tap('#bStart'); else await page.click('#bStart');
  await page.waitForFunction(() => window.__game.phase === 'intro' || window.__game.phase === 'play', null, { timeout: 15000 });
  await t.sleep(1500);
  await t.shot('intro_card');
  await page.waitForFunction(() => window.__game.phase === 'play', null, { timeout: 120000 });
  await t.sleep(1000);
  await t.shot('act_start');

  if (t.touch) {
    const btns = await page.evaluate(() => ['bProne', 'bSwap'].map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return { id, w: r.width, h: r.height, vis: r.width > 0 && r.right <= innerWidth && r.bottom <= innerHeight }; }));
    for (const b of btns) { if (!b.vis) t.fail(`スマホの「${b.id}」ボタンが見えない`); else if (b.w < 44 || b.h < 44) t.warn(`「${b.id}」ボタンが小さい（${b.w}×${b.h}）`); }
  }

  const vp = page.viewportSize();
  const marks = [40, 100, 170, 250, 320];
  const t0 = Date.now();
  let i = 0, st, lastLog = 0;
  for (;;) {
    i++;
    st = await page.evaluate(() => { const g = window.__game; return { phase: g.phase, actT: g.actT, alive: g.alive, dead: g.deadAllies, hits: g.P.godHits || 0, weapon: g.P.weapon, loaded: g.P.loaded, paused: g.paused }; });
    if (st.phase !== 'play') break;
    if (st.paused) { t.fail(`遊んでいる途中で一時停止になった（${Math.round(st.actT)}秒）`); await t.shot('paused'); break; }
    while (marks.length && st.actT >= marks[0]) await t.shot(`battle_${marks.shift()}s`);
    // 見回す・撃つ・武器を替える
    if (t.touch) {
      await page.touchscreen.tap(vp.width * 0.7, vp.height * 0.45);
      if (i % 9 === 0) await page.tap('#bSwap');
      if (i % 23 === 0) await page.tap('#bProne');
    } else {
      const cx = vp.width / 2, cy = vp.height / 2;
      await page.mouse.move(cx, cy);
      await page.mouse.down();
      await page.mouse.move(cx + (i % 6 < 3 ? 40 : -40), cy + (i % 4 < 2 ? 6 : -6), { steps: 4 });
      await page.mouse.up();
      if (i % 11 === 0) await page.keyboard.press('KeyR');
      if (i % 9 === 0) await page.keyboard.press(`Digit${1 + (i / 9) % 3}`);
      if (i % 5 === 0) { await page.keyboard.down('KeyW'); await t.sleep(300); await page.keyboard.up('KeyW'); }
    }
    if (Date.now() - lastLog > 60000) { lastLog = Date.now(); console.log(`  … ${t.profile} ${Math.round(st.actT)}秒 / 味方の残り ${st.alive} / 倒れた味方 ${st.dead} / 受けたはずの傷 ${st.hits}`); }
    if (Date.now() - t0 > LIMIT_MIN * 60000) { t.fail(`${LIMIT_MIN}分たっても第一幕が終わらない（${Math.round(st.actT)}秒）`); await t.shot('timeout'); break; }
    await t.sleep(600);
  }
  if (st.phase === 'end') {
    await page.waitForFunction(() => !document.getElementById('end').classList.contains('hide'), null, { timeout: 60000 }).catch(() => t.fail('終わりの画面が出ない'));
    await t.sleep(1500);
    await t.shot('end');
    t.note(`第一幕を最後まで通した。倒れた味方 ${st.dead}、受けたはずの傷 ${st.hits}（?god で無効にしている）`);
    const back = await page.evaluate(() => { const a = document.querySelector('.gt-back'); return a ? getComputedStyle(a).display !== 'none' : null; });
    if (back === false) t.warn('終わりの画面で「◀ ゲームブース」が見えない');
  } else if (st.phase !== 'play') {
    t.fail(`第一幕の途中で止まった（${st.phase}、${Math.round(st.actT)}秒）`);
    await t.shot('stopped');
  }
}
