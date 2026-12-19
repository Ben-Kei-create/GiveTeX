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
  var countDeck = [], routeDeck = [], lastCount = 0, lastRoute = '', wave = 0, remaining = 0;
  function shuffle(values, previous) {
    for (var i = values.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), tmp = values[i];
      values[i] = values[j]; values[j] = tmp;
    }
    if (values[0] === previous) values.push(values.shift());
    return values;
  }
  function range(min, max) { return min + Math.random() * (max - min); }
  function between(a, b, p) { return a + (b - a) * p; }
  function bounds(v, min, max) { return Math.min(max, Math.max(min, v)); }

  function choreography(w, h, size, lane) {
    if (!routeDeck.length) routeDeck = shuffle(['arc', 'sweep', 'wander', 'loop', 'phase'], lastRoute);
    var route = lastRoute = routeDeck.shift(), side = Math.random() < .5 ? -1 : 1;
    var left = -size - 10, right = w + 10, ceiling = Math.max(8, .035 * h), floor = Math.max(ceiling, h - size - ceiling);
    var startX = side < 0 ? left : right, endX = side < 0 ? right : left;
    var y = bounds(h * (lane + range(-.06, .06)), ceiling, floor);
    var endY = route === 'sweep' ? (y < h * .47 ? floor - h * .08 : ceiling + h * .08) : bounds(y + range(-.21,.21) * h, ceiling, floor);
    var amplitude = range(.14, .24) * h, bend = y > h * .48 ? -1 : 1;
    if (route === 'arc' && Math.random() < .55) {
      startX = range(.12, .87) * w - size / 2;
      y = lane > .45 ? h + 10 : -size - 10;
      endY = bounds(h * range(.22, .77), ceiling, floor);
      amplitude *= .52;
      bend = lane > .45 ? -1 : 1;
    }
    var frames = [], duration = range(route === 'loop' ? 31000 : 23000, route === 'loop' ? 41000 : 36000);
    function frame(p, x, y, opacity) { frames.push({offset:p, transform:transform(x,y), opacity:opacity}); }
    function opacityAt(p) { return .88 * Math.min(1, p / .10, (1 - p) / .10); }

    if (route === 'phase') {
      var oldX = between(startX, endX, range(.31,.44)), newX = between(startX, endX, range(.51,.64));
      var newY = bounds(y + bend * range(.29,.40) * h, ceiling, floor);
      frame(0, startX, y, 0);
      frame(.19, between(startX,oldX,.62), bounds(y - .04*h,ceiling,floor), .88);
      frame(.34, oldX, y, .88);
      frame(.43, oldX + (side < 0 ? 14 : -14), y - 12, 0);
      frame(.47, newX, newY, 0);
      frame(.58, newX, newY - 11, .88);
      frame(.77, between(newX,endX,.43), bounds(newY + 18,ceiling,floor), .88);
      frame(1, endX, endY, 0);
    } else {
      var loopX = range(.36,.63) * (w-size), loopY = bounds(y, ceiling + .11*h, floor - .11*h);
      for (var i = 0; i <= 32; i++) {
        var p = i / 32, x = between(startX,endX,p), yy = between(y,endY,p);
        if (route === 'arc') {
          x += side * (1 - p) * Math.sin(Math.PI * p) * .16 * w;
          yy += bend * Math.sin(Math.PI*p) * amplitude;
          if (startX === left || startX === right || p > .13) yy = bounds(yy, ceiling, floor);
        } else if (route === 'sweep') {
          yy = bounds(yy + bend * Math.sin(2*Math.PI*p) * amplitude * .66, ceiling, floor);
        } else if (route === 'wander') {
          x += Math.sin(4*Math.PI*p) * .13*w;
          yy = bounds(yy + bend * (Math.sin(3*Math.PI*p) * amplitude * .67 + Math.sin(7*Math.PI*p) * 10), ceiling, floor);
        } else {
          var rx = Math.min(105,.097*w), ry = Math.min(65,.096*h);
          if (p <= .25) { x = between(startX, loopX, p/.25); yy = between(y,loopY+ry,p/.25); }
          else if (p <= .75) {
            var th = (p-.25)*4*Math.PI;
            x = loopX - side*rx*Math.sin(th);
            yy = loopY + ry*Math.cos(th);
          } else { x = between(loopX,endX,(p-.75)/.25); yy = between(loopY+ry,endY,(p-.75)/.25); }
        }
        frame(p,x,yy,opacityAt(p));
      }
    }
    return {frames:frames, duration:duration};
  }

  function nextWave() {
    if (!running() || !layer.animate) return;
    if (!countDeck.length) countDeck = shuffle([1,2,3], lastCount);
    var count = lastCount = countDeck.shift(), id = ++wave;
    var lanes = shuffle([.16,.42,.72]);
    remaining = count;
    for (var i = 0; i < count; i++) (function (lane, idx) {
      if (idx === 0) drift(lane, id);
      else later(idx * range(1300,2400), function () { drift(lane, id); });
    })(lanes[i], i);
  }

  function retire(g) {
    var idx = active.indexOf(g);
    if (idx < 0) return;
    active.splice(idx, 1);
    g.node.remove();
    if (g.wave === wave && --remaining === 0) later(range(550,1550), nextWave);
  }
  function drift(lane, id) {
    if (!running() || id !== wave) return;
    var node = document.createElement('div'), art = document.createElement('img');
    node.className = 'ghost-drift';
    art.alt = ''; art.draggable = false;
    art.src = 'ghosts/' + nextId() + '.webp';
    node.appendChild(art);
    layer.appendChild(node);
    var path = choreography(layer.clientWidth, layer.clientHeight, node.offsetWidth, lane);
    var g = { node: node, wave: id, shy: false, motion: node.animate(path.frames, { duration: path.duration, fill: 'both' }) };
    active.push(g);
    g.motion.onfinish = function () { retire(g); };
  }
  document.addEventListener('click', function (e) {
    if (!running() || e.button !== 0 || !e.detail || (e.target.closest && e.target.closest(interactive)) || getComputedStyle(layer).visibility !== 'visible') return;
    for (var i = active.length - 1; i >= 0; i--) {
      var g = active[i], r = g.node.getBoundingClientRect();
      if (g.shy || Number(getComputedStyle(g.node).opacity) < .15 || e.clientX < r.left + 4 || e.clientX > r.right - 4 || e.clientY < r.top + 4 || e.clientY > r.bottom - 4) continue;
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
    remaining = 0;
    wave++;
    if (running()) nextWave();
  }
  screen.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  window.addEventListener('resize', function () { if (active.length) refresh(); });
  window.RelicGhosts = { setEnabled: function (on) {
    if (enabled !== on) { enabled = on; refresh(); }
  } };
}());
