// 各ゲームの通し方（games/<slug>.mjs）から使う道具。
//
// fixedTime(dt)：時間を一定の速さで進める。ソフトウェア描画は遅いので、ゲームの中の1コマを dt 秒に固定する。
// requestAnimationFrame に渡る時刻だけを進めるので、ゲームの中の時間は描画の速さに関係なく同じように流れる。
// 同じコマの中で何度呼ばれても、時間は1コマ分だけ進める。window.__frameNo にコマ数。
export const fixedTime = (dt) => `(() => {
  const raf = window.requestAnimationFrame.bind(window);
  let vt = performance.now(), lastReal = -1;
  window.__frameNo = 0;
  window.__vtime = () => vt;
  window.requestAnimationFrame = (cb) => raf((real) => { if (real !== lastReal) { lastReal = real; vt += ${dt * 1000}; window.__frameNo++; } cb(vt); });
})();`;

// drawEvery(n)：3D の描画を n コマに1回だけにする（ゲームの中身は毎コマ動く）。ソフトウェア描画で最後まで通すのに
// 何時間もかからないようにするため。画面を撮るとき（t.shot）は、撮る前の数コマだけ毎コマ描く。
// あわせて、アンチエイリアス（重い）を切る。見た目のぎざぎざは実機とちがうことがある。
export const drawEvery = (n) => `(() => {
  window.__drawHold = 0;
  const skip = () => window.__drawHold <= 0 && ((window.__frameNo || 0) % ${n}) !== 0;
  for (const C of [window.WebGL2RenderingContext, window.WebGLRenderingContext]) {
    if (!C) continue;
    for (const m of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced', 'drawRangeElements']) {
      const f = C.prototype[m]; if (!f) continue;
      C.prototype[m] = function (...a) { if (skip()) return; return f.apply(this, a); };
    }
  }
  const gc = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (type, attrs) {
    if (/webgl/.test(String(type))) attrs = { ...(attrs || {}), antialias: false };
    return gc.call(this, type, attrs);
  };
})();`;
