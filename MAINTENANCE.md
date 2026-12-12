# GiveTex 保守・運用メモ（Muse さんへの引き継ぎ）

最終更新：2026-11-15

## 1. 全体
- **サイト**：https://www.givetex.org/ 。静的HTMLだけで、ビルド工程はありません。
- **公開の仕組み**：Vercel で配信しています。GitHub `Ben-Kei-create/givetex` の `main` に push すると、1分ほどで本番に反映されます。
  - push しても Vercel の反映が始まらないことがある（2026-12-10 に一度。コミットに Vercel の状態が付かず、Deployments も増えない）。そのときは Vercel の Deployments で Redeploy するか、次の実際の変更を push すると、まとめて反映される。
- **作業ブランチ**：`redesign-pop`。2026-11-15 時点で `main` と同じ内容です（創作ブースも公開済み）。
- **このファイルと `tools/` について**：`.vercelignore` で除外しているので、本番には公開されません。

## 2. ブースとデザインの対応（混ぜないこと）
| 場所 | デザイン | スタイル | 備考 |
|---|---|---|---|
| `/`・`/diary/`・`/about.html`・記事・プライバシー | 90年代の個人ホームページ風 | `assets/retro.css`・`retro.js` | トップ・日記・プロフィールは **`tools/build_retro.py` で生成**します |
| `/books/`（ドパ読！） | ポップ（黄色・太い線） | `assets/pop.css` | **90年代風にしないこと**。オーナーの指示です。生成の対象からも外しています |
| `/apps/` 以下 | 白黒を切り替えられるシンプルなデザイン | `apps/assets/apps.css`・`apps.js` | フォントは英字 Fjalla One、日本語 WDXL Lubrifont JP N。App関連だけの専用デザインです |
| `/doron/`（どろん） | タブごとに雰囲気が変わるオカルト | `doron/doron.css`・`doron.js` | ロゴ3種は `doron/img/` |
| `/note/`（noteブース） | 読みやすさ優先 | `note/note.css`・`note.js` | 記事349本を移植済みです |
| `/sousaku/`（創作ブース） | コミケ × SF | `sousaku/sousaku.css`・`sousaku.js` | 本番に公開済み。ただしリンクなし・noindex（URLを知っている人だけ） |
| `/game/`（ゲームブース） | ゲームセンター（ドット・コイン・実績・隠しコマンド） | `game/game.css`・`game.js` | データは `game/game-data.js`（games＝作ったゲーム、posts＝つぶやき） |
| `/museum/`（美術館ブース） | 白い展示室・額縁 | `museum/museum.css`・`museum.js` | データは `museum/museum-data.js` |
| `/ramen/`（ラーメンブース） | スクロールで丼から麺がのびる | `ramen/ramen.css`・`ramen.js` | データは `ramen/ramen-data.js`（食券） |
| `/movie/`（映画ブース・C-Log Web） | C-Log のデザインを引き継ぐ | `movie/movie.css`・`movie.js` | 話題の映画・検索は C-Log のサーバーから `/api/clog` 経由。感想は匿名掲示板「みんなの C-Log」（`/api/board`）。ヒーローの下にオープンチャット「映画を見る会」への参加リンク、フッターで iPhone 版（開発中）を紹介 |
| `/bookmarks/`（ブックマークブース） | サイトの裏側・ターミナル | `bookmarks/bookmarks.css`・`bookmarks-term.js` | `bookmarks/bookmarks.js`。個人のアカウント・管理画面などは除外済み（183件） |
| `/stamp/`（スタンプブース） | グループトーク風（GiveTex オリジナル。LINE のロゴや配色はまねない） | `stamp/stamp.css`・`stamp.js` | 送ったスタンプは画面内だけ（送信しない） |

**レスポンシブ**：全ページ、幅320〜1440pxで、はみ出しがないことを確認しています。変更したら同じ範囲で確認してください。

## 2.5 サイトのアイコン（ファビコン）
- **デザイン**：90年代ロゴの「G」を、ゲームのゴールド風のドット絵にしたものです。
- **ファイル**：`/favicon.ico`（16・32・48px）、`/assets/icon/`（PNG・ホーム画面用の 180／192／512px）、`/site.webmanifest`。
- **作り直し**：`python3 -I tools/gold_g.py assets/icon`。全ページの `<head>` にリンク済みで、生成スクリプトにも入れてあります。

## 3. 手で直してはいけないページ
次の3ページは `tools/build_retro.py` で生成しています。HTMLを直接直すと、次に生成したときに消えます。
- `index.html`・`diary/index.html`・`about.html`
- 日記を足すときは、`build_retro.py` の `NEW_ENTRIES` に1件追加してから実行します。
- トップの更新履歴も、同じファイルの `whats` に追加します。

```bash
python3 -I tools/build_retro.py
```

## 4. よくある作業
### note の新しい記事を載せる
1. note に投稿した記事を、givetex にも載せます。
2. 新しい記事は14日間、冒頭だけを表示して「続きは note で」と案内します。15日目からは自動で全文になります。日数と文字数は `note/posts.js` の `teaserDays` と `teaserChars` で変えられます。
3. 取得と変換の手順は次のとおりです（一覧の取得から本文まで、ひと通りやり直します）。

```bash
tools/note_fetch.sh /tmp/note-data
```

```bash
python3 -I tools/migrate_note.py /tmp/note-data .
```

- **本家は note** です。各記事の `canonical` は note の元記事を向けています。変えないでください。
- **有料記事**は、無料部分だけを載せて「note で続きを読む」に誘導しています。
- **画像**は note のサーバーのものを、そのまま表示しています。

### ドパ読！（Kindle）に本を足す
- `books/index.html` は今は手作業で管理しています。
- 書籍のデータは `tools/books_all.json` にあり、Amazon の著者 NingentteWinner の一覧から作りました。
- 本を足すときは、既存の `.kb` カードと同じ形でHTMLに追加してください。

### どろんに活動記録を足す
- `doron/reports.js` に1件追加します。書き方の見本はファイルの先頭にあります。
- 写真は `doron/photos/` に置きます。
- `group` は `relics`（座談会）・`reikai`（霊界案内所）・`c-circle`（Cサークル）のどれかです。
- **どろんのフォントは「おそろしげ明朝」**（やっちゃん作、SIL OFL 1.1。ライセンス本文は `doron/fonts/OFL.txt`、フッターにクレジットあり）。
  - 軽くするため、ページで使う文字だけの `osorosige-core.woff2`（約180KB）と、残りの漢字の `osorosige-rest.woff2`（必要なときだけ読み込み）に分けています。
  - どろんの文章を大きく書き足したら、`<fonttools入りのpython> -I tools/doron_font.py <OsorosigeMincho.ttf>` で作り直してください（元のTTFはリポジトリに入れていません）。作り直さなくても表示は崩れず、新しい漢字だけ rest から読み込まれます。

