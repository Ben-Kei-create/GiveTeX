// Everything with letters on it is drawn into canvases: the shop sign, the noren, the lonely グンマー sign,
// the house rules on the wall, the ticket machine, the waiting board, the money, the TV and the 出禁 plaque.
import { rng } from './math.js?v=5';

export const FONT = {
  sign: '"Rampart One", "Zen Kaku Gothic New", "IPAGothic", sans-serif',
  hand: '"Yusei Magic", "Zen Kaku Gothic New", "IPAGothic", sans-serif',
  body: '"Zen Kaku Gothic New", "IPAGothic", sans-serif',
};
let makeCanvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export function setCanvasMaker(f) { makeCanvas = f; }
export function canvas(w, h, draw) { const c = makeCanvas(w, h); const g = c.getContext('2d'); draw(g, w, h); return c; }

function grain(g, w, h, amt, seed = 3, dark = false) {
  const R = rng(seed);
  for (let i = 0; i < w * h * 0.02; i++) {
    g.fillStyle = dark ? `rgba(0,0,0,${R() * amt})` : `rgba(${R() > 0.5 ? 255 : 0},${R() > 0.5 ? 255 : 0},${R() > 0.5 ? 255 : 0},${R() * amt})`;
    g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 2);
  }
}
function vtext(g, text, x, y, size, step, font = FONT.sign) {
  g.font = `${size}px ${font}`; g.textAlign = 'center'; g.textBaseline = 'middle';
  [...text].forEach((ch, i) => {
    if ('ーー〜'.includes(ch)) { g.save(); g.translate(x, y + i * step); g.rotate(Math.PI / 2); g.fillText(ch, 0, 0); g.restore(); }
    else g.fillText(ch, x, y + i * step);
  });
}
function wrapLines(g, text, maxW) {
  const out = []; let cur = '';
  const toks = /[a-zA-Z]{3}/.test(text) ? text.split(/(\s+)/) : [...text];
  for (const t of toks) { if (g.measureText(cur + t).width > maxW && cur.trim()) { out.push(cur.trim()); cur = t.trimStart(); } else cur += t; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

export function shopSign() {
  return canvas(1024, 256, (g, w, h) => {
    g.fillStyle = '#f2d14a'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b8221c'; g.lineWidth = 16; g.strokeRect(10, 10, w - 20, h - 20);
    g.fillStyle = '#c4231b'; g.font = `150px ${FONT.sign}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText('いただき', w / 2, h / 2 + 8);
    g.fillStyle = '#5a2a10'; g.font = `30px ${FONT.body}`; g.textAlign = 'left'; g.fillText('らーめん', 40, 50); g.textAlign = 'right'; g.fillText('深夜営業', w - 40, h - 40);
    grain(g, w, h, 0.12, 5, true);
  });
}
export function vertSign(text = 'らーめん') {
  return canvas(160, 640, (g, w, h) => {
    g.fillStyle = '#c4231b'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#fff6e0'; vtext(g, text, w / 2, 110, 112, 140);
    grain(g, w, h, 0.15, 9, true);
  });
}
export function noren() {
  return canvas(512, 256, (g, w, h) => {
    g.fillStyle = '#9a1a16'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,0.25)'; for (let x = w / 3; x < w; x += w / 3) g.fillRect(x - 3, 40, 6, h);
    g.fillStyle = '#f6eedc'; g.font = `96px ${FONT.sign}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    ['い', 'た', 'だき'].forEach((t, i) => g.fillText(t, w / 6 + i * w / 3, h / 2 + 18));
    grain(g, w, h, 0.18, 2, true);
  });
}
export function gunmaSign(variant = 0) {
  return canvas(1024, 512, (g, w, h) => {
    g.fillStyle = '#e8e2d2'; g.fillRect(0, 0, w, h);
    const R = rng(41);
    for (let i = 0; i < 40; i++) { g.fillStyle = `rgba(120,60,20,${0.05 + R() * 0.18})`; const x = R() * w; g.fillRect(x, R() * h * 0.3, 2 + R() * 6, h * (0.2 + R() * 0.8)); }
    g.strokeStyle = '#2a5a2a'; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    if (variant === 2) {
      g.fillStyle = '#7a1010'; g.font = `200px ${FONT.sign}`; g.fillText('いただき', w / 2, h / 2 + 10);
    } else {
      g.fillStyle = '#2a5a2a'; g.font = `48px ${FONT.body}`; g.fillText(variant === 1 ? 'おかえりなさい' : 'ようこそ', w / 2, 90);
      g.fillStyle = '#1a3a1a'; g.font = `210px ${FONT.sign}`; g.fillText('グンマー', w / 2, h / 2 + 40);
    }
    grain(g, w, h, 0.25, 7, true);
    for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(90,40,10,${0.15 + R() * 0.3})`; g.beginPath(); g.arc(R() * w, R() * h, 4 + R() * 18, 0, 7); g.fill(); }
  });
}

// the house rules on the wall. lines: array of strings (each starts with the kanji number)
// lines: [[{t, b}, ...], ...] (b = the bowl that added the part); the current bowl's parts are red
export function rulesPoster(lines, title = 'お店の掟', mess = 0, bowl = 1) {
  return canvas(512, 768, (g, w, h) => {
    g.fillStyle = '#f1e6c8'; g.fillRect(0, 0, w, h);
    const gr = g.createRadialGradient(w / 2, h / 2, 100, w / 2, h / 2, 520); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(90,60,20,0.35)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#b01a12'; g.font = `60px ${FONT.hand}`; g.textAlign = 'center'; g.textBaseline = 'top'; g.fillText(title, w / 2, 22);
    g.fillRect(60, 96, w - 120, 4);
    g.textAlign = 'left';
    const R = rng(13 + Math.round(mess * 10));
    const toks = (line) => line.flatMap((p) => (/[a-zA-Z]{3}/.test(p.t) ? p.t.split(/(\s+)/) : [...p.t]).filter((x) => x).map((x) => ({ x, b: p.b })));
    const layout = (fs) => {
      g.font = `${fs}px ${FONT.hand}`;
      const rows = [];
      for (const line of lines) {
        let cur = [], wsum = 0;
        for (const tk of toks(line)) {
          const tw = g.measureText(tk.x).width;
          if (wsum + tw > w - 66 && cur.length && tk.x.trim()) { rows.push(cur); cur = []; wsum = 0; if (!tk.x.trim()) continue; }
          cur.push({ ...tk, w: tw }); wsum += tw;
        }
        if (cur.length) rows.push(cur);
        rows.push(null);
      }
      return rows;
    };
    let fs = 27, rows = layout(fs);
    while (fs > 13 && rows.filter((r) => r).length * fs * 1.3 + rows.filter((r) => !r).length * fs * 0.3 > h - 130) { fs -= 1; rows = layout(fs); }
    let y = 116;
    for (const row of rows) {
      if (!row) { y += fs * 0.3; continue; }
      g.save(); g.translate(33 + (R() - 0.5) * 6 * mess, y); g.rotate((R() - 0.5) * 0.05 * (1 + mess * 3));
      let x = 0;
      for (const tk of row) { g.fillStyle = tk.b === bowl && bowl > 1 ? '#b8140e' : '#1a1410'; g.fillText(tk.x, x, 0); x += tk.w; }
      g.restore(); y += fs * 1.3;
    }
    // tape
    g.fillStyle = 'rgba(240,240,220,0.7)'; g.fillRect(20, 6, 80, 26); g.fillRect(w - 100, 6, 80, 26);
    grain(g, w, h, 0.12, 4, true);
  });
}
// small handwritten notices all over the walls
export function notice(text, seed = 1, col = '#f6efd8') {
  return canvas(256, 320, (g, w, h) => {
    const R = rng(seed);
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    g.fillStyle = R() > 0.5 ? '#1a1410' : '#a01410';
    g.font = `${34 + Math.floor(R() * 8)}px ${FONT.hand}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (text.length <= 6) vtext(g, text, w / 2, 50, 44, (h - 80) / Math.max(text.length, 4), FONT.hand);
    else { const ls = wrapLines(g, text, w - 30); ls.forEach((s, i) => g.fillText(s, w / 2, h / 2 + (i - (ls.length - 1) / 2) * 44)); }
    grain(g, w, h, 0.18, seed, true);
  });
}
export function menuTag(text, price) {
  return canvas(96, 384, (g, w, h) => {
    g.fillStyle = '#d8b884'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(90,50,20,0.25)'; for (let i = 0; i < 9; i++) g.fillRect(0, (i * 43) % h, w, 2);
    g.fillStyle = '#1a1008'; vtext(g, text, w / 2, 44, 44, 48, FONT.hand);
    g.fillStyle = '#a01410'; g.font = `24px ${FONT.body}`; g.textAlign = 'center'; g.fillText(price, w / 2, h - 30);
  });
}
// the ticket machine face: labels 4 cols x 3 rows
export function machineFace(labels, lit = -1) {
  return canvas(512, 512, (g, w, h) => {
    g.fillStyle = '#d8dcd8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2a2e30'; g.fillRect(16, 16, w - 32, 70);
    g.fillStyle = '#6cf08a'; g.font = `40px ${FONT.body}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('食券', w / 2, 52);
    const cw = (w - 40) / 4, ch = 92;
    labels.forEach((l, i) => {
      const c = i % 4, r = Math.floor(i / 4), x = 20 + c * cw, y = 104 + r * (ch + 10);
      g.fillStyle = i === lit ? '#ffe070' : (l.col || '#f4f4ee'); g.fillRect(x + 4, y, cw - 8, ch);
      g.strokeStyle = '#606864'; g.lineWidth = 3; g.strokeRect(x + 4, y, cw - 8, ch);
      g.fillStyle = '#1a1a1a'; g.font = `${l.t.length > 5 ? 20 : 24}px ${FONT.body}`;
      wrapLines(g, l.t, cw - 16).forEach((s, k, a) => g.fillText(s, x + cw / 2, y + 34 + (k - (a.length - 1) / 2) * 24));
      g.fillStyle = '#a01410'; g.font = `18px ${FONT.body}`; g.fillText(l.p || '', x + cw / 2, y + ch - 16);
    });
    g.fillStyle = '#30343a'; g.fillRect(30, h - 96, 170, 70); g.fillStyle = '#e8e8e8'; g.font = `20px ${FONT.body}`; g.fillText('千円札のみ', 115, h - 60);
    g.fillStyle = '#30343a'; g.fillRect(w - 200, h - 96, 170, 70); g.fillStyle = '#e8e8e8'; g.fillText('おつり', w - 115, h - 60);
  });
}
export function waitBoard(names) {
  return canvas(256, 384, (g, w, h) => {
    g.fillStyle = '#f4f4f0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 6; g.strokeRect(3, 3, w - 6, h - 6);
    g.fillStyle = '#1a1a1a'; g.font = `30px ${FONT.body}`; g.textAlign = 'center'; g.fillText('お名前', w / 2, 40);
    g.textAlign = 'left';
    for (let i = 0; i < 9; i++) {
      const y = 70 + i * 34; g.fillStyle = '#b8b8b8'; g.fillRect(16, y + 6, w - 32, 2);
      if (names[i]) { g.fillStyle = names[i].c || '#202a5a'; g.font = `26px ${FONT.hand}`; g.fillText(names[i].t, 24, y); if (names[i].done) { g.fillStyle = '#202020'; g.fillRect(20, y - 6, w - 50, 3); } }
    }
  });
}
export function banknote() {
  return canvas(256, 128, (g, w, h) => {
    g.fillStyle = '#c9d6c0'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#3a5a4a'; g.lineWidth = 4; g.strokeRect(6, 6, w - 12, h - 12);
    g.fillStyle = '#3a5a4a'; g.font = `44px ${FONT.sign}`; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText('千円', 18, 44);
    g.font = `16px ${FONT.body}`; g.fillText('いただき銀行券', 20, 96);
    g.fillStyle = '#8aa090'; g.beginPath(); g.ellipse(w - 64, h / 2, 34, 42, 0, 0, 7); g.fill();
    g.fillStyle = '#3a5a4a'; g.beginPath(); g.arc(w - 64, h / 2 - 8, 14, 0, 7); g.fill(); g.fillRect(w - 84, h / 2 + 10, 40, 24);
  });
}
export function ticket(text) {
  return canvas(256, 128, (g, w, h) => {
    g.fillStyle = '#fff8e8'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#c4231b'; g.fillRect(0, 0, w, 24);
    g.fillStyle = '#fff'; g.font = `16px ${FONT.body}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('いただき', w / 2, 12);
    g.fillStyle = '#1a1a1a'; g.font = `${text.length > 6 ? 28 : 34}px ${FONT.body}`; g.fillText(text, w / 2, 72);
    g.setLineDash([6, 6]); g.strokeStyle = '#888'; g.beginPath(); g.moveTo(10, h - 12); g.lineTo(w - 10, h - 12); g.stroke();
  });
}
// the 25-hour clock
export function clockFace() {
  return canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#f4f0e4'; g.beginPath(); g.arc(w / 2, h / 2, 120, 0, 7); g.fill();
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 8; g.stroke();
    g.fillStyle = '#1a1a1a'; g.font = `20px ${FONT.body}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 1; i <= 25; i++) { const a = i / 25 * Math.PI * 2 - Math.PI / 2; g.fillText(String(i), w / 2 + Math.cos(a) * 96, h / 2 + Math.sin(a) * 96); }
    g.strokeStyle = '#1a1a1a'; g.lineCap = 'round';
    g.lineWidth = 8; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2, h / 2 - 60); g.stroke();
    g.lineWidth = 5; g.beginPath(); g.moveTo(w / 2, h / 2); g.lineTo(w / 2, h / 2 - 88); g.stroke();
  });
}
export function plaque(text = '出禁') {
  return canvas(256, 512, (g, w, h) => {
    g.fillStyle = '#c8a46c'; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(80,40,10,0.3)'; for (let i = 0; i < 12; i++) g.fillRect(0, i * 44 + 10, w, 2);
    g.strokeStyle = '#3a2008'; g.lineWidth = 10; g.strokeRect(8, 8, w - 16, h - 16);
    g.fillStyle = '#b8100c'; vtext(g, text, w / 2, 140, 190, 220, FONT.sign);
  });
}
// the TV in the corner shows the shop from above, with a dot for you
export function tvFrame(t, you, mode = 0) {
  return canvas(256, 192, (g, w, h) => {
    g.fillStyle = mode === 2 ? '#2a0a14' : '#14202a'; g.fillRect(0, 0, w, h);
    // counter seen from above
    g.fillStyle = '#7a5030'; g.fillRect(40, 70, 170, 26); g.fillRect(190, 70, 20, 80);
    g.fillStyle = '#3a3a3a'; g.fillRect(40, 40, 170, 26);
    const seats = [0, 1, 2, 3, 4, 5, 6, 7];
    seats.forEach((s) => { g.fillStyle = '#5a5a5a'; g.beginPath(); g.arc(52 + s * 20, 108, 6, 0, 7); g.fill(); });
    const who = [0, 1, 2];
    who.forEach((s) => { g.fillStyle = '#e8d0b0'; g.beginPath(); g.arc(52 + s * 20, 112 + Math.sin(t * 6 + s) * 1.5, 7, 0, 7); g.fill(); });
    if (you >= 0) { g.fillStyle = Math.sin(t * 8) > 0 ? '#ff4040' : '#ffd0d0'; g.beginPath(); g.arc(52 + you * 20, 112, 7, 0, 7); g.fill(); }
    g.fillStyle = 'rgba(255,255,255,0.08)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    g.fillStyle = '#fff'; g.font = `14px ${FONT.body}`; g.textAlign = 'left'; g.fillText(mode === 2 ? '● LIVE あなた' : '● LIVE', 10, 20);
  });
}
export function certificate(d, lang) {
  // drawn for the "save image" button: d = { time, bans, seen, ura }
  return canvas(1080, 1350, (g, w, h) => {
    g.fillStyle = '#f3ead2'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#9a1a16'; g.lineWidth = 18; g.strokeRect(30, 30, w - 60, h - 60);
    g.lineWidth = 4; g.strokeRect(58, 58, w - 116, h - 116);
    g.fillStyle = '#9a1a16'; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `110px ${FONT.sign}`; g.fillText(lang === 'ja' ? '完食証明書' : 'CLEAN BOWL', w / 2, 210);
    g.fillStyle = '#1a1410'; g.font = `44px ${FONT.body}`;
    g.fillText(lang === 'ja' ? 'らーめん いただき' : 'Ramen ITADAKI', w / 2, 330);
    g.font = `54px ${FONT.hand}`;
    const rows = lang === 'ja' ? [['かかった時間', d.time], ['出禁', `${d.bans} 回`], ['見抜いた書き換え', `${d.seen} / ${d.total}`]] : [['Time', d.time], ['Banned', `${d.bans}`], ['Rule changes caught', `${d.seen} / ${d.total}`]];
    rows.forEach((r, i) => { const y = 520 + i * 120; g.textAlign = 'left'; g.fillText(r[0], 140, y); g.textAlign = 'right'; g.fillText(r[1], w - 140, y); g.fillRect(140, y + 44, w - 280, 3); });
    g.textAlign = 'center'; g.font = `40px ${FONT.body}`;
    g.fillText(d.ura ? (lang === 'ja' ? '裏メニュー 完食' : 'Secret menu cleared') : (lang === 'ja' ? '三杯 完食' : 'Three bowls cleared'), w / 2, 940);
    // the stamp
    g.save(); g.translate(w - 260, h - 300); g.rotate(-0.18);
    g.strokeStyle = '#c4231b'; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 130, 0, 7); g.stroke();
    g.fillStyle = '#c4231b'; g.font = `70px ${FONT.sign}`; g.fillText(lang === 'ja' ? '完食' : 'DONE', 0, -10);
    g.font = `26px ${FONT.body}`; g.fillText('いただき', 0, 60); g.restore();
    g.fillStyle = '#5a4a3a'; g.font = `30px ${FONT.body}`; g.textAlign = 'left'; g.fillText(lang === 'ja' ? 'ラーメンマナー' : 'RAMEN MANNERS', 120, h - 150);
    grain(g, w, h, 0.1, 3, true);
  });
}

// ------------------------------------------------------------- the ramen itself, seen from above (round, transparent outside)
// soup: shoyu-coloured with fat floating in rings and dots, darker at the rim
export function ramenSoup(seed = 11, dark = false) {
  return canvas(256, 256, (g, w, h) => {
    const R = rng(seed), cx = w / 2, cy = h / 2, r = w / 2 - 2;
    const gr = g.createRadialGradient(cx - 20, cy - 24, 10, cx, cy, r);
    if (dark) { gr.addColorStop(0, '#4a3420'); gr.addColorStop(0.7, '#2a1a0e'); gr.addColorStop(1, '#140a04'); }
    else { gr.addColorStop(0, '#c98a44'); gr.addColorStop(0.7, '#a8652c'); gr.addColorStop(1, '#6e3a16'); }
    g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.fill();
    g.save(); g.beginPath(); g.arc(cx, cy, r, 0, Math.PI * 2); g.clip();
    for (let i = 0; i < 140; i++) {           // fat
      const a = R() * Math.PI * 2, d = Math.sqrt(R()) * r, s = 1.5 + R() * R() * 11;
      g.fillStyle = dark ? `rgba(${R() > 0.5 ? 10 : 230},${R() > 0.5 ? 8 : 170},${R() > 0.5 ? 6 : 60},${0.3 + R() * 0.4})` : `rgba(255,${200 + R() * 40 | 0},${110 + R() * 60 | 0},${0.25 + R() * 0.35})`;
      g.beginPath(); g.ellipse(cx + Math.cos(a) * d, cy + Math.sin(a) * d, s, s * (0.7 + R() * 0.3), R() * 3, 0, Math.PI * 2); g.fill();
      if (s > 6) { g.strokeStyle = 'rgba(255,240,200,0.5)'; g.lineWidth = 1; g.stroke(); }
    }
    g.strokeStyle = 'rgba(255,230,170,0.18)'; g.lineWidth = 6; g.beginPath(); g.arc(cx - 30, cy - 34, 40, 3.6, 5.2); g.stroke(); // light on the surface
    g.restore();
  });
}
// noodles: a tangle of wavy yellow strands, transparent between them
export function ramenNoodles(seed = 12) {
  return canvas(256, 256, (g, w, h) => {
    const R = rng(seed), cx = w / 2, cy = h / 2, r = w / 2 - 14;
    g.lineCap = 'round';
    for (let pass = 0; pass < 2; pass++) for (let i = 0; i < 70; i++) {
      const a0 = R() * Math.PI * 2, d0 = Math.sqrt(R()) * r * 0.9;
      let x = cx + Math.cos(a0) * d0, y = cy + Math.sin(a0) * d0, dir = R() * Math.PI * 2;
      g.strokeStyle = pass ? `rgba(${250},${226 + R() * 20 | 0},${130 + R() * 40 | 0},0.95)` : 'rgba(120,80,20,0.55)';
      g.lineWidth = pass ? 3.2 : 5; g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 14; k++) {
        dir += (R() - 0.5) * 1.2; x += Math.cos(dir) * 7; y += Math.sin(dir) * 7;
        const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (d > r) { x = cx + dx / d * r; y = cy + dy / d * r; dir += Math.PI * 0.6; }
        g.lineTo(x, y);
      }
      g.stroke();
    }
  });
}
// a slice of naruto: white with a pink swirl and a wavy edge
export function naruto() {
  return canvas(64, 64, (g, w, h) => {
    const cx = w / 2, cy = h / 2; g.fillStyle = '#fbf6ee'; g.beginPath();
    for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, rr = 29 + Math.sin(a * 10) * 2; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.fill();
    g.strokeStyle = '#e8628e'; g.lineWidth = 4; g.beginPath();
    for (let i = 0; i < 90; i++) { const a = i * 0.21, rr = 2 + i * 0.24; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } g.stroke();
  });
}
// chashu seen from above: pink meat, a fat ring, browned edge
export function chashu(seed = 5) {
  return canvas(96, 96, (g, w, h) => {
    const R = rng(seed), cx = w / 2, cy = h / 2;
    g.fillStyle = '#7a4424'; g.beginPath(); g.ellipse(cx, cy, 45, 40, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f0d8c0'; g.beginPath(); g.ellipse(cx, cy, 40, 35, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#d89a80'; g.beginPath(); g.ellipse(cx + 2, cy + 1, 32, 27, 0.3, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(250,235,215,${0.5 + R() * 0.4})`; g.lineWidth = 2 + R() * 2; g.beginPath(); g.ellipse(cx + (R() - 0.5) * 10, cy + (R() - 0.5) * 8, 8 + R() * 20, 6 + R() * 16, R() * 3, 0, Math.PI * 1.4); g.stroke(); }
    grain(g, w, h, 0.25, seed, true);
  });
}
// half an egg: white, jammy orange yolk
export function ajitama() {
  return canvas(64, 80, (g, w, h) => {
    g.fillStyle = '#c8945a'; g.beginPath(); g.ellipse(w / 2, h / 2, 30, 38, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#f6ecd8'; g.beginPath(); g.ellipse(w / 2, h / 2, 26, 34, 0, 0, Math.PI * 2); g.fill();
    const gr = g.createRadialGradient(w / 2, h / 2 + 2, 2, w / 2, h / 2 + 2, 17); gr.addColorStop(0, '#ff9a20'); gr.addColorStop(1, '#e8701a');
    g.fillStyle = gr; g.beginPath(); g.ellipse(w / 2, h / 2 + 2, 15, 18, 0, 0, Math.PI * 2); g.fill();
  });
}
// the bowl's inside rim: the red 雷紋 band
export function raimon() {
  return canvas(512, 32, (g, w, h) => {
    g.fillStyle = '#f4efe2'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#b8241c'; g.lineWidth = 3;
    for (let x = 0; x < w; x += 32) { g.beginPath(); g.moveTo(x + 2, 26); g.lineTo(x + 2, 6); g.lineTo(x + 26, 6); g.lineTo(x + 26, 22); g.lineTo(x + 10, 22); g.lineTo(x + 10, 13); g.lineTo(x + 19, 13); g.stroke(); }
    g.fillStyle = '#b8241c'; g.fillRect(0, 0, w, 2); g.fillRect(0, h - 3, w, 3);
  });
}
