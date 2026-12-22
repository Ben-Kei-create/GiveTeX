// Japanese and English. Lines are short on purpose: the telop at the bottom carries the voices,
// and the hints stay to a few words.
export const UI = {
  ja: {
    title: 'ラーメンマナー', titleEn: 'RAMEN MANNERS', shop: 'らーめん いただき',
    tagline: '残したら、帰れない。', playtime: '約10〜12分 ・ 群馬の国道沿い、深夜2時',
    start: 'のれんをくぐる', ura: '裏メニュー', uraLocked: '裏メニュー（三杯完食で）', langBtn: 'English',
    ctrlPC: 'WASDで歩く ・ マウスで見る ・ クリックで使う（長押しもある） ・ R でお店の掟', ctrlTouch: 'なぞって見る ・ 左下「歩く」を押している間すすむ ・ 右下のボタンで使う',
    rules: '掟', close: 'とじる', clickToPlay: 'ドラッグで見回す ・ ダブルクリックでマウス固定', settings: '設定', sens: '視点の速さ', sound: '音', on: 'あり', off: 'なし', quality: '画質', qHigh: 'きれい', qLow: 'かるい',
    noWebgl: 'このブラウザでは3D（WebGL2）が使えません。', noWebglFix: 'Chrome なら「設定 › システム › グラフィック アクセラレーションが使用可能な場合は使用する」をオンにして、ブラウザを再起動してください。ほかのブラウザでも「ハードウェア アクセラレーション」の設定をオンにすると直ることがあります。',
    use: '使う', walk: '歩く', hold: '長押し', bowl: (n) => ['一杯目', '二杯目', '三杯目'][n - 1], banned: '出禁！', retry: 'その手順から、やりなおし',
    tutLook: ['マウスで見回す・WASDで歩く', '画面をなぞって向きを変え、左下「歩く」で進む'], tutUse: ['見ているものをクリック', '右下のボタンで使う'],
    soggy: '麺', water: '水', soup: 'スープ', wipe: 'ふく',
    certTitle: '完食証明書', time: 'かかった時間', bans: '出禁', seen: '初めて守れた新しい掟', again: 'もう一杯', save: '画像で保存', uraOpen: '裏メニューが開いた',
    endLine: ['ごちそうさまでした。', 'からっ風が、やんでいた。'], uraEnd: ['いらっしゃい。…じゃないな。', 'おかえり。'],
    support: '気に入ったら、投げ銭で応援してもらえるとうれしいです。',
  },
  en: {
    title: 'RAMEN MANNERS', titleEn: 'ラーメンマナー', shop: 'Ramen ITADAKI',
    tagline: 'Leave a drop, and you never leave.', playtime: 'About 10–12 min · A roadside shop in Gunma, 2 a.m.',
    start: 'Step through the noren', ura: 'Secret menu', uraLocked: 'Secret menu (clear three bowls)', langBtn: '日本語',
    ctrlPC: 'WASD to walk · Mouse to look · Click to use (some need holding) · R for the house rules', ctrlTouch: 'Drag to look · hold Walk (bottom left) to move · the button to use',
    rules: 'Rules', close: 'Close', clickToPlay: 'Drag to look · double-click to lock the mouse', settings: 'Settings', sens: 'Look speed', sound: 'Sound', on: 'On', off: 'Off', quality: 'Quality', qHigh: 'High', qLow: 'Light',
    noWebgl: 'This browser cannot show 3D (WebGL2).', noWebglFix: 'In Chrome, turn on Settings › System › "Use graphics acceleration when available", then restart the browser. In other browsers, turning on "hardware acceleration" often fixes it.',
    use: 'Use', walk: 'Walk', hold: 'Hold', bowl: (n) => ['Bowl one', 'Bowl two', 'Bowl three'][n - 1], banned: 'BANNED!', retry: 'Back to the start of that step',
    tutLook: ['Mouse to look · WASD to walk', 'Drag to turn, hold Walk (bottom left) to move'], tutUse: ['Click what you look at', 'Tap the button to use'],
    soggy: 'Noodles', water: 'Water', soup: 'Soup', wipe: 'Wipe',
    certTitle: 'Clean Bowl Certificate', time: 'Time', bans: 'Banned', seen: 'New rules kept first try', again: 'One more bowl', save: 'Save as image', uraOpen: 'The secret menu is open',
    endLine: ['Gochisousama deshita.', 'The dry wind had stopped.'], uraEnd: ['Welcome… no.', 'Welcome back.'],
    support: 'If you liked it, a small tip helps a lot.',
  },
};

