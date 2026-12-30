// ゲームを本物のブラウザ（3D＝WebGL2 が動くヘッドレス Chrome）で開いて、自分で遊んで確かめる道具。
// 手順と結果の読み方は .claude/skills/verify/SKILL.md 。
//
//   node tools/verify/play.mjs                        全ゲームの簡易チェック（タイトルまで・3つの画面サイズ）
//   node tools/verify/play.mjs ramen-manners          そのゲームを最後まで通す（games/<slug>.mjs があるとき）
//   node tools/verify/play.mjs ramen-manners --smoke  そのゲームの簡易チェックだけ
//   オプション：--profile pc|phone|phone-land（くり返し可。省略で3つとも） --out <フォルダ>（既定 verify-out）
//
// 結果：<out>/report.md と report.json、画面は <out>/<slug>/<profile>/*.jpg 。NG があると終了コード 1。
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '../..');

// ------------------------------------------------------------- 画面サイズ（シリーズの約束：PC とスマホの縦横）
const PROFILES = {
  pc: { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, hasTouch: false, isMobile: false },
  phone: {
    viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  },
  'phone-land': {
    viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1',
  },
};

// ------------------------------------------------------------- 引数
const argv = process.argv.slice(2);
const opt = { slugs: [], profiles: [], smoke: false, out: path.join(ROOT, 'verify-out') };
for (let i = 0; i < argv.length; i++) {
  const a = argv[i];
  if (a === '--smoke') opt.smoke = true;
  else if (a === '--profile') opt.profiles.push(argv[++i]);
  else if (a === '--out') opt.out = path.resolve(argv[++i]);
  else if (a === '--all') { /* 既定 */ } else opt.slugs.push(a);
}
const allGames = fs.readdirSync(path.join(ROOT, 'game'), { withFileTypes: true })
  .filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, 'game', d.name, 'index.html')) && d.name !== 'board' && d.name !== 'img')
  .map((d) => d.name);
const FLAT = new Set(['zabuton-jump']); // 3D を使わない（2D canvas の）ゲーム。WebGL の確認をしない
const slugs = opt.slugs.length ? opt.slugs : allGames;
for (const s of slugs) if (!allGames.includes(s)) { console.error(`game/${s}/ がありません`); process.exit(2); }
const profiles = opt.profiles.length ? opt.profiles : Object.keys(PROFILES);
for (const p of profiles) if (!PROFILES[p]) { console.error(`画面サイズ ${p} はありません（${Object.keys(PROFILES).join(' / ')}）`); process.exit(2); }