### どろん relics の企画ブース（2026-12-12〜）
- relics タブの「企画ブース」に、座談会で使う企画ゲームの道具を並べる（`doron/index.html` の `.kikaku`、見た目は `doron/doron.css` の末尾）。説明の 01〜03（持ち寄る・語り合う・収蔵する）はオーナーの指示で消した。
- サイト共通（オーナーの指示）：見出しが1〜2文字だけ次の行に落ちるときは、改行させず文字を縮小する。
- 1つ目：2026-12-19（土）bounas忘年会の早押し100問クイズ `/doron/relics/20261219/`（`index.html`・`quiz.css`・`quiz.js`・`questions.js`）。
  - 問題は `questions.js` の `questions`（上から 1〜100 番。`q` 問題文・ワード、`pt` 配点 10／20／50、`art` イラスト：ghost／candle／cat／moon／owl／crystal／bat／wisp、写真は `img`、動画は `video` にこのフォルダのファイル名）。いまは全部「サンプルテキスト」で配点も仮。差しかえたら `?v=` の数を上げる。
  - メニュー（縦長）：タイトル「bounas忘年会」（文字の色だけがゆっくり血の色に沈んでは戻る演出。iOS で文字の後ろに四角が出るため opacity・filter・transform は使わない。必ず1行で、幅が足りないときは quiz.js の fitTitle が文字を縮小する）と日付（Creepster）だけ。小見出し・副題・得点・説明文・曜日・ボタンの説明文はオーナーの指示で出さない → 100マス・得点板・企画（横向き。縦持ちのスマホでは CSS で画面ごと90°まわす。Android の Chrome などは全画面＋横固定も試す）。
  - マスを押すと全画面の問題（上に横長の枠・問題番号・配点・イラスト、下に大きな問題文。文字は1文字ずつ流れて出る。押すと全文）。「正解したチーム」を押すとその問題の配点をたしてマスをそのチームの色に。とじたマスは番号が消えて押せなくなる。マスの色はグレー（オーナーの指示）。問題画面に「とじる」ボタンは置かない（右上の×だけ。オーナーの指示）。上の黒い枠は問題ごとのイラスト用で、questions.js の `pic`（画像ファイル名）を入れるとそこに出る。なければ `art` の仮イラスト。
  - 得点板：4チームは横長のカードを2×2に並べる（縦長だと3桁以上がはみ出たため。4桁まで切れずに入る。オーナーの指示）。チームを押してえらび、10／20／50／100 から1回の点数をえらんで ＋／−。チーム名は得点板で名前を押して書きかえ（「〇〇をえらんでいます」の文字はオーナーの指示で出さない）。記録は localStorage（`relics-quiz-20261219`）と、下の「みんなの画面」のサーバー。メニューの「記録をリセット」（2回押し）で得点と開いたマスが戻る。得点と開いたマスは、最初に点が入るかマスを開いた時から12時間で自動的に消える（`since`。オーナーの指示）。チーム名と企画のタイトルは残る。
  - 企画：上に競技のタイトル（横にスクロールか ‹ › で切りかえ。候補は questions.js の `games`、最後の「カスタム」は自由入力）、下は得点板と同じもの。得点は100マス・得点板・企画で共通（同じ端末の別タブとも storage イベントでそろう）。
  - 全画面の道具なので `tools/seo.py` の `PLAIN` に入れている。
  - 管理人とみんなの画面（2026-12-12、オーナーの指示）：書きかえ（＋−・マスを開く・正解・チーム名・タイトル・リセット）は管理人だけ。メニュー下の小さく薄い「管理人」を押して番号を入れる（番号は `api/quiz.js` でハッシュ照合。変えたいときは環境変数 `QUIZ_PIN_SHA256` に新しい番号の sha256 を入れる。番号そのものはリポジトリに書かない）。入った端末は localStorage `relics-quiz-admin` に覚え、もう一度押すと解除。管理人が変えるたびに `POST /api/quiz` でサーバー（Upstash のキー `quiz:20261219:s` 1つに JSON でまとめる。読むのは GET と ZCOUNT だけ）に書き、ほかの人の画面はふだん2秒ごと、問題を開いている間と変わってから30秒は1秒ごとに `GET /api/quiz`（CDN に1秒）を読んで、点が変わったチームの数字を数えながら変えて光らせる。見る人の画面には＋−・点数の切りかえ・‹ ›・リセットを出さない。得点のサーバー側も最初の加点から12時間で消える。番号は4桁で当てやすいので、本当の鍵ではなくパーティー用の簡単な錠。
  - みんなの画面にも管理人と同じ演出（オーナーの指示）：管理人が問題を開くと同じ問題が開いて文字が流れ、「もう一度読む」で流れ直し、正解を押すとチームの色で「正解！チーム名 +点」が大きく出てから閉じてマスがはじける（`meta.q` 開いている問題、`meta.qs` 開く・読み直すたびに増える数。30分以上前の q は無視）。正解の発表は管理人の画面でも同じ。黒いマス（正解なし）は管理人がもう一度開いてチームを選び直せる。見る人の画面（100マス・得点板・企画）は左に細い列をあけて左上に更新ボタン：押すと最新を読み、変化がなくても数字が0から数え上がって光る演出を毎回出す。
  - メニューの上に「◯人が見ています」と「最終更新 ◯秒前」（だれにでも見える。オーナーの指示）。人数はこのページ（メニュー・100マス・得点板・企画のどれか）を開いて表に出している端末の数：ページごとの乱数 id を20秒ごとに `POST /api/quiz {act:"here"}`、45秒こなければ数えない。名前などは送らない。最終更新は管理人が最後に書いた時刻（`meta.at`）。
  - 「確定」ボタン（2026-12-12、オーナーの指示）：管理人の操作（＋−・マスを開く・正解・名前・タイトル・リセット）はその端末だけに入り、左上の「確定」を押したときにまとめてサーバーへ送る。みんなの画面はそこで点の数え上げ・正解の演出・問題を開くなどが出る（問題を開いたまま確定すれば、みんなの画面でも開く）。未確定があるとボタンが金色に光り赤い点がつく（`relics-quiz-pending` に覚えるので、ページを開き直しても消えない）。未確定の間はサーバーの内容で上書きしない。送れなかったときは未確定のまま残る。
  - おばけと特別マス（2026-12-12、オーナーの指示）：`art` を書かない問題は、quiz.js の `ghost(i)` で作る50種類のおばけ（体・目・口・小物・腕・色の組み合わせ。全部ちがう）がランダムな場所に2回ずつ出る。100マスのうち3マスは「指定ジャンプ」、5マスは「ジャンプカード！」（その問題は出ない。点は0で、押したチームの色になる。開いたあとは★）。並びはゲームごとの乱数 `seed`（管理人が最初にマスを開いたときに決め、サーバーにも保存。リセットで消える）。イラストの枠 `.qd-art` は横16:9（1000×600 の横画面で約 440×248 px）。差しかえ画像は 1600×900 px くらいの PNG がきれい（はみ出さず収まる contain 表示）。
  - 得点板は点の多い順に並びかえる（1位 左上・2位 右上・3位 左下・4位 右下、同点は元の A→D 順、全チーム0点のときは元の並び）。金・ブルーシートなどの格付けデザインはオーナーの指示で外した。並びかえはなめらかに動く（FLIP）。
  - 見た目と動きは控えめでなめらかに（オーナーの指示）：ボタンは細い枠と小さな矢印、押すと少し縮む。画面の切りかえはふわっと出る、100マスは左上から斜めに波のように並ぶ（`waveIn`）、問題の画面は弾みすぎない拡大。動きを減らす設定の端末では全部止まる。
  - 見る人の作戦の印・色・音（2026-12-12、オーナーの指示）：見る人は100マスの下でチームを押してからマスを押すと、そのチームの色のしま模様の印がつく（自分の画面だけ、だれにも送らない、左上の更新ボタンで消える）。出題ずみのマスを押すと問題を見られる。チームの色は管理人が得点板の右上の丸から12色で変えられ（`cols`、サーバーにも送る）、ほかのチームが使っている色は選べない。見る人が得点板を押すと、ぷよんと弾む。音は問題を開く・正解・点が入ったときだけで、メニューやボタンの音と「音 オン／オフ」は外した。

### 創作ブースに作品を足す
- `sousaku/works.js` に1件追加します。書き方の見本はファイルの先頭にあります。素材は `sousaku/works/<id>/` に置きます。
- **公開状態** `status`：
  - `public`：一覧に出ます。
  - `unlisted`：URLやQRを知っている人だけが読めます。
  - `draft`：`?preview=1` で開いたときだけ見えます。
- 静的サイトなので、**完全な鍵付き公開はできません**。
- 動作確認用のサンプル2作品（`sample-manga` と `sample-novel`、どちらも draft）は、本物の作品が入ったら消してください。
- 出展予定は `events` に入れます（名前・日付・会場・スペース番号）。

### スタンプブースにスタンプを足す
- `stamp/stamps.js` の `sets` に1セットずつ追加します（古い順）。書き方の見本はファイルの先頭にあります。
- 画像は `stamp/img/<id>/` に置きます（`main.png` と各スタンプ）。
- LINE STORE の作者ページURLを `storeAuthorUrl` に入れると、「すべてのスタンプを見る」が出ます。
- **fumi の返事のルールは `stamp/replies.js`**。`words`（この言葉が入っていたら）と `replies`（この中から返す）を書き足すだけで動きます。
- トークの相手の名前は **fumi**、訪問者は **You** と表示します。fumi はキーワードで返事をし、それ以外は `assets/site-index.js`（`node tools/build_index.js` で作り直し）を部分一致で検索して返します（外部APIは使っていません）。
- 2026-11-15 時点で、LINE STORE の作者名 **heatshimmer** の18セット・248種類を掲載しています（作者ページ https://store.line.me/stickershop/author/4293406/ja から取得）。
- 画像は LINE のサーバー（`stickershop.line-scdn.net`）から直接読み込んでいます。
- 発売日はストアのページに出ないので、商品番号の順に `no`（No.1〜）で並べています。
- 新しいセットは、作者ページで商品番号を確かめ、商品ページの `data-preview` から画像URLを取って `sets` の末尾に追加します。

### ゲーム・美術館・ラーメン・映画ブースに書く
- それぞれのデータファイルの先頭に書き方の見本があります（`game/game-data.js`・`museum/museum-data.js`・`ramen/ramen-data.js`）。2026-11-15 時点ではどれも空です（架空の投稿は入れていません）。
- ゲームの `kind` は digital／boardgame／madamis／escape／event／other。

### note ブースの TALES
- `note/posts.js` の `NOTE_CONFIG.tales` に作品とエピソード（タイトル・日付・URL）を入れています。本家は TALES なので、エピソードは TALES へのリンクです。
- 新しい話が出たら `episodes` の末尾に追加します（現在『島の灯台と猫』11話／全30話）。

