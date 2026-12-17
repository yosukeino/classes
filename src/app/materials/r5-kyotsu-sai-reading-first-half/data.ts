export interface QuestionGuide {
  id: string;
  markNum: string;
  qLabel: string;
  answerNum: string;
  answerText: string;
  difficulty: "基本" | "標準" | "要注意ひっかけ";
  promptToStudent: string;
  evidenceQuote: string;
  paraphrase?: string;
  trapNote: string;
}

export interface PassageGroup {
  id: string;
  sectionKey: "q1" | "q2" | "q3";
  partLabel: string;
  title: string;
  genre: string;
  points: string;
  targetTime: string;
  overview: string;
  teachingPoint: string;
  questions: QuestionGuide[];
}

export const PASSAGE_GROUPS: PassageGroup[] = [
  {
    id: "q1a",
    sectionKey: "q1",
    partLabel: "第1問 A（配点4点｜解答番号 1〜2）",
    title: "Westville Castle 音声ガイド試用説明書",
    genre: "実用文・利用案内",
    points: "4点",
    targetTime: "目安 2〜3分",
    overview:
      "城のウォーキングツアーで新しい音声ガイドをテストする際の説明書。操作方法（1回タップで一時停止、2回タップ＋小声で部屋について質問）と、返却＋アンケート提出で売店割引クーポンがもらえる手順を読む。",
    teachingPoint:
      "設問を先に読み、How to use / Before you leave の見出しで即スキャニングさせる。単語そのままではなく「言い換え」で正解を拾うウォームアップ回。",
    questions: [
      {
        id: "m1",
        markNum: "1",
        qLabel: "問1",
        answerNum: "①",
        answerText: "interiors of the castle",
        difficulty: "基本",
        promptToStudent:
          "「本文で『何についての質問に答えられる』と書いてあった？ その1語を言い換えている選択肢はどれ？」",
        evidenceQuote:
          "The device is programmed to answer questions about the rooms.",
        paraphrase: "the rooms（城の各部屋） → interiors of the castle（城の内部）",
        trapNote:
          "④ prices at the souvenir shop は本文末尾の souvenir shop に釣られる視覚トラップ。質問対応の対象はあくまで rooms。",
      },
      {
        id: "m2",
        markNum: "2",
        qLabel: "問2",
        answerNum: "②",
        answerText: "give some feedback about the device",
        difficulty: "標準",
        promptToStudent:
          "「クーポンをもらう直前に『何を提出して』と書いてある？ ③の『左の出口』はなぜダメか、英語の語順で確認しよう！」",
        evidenceQuote:
          "Drop the device off at the collection desk to the left of the exit, then fill in a brief questionnaire, and hand it to the staff. In return, you will receive a discount coupon...",
        paraphrase:
          "fill in a brief questionnaire, and hand it to the staff → give some feedback about the device",
        trapNote:
          "③ leave through the exit on the left は超定番の位置すり替え！「出口の左側にある回収デスク」であり「左の出口から出る」ではない。④ test（試験）の提出も誤読トラップ。",
      },
    ],
  },
  {
    id: "q1b",
    sectionKey: "q1",
    partLabel: "第1問 B（配点6点｜解答番号 3〜5）",
    title: "Star International Short Film Festival 2023",
    genre: "イベントチラシ・料金表",
    points: "6点",
    targetTime: "目安 3〜4分",
    overview:
      "2月10日(金)〜12日(日)開催の短編映画祭チラシ。グランプリ候補4作品の上映日時・劇場と、パス料金表・特典（最終日夜のレセプション）から条件を照合する。",
    teachingPoint:
      "リード文の「監督トークは各作品の初回上映（first screening）のあと」という1文を見落とすと問2・問3を一気に落とす。条件文に線を引く癖をつけさせる。",
    questions: [
      {
        id: "m3",
        markNum: "3",
        qLabel: "問1",
        answerNum: "①",
        answerText: "Chase to the Tower",
        difficulty: "基本",
        promptToStudent:
          "「日曜（Sun.）に上映される2作品のうち、evening（夕方〜夜）なのはどっち？」",
        evidenceQuote:
          "Chase to the Tower: Fri. 5 p.m. and Sun. 7 p.m. （※ Gold Medal Girl は Sat. and Sun. 3 p.m.）",
        paraphrase: "Sunday evening → Sun. 7 p.m.",
        trapNote:
          "② Gold Medal Girl の Sun. 3 p.m. は afternoon なので×。曜日だけでなく時間帯（p.m.の数字）まで確認。",
      },
      {
        id: "m4",
        markNum: "4",
        qLabel: "問2",
        answerNum: "①",
        answerText: "An event to celebrate the festival will take place.",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「③の『Chase to the Towerの監督トーク』を選んだ人いる？ ちょっと待って！日曜7時は『何回目の上映』だっけ？」",
        evidenceQuote:
          "Festival Pass holders are invited to attend the special reception in the lobby of Cinema Paradise on February 12 (Sun.) at 8 p.m.",
        paraphrase:
          "special reception（祝賀レセプション） → An event to celebrate the festival",
        trapNote:
          "③が最大の罠！監督トークは following the first screening（初回上映後）のみ。Chase to the Tower の初回は金曜5時なので、日曜夜7時は2回目＝トークなし！",
      },
      {
        id: "m5",
        markNum: "5",
        qLabel: "問3",
        answerNum: "①",
        answerText: "Four talks by film directors will be held.",
        difficulty: "標準",
        promptToStudent:
          "「④『候補作すべてを同じ日に観られる』は本当に×？ 金・土・日それぞれ何本上映されるか数えて確かめよう！」",
        evidenceQuote:
          "Below are the four films that were nominated for the Grand Prize. Enjoy a special talk by the film's director following the first screening of each finalist film.",
        paraphrase: "four films × each first screening → Four talks",
        trapNote:
          "②パス購入は各劇場（Websiteはスケジュール確認のみ）。④は金3本・土3本・日2本なので、4本すべてを同日に観ることは不可能！",
      },
    ],
  },
  {
    id: "q2a",
    sectionKey: "q2",
    partLabel: "第2問 A（配点10点｜解答番号 6〜10）",
    title: "Paul の提案：スリム財布とキャッシュレスの友人アンケート",
    genre: "メッセージ＋箇条書きコメント",
    points: "10点",
    targetTime: "目安 5〜6分",
    overview:
      "留学生Paulが新聞部の次回テーマを提案。60gのスリム財布のリンクを友人8人に送って集めた賛否コメントと、そこからPaulが抱いた疑問（なぜ多くの生徒が今も現金を使うのか）を読む。",
    teachingPoint:
      "共通テスト第2問の王道「Fact vs Opinion」に加えて、『Paul本人の発言か、友人の発言か』という発話者トラップが問2に仕掛けられている。授業のハイライト！",
    questions: [
      {
        id: "m6",
        markNum: "6",
        qLabel: "問1",
        answerNum: "④",
        answerText: "What do you think about these wallets?",
        difficulty: "基本",
        promptToStudent:
          "「箇条書きの直前に、Paulが友達に何を聞いたか1文で書いてあるよ。探してみよう！」",
        evidenceQuote:
          "I shared the link with my friends and asked them what they thought.",
        paraphrase: "asked them what they thought → What do you think about these wallets?",
        trapNote:
          "友人のコメント内容（電子マネーやレシートの話）に引っ張られて②③を選ばない。直前の導入文がそのまま根拠。",
      },
      {
        id: "m7",
        markNum: "7",
        qLabel: "問2",
        answerNum: "①",
        answerText: "can hold half a dozen cards",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「④『80gより軽い』は60gだから『事実（Fact）』だよね！ なのに④が×なのはなぜ？ 設問の『by 〜』を読み直して！」",
        evidenceQuote:
          "Interesting! Up to 6 cards can fit in it, but for me that is a card-holder, not a wallet.",
        paraphrase: "Up to 6 cards → half a dozen cards（1ダース12の半分＝6）",
        trapNote:
          "④ is lighter than 80 g は『事実』だが言ったのは Paul 本人であり『one of Paul's friends』ではない！ ③ ideal for walkers は主観（Opinion）なので×。2段階フィルタの傑作問題。",
      },
      {
        id: "m8",
        markNum: "8",
        qLabel: "問3",
        answerNum: "②",
        answerText: "prefers the capacity of a regular wallet",
        difficulty: "標準",
        promptToStudent:
          "「スリム財布に否定的な友人のコメント（5・6・7番目）に共通している不満は何だろう？」",
        evidenceQuote:
          "Up to 6 cards can fit in it, but for me that is a card-holder, not a wallet. / I like to keep things like receipts in my wallet. / What would I do with my coins?",
        paraphrase:
          "カード6枚しか入らない・小銭やレシートが入らない → prefers the capacity of a regular wallet",
        trapNote:
          "④「小銭入れと併用している」は『小銭どうするの？』という疑問を勝手に飛躍させた誤答。①の stylish も Paul の意見。",
      },
      {
        id: "m9",
        markNum: "9",
        qLabel: "問4",
        answerNum: "②",
        answerText: "receive benefits",
        difficulty: "基本",
        promptToStudent:
          "「箇条書き4番目の『collect points』を、少し抽象的な英語に言い換えるとどれになる？」",
        evidenceQuote:
          "Cashless payments make it easier to collect points.",
        paraphrase: "collect points（ポイントを貯める） → receive benefits（特典・利益を得る）",
        trapNote:
          "① carry safely は1番目の holds cards securely の話（電子マネーの利点ではない）。④ any shop は3番目で『近所の店では使えない』と否定されている。",
      },
      {
        id: "m10",
        markNum: "10",
        qLabel: "問5",
        answerNum: "②",
        answerText: "students' reasons for using cash",
        difficulty: "基本",
        promptToStudent:
          "「最終段落でPaulが『wonder（疑問に思った）』こと＝新聞で調べたいテーマはどこ？」",
        evidenceQuote:
          "This made me wonder why many students still use bills and coins, and I thought this might be a good topic for our newspaper.",
        paraphrase: "why many students still use bills and coins → students' reasons for using cash",
        trapNote:
          "bills and coins（お札と硬貨）＝ cash（現金）の定番パラフレーズ。最終段落の結論文を素直に取ればOK。",
      },
    ],
  },
  {
    id: "q2b",
    sectionKey: "q2",
    partLabel: "第2問 B（配点10点｜解答番号 11〜15）",
    title: "Summer in Britain（英国都市Punton滞在記 vs 田舎の友人談）",
    genre: "留学体験記事・比較",
    points: "10点",
    targetTime: "目安 5〜6分",
    overview:
      "Chiakiの2週間イギリス英語留学記。第1段落は実際に滞在した都市Puntonの体験、第2段落は「もし田舎に滞在していたら」という仮定法＋田舎に滞在した友人の話、第3段落は総括と次回の抱負。",
    teachingPoint:
      "第2段落冒頭の If I had stayed in the countryside（仮定法過去完了）に気づけるかが勝負！『Chiaki自身の体験』と『友人の体験（田舎）』を頭の中で完全に2列に分けて板書すると一発で解ける。",
    questions: [
      {
        id: "m11",
        markNum: "11",
        qLabel: "問1",
        answerNum: "①",
        answerText: "ate food from different countries",
        difficulty: "基本",
        promptToStudent:
          "「第1段落から、Chiakiが『実際にやったこと』を素直に探そう。②はなぜ×？」",
        evidenceQuote:
          "I ate a variety of food from around the world, too, as there were many people from different cultural backgrounds living there.",
        paraphrase: "a variety of food from around the world → food from different countries",
        trapNote:
          "② improved her English as she had hoped は did not practice speaking English with the locals as much as I had expected（期待ほど練習できなかった）と逆！",
      },
      {
        id: "m12",
        markNum: "12",
        qLabel: "問2",
        answerNum: "②",
        answerText: "get reduced prices",
        difficulty: "基本",
        promptToStudent:
          "「student ID（本文では student card）を見せたときに受けられたサービスは何だった？」",
        evidenceQuote:
          "It can get expensive, but I liked getting student discounts when I showed my student card.",
        paraphrase: "getting student discounts → get reduced prices",
        trapNote:
          "① local library や ④ public transport も同じ段落に登場するが、student card との直接の因果関係はない。",
      },
      {
        id: "m13",
        markNum: "13",
        qLabel: "問3",
        answerNum: "①",
        answerText: "it is easy to experience various cultures",
        difficulty: "標準",
        promptToStudent:
          "「④『珍しい地元イベントが多い』は本文に出てきたよね！ でもこれ、Punton の話だっけ？」",
        evidenceQuote:
          "there were many people from different cultural backgrounds living there. ... I came to have friends from many different countries. / I had a rich cultural experience",
        paraphrase:
          "different cultural backgrounds / rich cultural experience → easy to experience various cultures",
        trapNote:
          "④ unusual local events（stream-jumping等）は第2段落の『田舎』の話！ ③伝統的な英国料理は最終段落で『次回食べたい』と言っているので今回ではない。",
      },
      {
        id: "m14",
        markNum: "14",
        qLabel: "問4",
        answerNum: "②",
        answerText: "people buy food from farms",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「①『時刻表を持ち歩く』は本文にそのまま書いてあったのに×！ 主語が誰から誰にすり替わっている？」",
        evidenceQuote: "She said farmers sell their produce directly.",
        paraphrase:
          "farmers sell their produce directly（農家が農産物を直売） → people buy food from farms",
        trapNote:
          "①の主語すり替えが巧妙！本文は she（Chiakiの友人）had to keep a copy of the timetables であり、local people（地元の人）ではない。また produce（名詞＝農産物）の意味確認も必須！",
      },
      {
        id: "m15",
        markNum: "15",
        qLabel: "問5",
        answerNum: "④",
        answerText: "Some of her experiences were unexpected.",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「③『田舎が美しいと思った』はなぜダメ？ 第2段落の最初の1文の文法（仮定法）を思い出そう！」",
        evidenceQuote:
          "so I did not practice speaking English with the locals as much as I had expected. On the other hand, I came to have friends from many different countries.",
        paraphrase:
          "not ... as much as I had expected（期待通りにはいかなかった／予想外だった） → Some of her experiences were unexpected.",
        trapNote:
          "③は仮定法トラップ（Chiakiは田舎に行っていない＆beautifulは都市Puntonの描写）。①クラフトショーも友人の話。消去法でも④が盤石！",
      },
    ],
  },
  {
    id: "q3a",
    sectionKey: "q3",
    partLabel: "第3問 A（配点6点｜解答番号 16〜17）",
    title: "My First Fish（ゴースト鯉の紹介記事）",
    genre: "雑誌記事・図付き説明",
    points: "6点",
    targetTime: "目安 3〜4分",
    overview:
      "鯉クラブの留学生Tomが、13歳の誕生日のお金で買った「ゴースト鯉（黄金鯉×野生ミラーカープの交雑種）」の特徴・値段・名前の由来を紹介する記事。",
    teachingPoint:
      "問1は「not」を見落とさないことが全て！ mature＝adult、less likely to get sick＝tough の言い換えを3つ消去し、hybrid vs pure-bred の対比で仕留める。",
    questions: [
      {
        id: "m16",
        markNum: "16",
        qLabel: "問1",
        answerNum: "③",
        answerText: "pure-bred",
        difficulty: "標準",
        promptToStudent:
          "「設問の『not』に大きくマル！ ①adult ②cheap ④tough は本文のどの単語の言い換えか、それぞれ線で結んでみよう。」",
        evidenceQuote:
          "Ghosts are a hybrid type of fish. ... Ghosts are not considered as valuable as their famous 'pure-bred' Japanese cousins, so usually don't cost much.",
        paraphrase:
          "① adult ＝ mature ／ ② cheap ＝ don't cost much, affordable ／ ④ tough ＝ less likely to get sick, survive 40+ years",
        trapNote:
          "pure-bred（純血種）は本文に出てくるが、『有名な純血種の日本の親戚ほど高価ではない』と対比されている。ゴースト鯉はあくまで hybrid（交雑種）。",
      },
      {
        id: "m17",
        markNum: "17",
        qLabel: "問2",
        answerNum: "④",
        answerText: "they seem to mysteriously vanish in water",
        difficulty: "基本",
        promptToStudent:
          "「『ghost koi という名前が示すように〜』の1文を見つけて、fade in and out of sight のイメージを日本語にしてみよう！」",
        evidenceQuote:
          "As the name 'ghost koi' suggests, these fish can fade in and out of sight while swimming.",
        paraphrase:
          "fade in and out of sight while swimming（泳ぎながら視界からすっと消えたり現れたりする） → seem to mysteriously vanish in water",
        trapNote:
          "① frightening（怖い）は ghost という単語のイメージだけで飛びつく罠。②のヒレは flashy（派手・きらめく）であって shadowy（影のような）ではない。",
      },
    ],
  },
  {
    id: "q3b",
    sectionKey: "q3",
    partLabel: "第3問 B（配点9点｜解答番号 18〜23）",
    title: "Gaining Courage（スピーチ恐怖症の克服エッセイ）",
    genre: "体験エッセイ・時系列整理",
    points: "9点",
    targetTime: "目安 5〜6分",
    overview:
      "大学最終学期のプレゼンで賞を取ったRickが、かつてのスピーチ恐怖症を大好きな歌手のMV（大胆なイメチェンと自信）に感化されて克服した経緯を語る。",
    teachingPoint:
      "第1段落の1文目『賞を取った（received an award）』が時系列では一番最後（結論先出し）！ 共通テスト時系列並べ替えの鉄板構造をここで体得させる。",
    questions: [
      {
        id: "m18-21",
        markNum: "18〜21",
        qLabel: "問1（時系列並べ替え）",
        answerNum: "② → ④ → ① → ③",
        answerText:
          "[18]② 定期的な発表 → [19]④ 歌手に感化され挑戦決意 → [20]① 最終発表の開始時に緊張 → [21]③ 賞を受賞",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「③『賞をもらった』は本文の1行目に書いてあるよね。だから1番目 [18] でいいのかな？ 時間の流れを図にして確認しよう！」",
        evidenceQuote:
          "[②] monthly class presentations (Para 1) → [④] she displayed such confidence... I was inspired (Para 2) → [①] When I started my final presentation, naturally, I was nervous (Para 3) → [③] received an award for my final research presentation (Para 1 冒頭)",
        paraphrase:
          "monthly → on a regular basis ／ award → prize ／ inspired to change → motivated to take a risk",
        trapNote:
          "本文の登場順そのままに ③ を先頭に置くのが最大のミス！ 冒頭は「最終学期に受賞した（結果）」→ そこから過去にさかのぼる回想構造（フラッシュフォワード）。",
      },
      {
        id: "m22",
        markNum: "22",
        qLabel: "問2",
        answerNum: "④",
        answerText: "learnt from her dramatic changes",
        difficulty: "基本",
        promptToStudent:
          "「歌手の『何』にRickは感動して、自分も真似しようと思ったんだっけ？」",
        evidenceQuote:
          "She had switched from soft-rock to classical jazz, and her style of clothes had also changed. ... I would change my sound and my look, too.",
        paraphrase:
          "switched from soft-rock to classical jazz & style of clothes changed → her dramatic changes",
        trapNote:
          "①「内気な性格を受け入れた」ではなく、声と服装を変えて乗り越えた。②コンサート・③通学方法は本文に一切なし。",
      },
      {
        id: "m23",
        markNum: "23",
        qLabel: "問3",
        answerNum: "①",
        answerText: "began to deal with his anxiety",
        difficulty: "標準",
        promptToStudent:
          "「③『質問力を高めた』と④『歌の才能を見つけた』、それぞれ本文の単語を微妙にすり替えてるよ！どこがウソ？」",
        evidenceQuote:
          "Right then, I understood that we can either allow anxiety to control us or find new ways to overcome it.",
        paraphrase: "find new ways to overcome anxiety → began to deal with his anxiety",
        trapNote:
          "③ questioning skills（質問する力）は、本文 answer the follow-up questions（質問に答える）の能動・受動すり替え！ ④も uncover our own courage（勇気）を歌の才能にすり替えた罠。",
      },
    ],
  },
];

export const PARAPHRASE_PAIRS = [
  { num: "1", text: "the rooms", choice: "interiors of the castle" },
  { num: "2", text: "fill in a brief questionnaire", choice: "give some feedback" },
  { num: "4", text: "special reception", choice: "event to celebrate the festival" },
  { num: "7", text: "Up to 6 cards", choice: "half a dozen cards" },
  { num: "9", text: "collect points", choice: "receive benefits" },
  { num: "10", text: "why ... still use bills and coins", choice: "reasons for using cash" },
  { num: "12", text: "student discounts", choice: "reduced prices" },
  { num: "14", text: "farmers sell their produce directly", choice: "people buy food from farms" },
  { num: "17", text: "fade in and out of sight", choice: "seem to mysteriously vanish" },
  { num: "18", text: "monthly class presentations", choice: "presentations on a regular basis" },
];
