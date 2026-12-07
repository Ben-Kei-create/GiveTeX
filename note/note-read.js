/* note ブース：読んだ記録（このブラウザの中だけ。localStorage nb-read）
   - 一覧から記事をひらくと「✓ 読んだ」の印がつく
   - 「まだ読んでない記事から1本」ボタン：読んでいない記事を、ランダムにひらく
   - 読んだ数 / 全部の数 を、ツールの横に出す */
(function () {
  'use strict';
  var KEY = 'nb-read';
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } }
  window.READ = load();
  window.markRead = function (u) { var r = load(); r[u] = Date.now(); try { localStorage.setItem(KEY, JSON.stringify(r)); } catch (e) {} window.READ = r; };
  function start() {
    var tools = document.querySelector('.nb-tools');
    if (!tools) return;
    var box = document.createElement('div'); box.className = 'nb-readbar';
    var stat = document.createElement('span'); stat.className = 'nb-readstat';
    var btn = document.createElement('button'); btn.type = 'button'; btn.className = 'nb-rand'; btn.textContent = '🎲 まだ読んでない記事から1本';
    box.appendChild(stat); box.appendChild(btn); tools.parentNode.insertBefore(box, tools.nextSibling);
    function links() { return Array.prototype.slice.call(document.querySelectorAll('.nb-item a')).map(function (a) { return a.getAttribute('href'); }); }
    function show() { var r = load(), n = Object.keys(r).length; var all = Array.isArray(window.NOTE_POSTS) ? window.NOTE_POSTS.length : 0; stat.textContent = n ? '読んだ記事 ' + n + (all ? ' / ' + all : '') + ' 本' : 'ひらいた記事には「✓ 読んだ」がつきます'; }
    btn.addEventListener('click', function () {
      var r = load(), all = Array.isArray(window.NOTE_POSTS) && window.NOTE_POSTS.length ? window.NOTE_POSTS.filter(function (p) { return p && p.slug; }).map(function (p) { return '/note/posts/' + p.slug + '.html'; }) : links(), un = all.filter(function (u) { return !r[u]; });
      if (!un.length) { stat.textContent = 'ぜんぶ読みました！ すごい'; return; }
      var u = un[Math.floor(Math.random() * un.length)]; window.markRead(u);
      try { if (window.gtag) gtag('event', 'note_random'); } catch (e) {}
      location.href = u;
    });
    show();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
