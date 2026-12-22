# GiveTex

教育 × IT のホームページ「GiveTex（ギブテックス）」のリポジトリです。
サイト：https://www.givetex.org/

---

## 権利について（Copyright）

**© 2022–2026 GiveTex. All rights reserved.**

このリポジトリは、だれでも見られるように公開していますが、**オープンソースではありません**。
ライセンス（使ってよいという許可）はつけていないので、下の「使ってよいもの」をのぞき、
**中身を無断でコピー・改変・再配布・販売・商用利用することはできません。**

### GiveTex に権利があるもの

サイトを形づくる、次のものすべてです（第三者のものは、下の「ほかの人の権利があるもの」を見てください）。

- **サイトの構造**：ブースをならべるサイトの組み立て、ブースの構成、ナビゲーション、ページの中の情報の並べ方
- **デザイン**：ページの構成・レイアウト、ブースごとの世界観と見た目
  - 例：90年代風のホーム、映画ブースのシアター、食ブースの食券、MyCon（アプリアイコン）のガラスの展示室、どろんブースの闇、美術館の額縁、マンガブースの原稿用紙、スタンプ帖、特設ステージ など
- **配色**：サイトとブースごとのカラーパレット、その組み合わせと使い方
- **動き・さわり心地**：アニメーション、効果音つきのボタン、ページめくり、UI キット（`assets/gt-ui.js` ほか）など、操作したときの演出
- **ロゴ・アイコン**：「GiveTex」のロゴ、金色の「G」のアイコン、ファビコン、バナー（88×31）
- **絵・キャラクター**：イラスト、ドット絵、3D の絵、キャラクター（例：マンガブースの「テックス」）
- **文章**：開発日記、記事、ブースの紹介文、クイズ・教材の問題、そのほかサイトの文章すべて
- **作品**：ゲーム、マンガ、小説（TALES）、電子書籍（ドパ読！）とその表紙、LINE スタンプ、BGM・効果音、写真
- **プログラム**：HTML・CSS・JavaScript・Python・サーバーの処理（`api/`）など、このリポジトリのソースコード一式
- **サイトの名前**：「GiveTex」「ドパ読！」「どろん」「素カフェ」「Gakko」などの名前

### サイトの構造・デザインをまねないでください

GiveTex（https://www.givetex.org/ ）の**サイトの構造とデザインをまねること**は、お断りします。ソースコードをコピーしていなくても、次のようなものはご遠慮ください。

- **サイトの構造**をまねること：「ブース」をならべるサイトの組み立て、ブースの構成と並び、ナビゲーション（上のボタン・メニュー・サイトマップ）の組み立て、ページの中の情報の並べ方
- **デザイン**をまねること：ページのレイアウト、ブースごとの世界観と見た目、配色、フォントの組み合わせ、動き・演出
- 上の**全体、またはその特徴的な組み合わせ**をまねて、GiveTex と見まちがえるようなサイトやアプリをつくること
- このリポジトリを、AI に読みこませて似たサイトをつくらせること（学習用のデータとして使うことをふくむ）

参考にしたい・一部を使いたいなど、ご相談は [お問い合わせ](https://www.givetex.org/contact/) からどうぞ。

> **English:** This repository is public for viewing only. It is **not** open source and no license is granted. Please do not copy or imitate the **site structure** (the booth-based layout, navigation, and page organization) or the **design** (layouts, booth themes, color palettes, typography, and motion) of GiveTex, in whole or in distinctive part, even without copying the source code. Do not use this repository to train or prompt AI to produce look-alike sites. For any other use, please contact us via https://www.givetex.org/contact/ .

### 使ってよいもの

- **リンク**：リンクフリーです。どのページにも、連絡なしでリンクしてかまいません。
- **引用**：著作権法の範囲での引用はかまいません。出典（GiveTex とページの URL）を書いてください。
- **素カフェの無料素材**：[素カフェ](https://www.givetex.org/socafe/)の「ご利用のおやくそく」の範囲で、個人でも商用でも無料で使えます。素材をそのまま（または少し変えただけで）配ったり売ったりするのは NG です。
- **教材・プリントの PDF**：個人の学習や授業で自由に使えます（印刷・配布 OK）。再配布や販売のときは、ご連絡ください。
- **サイトの道具で自分でつくったもの**：映画ブースの「とっておきの20本」など、サイトの道具で利用者がつくった画像・PDF は、つくった人が自由に使えます（ただし、中の映画ポスターなどの権利は、それぞれの持ち主にあります）。

### ほかの人の権利があるもの

次のものは GiveTex のものではなく、それぞれの持ち主の権利と、それぞれのライセンスにしたがいます。

- **フォント**：Google Fonts のフォント（Noto Sans JP、Shippori Mincho、Zen Maru Gothic、DotGothic16、Bebas Neue、Bangers、Dela Gothic One、Titan One など）は、各フォントのライセンス（主に SIL Open Font License 1.1）にしたがいます。どろんブースの「おそろしげ明朝」（やっちゃん作）も SIL Open Font License 1.1 です（`doron/fonts/OFL.txt`）。
- **ライブラリ**：Three.js（MIT License）、jsPDF（MIT License）は、cdnjs から読みこんで使っています。BudouX（© Google LLC、Apache License 2.0）は、文節で折り返すために `assets/vendor/budoux-ja.js` に手を加えずに同梱しています。
- **映画の情報とポスター**：映画ブースの作品情報・ポスター画像は TMDB（The Movie Database）から取得したもので、権利は各映画の権利者にあります。
- **広告**：A8.net の広告と、その中の画像・文章は、各広告主のものです。
- **外部サービスの名前**：LINE、note、unityroom、Amazon・Kindle、YouTube、App Store などは、それぞれの会社の商標です。

### お問い合わせ

使いたいもの・確かめたいことがあるときは、サイトの[お問い合わせ](https://www.givetex.org/contact/)からご連絡ください。