### ブックマークを更新する
- ブラウザから書き出したブックマーク（HTML）をもらい、個人のアカウント・管理画面・決済・求人・成人向けなどを除いて `bookmarks/bookmarks.js` を作り直します。

### ラーメン・美術館（2026-11-16）
- ラーメン：`ramen/ramen-data.js`（title・shop・tag・text・img）。写真は `ramen/img/` に、長い辺560px・WebP（画質50）で**小さく**。位置情報などの撮影データは消す。**人が写っている写真は載せない**。店名は分かるものだけ（分からなければ空のまま）。
- 美術館の所蔵品：`museum/collection.js`（本の表紙・スタンプ・ゲームの絵の一覧）から毎日9点を表示。

### ボードゲーム（/game/board/）
- 入れもの：`game/board/index.html`・`board.js`・`board.css`。ゲームは選ばれたときだけ `game/board/<名前>.js` を読みこむ。
- 9種：shogi・go（9路）・mahjong（2人打ち・簡易）・chess・reversi・gomoku・connect4・checkers・mancala。CPU の強さは3段階。
- 将棋・チェスは、手の数の検算（perft）で正しさを確認ずみ：将棋 30／900／25,470／719,731、チェス 20／400／8,902。
- 新しいゲームを足すときは、`board.js` の GAMES に1行足して、`BG.<名前> = { name, rules, sides?, mount(el, ui) }` のファイルを置く。

### サイトの中で遊べるゲーム（/game/<フォルダ>/）
- 例：`game/after-school-lab/`（夜の理科室。Three.js のローポリ脱出ホラー。元のソースと作り方はプロジェクトの `itch-games/01_after-school-lab/source/`）。
- 例：`game/moon-school/`（月の学校。一人称のローポリ脱出ホラー。元のソースはプロジェクトの `itch-games/02_moon-school/source/`。右下の「◀ ゲームブース」は遊んでいる間は隠し、タイトルとエンディングでだけ出す）。
- 例：`game/ghost-trolley/`（ゴーストトロッコ。レールの上だけを進むローポリ・ホラーライド、一人称／三人称切替。元のソースはプロジェクトの `itch-games/03_ghost-trolley/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- 例：`game/haunt-drone/`（心霊ドローン。ドローンの暗視カメラで見る一人称のローポリ・ホラー、墜落すると徒歩で拾いに行く。元のソースはプロジェクトの `itch-games/04_haunt-drone/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- 例：`game/bathtub-plunge/`（天空バスタブ。バスタブで丘の上から地中海まで滑り降りる一人称のローポリ・スライダー。元のソースはプロジェクトの `itch-games/05_bathtub-plunge/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- 例：`game/abyssal-riches/`（深淵資源。潜水艇で日本海溝の宝船へ潜る一人称のローポリ深海探検、艇内を歩ける。文字は Google Fonts を読みこむ。元のソースはプロジェクトの `itch-games/06_abyssal-riches/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- 例：`game/empty-cinema-tag/`（貸切シネマで鬼ごっこ。10階建ての無人映画館を下りる一人称のローポリ・ホラー。スクリーンの映画はプレイ中にウィキメディア・コモンズから読みこみ、読めないときはコードで描いたフィルムに切りかわる。文字は Google Fonts を読みこむ。元のソースはプロジェクトの `itch-games/07_empty-cinema-tag/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- 例：`game/seven-wonders-two/`（七不思議、ふたりきり。相棒ナギと夜の学校の七不思議を回る一人称のローポリ・ホラー。文字は Google Fonts を読みこむ。元のソースはプロジェクトの `itch-games/08_seven-wonders-two/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- 例：`game/bar-o-cult/`（BAR オ・カルト。バーの地下へ降りていく一人称のローポリ探索アドベンチャー。全3章（B1〜B24と結末）すべて公開。直すときは同じフォルダを差しかえ、`?v=` の数を上げる。セーブはブラウザ、途中再開は「ヒミツのことば」。文字は Google Fonts を読みこむ。元のソースはプロジェクトの `itch-games/09_bar-o-cult/source/`。右下の「◀ ゲームブース」はタイトルとエンディングでだけ出す）。
- ビルドした `index.html`・`game.js`・`style.css` をフォルダに置き、`index.html` には GA・説明・canonical と、右下の「◀ ゲームブース」を足す。カード画像は `game/img/` に WebP で。
- `game/game-data.js` の `games` に `url: "/game/<フォルダ>/"`・`platform: "Web"` で1件足すと、同じタブで開くカードになる（ホームの「unityroom」の数には入らない）。
- 全画面のゲームなので、`tools/seo.py` の `PLAIN` に入れて、作画エフェクトと UI キットを読みこまないようにする。

### クリック音・お助けツール
- `assets/retro-extras.js`：90年代風のページでさわるとクリック音（右上の「♪ 音」でオン・オフ、ブラウザに保存）。ホームだけ右下に「▲TOP」、左下に「お助けツール」（手書きメモ・電卓）。

### GitHub の記録（日記）
- `tools/github_diary.json`：公開リポジトリを、つくりはじめた月ごとにまとめた日記。コードや個人情報は入れない。

### 昔のホームページ機能（2026-11-16）
- `assets/retro-extras.js`：BGM（オリジナル曲を Web Audio で。押したときだけ）、今日のおみくじ（1日1回）、Web拍手（`api/clap.js`、ひとことは管理人にメール）、隠しコマンド（↑↑↓↓←→←→BA／スマホはホームのロゴを7回タップ）、右クリックのジョーク（禁止はしない）。
- `/sitemap/`：サイトマップ（ビルダーが自動生成）。
- ドパ読！の本ごとのページ：`tools/build_books_pages.py` が `tools/books_all.json` から `/books/<ASIN>.html` を作る（自動更新にも入っている）。
- アプリのページの「開発日記」：`build_retro.py` の `APP_WORDS` でアプリと日記を結びつける。
- 管理人へのメール通知：みんなの C-Log・ゲストブック・Web拍手のひとこと・キリ番の名前（1日40通まで、`L.notify`）。

### 今日のひとこと・アフィリエイト・ゲームコーナー
- 「当サイトはアフィリエイト広告を利用しています」の帯は、毎日かわる名言「今日のひとこと」に変えました（`assets/quote.js` の一覧に足すだけで増やせます）。
- A8.net の広告（2026-11-30 から表示）：
  - 記事（/articles/）：本文の中の `.cta-box`（小さめ・左上に「PR」）。記事の冒頭に「この記事にはアフィリエイト広告（PR）が含まれます」。
  - 記事の一覧ページ `/articles/` は `tools/build_retro.py` の `build_articles()` が生成（並びは `ARTICLES`、日付・読む時間・タグ・PR の有無は各記事から読む）。各記事の「← 記事一覧に戻る」はここへ。
  - note ブースの記事：本文に Amazon（amzn.to など）・もしも・A8 のリンクがあると、見出しの下に「この記事には広告（アフィリエイトリンク）が含まれます。」を自動で出す（`tools/build_note.py` の `AFF`）。
  - 開発日記・アプリ一覧・マンガ・素カフェ：`assets/a8.js` の小さな PR カード（1行・高さ約56px）。広告は `ADS`、出す場所は `PLACES`。読みこむページは `tools/seo.py` の `A8_PAGES`。
  - リンク切れの見分け方：`curl -sI 'https://px.a8.net/svt/ejp?a8mat=…'` のリダイレクト先が広告主のサイトなら生きている。`coreda.jp` に飛ぶのは、提携が切れた（終了した）広告。
  - 2026-12-01 時点で切れていたもの：Skill Hacks・テックキッズスクール（記事の枠は template で非表示、PR カードからも外した）。
  - 2026-12-04：ZENCHORD1 も切れた（記事の枠を非表示）。生きているのは Value AI Writer・ConoHa AI Canvas・ココナラ。
  - ホームには出さない。広告には必ず「PR」をつける（ステマ規制）。A8 の広告リンクはオーナーの A8 管理画面のものだけを使う（勝手に作らない）。
  - 新しい広告主と提携したら、A8 管理画面の「広告リンク」から a8mat の値をもらって `ADS` に足す。
- ホーム右の「ゲームコーナー」：`assets/minigames.js`（ブロックおとし・うちゅうげきたい・クレーンゲーム・じゃんけんポン。すべてオリジナル）。ハイスコアはその人のブラウザに保存。

### ホームの数字・更新日
- 「数字で見る GiveTex」の表（アプリ・note・TALES・スタンプ・unityroom・日記の数）と「最終更新日」は、`tools/build_retro.py` がデータから自動で数えます。What's New とテロップ（NEWS）は手で書きかえます。

### ホームの「note」「LINE スタンプ」の棚
- ホームには note の最新8本（表紙画像つき）と、スタンプの新しい10セットを並べています。
- 中身は `note/posts.js` と `stamp/stamps.js` から自動で作るので、記事やスタンプを足したら `python3 -I tools/build_retro.py` を実行するだけです。

