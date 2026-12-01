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
    w: 840, h: 1188,           // ページの縦横（比をそろえるため。だいたいでよい）
    cover: "/manga/works/my-manga/001.webp",
    pages: ["/manga/works/my-manga/001.webp", "/manga/works/my-manga/002.webp"],
    hidden: false }            // true にすると本棚に出さない（URL を知っている人だけ読める）
*/
window.MANGA = [
  {
    id: 'sample', title: 'マンガブースができるまで', author: 'GiveTex', tags: ['サンプル', 'リーダーのお試し'],
    desc: 'マンガブースの使い方を、オリジナルキャラクターのテックスが紹介する6ページのサンプルです。',
    date: '2026-12-01', dir: 'rtl', firstSingle: true, w: 840, h: 1188,
    cover: '/manga/works/sample/001.svg',
    pages: ['001', '002', '003', '004', '005', '006'].map(function (n) { return '/manga/works/sample/' + n + '.svg'; })
  }
];