// ------------------------------------------------------------- サイトをそのまま配る小さなサーバー
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg', '.wav': 'audio/wav', '.mp4': 'video/mp4', '.webm': 'video/webm', '.glb': 'model/gltf-binary', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
function serve() {
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let f = path.resolve(ROOT, '.' + p);
    if (!f.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    if (!fs.existsSync(f)) { res.writeHead(404); res.end('not found'); return; }
    res.writeHead(200, { 'content-type': MIME[path.extname(f).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store' });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise((r) => srv.listen(0, '127.0.0.1', () => r(srv)));
}

// ------------------------------------------------------------- ページの中に入れる見張り（WebGL の成否・エラー）
const WATCH = `(() => {
  const log = window.__glLog = [];
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...a) {
    const c = orig.call(this, type, ...a);
    if (/webgl/.test(String(type))) log.push({ type: String(type), ok: !!c });
    return c;
  };
})();`;
// WebGL が使えないパソコンのまね（シリーズの約束：失敗画面に日英で直し方が出ること）
const NO_GL = `(() => {
  const orig = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, ...a) { return /webgl/.test(String(type)) ? null : orig.call(this, type, ...a); };
})();`;
const LAUNCH = {
  channel: 'chromium',
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--enable-webgl', '--autoplay-policy=no-user-gesture-required', '--mute-audio'],
};

// ------------------------------------------------------------- 1つのゲーム × 1つの画面サイズ
async function openGame(browser, base, slug, profile, { init = [], query = '', storage = null, locale = 'ja-JP' } = {}) {
  const ctx = await browser.newContext({ ...PROFILES[profile], locale, timezoneId: locale === 'ja-JP' ? 'Asia/Tokyo' : 'America/New_York' });
  await ctx.addInitScript(WATCH);
  if (storage) await ctx.addInitScript(`(() => { try { const s = ${JSON.stringify(storage)}; for (const k in s) localStorage.setItem(k, s[k]); } catch (e) {} })();`);
  for (const s of init) await ctx.addInitScript(s);
  const page = await ctx.newPage();
  const errors = [], net = [];
  page.on('pageerror', (e) => errors.push(String(e.message || e).slice(0, 300)));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text().slice(0, 300)); });
  page.on('requestfailed', (r) => net.push(`${r.failure()?.errorText || 'failed'} ${r.url()}`));
  page.on('response', (r) => { if (r.status() >= 400 && r.url().startsWith(base)) net.push(`${r.status()} ${r.url()}`); });
  await page.goto(`${base}/game/${slug}/${query}`, { waitUntil: 'load', timeout: 60000 });
  return { ctx, page, errors, net };
}

function makeT({ page, slug, profile, dir, res }) {
  let n = 0;
  return {
    page, slug, profile, touch: PROFILES[profile].hasTouch, dir,
    async shot(name) {
      n++;
      const f = `${String(n).padStart(2, '0')}_${name}.jpg`;
      // 3D の描画を間引いているページでは、撮る前の数コマだけ毎コマ描く
      await page.evaluate(() => new Promise((r) => { if (!('__drawHold' in window)) return r(); window.__drawHold = 1; let k = 0; const f = () => (++k > 3 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); })).catch(() => {});
      try { await page.screenshot({ path: path.join(dir, f), type: 'jpeg', quality: 65, scale: 'css', timeout: 30000 }); res.shots.push(f); } catch (e) { res.warn.push(`画面を撮れなかった（${name}）：${e.message.split('\n')[0]}`); }
      await page.evaluate(() => { if ('__drawHold' in window) window.__drawHold = 0; }).catch(() => {});
      return f;
    },
    note: (m) => res.notes.push(m),
    warn: (m) => res.warn.push(m),
    fail: (m) => res.fail.push(m),
    sleep: (ms) => new Promise((r) => setTimeout(r, ms)),
  };
}

async function smoke(browser, base, slug, profile, res, dir) {
  const { ctx, page, errors, net } = await openGame(browser, base, slug, profile, { query: '?lang=ja' });
  const t = makeT({ page, slug, profile, dir, res });
  await t.sleep(9000); // フォントと3Dの準備を待つ
  await t.shot('title');
  const info = await page.evaluate(() => ({
    gl: window.__glLog || [],
    overflowX: document.documentElement.scrollWidth - window.innerWidth,
    fonts: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')),
    text: document.body.innerText.slice(0, 400),
  }));
  const glOk = info.gl.some((g) => g.ok);
  if (!glOk && !FLAT.has(slug)) res.fail.push(`3D（WebGL）が動かない：${JSON.stringify(info.gl)}`);
  res.notes.push(`WebGL：${[...new Set(info.gl.filter((g) => g.ok).map((g) => g.type))].join(', ') || 'なし'}`);
  if (info.overflowX > 1) res.fail.push(`横にはみ出している（${info.overflowX}px）`);
  const fams = [...new Set(info.fonts)];
  res.notes.push(`読みこめたフォント：${fams.join(', ') || 'なし'}`);
  if (errors.length) res.fail.push(`エラー ${errors.length}件：${[...new Set(errors)].slice(0, 5).join(' / ')}`);
  if (net.length) res.warn.push(`読みこめなかったもの ${net.length}件：${[...new Set(net)].slice(0, 5).join(' / ')}`);
  await ctx.close();
}

async function noWebgl(browser, base, slug, res, dir) {
  // PC で WebGL が使えないとき、日本語と英語で直し方が出るか
  for (const [locale, query, word] of [['ja-JP', '?lang=ja', 'アクセラレーション'], ['en-US', '?lang=en', 'acceleration']]) {
    const { ctx, page } = await openGame(browser, base, slug, 'pc', { init: [NO_GL], query, locale });
    await new Promise((r) => setTimeout(r, 5000));
    const { text, nav } = await page.evaluate(() => ({ text: document.body.innerText, nav: navigator.language }));
    const f = `nowebgl_${locale}.jpg`;
    await page.screenshot({ path: path.join(dir, f), type: 'jpeg', quality: 65, scale: 'css' }).catch(() => {});
    res.shots.push(f);
    if (!text.includes(word)) res.fail.push(`WebGL が使えないときの直し方（${locale}、ブラウザの言語 ${nav}）が見えない：「${text.replace(/\s+/g, ' ').slice(0, 60)}…」`);
    await ctx.close();
  }
}

// ------------------------------------------------------------- 本体
const report = [];
const srv = await serve();
const base = `http://127.0.0.1:${srv.address().port}`;
const browser = await chromium.launch(LAUNCH);
fs.mkdirSync(opt.out, { recursive: true });

for (const slug of slugs) {
  const scenarioFile = path.join(HERE, 'games', `${slug}.mjs`);
  const full = !opt.smoke && opt.slugs.length > 0 && fs.existsSync(scenarioFile);
  const scenario = full ? await import(pathToFileURL(scenarioFile).href) : null;
  if (!FLAT.has(slug)) {
    const res = { slug, profile: 'pc', kind: 'nowebgl', notes: [], warn: [], fail: [], shots: [] };
    const dir = path.join(opt.out, slug, 'nowebgl'); fs.mkdirSync(dir, { recursive: true });
    try { await noWebgl(browser, base, slug, res, dir); } catch (e) { res.fail.push(`止まった：${e.message.split('\n')[0]}`); }
    report.push(res); console.log(line(res));
  }
  for (const profile of profiles) {
    const res = { slug, profile, kind: full ? 'full' : 'smoke', notes: [], warn: [], fail: [], shots: [], started: Date.now() };
    const dir = path.join(opt.out, slug, profile); fs.mkdirSync(dir, { recursive: true });
    try {
      if (full) {
        const { ctx, page, errors, net } = await openGame(browser, base, slug, profile, scenario.open ? scenario.open(profile) : {});
        const t = makeT({ page, slug, profile, dir, res });
        try { await scenario.full(t); } catch (e) { res.fail.push(`止まった：${e.message.split('\n')[0]}`); await t.shot('crash'); }
        if (errors.length) res.fail.push(`エラー ${errors.length}件：${[...new Set(errors)].slice(0, 5).join(' / ')}`);
        if (net.length) res.warn.push(`読みこめなかったもの ${net.length}件：${[...new Set(net)].slice(0, 5).join(' / ')}`);
        await ctx.close();
      } else await smoke(browser, base, slug, profile, res, dir);
    } catch (e) { res.fail.push(`止まった：${e.message.split('\n')[0]}`); }
    res.sec = Math.round((Date.now() - res.started) / 1000);
    report.push(res); console.log(line(res));
  }
}
await browser.close();
srv.close();

function line(r) { return `${r.fail.length ? 'NG' : 'OK'}  ${r.slug} / ${r.profile} / ${r.kind}${r.fail.length ? '  ' + r.fail.join(' | ') : ''}`; }
const md = ['# ゲームの自動プレイ確認', '', `${new Date().toISOString()}　${report.filter((r) => r.fail.length).length ? 'NG あり' : 'すべて OK'}`, ''];
for (const r of report) {
  md.push(`## ${r.fail.length ? '❌' : '✅'} ${r.slug} / ${r.profile}（${r.kind === 'full' ? '最後まで' : r.kind === 'nowebgl' ? 'WebGLなしの画面' : '簡易'}${r.sec ? `・${r.sec}秒` : ''}）`);
  for (const m of r.fail) md.push(`- NG：${m}`);
  for (const m of r.warn) md.push(`- 注意：${m}`);
  for (const m of r.notes) md.push(`- ${m}`);
  if (r.shots.length) md.push(`- 画面：${r.slug}/${r.kind === 'nowebgl' ? 'nowebgl' : r.profile}/ に ${r.shots.length}枚`);
  md.push('');
}
fs.writeFileSync(path.join(opt.out, 'report.md'), md.join('\n'));
fs.writeFileSync(path.join(opt.out, 'report.json'), JSON.stringify(report, null, 1));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md.join('\n') + '\n');
console.log(`\n${path.join(opt.out, 'report.md')}`);
process.exit(report.some((r) => r.fail.length) ? 1 : 0);