// speakers: colour of the name tag on the telop
export const WHO = {
  taisho: { ja: '大将', en: 'Master', col: '#ff9a2a' },
  okami: { ja: '女将', en: 'Okami', col: '#ff6aa8' },
  joren: { ja: '常連', en: 'Regular', col: '#9aa4b0' },
  you: { ja: 'あなた', en: 'You', col: '#4ab0ff' },
  tv: { ja: 'テレビ', en: 'TV', col: '#7ad07a' },
  ura: { ja: '裏の店主', en: 'The cook below', col: '#d8403a' },
};

// the telop lines
export const L = {
  secret1: ['……看板の下まで来たのは、あんたで三人目だ。', '...You\'re the third one to find the steps under the sign.'],
  secret2: ['表の掟は、ここにはない。好きに食え。', 'The rules upstairs don\'t count down here. Eat how you like.'],
  secret3: ['（黒い。甘い。どこかで食べた気がする。）', '(Black. Sweet. You feel you\'ve had it before.)'],
  secret4: ['表で言うなよ。', 'Don\'t tell them upstairs.'],
  secretUra: ['裏メニューが開いた。', 'The secret menu is open.'],
  secretOut: ['（気づくと、看板の前に立っていた。）', '(You are standing in front of the sign again.)'],
  intro1: ['群馬県。国道沿い。深夜2時。', 'Gunma. A national road. 2 a.m.'],
  intro2: ['ここは、マナーにうるさい店らしい。', 'They say this shop is strict about manners.'],
  bowl2: ['…なにか、ちがう。', '…Something is different.'],
  bowl3: ['また、ここにいる。', 'Here again.'],
  rulesAdded: ['掟が、増えている。', 'There are more rules now.'],
  stopped: ['よし。', 'Good.'],
  lightsOff: ['（ライトを消した）', '(Lights off)'],
  nameWritten: ['「あなた」と書いた。', 'You wrote "you".'],
  namesFull: ['ボードが「あなた」で埋まっている。', 'The board is full of "you".'],
  next: ['次のかた、どうぞ。', 'Next, please.'],
  noteBack: ['（お札が戻ってきた。向きがちがう）', '(The note came back. Wrong way round)'],
  noteIn: ['（ウィーン）', '(Whirr)'],
  takeChange: ['（おつり 100円）', '(100 yen change)'],
  dontPress: ['……', '……'],
  printed: ['（勝手に食券が出てきた）', '(A ticket came out by itself)'],
  seatCall: ['…こちらへ。', '…This way.'],
  seatCall3: ['お席は、こちら。', 'Your seat is here.'],
  hook: ['荷物はフックに。', 'Bags on the hook.'],
  prefsQ1: ['麺のかたさは？', 'Noodles, how firm?'],
  prefsQ2: ['味のこさは？', 'Broth, how strong?'],
  prefsQ3: ['あぶらの量は？', 'How much fat?'],
  prefsW1: ['あなたの、かたさは？', 'And how firm are you?'],
  prefsW2: ['あなたは？', 'And you are?'],
  hai: ['はい。', 'Right.'],
  napkin: ['（となりの常連が、ナプキンをよこした）', '(The regular next to you slides a napkin over)'],
  pour: ['水はセルフ。', 'Water is self-service.'],
  wait: ['（待つ）', '(Wait)'],
  heiomachi: ['へい、お待ち。', 'Here you go.'],
  takeDown: ['（丼を台から下ろす）', '(Take the bowl down)'],
  photo: ['（パシャ）', '(Click)'],
  sip: ['……うまい。', '…Good.'],
  garlic: ['（にんにく、一さじ）', '(One spoon of garlic)'],
  bell: ['チリン', '*ding*'],
  bellAgain: ['チリン', '*ding*'],
  endless: ['…終わらない。', '…It doesn\'t end.'],
  cut: ['切れ。', 'Bite it off.'],
  chopsticks: ['箸は？', 'Your chopsticks?'],
  lastDrop: ['（最後の一滴）', '(The last drop)'],
  inBowl: ['…ここは、どんぶりの中だ。', '…We are inside the bowl.'],
  bowlUp: ['（丼を台の上へ）', '(Bowl up on the shelf)'],
  wiped: ['（台をふいた）', '(Wiped)'],
  oi: ['おい。', 'Hey.'],
  oi2: ['忘れ物だよ。', 'You forgot something.'],
  oi3: ['おかえり。', 'Welcome back.'],
  arigato: ['まいど。', 'Thanks.'],
  chuu: ['…常連さんに、なったね。', '…You\'re a regular now.'],
  nextGuest: ['次のお客さん、どうぞ。', 'Next customer, please.'],
};