### つぶやきの場所（📍）
- 美術館・ラーメン・ゲーム・どろんの記録に、Google マップへのリンク「📍 場所」が付きます（`assets/place.js`。API キー不要・無料）。
- 美術館は「美術館名＋place」、ラーメンは「店名＋area」で自動。ゲームは本文の都道府県名を自動で見つけて「📍 東京都」程度まで。どろんは `map` を書いたときだけ。
- 各記録に `map: "検索することば"` で上書き、`map: false` で非表示。**個人の家・待ち合わせ場所など、特定されたくない場所は書かない**。

### 壊れにくくするしくみ
- **画像が読めないとき**：`assets/img-fallback.js` が「NO IMAGE」の絵に差し替えます（ほぼ全ページの `<head>` に入っています。新しいページにも入れてください）。
- **404 ページ**：`404.html`。URL の最後の言葉でサイト内を自動検索して、近いページを案内します。
- **スタンプのトーク**：連打されても返事は順番に1つずつ、溜まりすぎたら「ちょっと待ってね」。入力されたHTMLは文字として表示し、古いメッセージは300件を超えたら消します。
- **JavaScript が切られているとき**：ゲーム・美術館・ラーメン・映画は案内文を出します。

### サイト内検索の索引を作り直す
- アプリ・Kindle・note・TALES・スタンプ・記事を足したら `node tools/build_index.js` を実行します（`assets/site-index.js` が更新されます）。

### アプリを足す
- `apps/<名前>/` に、紹介・サポート・プライバシーの3ページを作ります。
- そのあと `python3 -I tools/apps_skin.py .` を実行すると、Appブースのヘッダーとフッター、テーマ切り替えが付きます。
- 一覧 `apps/index.html` と、ホームのアプリ欄にも追加します。ホームのアプリ欄は `build_retro.py` の `RELEASED` と `DEV` です。

## 4.8 自動更新・画像・SEO（2026-11-15〜）
- **毎朝 6:17（日本時間）に GitHub Actions「サイトの自動更新」**（`.github/workflows/auto-update.yml`）が動きます。
  1. note の記事を取得（`tools/note_fetch.sh`。取得ずみの本文は Actions のキャッシュに残る）→ `tools/migrate_note.py` で note ブースを作り直す（記事数が減ったら中止）
  2. `tools/update_feeds.py`：LINE スタンプの新作と TALES の新しい話を追加
  3. `tools/localize_images.py`：外部の画像を `assets/ext/` に保存して URL を書きかえ（対応表は `tools/ext_images.json`）
  4. `tools/build_retro.py` → `node tools/build_index.js` → `tools/seo.py`
  5. 変わっていたら main にコミット（Vercel が自動で公開）。手動実行は Actions 画面の Run workflow。
- **手で作業したときも、最後に** `python3 -I tools/build_retro.py && node tools/build_index.js && python3 -I tools/seo.py` を実行してください（seo.py がシェア用タグ・RSS・サイトマップを入れます）。
- **シェア用画像**：`assets/og/*.jpg`。デザインを大きく変えたら、ローカルでサイトを配信して `node tools/build_og.js http://127.0.0.1:8787` で撮り直し。note の記事は記事の表紙画像を使います。
  - ページ自身の画像（`assets/og/p/`）がないときは、いちばん近い親のブースの画像を使う（例：アプリのサポート・プライバシー → そのアプリの画像）。創作ブースとゲストブックは `og_shots.js` が撮らないので、`assets/og/sousaku.jpg`・`guestbook.jpg` を手で置いている（ゲストブックはみんなの書きこみが写らない上のほうだけ）。
- **RSS**：`/note/feed.xml`（note の新着30本・リンク先は note）、`/diary/feed.xml`（開発日記）。
- **sitemap.xml** は seo.py が自動生成（noindex・創作ブース・note が本家の記事は入れない）。

## 4.9 サーバー機能（`api/` フォルダ・Vercel の関数）
- `api/clog.js`：C-Log アプリのサーバー（`https://clog-api.onrender.com`）から話題の映画・検索・お知らせを中継。サーバーが眠っていたら約1分で起きます。
- `api/board.js`：映画ブースの匿名掲示板。管理人も含めて全員「名無しの映画好き」。日替わり ID、3人の通報で自動非表示、本人は削除可、連投・重複・リンク・個人情報・暴言を機械ではじく、最新1000件まで。
- `api/contact.js`：お問い合わせフォーム（`/contact/`）→ メール送信。
- `api/counter.js`：ホームのアクセスカウンター（本物）。Upstash の `site:visits`。1回の訪問（タブ）につき1度だけ数える。数字を直したいときは Upstash で `site:visits` を書きかえる。
- `api/guestbook.js`＋`/guestbook/`：ゲストブック（足あと帳）。Upstash の `gb:*`。仕組みは映画の感想ノートと同じ（通報3件で非表示・本人削除・連投やリンクをはじく）。
- キリ番：カウンターがキリ番（100の倍数・ゾロ目・1234 など）になった人に「名前を残す」欄が出る。記録は `site:kiri:<番号>`・一覧は `site:kirilist`。
- `/links/`：リンク集（88×31 バナーは `assets/retro/bnr-*.png`）。
- `api/_lib.js`：共通の道具（回数制限、合言葉、文字のそうじ、NG ワード）。
- **設定ずみ（2026-11-15）**：
  - 掲示板：Vercel の Storage に **Upstash for Redis**（`givetex-board`・東京・Free・月50万回まで）。接頭辞 `KV` で `KV_REST_API_URL`・`KV_REST_API_TOKEN` が入っています。
  - お問い合わせ：**Resend**（tofuodorico@gmail.com のアカウント）。givetex.org をドメイン認証ずみ（Cloudflare の DNS に `send`・`rsend`・`resend._domainkey` を追加）。Vercel の環境変数は `RESEND_API_KEY` と `CONTACT_FROM`（`GiveTex お問い合わせ <noreply@givetex.org>`）。宛先は tofuodorico@gmail.com（変えるなら `CONTACT_TO`）。
  - 環境変数を変えたら、Vercel の Deployments → ⋯ → Redeploy で反映。
- givetex.org の DNS は **Cloudflare** で管理しています（Google の所有権確認 TXT もここ）。
- 不適切な書きこみを消したいときは、Upstash の画面で `b:p:<番号>` を削除し、`b:list` からその番号を外します（ふだんは通報で自動非表示）。

## 5. アクセス解析（Google アナリティクス 4）
- **ID**：`G-RJ2BPF1RLV`。全ページで `assets/ga.js` から読み込んでいます。古い記事5本はページ内に直書きされているので、二重には読み込みません。
- **独自イベント**：

| イベント | 記録するもの |
|---|---|
| `note_click` | note へ移動したクリック。`placement` はどのボタンか、`article` はどの記事からか |
| `note_read_complete` | note ブースの記事を最後まで読んだ |
| `outbound_click` | そのほかの外部リンクへのクリック |
| `sousaku_open` | 創作ブースの作品を開いた |
| `sousaku_read_end` | 創作ブースの作品を最後まで読んだ |
| `sousaku_qr` | 創作ブースのQRコードを表示した |
| `stamp_send` | スタンプブースでスタンプを送った（画面内のみ） |
| `stamp_store_click` | スタンプブースからストアへ移動した |
| `game_achievement` | ゲームブースで実績を解除した |
| `ramen_kanshoku` | ラーメンブースを最後までスクロールした（完食） |
| `stamp_chat` | スタンプブースで会話した（種類と件数のみ。入力した文字は送らない） |
| `bookmarks_cmd` | ブックマークブースでコマンドを実行した |

- **⚠ テストの注意**：自動テスト（Playwright など）では、必ず `googletagmanager` と `google-analytics` へのリクエストを止めてください。2026-11-15 に一度止め忘れて、`localhost` からのテストアクセスが約700件入りました。分析するときは、ホスト名 `localhost` を除外してください。

## 6. 外部に頼っているもの
次のサービスが止まると、該当する部分が表示されません。
- **画像**：note の記事画像（`assets.st-note.com`）と、Amazon の書影（`m.media-amazon.com`）は直接読み込んでいます。
- **ライブラリ**：QRコードは cdnjs の `qrcodejs 1.0.0` を使っています。
- **フォント**：Google Fonts です（どろんの「おそろしげ明朝」だけは自サイトに置いています）。
- **画像**：LINE スタンプ（`stickershop.line-scdn.net`）も直接読み込んでいます。読めないときは「NO IMAGE」になります。

