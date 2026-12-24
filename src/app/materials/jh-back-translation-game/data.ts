export type GradeKey = "j1" | "j2" | "j3";

export interface BackTranslationPrompt {
  id: string;
  num: number;
  grade: GradeKey;
  gradeLabel: string;
  isOriginal: boolean;
  english: string;
  japaneseRef: string;
  grammarFocus: string;
  driftPoints: string[];
  teacherTip: string;
}

export const BACK_TRANSLATION_PROMPTS: BackTranslationPrompt[] = [
  // ===== 中1レベル =====
  {
    id: "j1-01",
    num: 1,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: true,
    english: "The cat is sleeping under the big table.",
    japaneseRef: "そのネコは大きなテーブルの下で眠っています。",
    grammarFocus: "現在進行形・前置詞（under）・形容詞",
    driftPoints: [
      "under（下）が on（上）や near（近く）にズレやすい",
      "big が途中で脱落して「ただのテーブル」になる",
      "is sleeping（眠っている）が「眠る」「寝た」に変化しやすい",
    ],
    teacherTip:
      "1問目のウォームアップに最適！「猫がいつの間にかテーブルの上に乗っていないか？」で盛り上がります。",
  },
  {
    id: "j1-02",
    num: 2,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: true,
    english: "My brother plays soccer with his friends every Sunday.",
    japaneseRef: "私の兄（弟）は毎週日曜日に友だちとサッカーをします。",
    grammarFocus: "三単現 -s・複数形・頻度（現在形）",
    driftPoints: [
      "brother が「兄」か「弟」かで訳が分かれ、途中で入れ替わる",
      "his friends（複数）が「友だち1人（a friend）」になりやすい",
      "every Sunday（現在形）が「先週の日曜（過去形）」にズレやすい",
    ],
    teacherTip:
      "「日本語だと兄と弟を区別するけど、英語は brother 1語！」という日英の違いを実感させる絶好のネタです。",
  },
  {
    id: "j1-03",
    num: 3,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: true,
    english: "I have two red apples in my bag.",
    japaneseRef: "私はカバンの中に赤いリンゴを2つ持っています。",
    grammarFocus: "複数形・色の形容詞・場所の前置詞句",
    driftPoints: [
      "in my bag の修飾位置がズレて「カバンの中の2つのリンゴ」→ There are 構文に変化",
      "two や red のどちらか片方が抜け落ちやすい",
      "apples の複数形 -s の脱落チェックにも使える",
    ],
    teacherTip:
      "中1入門の「成功体験」向け。もし中1後半〜中2で簡単すぎる場合は、追加お題 #4・#5 に切り替えると一気にズレて盛り上がります。",
  },
  {
    id: "j1-04",
    num: 4,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: false,
    english: "There are three small brown dogs under the tall tree in the park.",
    japaneseRef: "公園の高い木の下に、小さくて茶色いイヌが3匹います。",
    grammarFocus: "There are・形容詞の連続・場所の2連続",
    driftPoints: [
      "three / small / brown / tall の4つの修飾語のうち1〜2個が必ず落ちる！",
      "under the tall tree と in the park の語順・位置関係が混乱しやすい",
      "There are が I see や They are に書き換わりやすい",
    ],
    teacherTip:
      "【追加提案】情報パーツが少し多いので、中1でもほぼ確実に面白いズレが起きます！「最後に犬は何匹・何色になった？」と発表させると爆笑必至。",
  },
  {
    id: "j1-05",
    num: 5,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: false,
    english: "My sister does not like carrots, so she always gives them to me.",
    japaneseRef: "私の姉（妹）はニンジンが好きではないので、いつも私にくれます。",
    grammarFocus: "三単現の否定・接続詞 so・代名詞 them",
    driftPoints: [
      "carrots が途中で「野菜」や「ニンジン1本（it）」に化けやすい",
      "gives them to me（私にくれる）が「私が姉にあげる」と主客逆転しがち",
      "so（だから）と because（なぜなら）の因果が入れ替わる",
    ],
    teacherTip:
      "【追加提案】代名詞 them を正確に戻せるかの勝負！誰が誰にニンジンを押し付けているのかで盛り上がります。",
  },
  {
    id: "j1-06",
    num: 6,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: false,
    english: "My father cooked curry for us in the kitchen last Saturday night.",
    japaneseRef: "私の父は先週の土曜の夜、台所で私たちにカレーを作ってくれました。",
    grammarFocus: "一般動詞の過去形（cooked）・for us・時の表現",
    driftPoints: [
      "last Saturday night（先週の土曜の夜）が「昨日」や「毎週土曜」にズレやすい",
      "cooked（作った）が ate（食べた）や bought（買った）に変わりやすい",
      "for us（私たちのために）が抜けて「父が1人でカレーを食べた」になる！",
    ],
    teacherTip:
      "【追加提案】中1後半の過去形＋日時表現の定番ミスが一気に出ます。「いつ・誰のために」が残っているかチェック！",
  },
  {
    id: "j1-07",
    num: 7,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: false,
    english: "Ken can play the piano very well, but he cannot swim fast.",
    japaneseRef: "ケンはとても上手にピアノを弾けますが、速く泳ぐことはできません。",
    grammarFocus: "助動詞 can / cannot・楽器の the・副詞（well / fast）",
    driftPoints: [
      "cannot swim fast（速く泳げない）が「まったく泳げない」に大げさ化しやすい！",
      "play the piano の the が英訳ターンで抜け落ちる（中1超定番ミス）",
      "very well と fast が入れ替わったり、but が and に変わったりする",
    ],
    teacherTip:
      "【追加提案】「泳げない」と「速く泳げない」は全然ちがう！＆楽器の the チェックにも使える万能お題です。",
  },
  {
    id: "j1-08",
    num: 8,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: false,
    english: "Does your grandmother usually drink green tea at seven every morning?",
    japaneseRef: "あなたのおばあさんは毎朝7時にたいてい緑茶を飲みますか？",
    grammarFocus: "三単現の疑問文（Does）・頻度副詞 usually・時刻",
    driftPoints: [
      "疑問文（？）だったのに、途中で普通の肯定文「おばあさんは毎朝飲む」に化けやすい！",
      "green tea（緑茶）がただの tea や coffee に変化する",
      "usually や at seven（7時に）のどちらかが脱落しやすい",
    ],
    teacherTip:
      "【追加提案】唯一の「疑問文」お題！最後にクエスチョンマークまで生き残っていたら拍手ものです。",
  },
  {
    id: "j1-09",
    num: 9,
    grade: "j1",
    gradeLabel: "中1",
    isOriginal: false,
    english: "We saw five big white birds on the roof of our school.",
    japaneseRef: "私たちは学校の屋根の上に大きな白い鳥を5羽見ました。",
    grammarFocus: "不規則動詞の過去形（saw）・形容詞の並び・on the roof",
    driftPoints: [
      "five（5羽）・big（大きい）・white（白い）の3要素が途中で増減・色変えしやすい！",
      "on the roof（屋根の上）が分からず「学校の上」「空」「庭」にワープする",
      "saw（見た）が現在形 see や found（見つけた）に変わる",
    ],
    teacherTip:
      "【追加提案】最後に鳥が「何羽・何色・どこに」なったかを黒板に絵で描くと最高に盛り上がります。",
  },

  // ===== 中2レベル =====
  {
    id: "j2-06",
    num: 10,
    grade: "j2",
    gradeLabel: "中2",
    isOriginal: true,
    english: "I think that he will be a famous singer someday.",
    japaneseRef: "私は彼はいつか有名な歌手になると思います。",
    grammarFocus: "接続詞 that・未来 will・someday",
    driftPoints: [
      "I think that が途中で脱落して「断定（彼は有名な歌手になる）」に変わる",
      "will be（未来）が is（今すでに有名）や wants to be（なりたい）にズレる",
      "someday（いつか）が in the future や one day に変化・脱落する",
    ],
    teacherTip:
      "「〜と思う（I think）」が消えるだけで文のニュアンスが激変することを体感できます。",
  },
  {
    id: "j2-07",
    num: 11,
    grade: "j2",
    gradeLabel: "中2",
    isOriginal: true,
    english: "My sister is taller than my father, but she is younger than me.",
    japaneseRef: "私の妹は父より背が高いですが、私より年下です。",
    grammarFocus: "比較級（taller / younger）・逆接 but",
    driftPoints: [
      "「妹・父・私」の3人の身長と年齢の関係が途中でぐちゃぐちゃになる！",
      "younger than me から「姉」ではなく「妹」と確定できるかが見どころ",
      "taller と younger の比較対象が入れ替わりやすい",
    ],
    teacherTip:
      "答え合わせのときに黒板へ「父・私・妹」の身長＆年齢の不等号を書くと、クラス全員で「おお〜！」と盛り上がります。",
  },
  {
    id: "j2-08",
    num: 12,
    grade: "j2",
    gradeLabel: "中2",
    isOriginal: true,
    english: "You must not use your smartphone while you are walking.",
    japaneseRef: "歩いている間にスマートフォンを使ってはいけません。",
    grammarFocus: "助動詞 must not（禁止）・接続詞 while",
    driftPoints: [
      "must not（〜してはいけない）が don't have to（〜しなくてよい）に化ける大事故！",
      "should not（すべきでない）や can't（できない）への強さの変化",
      "while you are walking が「歩くとき（when）」に単純化される",
    ],
    teacherTip:
      "中2最大のテスト頻出ポイント「must not vs don't have to」を笑いながら一発定着させられる神問題です。",
  },
  {
    id: "j2-09",
    num: 13,
    grade: "j2",
    gradeLabel: "中2",
    isOriginal: false,
    english: "When I opened the door, my angry teacher was standing in front of me.",
    japaneseRef: "私がドアを開けたとき、怒った先生が私の前に立っていました。",
    grammarFocus: "接続詞 When・過去進行形・in front of",
    driftPoints: [
      "was standing（立っていた）が stood（立った）や came（来た）に変わる",
      "my angry teacher が「先生は怒っていた」と別文に分かれたり、angry が消えたりする",
      "in front of me が next to me（隣）や behind me（後ろ）にズレる",
    ],
    teacherTip:
      "【追加提案】情景が浮かびやすく中学生ウケ抜群！「先生がドアの後ろからワープしてこないか」が見どころです。",
  },
  {
    id: "j2-10",
    num: 14,
    grade: "j2",
    gradeLabel: "中2",
    isOriginal: false,
    english: "He went to the library to borrow a book about dinosaurs, not monkeys.",
    japaneseRef: "彼はサルではなく恐竜についての本を借りるために図書館へ行きました。",
    grammarFocus: "不定詞（目的：〜するために）・borrow・対比 not",
    driftPoints: [
      "dinosaurs（恐竜）が分からず「モンスター」「大きい動物」などに大胆意訳される！",
      "borrow（借りる）が buy（買う）や read（読む）にすり替わる",
      "not monkeys（サルではなく）が途中で迷子になり「サルの本を借りた」になることも",
    ],
    teacherTip:
      "【追加提案】辞書なしルールが最高に活きる1問！dinosaurs が最終的に何の動物に進化したか発表させましょう。",
  },

  // ===== 中3レベル =====
  {
    id: "j3-11",
    num: 15,
    grade: "j3",
    gradeLabel: "中3",
    isOriginal: true,
    english: "The cake which my mother made yesterday was eaten by my dog.",
    japaneseRef: "昨日母が作ったケーキは、私のイヌに食べられてしまいました。",
    grammarFocus: "関係代名詞（目的格 which）・受動態（was eaten）",
    driftPoints: [
      "能動と受動が逆転して「母が犬にケーキをあげた」「ケーキが犬を食べた」等の迷訳が爆誕！",
      "which の修飾範囲がズレて「昨日犬が食べたケーキを母が作った」に時系列崩壊",
      "was eaten の受動態が能動態 My dog ate the cake... に書き換わる（意味は通る好例！）",
    ],
    teacherTip:
      "もし最終結果が My dog ate the cake my mother made yesterday. になったら「受動態→能動態のナイス言い換え！」と大絶賛してあげましょう。",
  },
  {
    id: "j3-12",
    num: 16,
    grade: "j3",
    gradeLabel: "中3",
    isOriginal: true,
    english: "I have never seen such a cute cat in my life.",
    japaneseRef: "私は人生でこんなにかわいいネコを見たことがありません。",
    grammarFocus: "現在完了（経験：have never seen）・such a ...",
    driftPoints: [
      "have never seen（見たことがない）が didn't see（見なかった）と単純過去になる",
      "such a cute cat（こんなにかわいい）が very cute や the cutest に変化する",
      "in my life（人生で）が抜け落ちやすい",
    ],
    teacherTip:
      "「『見なかった』と『一度も見たことがない』は全然違うよね！」と現在完了のコアイメージを復習できます。",
  },
  {
    id: "j3-13",
    num: 17,
    grade: "j3",
    gradeLabel: "中3",
    isOriginal: true,
    english: "This bridge was built by a famous architect 100 years ago.",
    japaneseRef: "この橋は100年前に有名な建築家によって建てられました。",
    grammarFocus: "受動態の過去（was built）・未知語の推測（architect）",
    driftPoints: [
      "architect（建築家）が中学範囲外のため「大工さん」「芸術家」「すごい人」に意訳される！",
      "was built（建てられた）が「作った」「今建っている」にズレる",
      "100 years ago の数字や ago がズレて「100年間」になりやすい",
    ],
    teacherTip:
      "開始前に「知らない単語は空欄にせず、前後の『橋を建てた』から予想して書いてOK！」と伝えると最高の名場面が生まれます。",
  },
  {
    id: "j3-14",
    num: 18,
    grade: "j3",
    gradeLabel: "中3",
    isOriginal: false,
    english: "The boy running over there is the friend who helped me carry my bag.",
    japaneseRef: "あそこを走っている少年は、私のカバンを運ぶのを手伝ってくれた友だちです。",
    grammarFocus: "現在分詞の後置修飾・関係代名詞 who・help＋人＋原形",
    driftPoints: [
      "「走っている」と「カバンを運ぶのを手伝った」の2つの修飾がごちゃ混ぜになる！",
      "「カバンを持って走って逃げている少年（泥棒!?）」にストーリーが激変する名作トラップ",
      "over there（あそこで）が脱落しやすい",
    ],
    teacherTip:
      "【追加提案】中3の2大後置修飾（分詞＋関係代名詞）を1文で両方チェックできる傑作お題です。",
  },
  {
    id: "j3-15",
    num: 19,
    grade: "j3",
    gradeLabel: "中3",
    isOriginal: false,
    english: "I have lived in this quiet town since I was five years old.",
    japaneseRef: "私は5歳のときからずっとこの静かな町に住んでいます。",
    grammarFocus: "現在完了（継続：have lived ... since）",
    driftPoints: [
      "have lived ... since（ずっと住んでいる）が lived ... when（5歳のとき住んだ）に化ける！",
      "since（〜以来）と for（〜の間）を混同して「5年間住んでいる」と年齢がバグる",
      "quiet（静かな）が抜ける・small（小さな）に変わる",
    ],
    teacherTip:
      "【追加提案】「『5歳のときから』と『5年間』は全然ちがう！」と since / for の決定的な違いを爆笑しながら復習できます。",
  },
];
