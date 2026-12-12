/* relics 企画ブース（2026.12.19 早押し100問クイズ）の得点を、みんなの画面にそろえる
   GET  /api/quiz                      → { ok, v, meta:{names,game,custom,at,q,qs}, game:{scores,opened,gave,since,seed}|null, here, now }
        meta.q はいま管理人が開いている問題の番号（0＝開いていない）、qs は開くたび・もう一度読むたびに増える数。みんなの画面で同じ演出を出す
        見る人の画面は数秒ごとにこれを読む。CDN に1秒だけ置くので、人数が増えても Redis はほとんど増えない
   POST /api/quiz {act:"here", id}     → { ok, here }  ページを開いている人の合図（20秒ごと）。45秒こなければ数えない
   POST /api/quiz {act:"bye", id}      → ページをとじたとき
   POST /api/quiz {act:"login", pin}    → { ok }  管理人の番号が合うか
   POST /api/quiz {pin, s:{...}}        → { ok, v }  管理人の画面から、いまの得点などを書きこむ
   ・得点と開いたマス（game）は、最初に点が入ってから12時間で消える。チーム名とタイトル（meta）は残る
   ・Redis のコマンド数を少なくするため、中身は1つのキー（JSON）にまとめる。読むのは GET と ZCOUNT の2つだけ
   ・番号はそのまま書かず、ハッシュで照らし合わせる。まちがいが続くと、しばらく受けつけない
   連絡の黒板（だれでも書ける・みんなが見られる。書いたものは残る）
   GET  /api/quiz?bb=N                 → { ok, e, n, items, at, now }  N 番目からあとの書きこみ（一度に300まで）。e は黒板の世代（まっさらにすると変わる）
   POST /api/quiz {act:"bb", items:[…]} → { ok, n }  チョークの線 {k:"s",i,c,w,p:[x,y,…]} か文字 {k:"t",i,c,z,x,y,s}。座標は 0〜1200
   POST /api/quiz {act:"bbclear", pin}  → 管理人だけ、黒板をまっさらにする
   ・荒らし対策：1回20件・32KBまで、1人10分で240回まで、黒板全体で8000件まで。文字は60字まで、よくない言葉は伏せる */
'use strict';
const L = require('./_lib');
const ID = 'quiz:20261219';
const PIN_HASH = process.env.QUIZ_PIN_SHA256 || '69aa50d0821a77410478ef06b174193c892c210509e13aeec8a8ae6a0225b42a';
const LIFE = 12 * 3600e3, KEEP = String(30 * 86400), HERE = 45e3;
const BB = ID + ':bb', BB_W = 1200, BB_MAX = 8000, BB_KEEP = String(90 * 86400);

function pinOk(p) { return typeof p === 'string' && /^\d{1,12}$/.test(p) && L.sha(p) === PIN_HASH; }
function int(v, lo, hi) { v = Math.round(Number(v)); return Number.isFinite(v) && v >= lo && v <= hi ? v : null; }

/* 黒板の書きこみを確かめて、決まった形だけ残す */
function bbItem(o) {
  if (!o || typeof o !== 'object') return null;
  const i = typeof o.i === 'string' && /^[a-z0-9]{6,12}$/.test(o.i) ? o.i : null;
  if (!i) return null;
  if (o.k === 's') {
    const c = int(o.c, 0, 3), w = int(o.w, 2, 80);
    if (c === null || w === null || !Array.isArray(o.p) || o.p.length < 2 || o.p.length > 1200 || o.p.length % 2) return null;
    const p = o.p.map(v => int(v, -20, BB_W + 20));
    if (p.some(v => v === null)) return null;
    return { k: 's', i, c, w, p };
  }
  if (o.k === 't') {
    const c = int(o.c, 0, 2), z = int(o.z, 12, 160), x = int(o.x, 0, BB_W), y = int(o.y, 0, BB_W);
    const t = L.mask(L.clean(o.s, 60, true) || '');
    if (c === null || z === null || x === null || y === null || !t) return null;
    return { k: 't', i, c, z, x, y, s: t };
  }
  return null;
}