## 6.5 セキュリティ
- **`vercel.json` でセキュリティヘッダーを付けています**：CSP（スクリプトは自サイト・Google アナリティクス・cdnjs だけ許可、画像は https なら可、ほかのサイトへの埋め込み禁止）、X-Frame-Options、nosniff、Referrer-Policy、Permissions-Policy。HSTS は Vercel が付けます。
- **新しく外部のスクリプトやフォント・通信先を使うとき**は、CSP に追加しないと動きません（ブラウザのコンソールに「Content Security Policy」と出ます）。
- 外部ライブラリには SRI（改ざんチェック）を付けます。QR コードの `qrcodejs 1.0.0` は付け済みです。
- データ（JSON・本文など）を画面に出すときは `textContent` を使い、`innerHTML` に入れないこと。創作ブースの小説本文は、読み込むときにスクリプトや `on〜` 属性を取り除いています。
- 新しいタブで開くリンクには `rel="noopener"` を付けます。
- `.git`・`tools/`・`MAINTENANCE.md` は本番で 404 になることを確認済みです。
- 秘密情報（APIキー・パスワード）はリポジトリに入れないこと。静的サイトなので、ページに書いたものは誰でも見えます。

## 7. オーナーの方針（これまでの指示）
- 肩書きは「現役塾講師×エンジニア」ではなく、**教育 × IT** です。
- **ホーム（90年代風）とどろんは、ほかの作業のついでに変えない**こと。App関連の作業は App関連のページだけを変えます。
- **ドパ読！は、90年代風ではなくポップなデザインのまま**にします。
- **note は本家**です。givetex 側からは note に誘導します。
- **全部レスポンシブ**にしてください。
- **本番（main）への反映は、オーナーの了承を得てから**行います。
- **アップする画像は、オーナーが言わない限り「粗い画質・小さい容量」でよい**（長い辺 560px 前後・WebP 品質50くらい・撮影データは消す）。例外：名刺（`assets/meishi/`）は最高画質のまま。
- **個人情報・非公開の情報は、言われなくても最初から公開ページに出さない**（デフォルト）。名前・メールアドレス・住所・取引先・応募や申し込みの中身・非公開リポジトリの中身・規約にふれそうな使い方などは、日記や記事に書くときもぼかすか省く。迷ったら出さずにオーナーに確認する。

## 8. 未完了・オーナーからの返事待ち
- どろんの活動記録（概要・写真）。
- 創作ブースの最初の作品と、出展予定。
- ChatGPT 側にある開発日記。届いたら `tools/build_retro.py` の日記（`NEW_ENTRIES` / `tools/diary.json`）に取り込みます。
- ドパ読！の新刊の追加。Amazon の一覧から作ったので、英語版などの海外版は載せていません。

## 名刺（ホームの「名刺」ボタン）
- `assets/meishi.js` / `assets/meishi.css`：ホームのメニューの「名刺」ボタンで開く、黒い背景のダイアログ。ホームだけで読みこむ（build_retro.py が index.html の最後に入れる）。
- 画像：`assets/meishi/front.jpg`・`back.jpg` は、もらった画像を**再圧縮せず**、撮影データ（EXIF）だけ外したもの。最高画質のまま使う。
- `assets/meishi/qr.svg`：名刺の裏の QR と同じ行き先（https://www.givetex.org/）の、読み取りやすい QR。名刺の QR は canvaqr.com 経由で givetex.org に飛ぶ。
- できること：タップ・スワイプ・矢印キーで裏返す、縦・横の切りかえ（縦長の画面では最初から縦向き）、QR は2つ（「サイト」＝ qr.svg、「名刺の画像」＝ qr-card.svg → /meishi/）。`/?meishi` で名刺を開いた状態から始まる。
- `meishi/index.html`：名刺の QR から来た人が画像を保存するページ（noindex・サイトマップに入れない）。`assets/meishi/both.jpg` は表と裏をならべた1枚（1756×2188、品質95）。スマホは共有シート（写真に保存）、PC はダウンロード。表・裏だけの保存もできる。
- ゲームコーナーの BGM は `assets/minigames.js` の TUNES（4曲ともオリジナル）。右上の「音 OFF」かゲームコーナーの「♪ 音楽」で止まる。サイトの BGM プレイヤーとは同時に鳴らない。

## ブースめぐり・百物語・美術館のかけかえ
- ブースめぐり：`assets/gt-menu.js` の TOUR（9ブース）。行ったブースを localStorage `gt-tour` に覚え、各ブースの入口ページの最後に「ブースめぐり」の帯（まわった数・つぎのブース）を出す。スマホのメニューにも ✓ と「めぐり n / 9」。スタンプブースは画面が固定なので帯は出さない（メニューにだけ出る）。ブースを増やしたら TOUR に足す。
- 百物語のろうそく（`doron/hyaku.js`）と「掲載とマナーについて」は、2026-12-12 にオーナーの指示で /doron/ から外した（ファイルも削除。戻すときは git の履歴から）。/doron/ の各タブの記録欄は、`doron/reports.js` に記録が1件もないあいだは見出しごと出さない（足すと出る）。
- 美術館：来館記録（museum-data）が0件のあいだは所蔵品を先頭に出す。「作品をかけかえる」で別の9点（開きなおすと本日の展示にもどる）。
- ラーメン：お品書き（しぼりこみ）は main の外に置いて、麺と箸より手前に出している。
- note の一覧（`note/note.js`）：30件ずつ表示し、「もっと見る」で続きを足す。年のリンクや `#y2023` で来たときは、その年まで出してから移動する。

## サイト全体の動き（gt-fx）と起動画面
- `assets/gt-fx.css` / `assets/gt-fx.js`：全ページ共通。`tools/seo.py` が `<!-- seo -->` の中に `<link>` と `<script>` を入れる（新しいページも seo.py を通せば入る）。
  - ページの切りかえ：ブラウン管のチャンネル切りかえ風（View Transitions。Chrome・Edge・新しい Safari。ほかのブラウザは短い暗転）。
  - 同じページの中へのリンク（#…）は、ぬるっとスクロール（0.5〜1.2秒、動きはじめと止まるところをゆっくり。上の固定メニューの下に合わせる。`window.gtGlide(要素 or 数値)` でも呼べる。タブ切りかえのリンクは対象外）。
  - リンクの先読み（触れた時点で読み始める。`/api/` は除く）、読み進みのバー（長いページだけ）、スクロールで現れる動き（ブースのページだけ。90年代風のページの窓には付けない）、星のカーソル（90年代風ページ・マウスのみ）、本の表紙の傾き、タップの波紋、タブを離れたときのタイトル。
  - 「動きを減らす」設定の人には動きものを出さない。現れる動きの対象は gt-fx.js の SEL。
- `assets/boot.js`（ホームの起動画面）：ブラウン管が点く → 光の粒が集まってロゴになる → 光の輪と「GiveTex」→ 奥へ抜ける。`/?boot` で毎回確認できる。
- レトロなページの窓は、青いタイトルバーをつかんで動かせる（`assets/retro.js` の最後。位置は覚えず、開きなおすと元にもどる）。

## 教育用のダウンロード（zip）・フッターのバナー
- `downloads/givetex-*.zip`（5本）：裏口（/bookmarks/）の `download` コマンド（`dl` でも可）から落とせる。一覧は `bookmarks/downloads.js`。
  - 作り方：`python3 tools/build_downloads.py`。解説文と見本ページは `tools/downloads_src/`。記事の PDF は、ローカルでサイトを配信して `node tools/build_notes_pdf.js http://127.0.0.1:8787` → `downloads/src/*.pdf`。
  - ボードゲームやミニゲームのコードを直したら、build_downloads.py をもう一度走らせると zip も新しくなる。
  - 入れるのは教育的なものだけ（このサイトのために書いたコードと文章）。個人情報・鍵・非公開のものは入れない。README の最後に利用の決まり（学習・授業は自由、再配布・販売は連絡）を付けている。
- フッターのバナー：`tools/build_banners.py` が `assets/retro/b-*.gif`（88×31・点滅）を作る。並び順とリンク先は `tools/build_retro.py` の BANNERS。
- 名刺ボタンは、ホーム・管理人（about.html）・お問い合わせ（contact/）のメニューに出る。

## ホームの 3D（UFO キャッチャーとイルカ）
- `assets/home3d.js`（ホームだけ。build_retro.py が index.html の最後に入れる）。Three.js r128 を cdnjs から読みこむ（SRI＝改ざん防止のハッシュつき。版を変えるときはハッシュも変える）。
- UFO キャッチャーは、ヘッダーの `.r-ufo`（左上。ロゴ・サブタイトル・流れる文字に重ならない大きさを、画面幅ごとに `assets/retro.css` で決めている）。
- イルカは右下に固定（`.r-iruka`）。しゃべる文は home3d.js の LINES（オリジナル）。「またね」でそのタブのあいだは消える（sessionStorage `gt-iruka-off`）。
- 画面の外・タブを離れているあいだは止める、1秒30コマまで。WebGL が使えないときは UFO は出さず、イルカは絵文字で出る。動きを減らす設定の人には、止まった絵だけ。

