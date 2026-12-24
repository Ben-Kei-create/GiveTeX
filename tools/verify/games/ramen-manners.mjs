// ラーメンマナーの通し方：タイトル → 三杯（駐車・名前・券売機・着席・好み・待つ・配膳・食べる・片付け・退店）
// → 1杯目の途中で、グンマー看板の下まで自分で歩いて地下の店 → 朝のエンディング → 完食証明書 → 裏メニュー開放。
// 操作は ramen-manners.bot.js（PC はマウスとキー、スマホは画面のドラッグと「使う」「歩く」ボタン）。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fixedTime, drawEvery } from '../lib.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const BOT = fs.readFileSync(path.join(HERE, 'ramen-manners.bot.js'), 'utf8');
const LIMIT_MIN = 45; // これを過ぎても終わらなければ NG

export function open() {
  return {
    query: '?debug&lang=ja',
    // ゲームの中の1コマ＝0.05秒（ゲームの上限と同じ）。3D は8コマに1回だけ描く。画質は最初から「軽い」に（遅いと途中で切りかわるため）
    init: [fixedTime(0.05), drawEvery(8)],
    storage: { 'ramenmanners.settings': JSON.stringify({ sens: 1, quality: 'low' }) },
  };
}

export async function full(t) {
  const { page } = t;
  await page.waitForFunction(() => document.querySelector('#title.show') && document.querySelector('#loading.gone'), null, { timeout: 60000 });
  await t.sleep(1500);
  await t.shot('title');
  const touchClass = await page.evaluate(() => document.body.classList.contains('touch'));
  if (touchClass !== t.touch) t.fail(`タッチ操作の判定がちがう（${touchClass ? 'タッチ' : 'PC'}として動いている）`);
  const uraBefore = await page.evaluate(() => document.getElementById('uraBtn').disabled);

  // 「はじめる」を本物の操作で押す
  if (t.touch) await page.tap('#startBtn'); else await page.click('#startBtn');
  await page.waitForFunction(() => window.__game && window.__game.S.mode !== 'title', null, { timeout: 15000 });
  await page.evaluate(BOT);
  await page.evaluate((o) => window.__startBot(o), { touch: t.touch, secret: true });

  const t0 = Date.now();
  let taken = 0, lastLog = 0, st;
  for (;;) {
    await t.sleep(700);
    st = await page.evaluate(() => {
      const B = window.__bot, S = window.__game.S;
      return { done: B.done, stuck: B.stuck, err: B.err, shots: B.shots.slice(), frames: B.frames, bowl: S.bowl, step: S.stepId, mode: S.mode, time: S.time, bans: S.bans, last: B.events.slice(-2).join(' / '), tap: B.lastTap, expect: JSON.stringify(S.expect), aim: S.aim ? S.aim.id : '-', look: `${S.look.y.toFixed(2)},${S.look.p.toFixed(2)}` };
    });
    while (taken < st.shots.length) await t.shot(st.shots[taken++]);
    if (Date.now() - lastLog > 60000) { lastLog = Date.now(); console.log(`  … ${t.profile} ${st.bowl}杯目 ${st.step} ゲーム内 ${Math.round(st.time)}秒 / ${st.frames}コマ / 出禁 ${st.bans} / 期待 ${st.expect} 狙い ${st.aim} 向き ${st.look} 最後に押した ${st.tap} / ${st.last}`); }
    if (st.done || st.stuck || st.err) break;
    if (st.time > 20 * 60) { t.fail(`ゲーム内で20分たっても終わらない（${st.bowl}杯目 ${st.step}、期待 ${st.expect}、狙い ${st.aim}、最後に押した ${st.tap}）`); await t.shot('too_long'); break; }
    if (st.time > 150 && st.bowl === 1 && st.step === 'park') { t.fail(`駐車から先へ進めない（期待 ${st.expect}、狙い ${st.aim}、向き ${st.look}、最後に押した ${st.tap}）`); await t.shot('park'); break; }
    if (st.bans >= 8) { t.fail(`出禁が ${st.bans}回つづいた（${st.bowl}杯目 ${st.step}、最後の記録：${st.last}）`); await t.shot('bans'); break; }
    if (Date.now() - t0 > LIMIT_MIN * 60000) { t.fail(`${LIMIT_MIN}分たっても終わらない（${st.bowl}杯目 ${st.step}）`); await t.shot('timeout'); break; }
  }
  const B = await page.evaluate(() => window.__bot);
  if (B.err) t.fail(`ボットが止まった：${B.err}`);
  if (B.stuck) t.fail(`詰んだ：${B.stuck}`);
  for (const a of B.assists) t.fail(`見回しで狙えなかった：${a}`);

  // 歩く・地下の店
  if (B.checks.walked !== undefined) t.note(`看板の下まで自分の足で ${B.checks.walked}m 歩けた（${t.touch ? '「歩く」ボタン' : 'W キー'}）`);
  if (B.checks.secret) t.fail(B.checks.secret);
  if (B.checks.secretFound) t.note('地下の秘密の店に入って戻れた'); else t.fail('地下の秘密の店に入れなかった');
  if (t.touch) {
    const w = B.checks.walkBtn, u = B.checks.useBtn;
    if (!w || !w.seen) t.fail('歩ける場面で「歩く」ボタンが見えなかった');
    else if (w.hidden) t.warn(`歩ける場面の一部で「歩く」ボタンが隠れていた（${w.hidden}コマ）`);
    if (w && w.small) t.warn('「歩く」ボタンが小さい（44px 未満）');
    if (u && u.hidden) t.warn(`使う場面の一部で「使う」ボタンが隠れていた（${u.hidden}コマ）`);
  }
  if (!t.touch) t.note(`PC の操作：${[B.checks.pcLocked && 'マウスを画面に固定した状態', B.checks.pcFree && '固定なし（ドラッグで見回す）'].filter(Boolean).join('と') || '-'}で遊んだ`);
  if (B.checks['選択肢が画面の外']) t.fail('選択肢のボタンが画面からはみ出していた');
  for (const k of Object.keys(B.checks).filter((k) => k.startsWith('テロップが'))) t.warn(`${k}（最初は ${B.checks[k]}）`);

  if (B.done) {
    await t.sleep(2500);
    await t.shot('certificate');
    const end = await page.evaluate(() => {
      const S = window.__game.S, st = S.endStats || {};
      const paper = document.querySelector('#ending .paper'), r = paper ? paper.getBoundingClientRect() : null;
      return { st, shown: !!document.querySelector('#ending.show'), over: r ? r.bottom > window.innerHeight + 1 || r.right > window.innerWidth + 1 : null, ura: localStorage.getItem('ramenmanners.ura') };
    });
    if (!end.shown) t.fail('完食証明書が出なかった');
    if (end.over) t.warn('完食証明書が画面からはみ出している（スクロールが必要）');
    t.note(`三杯完食：ゲーム内 ${Math.floor(end.st.time / 60)}分${Math.round(end.st.time % 60)}秒、出禁 ${end.st.bans}回、掟の変化 ${end.st.seen}/${end.st.total}`);
    if (end.st.bans) t.warn(`正しく遊んだのに出禁が ${end.st.bans}回（下の記録を見る）`);
    // タイトルに戻ると裏メニューが開いているか
    if (t.touch) await page.tap('#againBtn'); else await page.click('#againBtn');
    await t.sleep(1500);
    const uraAfter = await page.evaluate(() => document.getElementById('uraBtn').disabled);
    await t.shot('title_after');
    if (uraBefore && !uraAfter) t.note('タイトルで裏メニューが開いた');
    else if (uraAfter) t.fail('クリア後も裏メニューが開いていない');
  } else t.fail(`最後まで行けなかった（${st.bowl}杯目 ${st.step}）`);
  t.note(`記録：${B.events.filter((e) => !/ step /.test(e)).slice(-12).join(' / ')}`);
}
