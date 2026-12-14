/* GiveTex 文節の折り返し — 「ブー／ス」「ラーメ／ン」のように、短いことばの途中で改行しないようにする（全ページ共通）
   - Chrome / Edge：CSS の word-break: auto-phrase（gt-fx.css）だけで、ことばのまとまり（文節）で折り返す
   - Safari（iPhone・Mac）/ Firefox：auto-phrase が使えないので、BudouX（Google・Apache-2.0、assets/vendor/budoux-ja.js）で
     文節を見つけて <wbr>（ここで折り返してよい、の印）を入れ、word-break: keep-all（印以外では折り返さない）にする
   - 後から JS で出てくる文（一覧・カードなど）も、MutationObserver で見つけて同じようにする
   - pre / code / 入力欄 / canvas / svg、.no-ph の中は、さわらない */
(function () {
  'use strict';
  if (window.__gtPhrase) return; window.__gtPhrase = 1;
  var lang = (document.documentElement.getAttribute('lang') || 'ja').toLowerCase();
  if (lang.indexOf('ja') !== 0) return;
  if (window.CSS && CSS.supports && CSS.supports('word-break', 'auto-phrase')) return; // CSS だけで足りる

  var BLOCK = 'h1,h2,h3,h4,h5,h6,p,li,dt,dd,th,td,figcaption,caption,label,button,a,small,blockquote,summary,.gt-ph';
  var SKIP = 'pre,code,kbd,samp,textarea,input,select,option,script,style,noscript,svg,canvas,math,[contenteditable],.no-ph';
  var JA = /[぀-ヿ㐀-鿿ｦ-ﾟ]/;
  var MAXLEN = 600;            // 長すぎる文（記事の本文の大きな段落など）は、そのまま（文中は普通の折り返しでも読める）
  var done = new WeakSet();    // 処理ずみ（自分で入れた文字も含む）
  var parser = null, queue = [], busy = false;

  function load(cb) {
    if (window.GTBudoux) return cb();
    var s = document.createElement('script');
    s.src = '/assets/vendor/budoux-ja.js'; s.async = true;
    s.onload = function () { if (window.GTBudoux) cb(); };
    document.head.appendChild(s);
  }

  function texts(root) {
    var out = [];
    if (!root || root.nodeType !== 1) return out;
    if (root.closest && root.closest(SKIP)) return out;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        if (done.has(n)) return NodeFilter.FILTER_REJECT;
        var v = n.nodeValue;
        if (!v || v.length < 4 || v.length > MAXLEN || !JA.test(v)) return NodeFilter.FILTER_REJECT;
        var p = n.parentElement;
        if (!p || p.closest(SKIP) || !p.closest(BLOCK)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var n; while ((n = w.nextNode())) out.push(n);
    return out;
  }

  function apply(n) {
    if (done.has(n) || !n.parentNode) return;
    done.add(n);
    var parts = parser.parse(n.nodeValue);
    if (parts.length < 2) return;
    var f = document.createDocumentFragment();
    for (var i = 0; i < parts.length; i++) {
      if (i) f.appendChild(document.createElement('wbr'));
      var t = document.createTextNode(parts[i]); done.add(t); f.appendChild(t);
    }
    var host = n.parentElement.closest(BLOCK) || n.parentElement;
    host.classList.add('gt-ph-on');
    n.parentNode.replaceChild(f, n);
  }

  function pump(deadline) {
    var t0 = Date.now();
    while (queue.length && (deadline && deadline.timeRemaining ? deadline.timeRemaining() > 2 : Date.now() - t0 < 12)) apply(queue.shift());
    if (queue.length) later(pump); else busy = false;
  }
  function later(fn) { if (window.requestIdleCallback) requestIdleCallback(fn, { timeout: 400 }); else setTimeout(fn, 16); }
  function scan(root) {
    var a = texts(root);
    if (!a.length) return;
    // 画面の上のほうから先に（見えるところから直す）
    for (var i = 0; i < a.length; i++) queue.push(a[i]);
    if (!busy) { busy = true; later(pump); }
  }

  function start() {
    load(function () {
      parser = window.GTBudoux;
      scan(document.body);
      var pend = [], tm = 0;
      new MutationObserver(function (ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i];
          if (m.type === 'characterData') { done.delete(m.target); var p = m.target.parentElement; if (p) pend.push(p); continue; }
          for (var j = 0; j < m.addedNodes.length; j++) {
            var a = m.addedNodes[j];
            if (a.nodeType === 1) pend.push(a);
            else if (a.nodeType === 3 && !done.has(a) && a.parentElement) pend.push(a.parentElement);
          }
        }
        if (!tm) tm = setTimeout(function () { tm = 0; var l = pend; pend = []; for (var k = 0; k < l.length; k++) if (l[k].isConnected) scan(l[k]); }, 120);
      }).observe(document.body, { childList: true, subtree: true, characterData: true });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
