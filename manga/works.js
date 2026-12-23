/*
  マンガブース — 作品のデータ（新しい作品を上に）
  ------------------------------------------------------------
  作品を足す：画像を manga/src/<id>/ に入れて  python3 tools/manga_add.py <id> "タイトル"
  （ページ画像を軽い WebP にして manga/works/<id>/ に置き、ここに1件足します）

  { id: "my-manga",            // URL に使う名前（英数字とハイフン）
    title: "タイトル", author: "作者名", desc: "紹介文",
    tags: ["オリジナル", "4コマ"],
    date: "2026-12-01",        // 公開日
    dir: "rtl",                // "rtl" = 右から左（日本のマンガ） / "ltr" = 左から右（横読み・Web マンガ）
    firstSingle: true,         // 見開きのとき、1ページ目（表紙）を1枚で出す
    single: [1, 20],           // （なくてよい）見開きでも1枚で出すページ。0から数える。紙の本の見開きに合わせたいとき
    w: 840, h: 1188,           // ページの縦横（比をそろえるため。だいたいでよい）
    cover: "/manga/works/my-manga/001.webp",
    pages: ["/manga/works/my-manga/001.webp", "/manga/works/my-manga/002.webp"],
    hidden: false }            // true にすると本棚に出さない（URL を知っている人だけ読める）
*/
/* イベント出展のお知らせ。ids の作品の本棚カードに tag、読み終わりに text を出す。until を過ぎたら出さない。
   本棚の上のお知らせ（index.html の #mg-event）も until で消える */
window.MANGA_EVENT = {
  until: '2027-01-01T00:00:00+09:00',
  tag: '12/31 コミケ出展',
  text: 'サークル「悪童」として、12月31日（木）のコミックマーケット109に出展します。場所は東京ビッグサイト 西1ホール「つ」24b です。',
  ids: ['kuroi-namida', 'polyante']
};
window.MANGA = [
  {"id": "polyante", "title": "ポリャンテ①", "author": "玩神 FROM 悪童", "tags": ["オリジナル", "手描き"], "desc": "正体不明の不思議なサラリーマン、ポリャンテたちののんきな日常。手描きの短編18本。", "date": "2026-12-21", "dir": "ltr", "firstSingle": true, "w": 990, "h": 1400, "cover": "/manga/works/polyante/001.webp", "pages": ["/manga/works/polyante/001.webp", "/manga/works/polyante/002.webp", "/manga/works/polyante/003.webp", "/manga/works/polyante/004.webp", "/manga/works/polyante/005.webp", "/manga/works/polyante/006.webp", "/manga/works/polyante/007.webp", "/manga/works/polyante/008.webp", "/manga/works/polyante/009.webp", "/manga/works/polyante/010.webp", "/manga/works/polyante/011.webp", "/manga/works/polyante/012.webp", "/manga/works/polyante/013.webp", "/manga/works/polyante/014.webp", "/manga/works/polyante/015.webp", "/manga/works/polyante/016.webp", "/manga/works/polyante/017.webp", "/manga/works/polyante/018.webp", "/manga/works/polyante/019.webp", "/manga/works/polyante/020.webp", "/manga/works/polyante/021.webp", "/manga/works/polyante/022.webp"], "single": [1, 20]},
  {"id": "kuroi-namida", "title": "くろい涙", "author": "ボイジャー", "tags": ["オリジナル", "手描き"], "desc": "黒い雨が降る世界の物語。第1話と、おまけの初版原稿。", "date": "2026-12-21", "dir": "ltr", "firstSingle": true, "w": 990, "h": 1400, "cover": "/manga/works/kuroi-namida/001.webp", "pages": ["/manga/works/kuroi-namida/001.webp", "/manga/works/kuroi-namida/002.webp", "/manga/works/kuroi-namida/003.webp", "/manga/works/kuroi-namida/004.webp", "/manga/works/kuroi-namida/005.webp", "/manga/works/kuroi-namida/006.webp", "/manga/works/kuroi-namida/007.webp", "/manga/works/kuroi-namida/008.webp", "/manga/works/kuroi-namida/009.webp", "/manga/works/kuroi-namida/010.webp", "/manga/works/kuroi-namida/011.webp", "/manga/works/kuroi-namida/012.webp", "/manga/works/kuroi-namida/013.webp", "/manga/works/kuroi-namida/014.webp", "/manga/works/kuroi-namida/015.webp", "/manga/works/kuroi-namida/016.webp", "/manga/works/kuroi-namida/017.webp", "/manga/works/kuroi-namida/018.webp", "/manga/works/kuroi-namida/019.webp", "/manga/works/kuroi-namida/020.webp", "/manga/works/kuroi-namida/021.webp", "/manga/works/kuroi-namida/022.webp", "/manga/works/kuroi-namida/023.webp", "/manga/works/kuroi-namida/024.webp", "/manga/works/kuroi-namida/025.webp", "/manga/works/kuroi-namida/026.webp", "/manga/works/kuroi-namida/027.webp", "/manga/works/kuroi-namida/028.webp", "/manga/works/kuroi-namida/029.webp", "/manga/works/kuroi-namida/030.webp", "/manga/works/kuroi-namida/031.webp", "/manga/works/kuroi-namida/032.webp", "/manga/works/kuroi-namida/033.webp", "/manga/works/kuroi-namida/034.webp", "/manga/works/kuroi-namida/035.webp", "/manga/works/kuroi-namida/036.webp", "/manga/works/kuroi-namida/037.webp", "/manga/works/kuroi-namida/038.webp", "/manga/works/kuroi-namida/039.webp", "/manga/works/kuroi-namida/040.webp"]},
  {
    id: 'sample', title: 'マンガブースができるまで', author: 'GiveTex', tags: ['サンプル', 'リーダーのお試し'],
    desc: 'マンガブースの使い方を、オリジナルキャラクターのテックスが紹介する6ページのサンプルです。',
    date: '2026-12-01', dir: 'rtl', firstSingle: true, w: 840, h: 1188,
    cover: '/manga/works/sample/001.svg',
    pages: ['001', '002', '003', '004', '005', '006'].map(function (n) { return '/manga/works/sample/' + n + '.svg'; })
  }
];