## AI（さくらのAI Engine）
- 設定（Vercel の Environment Variables）：`SAKURA_AI_TOKEN`（必須。さくらのコントロールパネルで発行したアカウントトークン。リポジトリやチャットには書かない）。任意で `SAKURA_AI_MODEL`（既定 preview/GLM-5.3-Flash）、`SAKURA_AI_MODEL_FALLBACK`（既定 gpt-oss-120b）、`AI_DAY`（1日の上限・既定85）、`AI_MONTH`（月の上限・既定2700）。
- `api/_ai.js`：呼び出しの共通部品（上限・キャッシュ・時間切れ・プレビューのモデルが使えないときは別のモデル）。トークンがないときは AI を使わず、今までの動きのまま。
- `api/ai.js`：mode=guide（ホームのイルカ）／books（ドパ読！の本えらび・`books/concierge.js`）／fumi（スタンプブース）。1人1日の回数：guide 12・books 6・fumi 25。答えのリンクはサイト内のページだけ残す。
- 見張り：`api/board.js`・`api/guestbook.js`・`api/head.js` の書きこみを `AI.moderate` で確認（ng なら載せない。AI が使えないときは素通り）。
- `api/_ai_context.js`：AI に渡すサイトの案内書きと本の一覧。`node tools/build_ai_context.js` で作る（自動更新でも作り直す）。
- 管理人用：`SAKURA_AI_TOKEN=… python3 tools/ai_describe.py --kind ramen 写真…` で、写真の説明文と alt の下書き（店名・人物は推測させない。人が写っていたら知らせる）。
- プライバシーポリシーに「AI による案内…について」を追加ずみ。

## うしろの宇宙・ひみつの入口（3D）
- `assets/home-space.js`（ホームだけ）。うしろの宇宙は `.r-sky`（画面に固定・いちばん奥）。ロケットと UFO は、窓や文字のないところをタップすると「やられ」→ 煙 → 立てなおす。
- ひみつの入口（`.secret-bt`：階段・扉・土管）は、3D で描いた絵に差しかえ、押すとへこむ・ふるえる・音。扉はひらき、土管はしずみ、階段はおりてから /stage/ へ。
- `api/_ai.js` の補足：使えたモデルを1日覚える（KV `ai:model`）。gpt-oss は reasoning_effort に none が使えない（400）ので low。考える途中の文も max_tokens に数えるので、上限は多め（1200）にして答えはこちらで切る。

## 映画ブースの見ごたえ・管理人の鑑賞記録
- `movie/watched.js`：いま話題のスライド（`#hl`。話題の上位6本の背景画像を /api/clog?r=movie から）、話題の列の1〜10位（CSS）、管理人の鑑賞記録（`#watched`）。`movie/movie.js` が `window.CLog`（openMovie・card・poster）を出していて、それを使う。
- 鑑賞記録の候補：`tools/movie_candidates.json`（洋画 yo／邦画 ho、[検索ことば, 公開年]）→ `node tools/build_watchlist.js` で C-Log を検索して `movie/watchlist.js` を作る（前の結果は引き継ぐ。題名一致＋年が近いものをえらぶ）。2009年までは旧作、2010年からは新作。
- チェック：映画ブースのいちばん下の「管理人」→ パスワード（頭の中ブースと同じ `HEAD_ADMIN_HASH`）。ポスターを押すと「観た ✓」。リストにない映画は、管理人モードの検索から、いま開いているタブ（洋画／邦画）に足せる。
- 保存先：`api/watched.js`（Upstash：`w:ids` 観た映画、`w:at` チェックした時刻、`w:extra` 足した映画）。パスワードのまちがいは1時間8回まで。

## 素カフェ（素材カフェ）
- `socafe/`：無料・有料の素材をカフェのメニュー風に並べるブース。`socafe/socafe.js` が描く。
- 無料素材：`python3 tools/build_socafe.py`（Pillow が必要）で `socafe/dl/*.zip`・見本の絵 `socafe/img/*`・一覧 `socafe/free.js` を作る（バナー・ドット絵アイコン・背景パターン・効果音 WAV・壁紙・窓とふきだし。すべてオリジナル）。バナーを作り直したら（tools/build_banners.py）、これも走らせる。学習キット（`bookmarks/downloads.js`）も無料の棚に並ぶ。
- 有料素材：`socafe/menu.js` に手で書く（price・shop・url。soon: true で「準備中」）。LINE スタンプは `stamp/stamps.js` から自動で並ぶ（LINE STORE へ）。
- 利用の決まり（無料素材）：個人・商用OK、加工OK、クレジット不要、素材そのものの再配布・販売はNG。zip の README.txt とページの「ご利用のおやくそく」に同じ文。
- 教材・プリント：PDF を `socafe/dl/study/` に置き、`tools/socafe_study.json` に書いて `tools/build_socafe.py` を実行（表紙の見本は1ページ目から作る。pdftoppm が必要）。画像だけの重い PDF（NotebookLM のスライドなど）は、ページを JPEG にして作り直すと軽くなる（一次不等式のスライド：11.6MB → 2.6MB）。教材は「個人の学習・授業で自由に使える（印刷・配布OK）、再配布・販売は連絡」。
- むかしのホームページ素材（NEW!・区切り線・ボタン・カウンターの数字）も build_socafe.py の hp_parts() が作る。
- ホームの What's New は直近6件だけ表示（build_retro.py の whats に足していけば、古いものは自動で消える。全部は開発日記へ）。
- イルカは `assets/iruka-stack.js`（スプライトスタッキング：ボクセルのイルカを高さごとの輪切りにして重ねて描く。WebGL 不要）。形は PROF（太さ）、色は C、目・口などは model() の「顔」。しっぽは3コマ・まばたき・ジャンプでくるっと一回転。ジャンプ用に入れものの上4割をあけてある（.r-iruka-3d top:-40%）。home3d.js の Three.js のイルカ（dolphin）は使っていない。

## 3日に1回の定期メンテ（ルーティン）
オーナーの依頼で、3日に1回「サイト更新＋各ブースのクオリティアップ」を行う（予定された作業として、この会話のセッションに届く）。手順：
1. `git pull --ff-only origin main`（自動更新の取りこみ。ぶつかったら生成ファイルは作り直す）→ ビルド一式（build_retro → build_books_pages → build_index → build_ai_context → seo）。
2. 巡回：全ブースをスマホ（390px）と PC（1280px）で開き、エラー・画像切れ・横はみ出し・404 を確認（ローカルの dev サーバー＋ Playwright）。
3. 改善：ブースを順番にまわして、1回につき 2〜4 個の具体的なクオリティアップ（見た目・読みやすさ・使いやすさ・中身の充実・速さ・アクセシビリティ）。前回までにやったことは開発日記で確認して、同じことをくり返さない。
   - まわる順の目安：①アプリ・ドパ読！・note ②どろん・美術館・ラーメン ③ゲーム・映画・スタンプ ④素カフェ・日記・ホーム・地下（ステージ・頭の中・HipHop）
4. 開発日記に「定期メンテ」の記事を1本、ホームの更新履歴に1行（表示は直近6件）。
5. 作業ブランチ redesign-pop にだけ push して、オーナーに報告。**main（本番）へは「本番へ」と言われてから。**
- **ホームは、あまり変えない**（オーナーの希望）。ホームでしてよいのは、壊れたところの修正と、中身の更新（更新履歴・数字の表・日記へのリンクなど）だけ。見た目・配置・動きの変更はしない。
- **ホーム以外のブースは、どんどん変えてよい**。参考：https://bencho.dev/ のような「さわると気持ちいい」小さな動き（マイクロインタラクション）を、各ブースの雰囲気に合わせて取り入れる。たとえば：
  - 数字がくるくる回って変わる（ローリングカウンター）、押すと少しへこんで戻るボタン、ドラッグで動くカード・カードの入れかえ、スライドして決定、
  - 画像の左右くらべ（ビフォー／アフター）、絵文字のリアクション、長押しで決まるボタン、トーストの重なり、時間のつまみ、ふわっと寄ってくる（マグネット）ボタン、小さな UI の音。
  - bencho.dev のブロックは有料のライセンス品なので、コードや見た目をそのまま写さない。アイデアだけ借りて、GiveTex のブースの雰囲気でオリジナルに作る。動きを減らす設定の人には出さない。
- 守ること：個人情報は出さない／鍵やパスワードを書かない／画像は粗く軽く（名刺だけ例外）／実在のゲームやサービスのそっくりさんを作らない／素材はオリジナル。
- Vercel の無料枠（デプロイの保存 10GB）を使い切らないように、作業ブランチ redesign-pop への push ではプレビューのデプロイを作らない（vercel.json の git.deploymentEnabled）。本番（main）だけデプロイされる。1回のデプロイは約90MB（いちばん大きいのは assets/ext/note の画像 約53MB）。