// choices
export const C = {
  name: [['ひらがな「あなた」', 'カタカナ「アナタ」', 'ローマ字「ANATA」'], ['Hiragana あなた', 'Katakana アナタ', 'Romaji ANATA']],
  q1: [['かため', 'ふつう', 'やわらかめ'], ['Firm', 'Regular', 'Soft']],
  q2: [['こいめ', 'ふつう', 'うすめ'], ['Strong', 'Regular', 'Light']],
  q3: [['おおめ', 'ふつう', 'すくなめ'], ['Lots', 'Regular', 'Little']],
  w2: [['客', '常連', 'あなた'], ['A customer', 'A regular', 'You']],
  hashi: [['丼の上にそろえて置く', '丼に立てる', 'となりの人に渡す'], ['Lay them across the bowl', 'Stand them in the bowl', 'Pass them to your neighbour']],
  gochi1: [['ごちそうさま', 'うまかったです', 'お会計で'], ['Gochisousama', 'That was great', 'The bill, please']],
  gochi2: [['ごちそうさま', 'ごちそうさま、ごちそうさま', 'ごちそうさまでした'], ['Gochisousama', 'Gochisousama, gochisousama', 'Gochisousama deshita']],
  gochiU: [['ごちそうさま', 'うまかったです', '（だまって立つ）'], ['Gochisousama', 'That was great', '(Stand up without a word)']],
};

// targets' names near the crosshair
export const TG = {
  brake: ['ブレーキ', 'Brake'], lever: ['ライト', 'Lights'], handle: ['ドア', 'Door'], board: ['名前を書く', 'Write your name'],
  foot: ['足あとの上に並ぶ', 'Line up on the footprints'], doorfront: ['入口の前に立つ', 'Stand at the door'], lotmid: ['駐車場で待つ', 'Wait in the lot'],
  door: ['入る', 'Go in'], wallet: ['財布', 'Wallet'], note: ['お札の向きを変える', 'Turn the note'], slot: ['お札を入れる', 'Insert the note'],
  coin: ['おつり', 'Change'], ticket: ['食券', 'Ticket'], seat: ['座る', 'Sit'], hook: ['フックに掛ける', 'Hang it on the hook'],
  shelf: ['台の上に置く', 'Put it on the shelf'], pitcher: ['水差し', 'Pitcher'], cup: ['注ぐ（長押し）', 'Pour (hold)'],
  bowlDown: ['丼を下ろす', 'Take the bowl down'], phone: ['写真', 'Photo'], renge: ['スープ', 'Soup'], garlic: ['にんにく', 'Garlic'],
  noodles: ['すする（長押し）', 'Slurp (hold)'], drink: ['飲む（長押し）', 'Drink (hold)'], bowlUp: ['丼を台の上へ', 'Bowl up on the shelf'],
  go: ['ここへ行く', 'Go here'], machineGo: ['券売機へ', 'To the ticket machine'], doorOut: ['店を出る', 'Leave'], bow: ['会釈する', 'Bow'],
  cloth: ['ふく（長押しで左右に）', 'Wipe (hold, look left and right)'], okami: ['ごちそうさま', 'Gochisousama'],
  hatch: ['下りる', 'Go down'], sip: ['すする', 'Slurp'],
};

