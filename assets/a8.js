/* A8.net の広告（小さな「PR」カード）
   - どのページのどこに・どの広告を出すかは PLACES で決める。広告の中身は ADS
   - ステマ規制のため、カードには必ず「PR」をつける
   - ホームには出さない（seo.py が対象のページにだけ読みこませる） */
(function () {
  'use strict';
  var ADS = {
    valueai: { mat: '4AZLSH+EI56B6+1JUK+1HL85U', px: 'www16', lead: '記事づくりを AI で手伝ってもらうなら', name: 'Value AI Writer byGMO（SEO 記事生成 AI）' },
    conoha: { mat: '4AZLSH+ERO3ZM+50+7RTY1E', px: 'www11', lead: 'ブラウザだけで AI 画像生成', name: 'ConoHa AI Canvas' },
    /* 2026-12-01：Skill Hacks・テックキッズスクールは、リンク先が A8 の「提携が切れた広告」ページ（coreda.jp）になったので外した。提携しなおしたら戻す */
    coconala: { mat: '4AZLSH+EKIWQA+2PEO+1HONMA', px: 'www17', lead: 'イラストやデザインを頼みたいときに', name: 'ココナラ' }
  };
  var day = Math.floor((Date.now() + 9 * 3600e3) / 864e5);
  var rot = function (list, k) { return list[(day + k) % list.length]; };
  /* [ページ, 置き方] 置き方は「main の最後」か「日記の n 番目の記事のあと」 */
  var PLACES = [
    [/^\/diary\/?$|^\/diary\/index\.html$/, function () {
      var list = ['valueai', 'conoha', 'coconala'], e = document.querySelectorAll('.r-diary-entry');
      [[2, 0], [19, 1]].forEach(function (p) { if (e[p[0]]) e[p[0]].after(card(rot(list, p[1]))); });
    }],
    [/^\/apps\/(index\.html)?$/, function () { end('coconala', 'アプリのアイコンやイラストを頼みたいときに'); }],
    [/^\/socafe\/(index\.html)?$/, function () { var r = document.querySelector('.sc-rule'); var c = card('coconala', 'オリジナルの素材やイラストを頼みたいときに'); if (r) r.parentNode.insertBefore(c, r); else end('coconala'); }],
    [/^\/manga\/(index\.html)?$/, function () { var m = document.querySelector('.mg-note'); var c = card('coconala', 'マンガやイラストを描いてもらいたいときに'); if (m) m.parentNode.insertBefore(c, m); else end('coconala'); }]
  ];
  function end(id, lead) { var m = document.querySelector('main'); if (m) m.appendChild(card(id, lead)); }
  function card(id, lead) {
    var a = ADS[id], box = document.createElement('aside');
    box.className = 'a8-pr'; box.setAttribute('aria-label', '広告');
    box.innerHTML = '<span class="a8-badge">PR</span><span class="a8-tx"><small></small><a rel="nofollow sponsored noopener" target="_blank"></a></span>';
    box.querySelector('small').textContent = lead || a.lead;
    var l = box.querySelector('a'); l.href = 'https://px.a8.net/svt/ejp?a8mat=' + a.mat; l.textContent = a.name + ' ↗';
    var im = new Image(1, 1); im.alt = ''; im.className = 'a8-px'; im.src = 'https://' + a.px + '.a8.net/0.gif?a8mat=' + a.mat; box.appendChild(im);
    l.addEventListener('click', function () { try { if (window.gtag) gtag('event', 'a8_click', { ad: id }); } catch (e) {} });
    return box;
  }
  function css() {
    var s = document.createElement('style');
    s.textContent = '.a8-pr{box-sizing:border-box;display:flex;align-items:center;gap:10px;width:min(560px,calc(100% - 24px));margin:18px auto;padding:9px 14px;border:1px dashed rgba(127,127,127,.55);border-radius:10px;font-size:13px;line-height:1.5;text-align:left;background:rgba(127,127,127,.06)}' +
      '.a8-badge{flex:none;font:700 10px/1 system-ui,sans-serif;letter-spacing:.08em;padding:4px 6px;border-radius:4px;background:rgba(127,127,127,.2);opacity:.85}' +
      '.a8-tx{display:flex;flex-direction:column;min-width:0}.a8-tx small{font-size:11px;opacity:.7}.a8-tx a{font-weight:600;word-break:break-word}' +
      '.a8-px{position:absolute;width:1px;height:1px;opacity:0;pointer-events:none}';
    document.head.appendChild(s);
  }
  var path = location.pathname;
  PLACES.forEach(function (p) { if (p[0].test(path)) { css(); p[1](); } });
})();
