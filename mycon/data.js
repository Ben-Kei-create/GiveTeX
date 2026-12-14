/* MyCon（マイコン）のアイコン一覧
   アイコンを足すときは、この配列に 1 つオブジェクトを足すだけ。
   - id        : 通し番号（"g-…" はギャラリー、"s-001" などは棚）
   - src       : 画像（正方形。棚の新作は mycon/img/ に 512px の WebP、画質 60 くらいで軽く）
   - status    : "gallery"（もうアプリ／ゲームのアイコンになっている）か "shelf"（まだ行き先がない・名前なし）
   - title     : アプリ名（ギャラリーだけ。棚は名前を入れない）
   - kind      : ギャラリーの小さな説明（iPhone / Mac など）
   - appUrl    : GiveTex 内の紹介ページ（ギャラリー）
   - storeUrl  : ストアのリンク（あれば）
   - price     : 棚の値段（円）
   - tags      : 棚のしぼりこみ用（ゲーム／便利／かわいい／クール など）
   - adoptedDate : 棚から採用されてギャラリーへ移った日（YYYY-MM-DD。なければ空）
   棚から採用されたら、status を "gallery" にして title / appUrl / adoptedDate を入れる */
window.MYCON = [
  { id: 'g-ionstep', src: '/apps/ionstep/images/icon-large.jpg', status: 'gallery', title: 'イオンステップ', kind: 'iPhone・化学', appUrl: '/apps/ionstep/' },
  { id: 'g-heydrum', src: '/apps/heydrum/images/icon-large.jpg', status: 'gallery', title: 'HeyDrum！', kind: 'iPhone・読み上げ', appUrl: '/apps/heydrum/' },
  { id: 'g-awstady-saa', src: '/apps/awstady-saa/images/icon.jpg', status: 'gallery', title: 'AWSTUDY CLF', kind: 'iPhone・資格', appUrl: '/apps/awstady-saa/' },
  { id: 'g-beerquiz', src: '/apps/beerquiz/images/icon-large.jpg', status: 'gallery', title: 'ビール雑学クイズ', kind: 'iPhone・クイズ', appUrl: '/apps/beerquiz/' },
  { id: 'g-paperstory', src: '/apps/paperstory/images/icon.jpg', status: 'gallery', title: 'PaperStory', kind: 'iPhone・物語', appUrl: '/apps/paperstory/' },
  { id: 'g-aws-saa-dojo', src: '/apps/aws-saa-dojo/images/icon.jpg', status: 'gallery', title: 'AWSSTUDY SAA', kind: 'iPhone・資格', appUrl: '/apps/aws-saa-dojo/' },
  { id: 'g-minigamer', src: '/apps/minigamer/images/icon-large.jpg', status: 'gallery', title: 'MiniGamer', kind: 'iPhone・ミニゲーム', appUrl: '/apps/minigamer/' },
  { id: 'g-kuragoyomi', src: '/apps/kuragoyomi/images/icon-large.jpg', status: 'gallery', title: '蔵ごよみ', kind: 'iPhone・日本酒', appUrl: '/apps/kuragoyomi/' },
  { id: 'g-uzacal', src: '/apps/uzacal/images/icon-large.jpg', status: 'gallery', title: 'UzaCal', kind: 'iPhone・電卓', appUrl: '/apps/uzacal/' },
  { id: 'g-winequiz', src: '/apps/winequiz/images/icon-large.jpg', status: 'gallery', title: 'ワイン雑学クイズ', kind: 'iPhone・クイズ', appUrl: '/apps/winequiz/' },
  { id: 'g-zayping', src: '/apps/zayping/images/icon-large.jpg', status: 'gallery', title: 'Zayping', kind: 'Mac・タイピング', appUrl: '/apps/zayping/' },
  { id: 'g-terra', src: '/apps/terra/images/icon.jpg', status: 'gallery', title: 'TERRA', kind: 'Mac・物語ゲーム', appUrl: '/apps/terra/' },
  { id: 'g-yomuemo', src: '/apps/yomuemo/images/icon-large.jpg', status: 'gallery', title: 'よむエモ', kind: 'iPhone・読書', appUrl: '/apps/yomuemo/' },
  { id: 'g-doparika', src: '/apps/doparika/images/icon.jpg', status: 'gallery', title: 'ドパリカ！', kind: 'iPhone・理科', appUrl: '/apps/doparika/' },
  { id: 'g-linatex', src: '/apps/linatex/images/icon.jpg', status: 'gallery', title: 'LinaTeX', kind: 'iPhone・Linux', appUrl: '/apps/linatex/' }
];
/* 棚（仮）：見本のアイコン 1 点をくり返して並べている。本物ができたら src と tags を差しかえる */
(function () {
  var T = [['ゲーム', 'クール'], ['便利'], ['かわいい'], ['ゲーム'], ['クール', '便利'], ['かわいい', 'ゲーム']];
  for (var i = 1; i <= 15; i++) {
    var n = ('00' + i).slice(-3);
    window.MYCON.push({ id: 's-' + n, src: '/mycon/img/shelf-sample.webp', status: 'shelf', price: 300, tags: T[(i - 1) % T.length], adoptedDate: '' });
  }
})();