// hints (top left), by step
export const HINT = {
  secret: ['看板の下', 'Under the sign'],
  park: ['白線の中で止める', 'Stop inside the lines'],
  lights: ['ライトを消して、降りる', 'Lights off, then get out'],
  board: ['名前を書いて、並ぶ', 'Write your name, line up'],
  line: ['呼ばれるまで待つ', 'Wait until called'],
  machine: ['千円札で食券を買う', 'Buy a ticket with a 1000-yen note'],
  machine3: ['……', '……'],
  seat: ['席は女将が決める', 'The okami picks your seat'],
  prefs: ['食券を台に。好みを答える', 'Ticket on the shelf. Answer quickly'],
  wait: ['水を注いで、待つ', 'Pour water, then wait'],
  serve: ['まずスープ', 'Soup first'],
  eat: ['常連と同じ拍子ですする', 'Slurp in time with the regulars'],
  finish: ['最後の一滴まで', 'To the last drop'],
  leave: ['ごちそうさま', 'Gochisousama'],
};

// why you were banned (small line under 出禁)
export const BAN = {
  line: ['白線からはみ出した', 'Outside the lines'], block: ['車止めにぶつけた', 'Hit the car stop'], lights: ['ライトがつけっぱなし', 'Lights left on'],
  nameStyle: ['名前はひらがなで', 'Names in hiragana'], nameKata: ['名前はカタカナで', 'Names in katakana'],
  blockDoor: ['入口をふさいだ', 'Blocked the door'], notLine: ['列はそこじゃない', 'That\'s not the line'], early: ['呼ばれる前に入った', 'Went in before being called'],
  button: ['押すボタンがちがう', 'Wrong button'], beer: ['車で来たよね？', 'You came by car, right?'], change: ['おつりを忘れた', 'Forgot your change'], pressed: ['押すなと書いてある', 'It says don\'t press'],
  seatEarly: ['勝手に座った', 'Sat down on your own'], seatWrong: ['席は女将が決める', 'The okami picks your seat'], daruma: ['だるまと目が合った', 'You met the daruma\'s eyes'],
  slow: ['早く決めな', 'Decide faster'], prefs: ['好みがちがう', 'Wrong preference'], who: ['あなたは、だれ？', 'Who are you?'],
  spill: ['水をこぼした', 'Spilled the water'], peek: ['厨房をのぞいた', 'Peeked into the kitchen'],
  photoBan: ['写真は撮るな', 'No photos'], photoMust: ['写真を撮れ', 'Take a photo'], soupFirst: ['まずスープ', 'Soup first'], garlic2: ['にんにくは一さじまで', 'One spoon of garlic'],
  garlicMust: ['にんにくを入れなかった', 'No garlic'], garlicNo: ['にんにくは入れるな', 'No garlic allowed'],
  beat: ['拍子がずれた', 'Out of time'], bell: ['鈴が鳴ったのに', 'The bell rang'], soggy: ['麺が伸びた', 'The noodles went soggy'],
  hashiUp: ['箸を立てた', 'Chopsticks standing up'], hashiPass: ['箸渡しはダメ', 'Never pass food chopstick to chopstick'],
  darumaPass: ['だるまの前を通った', 'Walked past the daruma'], noBow: ['常連に会釈しなかった', 'Didn\'t bow to the regulars'], halfCup: ['水は半分まで', 'Half a cup of water'], lineLeft: ['列を離れた', 'Left the line'],
  soupLeft: ['スープが残っている', 'Soup left in the bowl'], noWipe: ['台をふけ', 'Wipe the counter'], gochi: ['ちゃんと言え', 'Say it properly'], turned: ['振り返った', 'You looked back'],
};

