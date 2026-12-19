/* The synchronized switch controls visibility; each PC animates its own ghosts. */
(function () {
  'use strict';
  var screen = matchMedia('(min-width: 720px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  var layer = document.createElement('div');
  layer.className = 'ghost-layer';
  layer.setAttribute('aria-hidden', 'true');
  document.body.appendChild(layer);
  var enabled = false, active = [], timers = [], deck = [], last = 0;
  var interactive = 'button,a,input,select,textarea,label,summary,[role="button"],[role="switch"],[data-go],[contenteditable]';

  function nextId() {
    if (!deck.length) {
      for (var i = 1; i <= 10; i++) deck.push(i);
      for (var j = deck.length - 1; j > 0; j--) {
        var k = Math.floor(Math.random() * (j + 1)), tmp = deck[j];
        deck[j] = deck[k]; deck[k] = tmp;
      }
      if (deck[0] === last) deck.push(deck.shift());
    }
    last = deck.shift();
    return String(last).padStart(2, '0');
  }
  function running() { return enabled && screen.matches && !document.hidden; }
  function later(ms, callback) {
    var id = setTimeout(function () {
      timers.splice(timers.indexOf(id), 1);
      if (running()) callback();
    }, ms);
    timers.push(id);
  }
  function transform(x, y) { return 'translate3d(' + x + 'px,' + y + 'px,0)'; }
  function retire(g) {
    var idx = active.indexOf(g);
    if (idx < 0) return;
    active.splice(idx, 1);
    g.node.remove();
    later(550 + Math.random() * 1000, function () { drift(g.lane); });
  }
  function drift(lane) {
    if (!running() || active.length >= 2 || !layer.animate) return;
    var node = document.createElement('div'), art = document.createElement('img');
    node.className = 'ghost-drift';
    art.alt = ''; art.draggable = false;
    art.src = 'ghosts/' + nextId() + '.webp';
    node.appendChild(art);
    layer.appendChild(node);
    var w = layer.clientWidth, h = layer.clientHeight, size = node.offsetWidth;
    var reverse = Math.random() < .5, a = reverse ? w + 8 : -size - 8, b = reverse ? -size - 8 : w + 8;
    var y = Math.round(h * (lane ? .73 : .16)), frames = [];
    for (var i = 0; i <= 8; i++) {
      var p = i / 8;
      frames.push({ transform: transform(a + (b - a) * p, y + Math.sin(p * Math.PI * 4) * 13 - p * 15), opacity: i === 0 || i === 8 ? .35 : .87 });
    }
    var g = { node: node, lane: lane, shy: false, motion: node.animate(frames, { duration: 26000 + Math.random() * 7000, fill: 'both' }) };
    active.push(g);
    g.motion.onfinish = function () { retire(g); };
  }
  document.addEventListener('click', function (e) {
    if (!running() || e.button !== 0 || !e.detail || (e.target.closest && e.target.closest(interactive)) || getComputedStyle(layer).visibility !== 'visible') return;
    for (var i = active.length - 1; i >= 0; i--) {
      var g = active[i], r = g.node.getBoundingClientRect();
      if (g.shy || e.clientX < r.left + 4 || e.clientX > r.right - 4 || e.clientY < r.top + 4 || e.clientY > r.bottom - 4) continue;
      g.shy = true;
      g.motion.onfinish = null;
      g.motion.cancel();
      g.node.classList.add('shy');
      var x = r.left < layer.clientWidth / 2 ? -r.width - 20 : layer.clientWidth + 20;
      g.motion = g.node.animate([{ transform: transform(r.left, r.top), opacity: .95 }, { transform: transform(x, r.top - 130), opacity: .7 }], { duration: 460, easing: 'cubic-bezier(.28,.03,.45,1)', fill: 'both' });
      g.motion.onfinish = retire.bind(null, g);
      break;
    }
  });
  function refresh() {
    timers.forEach(clearTimeout);
    timers = [];
    active.forEach(function (g) { g.motion.onfinish = null; g.motion.cancel(); g.node.remove(); });
    active = [];
    if (running()) {
      drift(0);
      later(3500, function () { drift(1); });
    }
  }
  screen.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('resize', function () { if (active.length) refresh(); });
  window.RelicGhosts = { setEnabled: function (on) {
    if (enabled !== on) { enabled = on; refresh(); }
  } };
}());