/* 書きこまれた中身を確かめて、決まった形だけ残す */
function tidy(s) {
  if (!s || typeof s !== 'object') return null;
  const scores = Array.isArray(s.scores) && s.scores.length === 4 ? s.scores.map(v => int(v, -99999, 99999)) : null;
  if (!scores || scores.some(v => v === null)) return null;
  const names = Array.isArray(s.names) && s.names.length === 4 ? s.names.map((v, i) => L.mask(L.clean(v, 12, true) || ('チーム' + 'ABCD'.charAt(i)))) : null;
  if (!names) return null;
  const opened = {}, gave = {};
  if (s.opened && typeof s.opened === 'object') for (const k in s.opened) { const n = int(k, 1, 100), t = int(s.opened[k], -1, 3); if (n !== null && t !== null) opened[n] = t; }
  if (s.gave && typeof s.gave === 'object') for (const k in s.gave) { const n = int(k, 1, 100), p = int(s.gave[k], 0, 10000); if (n !== null && p !== null) gave[n] = p; }
  const game = int(s.game, 0, 50) || 0;
  const custom = L.mask(L.clean(s.custom, 30, true) || '');
  const q = int(s.q, 0, 100) || 0, qs = int(s.qs, 0, 1e9) || 0;
  const seed = int(s.seed, 0, 2147483647) || 0;   // おばけと特別なマス（指定ジャンプ・ジャンプカード）の置き場所を決める数。ゲームごとに管理人の画面で決める
  let since = int(s.since, 0, Date.now() + 60e3) || 0;
  const used = scores.some(v => v !== 0) || Object.keys(opened).length > 0;
  if (!used) since = 0; else if (!since || Date.now() - since > LIFE) since = Date.now();
  return { meta: { names, game, custom, q, qs, at: Date.now() }, game: used ? { scores, opened, gave, since, seed } : null };
}

module.exports = async function handler(req, res) {
  try {
    if (!L.hasKV()) return L.send(res, 503, { ok: false, error: 'not_configured' });
    if (req.method === 'GET' && req.query && req.query.bb !== undefined) {
      const from = int(req.query.bb, 0, 1e6) || 0;
      const [e, n, raw, at] = await L.kv([['GET', BB + ':e'], ['LLEN', BB], ['LRANGE', BB, String(from), String(from + 299)], ['GET', BB + ':at']]);
      const items = (raw || []).map(x => { try { return JSON.parse(x); } catch (err) { return null; } }).filter(Boolean);
      return L.send(res, 200, { ok: true, e: +e || 0, n: +n || 0, from, items, at: +at || 0, now: Date.now() }, 'public, s-maxage=1, stale-while-revalidate=1');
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
    const b = await L.readJson(req, 32 * 1024), ip = L.ipKey(req);

    /* 連絡の黒板（だれでも） */
    if (b.act === 'bb') {
      if (!Array.isArray(b.items) || !b.items.length || b.items.length > 20) return L.send(res, 400, { ok: false });
      const items = b.items.map(bbItem);
      if (items.some(x => !x)) return L.send(res, 400, { ok: false, error: 'bad_item' });
      if (!(await L.limit([['qzbb:' + ip, 240, 600]]))) return L.send(res, 429, { ok: false, error: '書くのが速すぎます。少し時間をおいてください。' });
      const [len] = await L.kv([['LLEN', BB]]);
      if ((+len || 0) + items.length > BB_MAX) return L.send(res, 409, { ok: false, error: '黒板がいっぱいです。' });
      const now = Date.now();
      const out = await L.kv([['RPUSH', BB].concat(items.map(x => JSON.stringify(x))), ['EXPIRE', BB, BB_KEEP], ['SET', BB + ':at', String(now), 'EX', BB_KEEP]]);
      return L.send(res, 200, { ok: true, n: +out[0] || 0, at: now });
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
    if (b.act === 'bbclear') {
      const now = Date.now();
      await L.kv([['DEL', BB], ['SET', BB + ':e', String(now), 'EX', BB_KEEP], ['SET', BB + ':at', String(now), 'EX', BB_KEEP]]);
      return L.send(res, 200, { ok: true, e: now });
    }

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
