// 文字はなるべく少なく。日本語が先、英語は切り替え用。
export const STR = {
  ja: {
    title: '関ヶ原',
    sub: '生きて還れ',
    start: '出陣',
    trial: '体験版 ・ 第一幕',
    resume: '再開',
    retry: 'この幕をやり直す',
    toTitle: 'タイトルへ',
    lang: 'English',
    paused: '一時停止',
    date1: '慶長五年九月十五日　朝',
    date2: '関ヶ原　島津の陣',
    dead: '討死',
    deadSub: n => `島津隊 千五百のうち　${n}人目`,
    clear: '第一幕　生還',
    next: '第二幕　正午、松尾山 ― 制作中',
    rotate: '横向きにしてください',
    fail: 'このブラウザでは3D表示（WebGL）が使えません。PCのChromeなら「設定 > システム」の「グラフィック アクセラレーションが使用可能な場合は使用する」をオンにして、Chromeを再起動すると遊べることが多いです。',
    hintPC: 'WASD 移動 ・ クリック 攻撃 ・ 右 構え ・ R 装填 ・ Ctrl 伏せ ・ 1〜3 武器 ・ E 鎧を脱ぐ',
    hintTouch: '左 移動 ・ 右 視点 ・ タップ 攻撃 ・ 長押し 構え',
    weapons: ['鉄砲', '槍', '刀'],
    hayago: '早合',
    prone: '伏',
    swap: '替',
  },
  en: {
    title: 'SEKIGAHARA',
    sub: 'Come Home Alive',
    start: 'To battle',
    trial: 'Demo ・ Act I',
    resume: 'Resume',
    retry: 'Retry this act',
    toTitle: 'Title',
    lang: '日本語',
    paused: 'Paused',
    date1: '21 October 1600 — morning',
    date2: 'Sekigahara · Shimazu camp',
    dead: 'Fallen',
    deadSub: n => `Shimazu unit, 1,500 men — #${n} to fall`,
    clear: 'Act I — Survived',
    next: 'Act II: Noon, Mount Matsuo — in development',
    rotate: 'Please turn your device sideways',
    fail: 'This browser can’t show 3D (WebGL). On a PC with Chrome, go to Settings > System, turn on “Use graphics acceleration when available”, then restart Chrome.',
    hintPC: 'WASD move · Click attack · Right aim · R reload · Ctrl prone · 1–3 weapon · E drop armor',
    hintTouch: 'Left move · Right look · Tap attack · Hold aim',
    weapons: ['Matchlock', 'Spear', 'Sword'],
    hayago: 'Cartridges',
    prone: 'Down',
    swap: 'Swap',
  },
};

let lang = 'ja';
try { const s = localStorage.getItem('sekigahara.lang'); if (s === 'en' || s === 'ja') lang = s; } catch (e) {}
{ const m = location.search.match(/[?&]lang=(ja|en)/); if (m) lang = m[1]; }

export function getLang() { return lang; }
export function t(key, ...a) {
  const v = STR[lang][key];
  return typeof v === 'function' ? v(...a) : v;
}
export function setLang(l) {
  lang = l;
  try { localStorage.setItem('sekigahara.lang', l); } catch (e) {}
  document.documentElement.lang = l;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = t(el.dataset.t); });
}
