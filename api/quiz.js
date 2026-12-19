/* relics 企画ブース（2026.12.19 早押し60問クイズ）の得点を、みんなの画面にそろえる
   GET  /api/quiz                      → { ok, v, meta:{names,game,custom,at,q,qs,an,cdl,cdr,cds,vw,vs,cn,pf,pk,pp,phv,rv,cv,lv,se,qr,pz,gh,spd,sheet,cols?}, game:{scores,opened,gave,since,seed,radj,rup,ord,fmt}|null, here, now }
        マスの番号は 1〜50（シート1つ）。ord はマスごとの「何枚目に開いたか」（中身はこの順番で決まる）。q が 1000 以上は📦アーカイブ（点は入らない）。fmt は盤の形の番号（前の形の記録を使わないため）
        meta.q はいま管理人が開いている問題の番号（0＝開いていない）、qs は開くたび・もう一度読むたびに増える数。みんなの画面で同じ演出を出す
        見る人の画面は数秒ごとにこれを読む。CDN に1秒だけ置くので、人数が増えても Redis はほとんど増えない
   POST /api/quiz {act:"here", id}     → { ok, here }  ページを開いている人の合図（20秒ごと）。45秒こなければ数えない
   POST /api/quiz {act:"bye", id}      → ページをとじたとき
   POST /api/quiz {act:"login", pin}    → { ok }  管理人の番号が合うか
   POST /api/quiz {pin, s:{...}}        → { ok, v }  管理人の画面から、いまの得点などを書きこむ
   ・得点と開いたマス（game）は、最初に点が入ってから12時間で消える。チーム名とタイトル（meta）は残る
   ・Redis のコマンド数を少なくするため、中身は1つのキー（JSON）にまとめる。読むのは GET と ZCOUNT の2つだけ
   ・番号はそのまま書かず、ハッシュで照らし合わせる。まちがいが続くと、しばらく受けつけない
   連絡（だれでも書ける・みんなが見られる掲示板。新しいものが上に積み重なる）
   GET  /api/quiz?ls=1                 → { ok, items:[{i,t,im,w,h,lk,o,at}], at, now }  o の大きい順が上
   GET  /api/quiz?im=ID                → 写真・イラストの画像そのもの（CDN に1日置く）
   POST /api/quiz {act:"ls_add", i, t, img} → 文字（140字まで）と画像（端末で縮小した JPEG/WebP、約180KBまで）の片方か両方
   POST /api/quiz {act:"ls_ed", i, t, img?, pin?} → 書きかえ（だれでも）。img なしは画像そのまま、"" は画像を外す。ロック中は 423
   POST /api/quiz {act:"ls_mv", i, o}  → 並べかえ（o を変える。上に持っていくと o が大きくなる）
   POST /api/quiz {act:"ls_lock", i, lk} → ロック。ロック中は消せない（だれでも外せる）
   POST /api/quiz {act:"ls_del", i, pin?} → 消す。ロック中は 423（管理人の番号があれば消せる）
   ・荒らし対策：1人10分で追加20回・画像10枚・操作200回まで、全体で200件・画像あわせて40MBまで（Upstash の無料枠 256MB におさめる）。よくない言葉は伏せる */
'use strict';
const L = require('./_lib');
const ID = 'quiz:20261219';
const PIN_HASH = process.env.QUIZ_PIN_SHA256 || '69aa50d0821a77410478ef06b174193c892c210509e13aeec8a8ae6a0225b42a';
const LIFE = 12 * 3600e3, KEEP = String(30 * 86400), HERE = 45e3;
const LS = ID + ':ls', IM = ID + ':im:', LS_MAX = 200, IM_ONE = 240000, IM_ALL = 40 * 1024 * 1024, LS_KEEP = String(90 * 86400);
const IMG_RE = /^data:image\/(jpeg|webp|png);base64,([A-Za-z0-9+/]+=*)$/;

function pinOk(p) { return typeof p === 'string' && /^\d{1,12}$/.test(p) && L.sha(p) === PIN_HASH; }
function int(v, lo, hi) { v = Math.round(Number(v)); return Number.isFinite(v) && v >= lo && v <= hi ? v : null; }

function lsId(v) { return typeof v === 'string' && /^[a-z0-9]{8,16}$/.test(v) ? v : null; }
async function lsGet(i) { const [raw] = await L.kv([['HGET', LS, i]]); try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; } }
async function lsPut(it) { const now = Date.now(); await L.kv([['HSET', LS, it.i, JSON.stringify(it)], ['EXPIRE', LS, LS_KEEP], ['SET', LS + ':at', String(now), 'EX', LS_KEEP]]); return now; }

