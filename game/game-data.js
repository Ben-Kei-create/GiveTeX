/*
  ゲームブース — 作ったゲームと、ゲームまわりのつぶやき
  ------------------------------------------------------------
  ■ games（Apple 以外で作ったゲーム）
    { title: "タイトル", platform: "Web" / "unityroom" / "Steam" / "itch.io" など,
      url: "https://..."（サイト内のゲームは "/game/<フォルダ>/"）, desc: "ひとこと紹介", img: "/game/img/xxx.png"（省略可）, year: 2026,
      pick: true（イチオシ。ゲームブースの先頭とホームに大きく出る・省略可） }

  ■ posts（つぶやき）新しい順でも古い順でもOK（自動で新しい順に並びます）
    { date: "2026-11-15", kind: "digital" | "boardgame" | "madamis" | "escape" | "event" | "other",
      title: "遊んだもの・行ったところ（省略可）", text: "本文", tags: ["タグ"], url: "関連リンク（省略可）",
      map: "会場の名前など（省略可）" }   // 省略すると本文の都道府県名を見つけて「📍 東京都」のように出す。false で出さない
    kind の意味：digital＝デジタルゲーム／boardgame＝ボドゲ／madamis＝マダミス／escape＝脱出ゲーム／event＝イベント
*/
window.GAME = {
  "unityroomUrl": "https://unityroom.com/users/qtnhm79e0xd5plfw28c4",
  "games": [
    {
      "title": "BAR オ・カルト（BAR O'CULT）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/bar-o-cult/",
      "img": "/game/img/bar-o-cult.webp",
      "desc": "終電をのがした夜、路地の奥の紫の看板。カウンターの奥の鉄の扉は、地下へ、地下へと続いている。毎晩地下二十四階から上がってくる注文票「いつもの」の謎を追って、階ごとに姿を変える地下の住人たちと話し、ミニゲームで頼まれごとを解きながら降りていく。おばけもゲームオーバーもない、不気味な一人称ローポリ探索アドベンチャー。第1〜2章（地下十六階まで・約1時間半〜2時間）、ヒミツのことばで途中から再開できます。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "七不思議、ふたりきり（Seven Wonders, Just Us Two）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/seven-wonders-two/",
      "img": "/game/img/seven-wonders-two.webp",
      "desc": "夜の学校に閉じこめられた。下駄箱のそばで待っていたのは、黄色いレインコートでライトを持った女の子ナギ。十三階段、夜中のピアノ、走る人体模型、4時44分の鏡、呼び出しの放送、読書する銅像、のびる廊下。シリーズ初の相棒とふたりで七不思議を回る、王道「学校の怪談」の一人称ローポリ・ホラー（約10〜12分）。ナギは、いつも同じことを言う。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "貸切シネマで鬼ごっこ（Tag in the Empty Cinema）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/empty-cinema-tag/",
      "img": "/game/img/empty-cinema-tag.webp",
      "desc": "目が覚めると、誰もいない10階建ての映画館の客席。上映だけが続くなか、赤い制服のもぎりさんと鬼ごっこ。どの映画を観るかで座ったときのストレスが上がったり下がったり、満タンになると画面に「終」。4つのスクリーンでは本物のパブリックドメイン無声映画（メリエス、ムルナウなど）が流れます。ポップコーン、ヒューズ、映写室の鍵、フィルム缶を見つけて、1階の非常口へ抜け出す一人称のローポリ・ホラー（約10分）。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "深淵資源（Abyssal Riches）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/abyssal-riches/",
      "img": "/game/img/abyssal-riches.webp",
      "desc": "小さな潜水艇「ほおずき号」で、日本海溝の水深6,100メートルに眠る江戸の宝船へ。窓の目の前を横切る深海生物を図鑑に残し、眠る巨大生物の谷は起こさないようにしのび足。艇内を歩いて色ガラスやバルブで謎を解き、最後は魚雷でからくり海龍を振り切って浮上する一人称のローポリ深海探検（約10分）。生き物は撃ちません。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "天空バスタブ（Bathtub Plunge）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/bathtub-plunge/",
      "img": "/game/img/bathtub-plunge.webp",
      "desc": "丘の上の家でのんびりお風呂、のはずが、栓を抜いたらバスタブごと地中海まで滑り落ちる。白い村の洗濯物、手すりのない水道橋、雲の中をまっさかさま。頭の高さに来たらお湯に潜ってくぐる、高いところの怖さの一人称ローポリ・スライダー（約10分）。途中のプールで景色をながめて絵はがきスタンプも。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "心霊ドローン（Haunt Drone）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/haunt-drone/",
      "img": "/game/img/haunt-drone.webp",
      "desc": "地図から消えた村へ、トンネルの向こうからドローンを飛ばす。火の見櫓の上、井戸の底、蔵の通気口。人の体では入れない場所で、肉眼では見えないものを撮って、車まで逃げ帰る一人称のローポリ・ホラー（約10分）。落ちたら懐中電灯で拾いに行く。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "ゴーストトロッコ（Ghost Trolley）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/ghost-trolley/",
      "img": "/game/img/ghost-trolley.webp",
      "desc": "失踪した探検家の屋敷に敷かれたレールを、トロッコで終点まで。レバーと分岐を自分で操り、ときにゆっくり謎を解き、ときに全速で坑道を駆けぬける、一人称のローポリ・ホラーライド（約6〜10分）。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "月の学校（Moon School）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/moon-school/",
      "img": "/game/img/moon-school.webp",
      "desc": "目を覚ますと、月の上の学校。満月と新月を切り替えて校舎を変え、顔のない先生の懐中電灯から逃げきる一人称のローポリ脱出ホラー（約10分）。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "夜の理科室（After-School Lab）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/after-school-lab/",
      "img": "/game/img/after-school-lab.webp",
      "desc": "夜の理科室に閉じ込められた。炎色反応・回路・てんびん、理科の知識で鍵をあける短いローポリ脱出ホラー（約10〜15分）。この場ですぐ遊べます。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "umbrella lovers",
      "platform": "unityroom",
      "year": 2025,
      "pick": true,
      "url": "https://unityroom.com/games/umbrella_lovers",
      "img": "/assets/ext/unityroom/590b0dffe3826139.webp",
      "desc": "雨の日のドキドキ！ 二人で傘を回して、空から降ってくる障害物をよけまくる横スクロール回避アクション。10000点でクリア、20000点で特別ムービー。",
      "tags": [
        "unity1week",
        "イチオシ"
      ]
    },
    {
      "title": "ドアのゲーム",
      "platform": "unityroom",
      "year": 2024,
      "url": "https://unityroom.com/games/dokodemo",
      "img": "/assets/ext/unityroom/2ccc8bd1fccafe02.webp",
      "desc": "ドアノブまで、ボールをころがしてみるゲーム。"
    },
    {
      "title": "2Dのシンプルなシューティングゲーム",
      "platform": "unityroom",
      "year": 2024,
      "url": "https://unityroom.com/games/shooting2dgame",
      "img": "/assets/ext/unityroom/d4d5b3a04133bd55.webp",
      "desc": "シンプルな2Dシューティング。"
    },
    {
      "title": "ballune paddle",
      "platform": "unityroom",
      "year": 2024,
      "url": "https://unityroom.com/games/ballunepaddle",
      "img": "/assets/ext/unityroom/aab6f3c9a65f2cc0.webp",
      "desc": "飛んでくるボールをバーでキャッチ。だんだんバーが小さくなるので気をつけて。"
    },
    {
      "title": "しぶやのかいだん（ふぁーすと）",
      "platform": "unityroom",
      "year": 2024,
      "url": "https://unityroom.com/games/shibuyastairs",
      "img": "/assets/ext/unityroom/16688335cda5dc94.webp",
      "desc": "しぶやのかいだん。"
    },
    {
      "title": "くりっくするだけ",
      "platform": "unityroom",
      "year": 2024,
      "url": "https://unityroom.com/games/youtubeclicker",
      "img": "/assets/ext/unityroom/fa87049497f2ecb5.webp",
      "desc": "クリックして登録者数をふやせます。"
    }
  ],
  "posts": []
};
