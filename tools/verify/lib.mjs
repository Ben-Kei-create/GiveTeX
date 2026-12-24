// 各ゲームの通し方（games/<slug>.mjs）から使う道具。
// 時間を一定の速さで進める：ソフトウェア描画は遅いので、ゲームの中の1コマを dt 秒に固定する。
// requestAnimationFrame に渡る時刻だけを進めるので、ゲームの中の時間は描画の速さに関係なく同じように流れる。
export const fixedTime = (dt) => `(() => {
  const raf = window.requestAnimationFrame.bind(window);
  let vt = performance.now(), lastReal = -1;
  window.__vtime = () => vt;
  // 同じコマの中で何度呼ばれても、時間は1コマ分だけ進める
  window.requestAnimationFrame = (cb) => raf((real) => { if (real !== lastReal) { lastReal = real; vt += ${dt * 1000}; } cb(vt); });
})();`;