/* 書きこまれた中身を確かめて、決まった形だけ残す */
function tidy(s) {
  if (!s || typeof s !== 'object') return null;
  const scores = Array.isArray(s.scores) && s.scores.length === 4 ? s.scores.map(v => int(v, -99999, 99999)) : null;
  if (!scores || scores.some(v => v === null)) return null;
  const names = Array.isArray(s.names) && s.names.length === 4 ? s.names.map((v, i) => L.mask(L.clean(v, 12, true) || ('チーム' + 'ABCD'.charAt(i)))) : null;
  if (!names) return null;
  const opened = {}, gave = {};
  if (s.opened && typeof s.opened === 'object') for (const k in s.opened) { const n = int(k, 1, 100), t = int(s.opened[k], -1, 3); if (n !== null && t !== null) opened[n] = t; }
  if (s.gave && typeof s.gave === 'object') for (const k in s.gave) { const n = int(k, 1, 100), p = int(s.gave[k], -10000, 100000); if (n !== null && p !== null) gave[n] = p; }
  const game = int(s.game, 0, 50) || 0;
  const custom = L.mask(L.clean(s.custom, 30, true) || '');
  const q = int(s.q, 0, 1999) || 0, qs = int(s.qs, 0, 1e9) || 0;
  const seed = int(s.seed, 0, 2147483647) || 0;
  // 格付け（0 使用人・1 ノーマル・2 ゴールド・3 一流オカリスト）と、カードで上げ下げした分（取り消し・付けかえで戻すため）
  const radj = Array.isArray(s.radj) && s.radj.length === 4 && s.radj.every(v => int(v, -3, 3) !== null) ? s.radj.map(v => int(v, -3, 3)) : [0, 0, 0, 0];
  const rup = {};
  if (s.rup && typeof s.rup === 'object') for (const k in s.rup) { const n = int(k, 1, 100), u = int(s.rup[k], -2, 2); if (n !== null && u) rup[n] = u; }
  const ord = {};
  if (s.ord && typeof s.ord === 'object') for (const k in s.ord) { const n = int(k, 1, 100), o = int(s.ord[k], 1, 50); if (n !== null && o !== null && opened[n] !== undefined) ord[n] = o; }
  // ⚡ボタンで青天の霹靂にしたマス（開いたマスだけ、重ならないように）
  const fz = Array.isArray(s.fz) ? [...new Set(s.fz.map(v => int(v, 1, 100)).filter(n => n !== null && opened[n] !== undefined))].slice(0, 50) : [];
  const sheet = int(s.sheet, 1, 3) || 1;
  const an = int(s.an, 0, 1999) || 0;   // 答えを出している問題（0＝出していない）
  // 20秒のカウントダウン（2026-12-17 オーナーの指示）。cdl は送った瞬間の残りミリ秒、cdr は動いているか（1）止めているか（0）。見る人の画面は meta.at からの経過で合わせる
  // 2026-12-18 から秒数は管理人が決める（cds、5〜60秒、ふつう15）。cdl もそれに合わせて60秒まで
  const cds = int(s.cds, 5, 60) || 15, cdl = int(s.cdl, 0, 60000) || 0, cdr = s.cdr ? 1 : 0;
  // PCの画面をスマホの管理人に合わせる（2026-12-18 オーナーの指示「基本はすべてスマホから操作。見せる画面はPC画面」）。vw＝管理人がいる画面、vs＝切りかえた時刻（変わったときだけ見る人の画面が移る）、cn＝PCのメニューの四隅に得点を出すか
  const vw = ['menu', 'board', 'score', 'kikaku', 'ren'].includes(s.vw) ? s.vw : 'menu', vs = int(s.vs, 0, 9e15) || 0, cn = s.cn ? 1 : 0;
  // 35番の写真の全画面（2026-12-18 オーナーの指示）。pf＝全画面か、pk＝いまのこま、pp＝再生中か、phv＝管理人が操作するたびに増える合図
  const pf = s.pf ? 1 : 0, pk = int(s.pk, 0, 99) || 0, pp = s.pp ? 1 : 0, phv = int(s.phv, 0, 1e9) || 0;
  const rv = int(s.rv, 0, 1e9) || 0, cv = int(s.cv, 0, 1e9) || 0, lv = s.lv ? 1 : 0, se = s.se === 0 ? 0 : 1, qr = s.qr ? 1 : 0, pz = s.pz ? 1 : 0;   // pz：管理人が問題を一時停止しているか（2026-12-19、すぐ反映オンのときだけ）   // qr：管理人がQRコードを出しているか（2026-12-19）   // se：効果音のオン・オフ（2026-12-19、管理人が決める）   // lv：すぐ反映オンで送ったか（オンならPCのカウントダウンをスマホと連動、オフで確定したときはPCで秒数いっぱいから）   // cv：カウントダウンの合図（2026-12-19）。管理人が止める・動かす・秒数を変えたときだけ増え、見る人の画面はそのときだけ管理人の残り秒数に合わせる   // 連絡の合図（2026-12-19）：すぐ反映のとき、管理人が連絡を変えるたびに増える。見る人の画面は変わったらすぐ連絡を読みなおす
  const gh = s.gh === 1 ? 1 : 0;   // PCのおばけ演出（初期値OFF）
  const spd = int(s.spd, 1, 5) || 3;   // 問題文が流れる速さ（管理人が決める）   // おばけと特別なマス（指定ジャンプ・ジャンプカード）の置き場所を決める数。ゲームごとに管理人の画面で決める
  // チームの色（管理人が変えられる）。#rrggbb を4つ、同じ色は2チームに使えない。形が違えば送らない（画面は元の色のまま）
  let cols = Array.isArray(s.cols) && s.cols.length === 4 && s.cols.every(c => typeof c === 'string' && /^#[0-9a-f]{6}$/i.test(c)) ? s.cols.map(c => c.toLowerCase()) : null;
  if (cols && new Set(cols).size !== 4) cols = null;
  let since = int(s.since, 0, Date.now() + 60e3) || 0;
  const used = scores.some(v => v !== 0) || Object.keys(opened).length > 0 || radj.some(v => v !== 0);
  if (!used) since = 0; else if (!since || Date.now() - since > LIFE) since = Date.now();
  return { meta: { names, game, custom, q, qs, an, cdl, cdr, cds, vw, vs, cn, pf, pk, pp, phv, rv, cv, lv, se, qr, pz, gh, spd, sheet, at: Date.now(), ...(cols ? { cols } : {}) }, game: used ? { scores, opened, gave, since, seed, radj, rup, ord, fz, fmt: int(s.fmt, 0, 9) || 0 } : null };
}

module.exports = async function handler(req, res) {
  try {
    if (!L.hasKV()) return L.send(res, 503, { ok: false, error: 'not_configured' });
    if (req.method === 'GET' && req.query && req.query.im !== undefined) {
      const i = lsId(String(req.query.im));
      const [raw] = i ? await L.kv([['GET', IM + i]]) : [null];
      const m = raw && IMG_RE.exec(raw);
      if (!m) return L.send(res, 404, { ok: false });
      res.statusCode = 200;
      res.setHeader('Content-Type', 'image/' + m[1]);
      res.setHeader('Cache-Control', 'public, max-age=86400, s-maxage=86400');
      return res.end(Buffer.from(m[2], 'base64'));
    }
    if (req.method === 'GET' && req.query && req.query.ls !== undefined) {
      const [h, at] = await L.kv([['HGETALL', LS], ['GET', LS + ':at']]);
      const items = [];
      for (let k = 0; h && k < h.length; k += 2) { try { const it = JSON.parse(h[k + 1]); delete it.sz; items.push(it); } catch (e) {} }
      items.sort((x, y) => y.o - x.o);
      return L.send(res, 200, { ok: true, items, at: +at || 0, now: Date.now() }, 'public, s-maxage=1, stale-while-revalidate=1');
    }
    if (req.method === 'GET') {
      const now = Date.now();
      const [raw, here] = await L.kv([['GET', ID + ':s'], ['ZCOUNT', ID + ':here', String(now - HERE), '+inf']]);
      let st = null; try { st = JSON.parse(raw); } catch (e) {}
      st = st || {};
      let g = st.game || null;
      if (g && (!g.since || now - g.since > LIFE)) g = null;   // 12時間たった得点は出さない
      return L.send(res, 200, { ok: true, v: +st.v || 0, meta: st.meta || null, game: g, here: +here || 0, now }, 'public, s-maxage=1, stale-while-revalidate=1');
    }
    if (req.method !== 'POST') { res.setHeader('Allow', 'GET, POST'); return L.send(res, 405, { ok: false }); }
    if (!L.sameOrigin(req)) return L.send(res, 403, { ok: false });
    const b = await L.readJson(req, 300 * 1024), ip = L.ipKey(req);

    /* 連絡（だれでも） */
    if (b.act === 'ls_add') {
      const i = lsId(b.i); if (!i) return L.send(res, 400, { ok: false });
      const t = L.clean(b.t, 140, false);
      if (t === null) return L.send(res, 400, { ok: false, error: '文字は140字までです。' });
      let img = null, w = 0, h = 0;
      if (b.img) {
        if (typeof b.img !== 'string' || b.img.length > IM_ONE || !IMG_RE.test(b.img)) return L.send(res, 400, { ok: false, error: '画像が大きすぎます。' });
        img = b.img; w = int(b.w, 16, 4000) || 0; h = int(b.h, 16, 4000) || 0;
        if (!w || !h) return L.send(res, 400, { ok: false });
      }
      if (!t && !img) return L.send(res, 400, { ok: false, error: '文字か画像を入れてください。' });
      const rules = [['qzls:' + ip, 20, 600]]; if (img) rules.push(['qzim:' + ip, 10, 600]);
      if (!(await L.limit(rules))) return L.send(res, 429, { ok: false, error: '書くのが速すぎます。少し時間をおいてください。' });
      const [n, sz, had] = await L.kv([['HLEN', LS], ['GET', IM + 'sz'], ['HEXISTS', LS, i]]);
      if (+had) return L.send(res, 409, { ok: false });
      if ((+n || 0) >= LS_MAX) return L.send(res, 409, { ok: false, error: '連絡がいっぱいです。古いものを消してください。' });
      if (img && (+sz || 0) + img.length > IM_ALL) return L.send(res, 409, { ok: false, error: '画像を置く場所がいっぱいです。古い画像を消してください。' });
      const now = Date.now();
      const it = { i, t: L.mask(t), im: img ? i : '', w, h, lk: 0, o: now, at: now, sz: img ? img.length : 0 };
      const cmds = [['HSET', LS, i, JSON.stringify(it)], ['EXPIRE', LS, LS_KEEP], ['SET', LS + ':at', String(now), 'EX', LS_KEEP]];
      if (img) cmds.push(['SET', IM + i, img, 'EX', LS_KEEP], ['INCRBY', IM + 'sz', String(img.length)], ['EXPIRE', IM + 'sz', LS_KEEP]);
      await L.kv(cmds);
      delete it.sz;
      return L.send(res, 200, { ok: true, item: it, at: now });
    }
    if (b.act === 'ls_ed') {
      const i = lsId(b.i); if (!i) return L.send(res, 400, { ok: false });
      const t = L.clean(b.t, 140, false);
      if (t === null) return L.send(res, 400, { ok: false, error: '文字は140字までです。' });
      let img = null, w = 0, h = 0;
      if (typeof b.img === 'string' && b.img) {
        if (b.img.length > IM_ONE || !IMG_RE.test(b.img)) return L.send(res, 400, { ok: false, error: '画像が大きすぎます。' });
        img = b.img; w = int(b.w, 16, 4000) || 0; h = int(b.h, 16, 4000) || 0;
        if (!w || !h) return L.send(res, 400, { ok: false });
      }
      const drop = b.img === '';
      const rules = [['qzed:' + ip, 60, 600]]; if (img) rules.push(['qzim:' + ip, 10, 600]);
      if (!(await L.limit(rules))) return L.send(res, 429, { ok: false, error: '少し時間をおいてください。' });
      const it = await lsGet(i);
      if (!it) return L.send(res, 404, { ok: false, error: 'もう消えています。' });
      if (it.lk && !pinOk(b.pin)) return L.send(res, 423, { ok: false, error: 'ロックを外してから書きかえてください。' });
      const willImg = img ? true : drop ? false : !!it.im;
      if (!t && !willImg) return L.send(res, 400, { ok: false, error: '文字か画像を入れてください。' });
      const now = Date.now(), cmds = [];
      if ((img || drop) && it.im) cmds.push(['DEL', IM + it.im], ['DECRBY', IM + 'sz', String(it.sz || 0)]);
      if (img) {
        const [sz] = await L.kv([['GET', IM + 'sz']]);
        if ((+sz || 0) - (it.im ? (it.sz || 0) : 0) + img.length > IM_ALL) return L.send(res, 409, { ok: false, error: '画像を置く場所がいっぱいです。古い画像を消してください。' });
        const im = i.slice(0, 8) + now.toString(36).slice(-6);   // 画像は名前を変えて、古い画像が残って見えないようにする
        cmds.push(['SET', IM + im, img, 'EX', LS_KEEP], ['INCRBY', IM + 'sz', String(img.length)], ['EXPIRE', IM + 'sz', LS_KEEP]);
        it.im = im; it.w = w; it.h = h; it.sz = img.length;
      } else if (drop) { it.im = ''; it.w = 0; it.h = 0; it.sz = 0; }
      it.t = L.mask(t); it.ed = now;
      cmds.push(['HSET', LS, i, JSON.stringify(it)], ['EXPIRE', LS, LS_KEEP], ['SET', LS + ':at', String(now), 'EX', LS_KEEP]);
      await L.kv(cmds);
      delete it.sz;
      return L.send(res, 200, { ok: true, item: it, at: now });
    }
    if (b.act === 'ls_mv' || b.act === 'ls_lock' || b.act === 'ls_del') {
      const i = lsId(b.i); if (!i) return L.send(res, 400, { ok: false });
      if (!(await L.limit([['qzlo:' + ip, 200, 600]]))) return L.send(res, 429, { ok: false, error: '少し時間をおいてください。' });
      const it = await lsGet(i);
      if (!it) return L.send(res, 404, { ok: false, error: 'もう消えています。' });
      if (b.act === 'ls_mv') {
        const o = Number(b.o);
        if (!Number.isFinite(o) || o < 0 || o > Date.now() + 864e5) return L.send(res, 400, { ok: false });
        it.o = o;
      } else if (b.act === 'ls_lock') {
        it.lk = b.lk ? 1 : 0;
      } else {
        if (it.lk && !pinOk(b.pin)) return L.send(res, 423, { ok: false, error: 'ロックを外してから消してください。' });
        const now = Date.now(), cmds = [['HDEL', LS, i], ['SET', LS + ':at', String(now), 'EX', LS_KEEP]];
        if (it.im) cmds.push(['DEL', IM + it.im], ['DECRBY', IM + 'sz', String(it.sz || 0)]);
        await L.kv(cmds);
        return L.send(res, 200, { ok: true, at: now });
      }
      const at = await lsPut(it);
      delete it.sz;
      return L.send(res, 200, { ok: true, item: it, at });
    }

    /* 見ている人の数（だれでも）。id はページごとの乱数で、人の情報は持たない */
    if (b.act === 'here' || b.act === 'bye') {
      const id = String(b.id || '');
      if (!/^[a-z0-9]{8,24}$/.test(id)) return L.send(res, 400, { ok: false });
      if (!(await L.limit([['qzh:' + ip, 3000, 600]]))) return L.send(res, 429, { ok: false });
      const now = Date.now(), k = ID + ':here';
      const out = await L.kv(b.act === 'bye'
        ? [['ZREM', k, id], ['ZCOUNT', k, String(now - HERE), '+inf']]
        : [['ZADD', k, String(now), id], ['ZREMRANGEBYSCORE', k, '0', String(now - HERE)], ['ZCARD', k], ['EXPIRE', k, '3600']]);
      return L.send(res, 200, { ok: true, here: +(b.act === 'bye' ? out[1] : out[2]) || 0 });
    }

    if (!pinOk(b.pin)) {
      const ok = await L.limit([['qzpin:' + ip, 8, 600]]);
      return L.send(res, ok ? 403 : 429, { ok: false, error: ok ? 'ちがう番号です。' : '少し時間をおいてください。' });
    }
    if (b.act === 'login') return L.send(res, 200, { ok: true });
    if (!(await L.limit([['qzw:' + ip, 600, 600]]))) return L.send(res, 429, { ok: false, error: '少し時間をおいてください。' });
    const t = tidy(b.s);
    if (!t) return L.send(res, 400, { ok: false, error: 'bad_state' });
    const v = Math.max(Date.now(), (int(b.v, 0, 9e15) || 0) + 1);   // 版の番号は書いた時刻（ミリ秒）
    await L.kv([['SET', ID + ':s', JSON.stringify({ v, meta: t.meta, game: t.game }), 'EX', KEEP]]);
    L.send(res, 200, { ok: true, v, since: t.game ? t.game.since : 0 });
  } catch (e) {
    L.send(res, e && e.status || 500, { ok: false });
  }
};