## 作画エフェクト（sakuga-vfx）
- `assets/vfx.js`：ホーム以外のブースで、ボタンを押したときにアニメの見せ場のような演出（衝撃・煙・キラッ・描き文字 ドン！ポン！カチッ シュッ ズザッ）。ブースごとに、どこを押すと何が出るか（RULES）と色（THEME）を決めている。ボードゲームで勝つと「ドン！」。
- 描画は sakuga-vfx（https://github.com/finktheartist/sakuga-vfx 、MIT ライセンス、© 2026 Justin Finkelman）の core をそのまま使う：`assets/vendor/sakuga-vfx/core.js`（LICENSE と取りこんだ版 VERSION も同じ場所に。消さないこと）。部品（ボタン・トグルなど）は使っていない。
- `tools/seo.py` が、ホーム以外の全ページに vfx.js を入れる（90年代風のページでは何もしない）。対象のボタンがあるページだけ core（約40KB）を読む。動きを減らす設定の人には出ない。
- 定期メンテで足すときは、vfx.js の RULES に [セレクタ, 'don'|'pon'|'kachi'|'shu'|'zuza'|'puff'|'kira'] を書き足す。

## サイトのアイコン
- 2026-11-28 に一新：藍〜紫のグラデーションの角丸に、金色の太い「G」と、ひらめきの星。元の絵は `assets/icon/icon.svg`、作り方は `node tools/make_icon.js <出力フォルダ> a`（Playwright で SVG を PNG に）。
- 書き出し：favicon.ico（16/32/48）、favicon-16/32/48、apple-touch-icon（180・四角いっぱい）、icon-192/512（角丸・まわり透明）、icon-maskable-512（四角いっぱい）。PNG は色数を減らして軽く（MEDIANCUT＋ディザ）。
- ホームの起動画面は icon-512.png を光の粒で組み立てるので、アイコンを変えると起動画面のロゴも変わる。旧アイコン（金のドット絵の G）は tools/gold_g.py。

## ブースの書体（fontinlogo.com を参考に）
有名ロゴの書体と近い無料フォントの組み合わせを参考に、英字・数字の見出しだけブースごとに変えている（日本語はそれぞれのブースの日本語フォントのまま。ロゴそのものはまねしない）。
- ホーム・90年代風のページ：ロゴ `.r-logo` を Titan One（assets/retro.css・フォントの読みこみは tools/build_retro.py）
- ゲーム：小さい文字 `--px2` を Silkscreen（見出しは Press Start 2P のまま）
- 映画：`--en` を Bebas Neue（Cormorant は `--cg` に残してある）
- 素カフェ：`--en` を Pacifico ／ ラーメン：`--pop` の先頭に Luckiest Guy ／ 美術館：`--en` を Cinzel
- どろん：`--creep`（Creepster）を `.kicker` と `.h3 small` に ／ スタンプ：ヘッダーの h1 を Titan One
- note：`--brand`（Cinzel Decorative）をブランド名に。記事ページの読みこみは tools/note_head.html
- アプリ：h1・h2 の英数字を Anton ／ ドパ読！（assets/pop.css）：`--comic`（Bangers）を英字ラベルに。tools/skin_retro.py の置きかえもこれに合わせてある
- 創作ブースは、もともと Orbitron（同じ系統）なのでそのまま

## UI キット（assets/gt-ui.js・gt-ui.css）
beui.dev（動く部品）や recent.design（ギャラリーの見せ方）を参考に、素の JS で自作した部品。tools/seo.py がホーム以外の全ページに読みこむ（ホーム・90年代風・名刺のページでは何もしない）。
- すべるタブ：`aria-pressed` / `aria-selected` / `.on` のボタンが2つ以上ならぶグループは、自動で光るわくがすべる（設定いらず）
- ばね押し（CSS）・磁石ボタン（MAGNET）・スポットライトのカード＋↗（CARDS）・数字ロール（COUNT）：ブースごとのセレクタは gt-ui.js の上の表で足す
- 保存ボタン：`a[download]`・`.sc-dl`・`[data-gu-dl]` を押すと「✓ 保存しました」＋トースト。トーストはどこからでも `GTUI.toast('文', { icon: '✓' })`
- ドパ読！の本棚：books/index.html のいつもの表紙のならび（そのまま）の下に、ジャンルごとの背表紙の本棚 `#hondana` を JS で足す（本はならびから複製）
- 音は、サイトの音が「オン」（localStorage `gt-click` が on）のときだけ小さく鳴る
- ラーメン：広い画面（900px 以上）は ramen.js が食券を `.rm-col` の左右2列にわける

## Gakko ブース（/gakko/）
先生と生徒の道具箱。gakko/index.html・gakko.css・gakko.js だけで動く（サーバーいらず）。
- 上のスイッチで先生（#sensei）／生徒（#seito）を切りかえ。`#seito-drill` のように道具まで指定して開ける
- 道具は gakko.js の `TOOLS` の表に足す（[id, 絵文字, 名前, 説明, 作る関数]）。計算の問題の種類は `KINDS`、クイズのデータは `ELEMENTS`・`CAPITALS`・`WORDS`
- 教材の一覧は socafe/free.js（cat が study の PDF）と bookmarks/downloads.js（学習キット）から自動で出る
- 入れた名前は保存も送信もしない。localStorage（gk-*）に残すのは、人数・班の数・ベスト記録・今日のポモドーロの数だけ
- 書体：英字は Fredoka、日本語の見出しは Kiwi Maru

## アイコンの読みこみ（キャッシュ対策）
favicon・apple-touch-icon・manifest の `<link>` は、tools/seo.py が全ページの seo ブロックにまとめて入れる（ページに直接書いたものは外される）。
アイコンを作りなおしたら、tools/seo.py の `ICON_V` と site.webmanifest の `?v=` を上げて、seo.py を走らせる。ブラウザはアイコンを長く覚えているので、URL を変えないと新しい絵に変わらない。

## HIP HOP ブース（/hiphop/）
- 中身（エレメンツ・年表・教科書8章・聴き方の表・リンク）は index.html に直接書いてある。動きは hiphop.js
- ビートラボ：hiphop.js の `PAT`（16ステップのパターンと BPM）と `VOICES`（音の作り方）。音はすべて WebAudio で合成（録音ファイルなし）
- 読んだ章は localStorage `hh-read`
## 美術館の所蔵品
- museum/collection.js の作品を、museum.js がギャラリーにする（丸ボタンでしぼりこみ・24点ずつ「もっと見る」・「本日の9点」は日付で入れかわる）

## ホームの開発アクティビティ（コミットの草）
- ホームの NEWS の下・メニューボタンの上。オーナーの **GitHub の全リポジトリ** の、この1年の日ごとのコミット数を LED 表示板ふうに描く。
- 数える：`python3 tools/gh_activity.py`。`tools/gh_repos.txt` のリポジトリを、中身なし（コミットの記録だけ）で `~/.cache/givetex-gh` に取ってきて数え、`tools/gh_activity.json` に保存。各リポジトリのいつものブランチ、マージと自動更新ボットはのぞく。
- 描く：`tools/build_retro.py` の `gh_block()` が json を読むだけ（GitHub Actions の自動更新では数えなおさない）。
- 新しいリポジトリができたら `tools/gh_repos.txt` に1行足す（定期メンテで、セッションのリポジトリ一覧と見くらべる）。非公開のリポジトリは取れないことがある。
- 出すのは日ごとの数だけ。リポジトリ名・メッセージ・名前は出さない。
- 2026-12-01：最初はこのサイトのリポジトリだけを数えていた（186）。全リポジトリにして 1,672。
## 今後使うかもしれない道具（3D・オーナーのメモ）
オーナーが「今後使うかも」とあげたもの。3D の素材づくり（ブースの飾り・ゲーム・UFO キャッチャーの景品など）で出番があれば検討する。導入するときはライセンス（商用利用の可否）を必ず確かめ、オーナーに相談してから。
1. MCP for Blender（github.com/ahujasid/…）：Claude から Blender を操作（オブジェクト作成・マテリアル・シーン・レンダリング）
2. BlendRelay MCP（github.com/shefq/…）：プロンプト・参考画像・スケッチから Blender のシーンを作る／編集
3. TRELLIS.2（github.com/microsoft/…）：画像 → PBR マテリアルつきの 3D アセット
4. Hunyuan3D（github.com/Tencent-Hunyuan/…）：参考画像 → テクスチャつき 3D モデル
5. TripoSR（github.com/VAST-AI-Research/…）：写真1枚 → 3D オブジェクト
6. ShaderAgent（github.com/VAST-AI-Research/…）：Blender で編集できるプロシージャルマテリアルを生成
7. Nerfstudio（github.com/nerfstudio-project/…）：撮った写真 → ニューラル 3D シーン
※ サイトに載せる 3D は軽く（glb は圧縮・ポリゴン少なめ）。今のホームの 3D は assets/home3d.js（Three.js r128 を cdnjs から読みこみ）。

