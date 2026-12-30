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
      "title": "座布団ジャンプ（ZABUTON JUMP）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/zabuton-jump/",
      "img": "/game/img/zabuton-jump.webp",
      "desc": "左右からすべってくる座布団に、落語家がジャンプで乗って積み上げるワンタップゲーム（1回 約1分）。"
    },
    {
      "title": "関ヶ原 ― 生きて還れ（Sekigahara: Come Home Alive）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/sekigahara/",
      "img": "/game/img/sekigahara.webp",
      "desc": "負けると決まった関ヶ原で、西軍・島津隊の一武士として生き延びる（第一幕・約6分）。"
    },
    {
      "title": "ラーメンマナー（RAMEN MANNERS）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/ramen-manners/",
      "img": "/game/img/ramen-manners.webp",
      "desc": "群馬の国道沿いのラーメン屋で、店の掟を守って一杯を食べきるホラー（約10〜12分）。",
      "tags": [
        "NIGHT DIORAMA"
      ]
    },
    {
      "title": "BAR オ・カルト（BAR O'CULT）",
      "platform": "Web",
      "year": 2026,
      "url": "/game/bar-o-cult/",
      "img": "/game/img/bar-o-cult.webp",
      "desc": "バーの奥の扉から、地下二十四階まで降りていく探索アドベンチャー（全3章・約3時間）。",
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
      "desc": "女の子ナギとふたりで、夜の学校の七不思議を回るホラー（約10〜12分）。",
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
      "desc": "だれもいない映画館で、もぎりさんから逃げながら出口を探す鬼ごっこホラー（約10分）。",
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
      "desc": "小さな潜水艇で深海に潜り、沈んだ宝船をめざす深海探検（約10分）。",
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
      "desc": "バスタブに乗ったまま、丘の上から海まで滑り落ちるスライダー（約10分）。",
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
      "desc": "ドローンを飛ばして、地図から消えた村の心霊写真を撮るホラー（約10分）。",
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
      "desc": "トロッコに乗って、屋敷のレールを終点まで進むホラーライド（約6〜10分）。",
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
      "desc": "月の上の学校から、顔のない先生に見つからずに逃げ出す脱出ホラー（約10分）。",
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
      "desc": "夜の理科室に閉じ込められた。理科の知識で鍵をあけて脱出するホラー（約10〜15分）。",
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