// the house rules. Each bowl keeps every rule from the bowls before and adds stricter ones (marked new).
// base: one line per step (1..10); add[b]: the lines added in bowl b+1, by step number
const RULE_BASE = {
  normal: {
    ja: ['車は白線の中に。ライトは消せ。', '名前を書き、壁ぞいに並べ。呼ばれるまで入るな。', '食券は千円札で。初めての客は左上。おつりを忘れるな。', '席は女将が決める。', '好みは一度きり。', '水はセルフ。こぼすな。', 'まずスープ。にんにくは一さじまで。', '常連と同じ拍子ですすれ。', 'スープは最後の一滴まで。丼は台の上へ。台をふけ。', 'ごちそうさま。振り返るな。'],
    en: ['Park inside the lines. Lights off.', 'Write your name, line up along the wall. Wait until called.', 'Pay with a 1000-yen note. First-timers press top-left. Take your change.', 'The okami picks your seat.', 'You state your preferences once.', 'Water is self-service. Don\'t spill.', 'Soup first. One spoon of garlic at most.', 'Slurp in time with the regulars.', 'To the last drop. Bowl up on the shelf. Wipe the counter.', 'Say gochisousama. Don\'t look back.'],
  },
  ura: {
    ja: ['車は白線の中に。ライトは消せ。', '名前を書き、壁ぞいに並べ。呼ばれるまで入るな。', '食券は千円札で。裏の客は右下。おつりを忘れるな。', '席は女将が決める。', '好みは「かため・こいめ・おおめ」。', '水はセルフ。こぼすな。', '写真を撮れ。まずスープ。にんにくは一さじまで。', '常連と同じ拍子ですすれ。', 'スープは最後の一滴まで。丼は台の上へ。台をふけ。', 'ごちそうさまは言うな。だまって立て。振り返るな。'],
    en: ['Park inside the lines. Lights off.', 'Write your name, line up along the wall. Wait until called.', 'Pay with a 1000-yen note. Secret-menu customers press bottom-right. Take your change.', 'The okami picks your seat.', 'Preferences: firm, strong, lots.', 'Water is self-service. Don\'t spill.', 'Take a photo. Soup first. One spoon of garlic at most.', 'Slurp in time with the regulars.', 'To the last drop. Bowl up on the shelf. Wipe the counter.', 'Don\'t say gochisousama. Stand up in silence. Don\'t look back.'],
  },
};
const RULE_ADD = {
  normal: [
    {},
    {
      2: ['名前はひらがなで。', 'Your name in hiragana.'],
      3: ['二杯目からは、左上のとなり。', 'From the second bowl, the one right of top-left.'],
      4: ['だるまの前を通るな。だるまと目を合わせるな。', 'Don\'t walk past the daruma. Don\'t meet their eyes.'],
      5: ['二杯目からは、ぜんぶ「ふつう」。', 'From the second bowl, everything "regular".'],
      6: ['厨房をのぞくな。', 'Don\'t peek into the kitchen.'],
      7: ['写真は撮るな。にんにくは必ず一さじ。', 'No photos. Exactly one spoon of garlic.'],
      8: ['鈴が鳴ったら止まれ。', 'When the bell rings, freeze.'],
      10: ['ごちそうさまは二回。', 'Say gochisousama twice.'],
    },
    {
      3: ['三杯目は、押すな。', 'Third bowl: don\'t press.'],
      4: ['座る前に、常連に会釈しろ。', 'Before you sit, bow to the regulars.'],
      5: ['最後に答えろ。あなたは、客。', 'Last, answer: you are a customer.'],
      6: ['水は半分まで。', 'Water: half a cup.'],
      8: ['鈴は、何度でも鳴る。', 'The bell rings again and again.'],
    },
  ],
  ura: [
    {},
    {
      2: ['名前はカタカナで。', 'Your name in katakana.'],
      3: ['裏の二杯目は、右下のとなり。', 'Secret second bowl: the one left of bottom-right.'],
      4: ['だるまの前を通るな。だるまと目を合わせるな。', 'Don\'t walk past the daruma. Don\'t meet their eyes.'],
      6: ['厨房をのぞくな。', 'Don\'t peek into the kitchen.'],
      7: ['二杯目は、写真は撮るな。にんにくは入れるな。', 'Second bowl: no photos. No garlic.'],
      8: ['鈴が鳴ったら止まれ。', 'When the bell rings, freeze.'],
    },
    {
      3: ['三杯目は、押すな。', 'Third bowl: don\'t press.'],
      4: ['座る前に、常連に会釈しろ。', 'Before you sit, bow to the regulars.'],
      5: ['最後に答えろ。あなたは、常連。', 'Last, answer: you are a regular.'],
      6: ['水は半分まで。', 'Water: half a cup.'],
      8: ['鈴は、何度でも鳴る。', 'The bell rings again and again.'],
    },
  ],
};
const NUM_JA = ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十'];
export function rulesOf(mode, bowl) {
  const base = RULE_BASE[mode], adds = RULE_ADD[mode];
  const out = { ja: [], en: [], parts: { ja: [], en: [] }, changed: Object.keys(adds[bowl - 1]).map(Number) };
  for (let k = 1; k <= 10; k++) {
    const pj = [{ t: `${NUM_JA[k - 1]}、${base.ja[k - 1]}`, b: 1 }], pe = [{ t: `${k}. ${base.en[k - 1]}`, b: 1 }];
    for (let b = 1; b < bowl; b++) { const a = adds[b][k]; if (a) { pj.push({ t: a[0], b: b + 1 }); pe.push({ t: ' ' + a[1], b: b + 1 }); } }
    out.parts.ja.push(pj); out.parts.en.push(pe);
    out.ja.push(pj.map((x) => x.t).join('')); out.en.push(pe.map((x) => x.t).join(''));
  }
  return out;
}
export const RULES = { normal: [1, 2, 3].map((b) => rulesOf('normal', b)), ura: [1, 2, 3].map((b) => rulesOf('ura', b)) };

