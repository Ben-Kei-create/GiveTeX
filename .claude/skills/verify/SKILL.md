---
name: verify
description: ゲームブース（/game/<フォルダ>/）のゲームを、3D（WebGL2）が動くヘッドレス Chrome で PC とスマホの縦横で開き、最後まで遊んで画面を撮って確かめる。ゲームを作った・直したあと、オーナーに報告する前に必ず使う。
---

# ゲームを自分で遊んで確かめる（verify）

報告の前に、自分で遊んで確かめる。オーナーの実機で初めて詰む（例：ラーメンマナーの券売機）のを防ぐため。
シリーズの約束は `docs/GAMES.md`。ここではそのうち自動で確かめられるものを確かめ、残りは撮った画面を自分の目で見る。

## 何をするか
- `tools/verify/play.mjs` が、サイトのフォルダをそのまま小さなサーバーで配り、Playwright の Chrome（SwiftShader のソフトウェア描画で WebGL2 が動く）で開く。
- 画面サイズは3つ：`pc`（1280×720）、`phone`（390×844、タッチ）、`phone-land`（844×390、タッチ）。
- **全ゲームの簡易チェック**（引数なし）：タイトルまで開いて撮り、WebGL が動くか・横にはみ出さないか・エラー・読みこめたフォントを見る。さらに WebGL が使えない PC のまねをして、日本語と英語の直し方（「アクセラレーション」「acceleration」）が出るかを見る。
- **最後まで通す**（`games/<フォルダ>.mjs` があるゲーム）：タイトルの「はじめる」を本物のクリック／タップで押し、ボットが人と同じ操作（PC はマウスのドラッグとクリック・スペース長押し・W キー・数字キー、スマホは画面のドラッグと「使う」「歩く」ボタン・選択肢のタップ）で最後まで遊ぶ。各場面の始め・出禁・詰み・エンディングで画面を撮る。

## 動かし方
このクラウドの作業環境では Chrome を入れられない（ブラウザの取得とパッケージの取得が止められている）。プロジェクトの作業用のクラウドブラウザは WebGL が動かない。だから **GitHub Actions で動かす**（公開リポジトリなので無料）。

1. 作業ブランチ（`claude/**`）に push すると、`game/`・`tools/verify/` が変わっていれば `.github/workflows/verify-games.yml` が自動で走る。手で走らせるときは：
   ```bash
   gh api -X POST repos/Ben-Kei-create/givetex/actions/workflows/verify-games.yml/dispatches -f ref=<ブランチ> -f 'inputs[game]=ramen-manners'
   ```
2. 様子を見る：
   ```bash
   gh api "repos/Ben-Kei-create/givetex/actions/runs?branch=<ブランチ>&per_page=3" --jq '.workflow_runs[]|{id,status,conclusion}'
   gh api repos/Ben-Kei-create/givetex/actions/runs/<id>/jobs --jq '.jobs[]|{name,status,conclusion}'
   ```
3. 結果（report.md と画面）は、各ジョブの成果物 `verify-smoke`・`verify-full-pc`・`verify-full-phone`・`verify-full-phone-land`：
   ```bash
   gh api repos/Ben-Kei-create/givetex/actions/runs/<id>/artifacts --jq '.artifacts[]|{id,name}'
   gh api repos/Ben-Kei-create/givetex/actions/artifacts/<artifact id>/zip > out.zip && unzip -o out.zip -d out
   ```
   ジョブの「Summary」にも report.md と同じものが出る。ログは `gh api repos/Ben-Kei-create/givetex/actions/jobs/<job id>/logs`。
4. Chrome が入っている環境（オーナーの Mac など）なら、手元でも同じことができる：
   ```bash
   npm install --prefix tools/verify && (cd tools/verify && npx playwright install chromium)
   node tools/verify/play.mjs                         # 全ゲームの簡易チェック
   node tools/verify/play.mjs ramen-manners --profile phone   # 最後まで（スマホ縦）
   ```

## 結果の読み方
- `NG`：直すか、オーナーに聞くもの。「見回しで狙えなかった」は、人がドラッグで向けられない場所に狙う物がある＝実機でも詰む候補。
- `注意`：外のサイト（Google Fonts・GA など）が読めなかった、など。中身を見て判断する。
- 画面は必ず何枚か開いて、自分の目で見る：3D が映っているか、文字が切れていないか、ボタンが重なっていないか、怖さが出ているか。
- ソフトウェア描画なので、実機よりずっと遅い。ゲームの中の時間は一定の速さ（1コマ＝0.05秒）で進めているので、結果は速さに左右されない。カクつき・重さは実機でしか分からない。
- マウスを画面に固定する（ポインタロック）遊び方と、本物の音は確かめられない。報告でそう言う。

## 新しいゲームの通し方を足す
- `tools/verify/games/<フォルダ>.mjs` を作り、`open(profile)`（URL の後ろ・最初に入れるスクリプト・localStorage）と `full(t)` を書く。`t` は `page`（Playwright）・`touch`・`shot(名前)`・`note`・`warn`・`fail`・`sleep`。
- ゲームの中身は `?debug` で `window.__game` などに出しておき、ボットは「何をするか」をそこから決め、「見る・押す・歩く・選ぶ」は本物の操作の入り口（キー・マウス・タッチのイベント、ボタン）から送る。見本は `games/ramen-manners.mjs` と `games/ramen-manners.bot.js`。
- 時間を一定の速さで進めるには `lib.mjs` の `fixedTime(dt)` を `open` の `init` に入れる。
- ワークフローの `full` ジョブは既定でラーメンマナーを通す。新作を通すときは手で走らせて `inputs[game]` に名前を入れる（いつも通すなら既定を変える）。