## 特設ステージ（/stage/）
- 幕があく劇場。stage/stage.css・stage/stage.js。スポットライトはカーソルを追う。扉は押すとひらいてから移動。
- 入場券：来た回数（localStorage `gt-stage-visits`）と、ホームのどの入口から入ったか（`gt-found`。assets/home-space.js の入口を押したときに記録）。
- 「本日の演目」：stage.js の `BILL`（日がわりで地上のブースを紹介）。
## 頭の中ブース（/head/）
- 実在のサービスに似せない、オリジナルの「アイデアカード」の見た目（方眼ノート × カード）。head/head.css・head/head.js。
- つぶやきのデータ：head/posts.js（管理人の固定ぶん）＋ /api/head（その場の投稿）。年ごとに並べ、ぜんぶ／中の人／ゲストでしぼりこめる。「ひらめきガチャ」でランダムに1まい。

## マンガブース（/manga/）
- 本棚：manga/index.html・manga.css・manga.js。リーダー：manga/read/（reader.css・reader.js。noindex）。作品のデータ：manga/works.js（新しい作品を上に）。
- **作品を足す**：オーナーからページ画像（jpg・png・webp、ページ順に名前をつけたもの）をもらったら
  `<PIL 入りの python> tools/manga_add.py <id> "タイトル" <画像のフォルダ> [--ltr] [--no-first-single] [--desc 紹介文] [--tags a,b]`
  - 長い辺 1400px・WebP 品質70 に縮めて manga/works/<id>/001.webp〜 に置き、works.js のいちばん上に1件足す（同じ id は入れかえ）。マンガは文字を読むので、ほかの画像よりは少し大きめ（1ページ 100〜250KB）。
  - `dir`：日本のマンガは "rtl"（右から左）。横読み・Web マンガは --ltr。`firstSingle`：見開きで表紙を1枚で出す（ふつうは true）。
  - `hidden: true` で本棚に出さない（URL を知っている人だけ読める）。
- リーダーの動き：左右タップ・スワイプ・矢印キーでめくる（rtl は左が次）。横長の画面は見開き（ボタンで切りかえ、選んだ形は `mg-spread` に保存）。まん中ダブルタップでズーム。しおりは `mg-pos-<id>`・`mg-at-<id>`・`mg-done-<id>`。
- サンプル `sample`（tools/manga_sample.py で描いた SVG・オリジナルキャラクター「テックス」）は、本物の作品が入ったら works.js から外してよい。
- 解析イベント：`manga_open`・`manga_end`。

## 動きの追加（2026-12-02・scrolltide.co を見て、アイデアだけ借りてオリジナルで作ったもの）
- scrolltide.co は有料のプロンプト集で、規約で再配布・流用が禁止。中身は見ていない・使っていない。動きのアイデア（本がひらく、券をちぎる、など）だけを参考にした。
- 見出しのピント合わせ：assets/gt-ui.js の `focusIn`（ホーム以外の h2 が、画面に入ると ぼやけ → くっきり）。
- マンガ：本棚で表紙を押すと、まん中で 3D に本がひらいてからリーダーへ（manga/manga.js の `openBook`）。
- ラーメン：食券の下の「半券」をタップでちぎれる。ひらひら落ちて「受付済」のはんこ。もう一度押すと新しい半券（ramen/ramen.js の `stub`、音は gt-click が ON のときだけ）。
- どろん：見出しのまわりの暗がりに目がいくつか。カーソルを目で追い、まばたき。近づくと閉じて消える（doron/doron.js の最後）。

## 映画ブース「とっておきの20本」（/movie/#best）
- movie/best.js・movie/best.css。テーマ＋映画20本をえらび、画像（1200×1650 の JPEG）と PDF（A4 2ページ：ポスターの表・題名の一覧）に保存。
- 検索は /api/clog?r=search。ポスターは image.tmdb.org。canvas に描くときは `?gt=cors` をつけて読みなおす（ふつうの <img> で読んだものは CORS なしで一時保存されていて、そのままだと描けないため）。
- 保存：localStorage `mv-best` と、URL の `#best=`（deflate-raw → base64url。先頭 z = 圧縮、j = そのまま）。登録・サーバー保存なし。人のリンクを開いたとき、自分のリストがあれば「見せてもらう」画面（自分のリストに上書き／もどる）。
- PDF は jsPDF 2.5.1（cdnjs、SRI つき）を、押したときだけ読みこむ。日本語は canvas に描いた画像として入れている（PDF のフォント埋めこみなし）。
- 解析イベント：best_add・best_png・best_pdf・best_link・best_share。

## note の読んだ記録・素カフェのスマホ表示（2026-12-07）
- note：一覧から記事をひらくと「✓ 読んだ」（note/note-read.js、localStorage `nb-read`）。「🎲 まだ読んでない記事から1本」でランダムにひらく。
- 素カフェ：スマホ（600px 以下）は2列のコンパクトなメニュー（socafe.css の最後）。
- 開発アクティビティの取り方を修正：控え（~/.cache/givetex-gh）は `+refs/heads/*:refs/heads/*` で取る。以前の `+HEAD:HEAD` は「HEAD」という名前のブランチを作ってしまい、12/1〜12/4 は数が更新されていなかった。

## マンガのページめくり（紙の物理モデル・2026-12-10）
- manga/read/curl.js（canvas 2D・自作）。reader.js の `canCurl`・`flipTo` から使う。
- 折り目：つかんだ点 C と指の点 P の垂直二等分線。C 側の紙を折り目で鏡にうつして、めくれた部分として上に描く。紙は伸びないので、P はとじ側の上下の角から C までの距離の円の中に押しもどす。
- 裏：見開きは、めくり終わると反対側に来るページを「折り目の鏡 × とじ目の鏡」の変換で描く（めくり切るとちょうど重なる）。1ページは紙の色に表が 10% 透ける。
- 影と光：下のページに落ちる影、折り目のきわの陰と少し先の光、めくれた紙のまわりのぼかし影。
- はなしたとき：進み具合 38% 以上か、めくる向きの速さ 650px/秒 以上でめくり切る。ばね（k=170・減衰17）で少しはねて止まる。タップ・キー・スライダー（となりのページ）は、はしを持ち上げて弧をえがく自動めくり（0.56秒）。
- 使わないとき：動きを減らす設定、ズーム中、おしまいのページ、表紙（1枚）⇔見開きのように枚数が変わるとき、スライダーで2つ以上とぶとき → 今までのスライド。
- 音：紙のこすれ（雑音を高い音だけにしぼる）。gt-click が ON のときだけ。

## ページごとのリンク画像（OGP スクリーンショット・2026-12-10）
- `node tools/og_shots.js [サイトのURL]`（ローカルのサーバーを動かしてから。ふつうは http://127.0.0.1:8787）。
- 撮るページ：ブースのトップ（トップのフォルダの index.html）、ゲーム1本ずつ（game/<作品>/）、アプリ1本ずつ（apps/<アプリ>/）、記事（articles/*.html）、about.html。新しいゲーム・アプリ・ブースは自動で対象に入る。
- 撮らないページ：ホーム（home.jpg・home-sq.jpg）、ドパ読！の本（表紙）、note の記事（見出し画像）、ゲストブック・名刺・創作ブース。
- 1200×630 の JPEG（品質 55・1枚 20〜90KB）を assets/og/p/<ページ>.jpg に置く。もうないページの画像は消す。
- tools/seo.py の `og_shot()` が、あればそれを og:image / twitter:image に使う（中身が変わると ?v= も変わるので、SNS も新しい画像を読みにくる）。
- ローカルのサーバーで撮るので、みんなの書きこみ（掲示板・ゲストブック）は写らない。撮ったら一覧にして、個人情報が写っていないか・ゲームの画面が出ているかを見る。
- 定期メンテで毎回撮りなおす。

- relics クイズの「連絡」（2026-12-12、オーナーの指示）：renraku.js と api/quiz.js の ls_* まわり（Redis のハッシュ quiz:20261219:ls、画像は quiz:20261219:im:<id>）。やることリストのように横長のカードが上に積まれる。文字140字・写真・チョークで描いたイラストを貼れる。カードを押すとだれでも書きかえ（ls_ed。画像を変えると画像の id も変える。CDN に1日残るため）、長押しで持ち上げて並べかえ（ls_mv）、左右にスワイプで消す（ls_del。4.2秒は「もどす」で取り消せ、そのあと送る）。ロック（ls_lock）中は書きかえも消すのもできない（管理人は別）。10%のカードは古びた紙の見た目になる（id から決まる）。時刻は1時間以内は「◯分前」、それより前は「18:24:35」。荒らし対策は件数・回数・画像の合計の上限と、よくない言葉を伏せる。