// what each bowl expects (the game's logic reads these). Later bowls keep the earlier rules and add stricter ones.
export const PARAMS = {
  normal: [
    { shift: false, name: null, button: 0, prefs: null, daruma: false, passDaruma: false, peek: false, photo: 'free', garlicMax: 1, garlicMust: false, pourMax: 1.0, beat: [1.1, 0.9], bells: 0, soggy: 80, endless: false, gochi: 'gochi1', gochiAns: 0, seat: 5, psy: 0.05 },
    { shift: true, name: 0, button: 1, prefs: [1, 1, 1], daruma: true, passDaruma: true, peek: true, photo: 'ban', garlicMax: 1, garlicMust: true, pourMax: 1.0, beat: [0.8, 0.6], bells: 2, soggy: 66, endless: true, gochi: 'gochi2', gochiAns: 1, seat: 6, psy: 0.35 },
    { three: true, button: -1, prefs: [1, 1, 1], who: 0, bow: true, daruma: true, passDaruma: true, peek: true, photo: 'ban', garlicMax: 1, garlicMust: true, pourMax: 0.55, beat: [0.75, 0.55], bells: 4, soggy: 60, endless: false, gochi: 'gochi2', gochiAns: 1, seat: 3, psy: 0.8 },
  ],
  ura: [
    { shift: false, name: null, button: 11, prefs: [0, 0, 0], daruma: false, passDaruma: false, peek: false, photo: 'must', garlicMax: 1, garlicMust: false, pourMax: 1.0, beat: [1.0, 0.8], bells: 0, soggy: 76, endless: false, gochi: 'gochiU', gochiAns: 2, seat: 5, psy: 0.2 },
    { shift: true, name: 1, button: 10, prefs: [0, 0, 0], daruma: true, passDaruma: true, peek: true, photo: 'ban', garlicMax: 0, garlicMust: false, pourMax: 1.0, beat: [0.65, 0.5], bells: 3, soggy: 62, endless: true, gochi: 'gochiU', gochiAns: 2, seat: 6, psy: 0.5 },
    { three: true, button: -1, prefs: [0, 0, 0], who: 1, bow: true, daruma: true, passDaruma: true, peek: true, photo: 'ban', garlicMax: 0, garlicMust: false, pourMax: 0.55, beat: [0.65, 0.5], bells: 5, soggy: 56, endless: false, gochi: 'gochiU', gochiAns: 2, seat: 3, psy: 0.9, uraEnd: true },
  ],
};

export const MACHINE = [
  { t: 'からっ風らーめん', p: '900' }, { t: 'からっ風 大盛', p: '1050' }, { t: 'ねぎらーめん', p: '1000' }, { t: '味玉らーめん', p: '1050' },
  { t: 'ライス', p: '150' }, { t: '味玉', p: '150' }, { t: 'ねぎ増し', p: '200' }, { t: 'ビール', p: '600', beer: true },
  { t: 'ウーロン茶', p: '200' }, { t: 'おみやげ', p: '1000' }, { t: '替え玉', p: '—' }, { t: '裏', p: '?', col: '#1a1a1a' },
];
export const MACHINE_EN = ['Karakkaze ramen', 'Large', 'Negi ramen', 'Egg ramen', 'Rice', 'Egg', 'More negi', 'Beer', 'Oolong tea', 'Take-home', 'Refill', '?'];
