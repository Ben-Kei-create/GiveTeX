#!/usr/bin/env node
/* リンクを貼ったときの画像（OGP）を、ページごとに撮る。
   使い方：ローカルでサイトを動かしてから（例：http://127.0.0.1:8787）
     node tools/og_shots.js [サイトのURL]
   - 撮るページ：ブースのトップ（トップの各フォルダの index.html）、ゲーム1本ずつ（game/<作品>/）、アプリ1本ずつ（apps/<アプリ>/）、記事（articles/*.html）、about.html
     ※ ホーム・ドパ読！の本ごとのページ・note の記事は、今の画像（ホームの画像・本の表紙・記事の見出し画像）のまま
     ※ 人が書きこむページ（ゲストブック）・名刺・創作ブース（非公開）は撮らない
   - 1200×630 の JPEG（品質 55）を assets/og/p/<ページ>.jpg に置く。tools/seo.py が、あればそれを og:image に使う
   - ローカルのサーバーで撮るので、みんなの書きこみ（掲示板・ゲストブック）は写らない */
'use strict';
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const R = path.resolve(__dirname, '..'), OUT = path.join(R, 'assets/og/p');
const BASE = (process.argv[2] || 'http://127.0.0.1:8787').replace(/\/$/, '');
const SKIP_TOP = new Set(['api', 'assets', 'tools', 'shots', 'guestbook', 'meishi', 'sousaku', 'node_modules', '.git', '.github', '.note-cache']);

function pages() {
  const list = [];
  for (const d of fs.readdirSync(R)) {
    if (SKIP_TOP.has(d) || d.startsWith('.')) continue;
    if (fs.existsSync(path.join(R, d, 'index.html'))) list.push(d + '/');
  }
  for (const top of ['game', 'apps']) for (const d of fs.readdirSync(path.join(R, top))) {
    if (fs.existsSync(path.join(R, top, d, 'index.html'))) list.push(top + '/' + d + '/');
  }
  for (const f of fs.readdirSync(path.join(R, 'articles'))) if (/\.html$/.test(f)) list.push('articles/' + f);
  if (fs.existsSync(path.join(R, 'about.html'))) list.push('about.html');
  return list;
}
function slug(rel) { return rel.replace(/\/index\.html$|\/$/, '').replace(/\.html$/, '').replace(/[^\w-]+/g, '-'); }

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'no-preference' });
  let ok = 0, ng = [], total = 0;
  const want = new Set();
  for (const rel of pages()) {
    const name = slug(rel) + '.jpg'; want.add(name);
    const p = await ctx.newPage();
    try {
      await p.goto(BASE + '/' + rel, { waitUntil: 'load', timeout: 45000 });
      await p.waitForTimeout(3500); // 幕・フェード・3D が落ち着くまで
      await p.evaluate(() => { // 撮るときにじゃまなもの（メニューのボタン・お知らせ）をかくす
        const s = document.createElement('style');
        s.textContent = '.gtm,.gtm-btn,.gtt,.gtt-toast,[class*="toast"],.gu-tray,.rd-hint{display:none!important}';
        document.head.appendChild(s); window.scrollTo(0, 0);
      });
      await p.waitForTimeout(300);
      await p.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 55 });
      const kb = Math.round(fs.statSync(path.join(OUT, name)).size / 1024); total += kb; ok++;
      console.log('ok', rel, kb + 'KB');
    } catch (e) { ng.push(rel); console.log('NG', rel, String(e.message).split('\n')[0]); }
    await p.close();
  }
  // もうないページの画像は消す
  // 手で作った画像は残す（relics のクイズは管理人の画面が写らないよう、タイトルだけのカードにした。2026-12-19）
  const KEEP = new Set(['doron-relics-20261219.jpg']);
  for (const f of fs.readdirSync(OUT)) if (!want.has(f) && !KEEP.has(f)) fs.unlinkSync(path.join(OUT, f));
  await b.close();
  console.log(`撮った: ${ok} ページ（合計 ${total}KB）` + (ng.length ? ` ／ 撮れなかった: ${ng.join(', ')}` : ''));
})();
