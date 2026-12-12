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
   ・番号はそのまま書かず、ハッシュで照らし合わせる。まちがいが続くと、しばらく受けつけない */
'use strict';
const L = require('./_lib');
const ID = 'quiz:20261219';
const PIN_HASH = process.env.QUIZ_PIN_SHA256 || '69aa50d0821a77410478ef06b174193c892c210509e13aeec8a8ae6a0225b42a';
const LIFE = 12 * 3600e3, KEEP = String(30 * 86400), HERE = 45e3;

function pinOk(p) { return typeof p === 'string' && /^\d{1,12}$/.test(p) && L.sha(p) === PIN_HASH; }
function int(v, lo, hi) { v = Math.round(Number(v)); return Number.isFinite(v) && v >= lo && v <= hi ? v : null; }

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
    const b = await L.readJson(req, 16 * 1024), ip = L.ipKey(req);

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
