/* 特設ステージ：幕をあける・スポットライト・入場券（来た回数と、見つけた入口）・扉がひらく・本日の演目 */
(function () {
  'use strict';
  var body = document.body;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function get(k, d) { try { var v = localStorage.getItem(k); return v == null ? d : v; } catch (e) { return d; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  /* 幕：少し待ってからひらく。ひらいたら幕は消す */
  var cur = document.querySelector('.st-curtain');
  requestAnimationFrame(function () { setTimeout(function () { body.classList.add('open'); }, calm ? 0 : 350); });
  if (cur) setTimeout(function () { cur.style.display = 'none'; }, calm ? 0 : 2100);

  /* スポットライト：カーソル（指）を追いかける */
  var tx = 50, ty = 30, x = 50, y = 30, raf = 0;
  function loop() { x += (tx - x) * .12; y += (ty - y) * .12; body.style.setProperty('--x', x + '%'); body.style.setProperty('--y', y + 'px'); raf = Math.abs(tx - x) + Math.abs(ty - y) > .1 ? requestAnimationFrame(loop) : 0; }
  addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 100; ty = e.clientY + scrollY; if (!raf && !calm) raf = requestAnimationFrame(loop); }, { passive: true });

  /* 入場券：何回目の来場か・ホームのどの入口から入ったことがあるか */
  var n = (parseInt(get('gt-stage-visits', '0'), 10) || 0) + 1; set('gt-stage-visits', String(n));
  var found = {}; try { found = JSON.parse(get('gt-found', '{}')) || {}; } catch (e) {}
  var tk = document.getElementById('st-ticket');
  if (tk) {
    document.getElementById('st-tk-no').textContent = 'No.' + ('000' + n).slice(-4) + (n === 1 ? '　はじめての来場' : '　' + n + ' 回目');
    var got = 0;
    Array.prototype.forEach.call(document.querySelectorAll('#st-found li'), function (li) { if (found[li.getAttribute('data-k')]) { li.classList.add('on'); got++; } });
    if (got === 3) document.querySelector('.st-tk-r small').textContent = '見つけた入口　ぜんぶ見つけた！';
    tk.hidden = false;
  }

  /* 扉：押すと、ひらいてから先へ */
  Array.prototype.forEach.call(document.querySelectorAll('.st-door'), function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || calm) return;
      if (a.target === '_blank') { a.classList.add('going'); setTimeout(function () { a.classList.remove('going'); }, 900); return; }
      e.preventDefault(); if (a.classList.contains('going')) return;
      a.classList.add('going');
      try { if (window.gtag) gtag('event', 'stage_door', { n: a.getAttribute('data-n') }); } catch (er) {}
      setTimeout(function () { location.href = a.href; }, 650);
    });
  });
  addEventListener('pageshow', function (e) { if (e.persisted) Array.prototype.forEach.call(document.querySelectorAll('.st-door.going'), function (a) { a.classList.remove('going'); }); });

  /* 本日の演目：日がわりで、地上のブースをひとつ紹介 */
  var BILL = [
    ['/doron/', '👻 どろん', '夜にひらく、オカルトブース'], ['/ramen/', '🍜 ラーメン', '食券を買って、一杯できあがるまで'], ['/museum/', '🖼 美術館', '本の表紙とスタンプの所蔵品'],
    ['/movie/', '🎬 映画', 'みんなの C-Log（感想ノート）'], ['/game/', '🎮 ゲーム', 'unityroom の自作ゲーム'], ['/gakko/', '🏫 Gakko', '先生と生徒の道具箱'],
    ['/books/', '📚 ドパ読！', '30秒で読める電子書籍の本棚'], ['/socafe/', '☕ 素カフェ', '無料の素材と教材プリント'], ['/stamp/', '💬 スタンプ', 'LINE スタンプを、送ってためす']
  ];
  var day = Math.floor((Date.now() + 9 * 3600e3) / 864e5), b = BILL[day % BILL.length], bill = document.getElementById('st-bill');
  if (bill) { document.getElementById('st-bill-a').href = b[0]; document.getElementById('st-bill-t').textContent = b[1]; document.getElementById('st-bill-s').textContent = b[2]; bill.hidden = false; }
})();
