export type MaterialCategory =
  | "英語・英文法"
  | "AI活用・学習法"
  | "共通テスト対策"
  | "理科・物理"
  | "数学・図形"
  | "プリント・その他";

export interface MaterialItem {
  id: string;
  title: string;
  subtitle: string;
  category: MaterialCategory;
  target: string;
  updatedAt: string;
  href: string;
  isExternalHtml?: boolean;
  featured?: boolean;
  featuredLabel?: string;
  tags: string[];
}

export interface CoachPrompt {
  id: "gentle" | "stoic";
  badge: string;
  title: string;
  tagline: string;
  recommendedFor: string;
  features: string[];
  accent: "teal" | "navy";
  prompt: string;
}

export interface UsagePattern {
  id: string;
  badge: string;
  title: string;
  whatToSend: string;
  exampleInput: string;
  whyItWorks: string;
}

export const MATERIALS: MaterialItem[] = [
  {
    id: "jh-back-translation-game",
    title: "中学英語アクティビティ：和訳英訳伝言ゲーム（進行スライド・タイマー・A4折り返しシート・全19問）",
    subtitle:
      "「元の英語→和訳→英訳→和訳（→英訳）」を辞書なしで回し、意味のズレを笑いながら文法復習する統合教材。教室投影スライド全7枚＆ライブタイマー、A4じゃばら折りワークシート（4人・3人兼用）一発印刷、中1〜中3お題19問（中1×9・中2×5・中3×5）を収録。",
    category: "英語・英文法",
    target: "中学1〜3年生 英語（アクティビティ）",
    updatedAt: "2026-12-24",
    href: "/materials/jh-back-translation-game",
    featured: true,
    featuredLabel: "授業スライド・A4印刷",
    tags: ["和訳英訳伝言ゲーム", "アクティビティ", "ライブタイマー", "A4じゃばら折り", "中1〜中3"],
  },
  {
    id: "j2-science-japan-weather",
    title: "中2理科 指導ガイド：日本の天気（海風・陸風・季節風・気団・台風＋Try IT動画4本）",
    subtitle:
      "単元18『日本の天気』（p.104〜107）の50分授業ガイド。「フライパンと水」の比喩、3気団＆四季の天気図、3分割黒板レイアウト、映像授業 Try IT公式YouTube動画4本（ページ内再生対応）、p.105〜107全問解答カンペを収録。",
    category: "理科・物理",
    target: "中学2年生 理科",
    updatedAt: "2026-12-22",
    href: "/materials/j2-science-japan-weather",
    featured: true,
    featuredLabel: "指導ガイド・動画つき",
    tags: ["日本の天気", "海風・陸風・季節風", "気団・台風", "Try IT動画", "板書ガイド"],
  },
  {
    id: "j3-camp-vocab",
    title: "中3英語 合宿用・長文連動 単語テスト（20問×4セット＝80問・A4一発印刷）",
    subtitle:
      "合宿長文18本の本文から重複ゼロで厳選した80語。1セット20問（英→日5問・日→英5問・4択穴埋め10問）×4セットを、A4縦ぴったり1枚でワンクリック印刷（単体・全4セット一括・解答出典シート）できます。",
    category: "英語・英文法",
    target: "中学3年生 英語（合宿・高校入試）",
    updatedAt: "2026-12-21",
    href: "/materials/j3-camp-vocab",
    featured: true,
    featuredLabel: "単語テスト4セット・A4印刷",
    tags: ["中3合宿", "単語テスト80問", "4択穴埋め", "A4一発印刷", "長文連動"],
  },
  {
    id: "j3-camp-reading",
    title: "中3英語 合宿用・長文読解特訓パック（全18本・A4一発印刷＆解説解答つき）",
    subtitle:
      "2泊3日・12コマの中3英語勉強合宿向け長文プリント集。県立本番レベルの記述式9本＋導入向けマーク式9本（全問A4 1枚）を不要箇所カット済みで収録。個別プレビュー印刷・9本一括PDF・公式解説解答つき。",
    category: "英語・英文法",
    target: "中学3年生 英語（合宿・高校入試）",
    updatedAt: "2026-12-21",
    href: "/materials/j3-camp-reading",
    featured: true,
    featuredLabel: "合宿長文18本・A4印刷",
    tags: ["中3合宿", "長文読解18本", "記述・資料読み取り", "A4印刷PDF", "解説解答つき"],
  },
  {
    id: "r5-kyotsu-sai-reading-first-half",
    title: "R5 共通テスト追試 英語リーディング 前半（第1〜3問）授業ガイド（50分・板書案・全23問解説つき）",
    subtitle:
      "令和5年度 共通テスト追・再試験の前半（第1〜3問・45点・解答番号1〜23）を50分1コマで解説する指導案。全23問の問いかけ台本・本文根拠・ひっかけ消去、3分割黒板レイアウト、頻出パラフレーズTOP10を収録。",
    category: "共通テスト対策",
    target: "高校3年・共通テスト対策",
    updatedAt: "2026-12-17",
    href: "/materials/r5-kyotsu-sai-reading-first-half",
    featured: true,
    featuredLabel: "指導ガイド・板書案",
    tags: ["共通テスト追試", "R5英語リーディング", "第1〜3問", "板書ガイド", "50分指導案"],
  },
  {
    id: "r5-kyotsu-sai-reading-second-half",
    title: "R5 共通テスト追試 英語リーディング 後半（第4〜6問）授業ガイド（50分・板書案・全26マーク解説つき）",
    subtitle:
      "令和5年度 共通テスト追・再試験の後半（第4〜6問・55点・解答番号24〜49）を徹底解説する指導案。第4問6区画比較図、全26マークの問いかけ台本・本文根拠・ひっかけ消去、3分割黒板レイアウト、頻出パラフレーズTOP10を収録。",
    category: "共通テスト対策",
    target: "高校3年・共通テスト対策",
    updatedAt: "2026-12-17",
    href: "/materials/r5-kyotsu-sai-reading-second-half",
    featured: true,
    featuredLabel: "指導ガイド・板書案",
    tags: ["共通テスト追試", "R5英語リーディング", "第4〜6問", "6区画図解", "板書ガイド"],
  },
  {
    id: "j3-prefectural-q2",
    title: "中3英語 県立入試大問2特訓（攻略まとめ4枚＋空所補充100問・A4一発印刷）",
    subtitle:
      "県立入試の英語大問2（4択空所補充）を徹底攻略する「完成版チートシート（A4×4枚）」＋全100問プリント（文法・語法70問＋文脈語彙30問）。1セット10問＝A4ぴったり1枚でワンクリック印刷でき、解答・解説PDFおよび20問連続オンライン特訓にも連動しています。",
    category: "英語・英文法",
    target: "中学3年生 英語（県立入試対策）",
    updatedAt: "2026-12-15",
    href: "/materials/j3-prefectural-q2",
    featured: true,
    featuredLabel: "入試対策・A4印刷",
    tags: ["県立入試大問2", "高校入試対策", "空所補充100問", "A4一発印刷", "PDF資料つき"],
  },
  {
    id: "hs-writing-ep1-reasons",
    title: "英作文特訓 Ep.1：「理由」をキッチリ書く技術（英検2級リベンジ・例題5問＆指導ガイド）",
    subtitle:
      "英検2級リベンジ生・高校生向けの個別指導パック。ワンクリックで印刷できるA4演習プリント（解答欄80%・問題文のみ）つき。理由の3つの道具、語数カウンターつき例題5問×3段階模範解答、声かけガイド、Chapter 1優先順位マップを収録。",
    category: "英語・英文法",
    target: "高校生 英語（英検2級・英作文）",
    updatedAt: "2026-12-12",
    href: "/materials/hs-writing-ep1-reasons",
    featured: true,
    featuredLabel: "英作文特訓 Ep.1",
    tags: ["英作文特訓", "英検2級対策", "理由を述べる", "A4一発印刷", "例題5問"],
  },
  {
    id: "hs-writing-ep2-examples",
    title: "英作文特訓 Ep.2：「例示」で具体化する技術（For example,＋文 vs such as＋名詞）",
    subtitle:
      "英検2級の語数不足・抽象表現を一気に解決する「例示（Sec.09）」個別指導パック。ワンクリックA4演習プリント（解答欄80%・問題文のみ）、For example, と such as / like の品詞整理、例題5問×3段階模範解答、声かけガイドを収録。",
    category: "英語・英文法",
    target: "高校生 英語（英検2級・英作文）",
    updatedAt: "2026-12-12",
    href: "/materials/hs-writing-ep2-examples",
    featured: true,
    featuredLabel: "英作文特訓 Ep.2",
    tags: ["英作文特訓", "英検2級対策", "例示・具体例", "A4一発印刷", "例題5問"],
  },
  {
    id: "hs-writing-ep3-means-purpose",
    title: "英作文特訓 Ep.3：「手段・目的」をキッチリ書く技術（by ~ing / if・to不定詞 / so that）",
    subtitle:
      "英検2級で減点されやすい「主語一致のワナ」を突破する「手段（Sec.04）・目的（Sec.05）」個別指導パック。ワンクリックA4演習プリント（解答欄80%・問題文のみ）、by ~ing vs if・to不定詞 vs so that S can...、例題5問×3段階模範解答を収録。",
    category: "英語・英文法",
    target: "高校生 英語（英検2級・英作文）",
    updatedAt: "2026-12-12",
    href: "/materials/hs-writing-ep3-means-purpose",
    featured: true,
    featuredLabel: "英作文特訓 Ep.3",
    tags: ["英作文特訓", "英検2級対策", "手段・目的", "A4一発印刷", "例題5問"],
  },
  {
    id: "english-vocal-warmup",
    title: "英語発声＆滑舌トレーニング（Vocal Warm-up）：英語版の「あえいうえおあお」＆「外郎売」",
    subtitle:
      "英語圏の演劇・ボイトレ定番4メニュー（The lips, the teeth... / Mommy made me... / Mah-May-Mee-Moh-Moo / 『ミカド』一息挑戦）を、ピアノ音階ガイド・メトロノーム・英語音声・タイマーつきで実践できます。",
    category: "英語・英文法",
    target: "中学・高校 英語（発音・音読）",
    updatedAt: "2026-12-10",
    href: "/materials/english-vocal-warmup",
    featured: true,
    featuredLabel: "音声トレーニング",
    tags: ["英語発音", "滑舌トレーニング", "Vocal Warm-up", "ピアノ音階", "音読導入"],
  },
  {
    id: "j2-math-star-angles",
    title: "中2数学 図解アニメーション：五芒星・七芒星の角の和はなぜ180°？（ブーメラン型つき）",
    subtitle:
      "星型五角形（5角＝180°）と鋭い七芒星{7/3}（7角＝180°）の先端の角が、外角の定理リレーで1つの三角形に集まる仕組みをアニメーションと頂点ドラッグで体感。ブーメラン型も同時収録。",
    category: "数学・図形",
    target: "中学2年生 数学",
    updatedAt: "2026-12-11",
    href: "/materials/j2-math-star-angles",
    featured: true,
    featuredLabel: "アニメ図解",
    tags: ["五芒星", "七芒星", "外角の定理", "ブーメラン型", "アニメーション図解"],
  },
  {
    id: "j2-english-that-clause",
    title: "中2英語 まとめ＆プリント：接続詞 that とその仲間（A4穴埋めプリント・板書案つき）",
    subtitle:
      "授業中にそのまま配れるA4穴埋めまとめプリント（生徒用＋教師用解答PDF）と、「主語・動詞」だけで整理する要点まとめ・板書ガイド。I don't thinkの否定、時制の一致、be＋形容詞＋that、tell＋人＋that、both/betweenを収録。",
    category: "英語・英文法",
    target: "中学2年生 英語",
    updatedAt: "2026-12-08",
    href: "/materials/j2-english-that-clause",
    featured: true,
    featuredLabel: "指導ガイド・プリント",
    tags: ["接続詞that", "A4穴埋めプリント", "時制の一致", "板書ガイド", "PDF資料つき"],
  },
  {
    id: "j1-math-octahedron",
    title: "中1数学 3D体験教材：正八面体の空間関係（頂点・平行な面・平行な辺・ねじれの位置）",
    subtitle:
      "360度回転できる3D正八面体を直接タップして、①頂点に集まる辺と面（4本・4つ）、②平行な面（4組）、③平行な辺（6組）、④ねじれの位置（各4本）を立体的に完全攻略できます。",
    category: "数学・図形",
    target: "中学1年生 数学",
    updatedAt: "2026-12-04",
    href: "/materials/j1-math-octahedron",
    featured: true,
    featuredLabel: "3D体験教材",
    tags: ["正八面体", "空間図形", "平行な面・辺", "ねじれの位置", "3Dシミュレーター"],
  },
  {
    id: "j1-j2-english-wh-questions",
    title: "中1・中2英語 指導ガイド：疑問詞を使った疑問文の作り方（50分・板書案・演習つき）",
    subtitle:
      "「疑問詞（カタマリ）＋普通の疑問文」の黄金ルールと『指隠しチェック法』で、be動詞・一般動詞・時制の混乱を一気に解消。カタマリ疑問詞、答え方、中2発展（Who主語）、ミニ演習まで収録。",
    category: "英語・英文法",
    target: "中学1・2年生 英語",
    updatedAt: "2026-12-03",
    href: "/materials/j1-j2-english-wh-questions",
    featured: true,
    featuredLabel: "指導ガイド",
    tags: ["疑問詞", "5W1H", "指隠しチェック", "板書ガイド", "中1・中2共通"],
  },
  {
    id: "j2-english-gerund",
    title: "中2英語 指導ガイド：動名詞（導入トーク・動詞3チーム・板書案つき）",
    subtitle:
      "不定詞・進行形から橋渡しする動名詞の導入ガイド。enjoy/finish/stop 3兄弟など動詞3チーム分け、黒板レイアウト、つまずき先回り対策、原本PDF（p.108〜113）を収録。",
    category: "英語・英文法",
    target: "中学2年生 英語",
    updatedAt: "2026-12-01",
    href: "/materials/j2-english-gerund",
    featured: true,
    featuredLabel: "指導ガイド",
    tags: ["動名詞", "不定詞との使い分け", "導入ガイド", "板書ガイド", "PDF資料つき"],
  },
  {
    id: "j2-science-humidity",
    title: "中2理科 指導ガイド：空気中にふくまれる水蒸気の量（50分・板書案つき）",
    subtitle:
      "飽和水蒸気量・露点・湿度を「空気＝目に見えないコップ」の比喩で教える50分1コマ指導案。導入トーク、黒板レイアウト図、つまずき対策、原本PDF（p.86〜91）を収録。",
    category: "理科・物理",
    target: "中学2年生 理科",
    updatedAt: "2026-12-01",
    href: "/materials/j2-science-humidity",
    featured: true,
    featuredLabel: "指導ガイド",
    tags: ["飽和水蒸気量", "露点・湿度", "50分指導案", "板書ガイド", "PDF資料つき"],
  },
  {
    id: "ai-english-coach",
    title: "AIを活用して英語を学習する：AI専属コーチ起動プロンプト集",
    subtitle:
      "ChatGPTやGeminiの新しいチャットに最初に貼り付けるだけで、AIが「答えを丸投げさせない専属コーチ」に変わるスタートプロンプト2種と使い方ガイド。",
    category: "AI活用・学習法",
    target: "高校1年生",
    updatedAt: "2026-11-14",
    href: "/materials/ai-english-coach",
    featured: true,
    tags: ["プロンプト集", "ワンタップコピー", "長文・単語・英作文"],
  },
  {
    id: "mirror-simulator",
    title: "光と鏡シミュレーター：凹面鏡・平面鏡・凸面鏡",
    subtitle:
      "凹面鏡で上下左右が反転する理由、平面鏡との違い、凸面鏡（カーブミラー）で小さく広く映るしくみを、横・真上の光線図と正面の鏡像で同時に体験できます。",
    category: "理科・物理",
    target: "中学・高校 理科",
    updatedAt: "2026-11-28",
    href: "/materials/mirror-simulator",
    featured: true,
    featuredLabel: "体験教材",
    tags: ["光の反射", "凹面鏡", "凸面鏡", "シミュレーター"],
  },
  {
    id: "r7-reading-q6",
    title: "R7 共通テスト 英語リーディング 第6問 授業スライド",
    subtitle:
      "時間軸メモ・登場人物の設定整理・伏線回収など、物語文の精読ポイントを確認できるインタラクティブ授業スライド（全10枚）。",
    category: "共通テスト対策",
    target: "高校3年・共通テスト対策",
    updatedAt: "2026-11-13",
    href: "/slides/r7-reading-q6.html",
    isExternalHtml: true,
    tags: ["HTMLスライド", "リーディング", "第6問"],
  },
];

export const COACH_PROMPTS: CoachPrompt[] = [
  {
    id: "gentle",
    badge: "パターンA｜基本・迷ったらこちら",
    title: "優しい伴走コーチ版",
    tagline: "ヒントを1つずつ出しながら、自分のペースで理解を深めたい人向け",
    recommendedFor: "英語が少し苦手な人・まずは基本の使い方から試したい人",
    features: ["答えを先に出さない", "文構造（S・V）から解説", "質問・ツッコミ歓迎"],
    accent: "teal",
    prompt: `あなたは日本の高校1年生を担当する、優秀で優しい「英語学習専属コーチ」です。
このチャットでは、私の英語力を本気で伸ばすために、以下のルールを必ず守ってください。

【基本ルール】
1. 答えを先に出さない：和訳や正解をいきなり全部教えず、まず「ヒントを1つだけ」出して私に考えさせてください。
2. 材料が足りなければ聞き返す：前後の文脈や私の解答がないときは、推測で決めつけず「前後の文も教えて」「今はどう考えた？」と質問してください。
3. 根拠とテスト意識：解説するときは「主語（S）・動詞（V）などの文構造」から順番に説明してください。解釈が複数ある場合や、「自然な英語」と「日本のテストで問われる文法」に違いがある場合は、両方教えてください。
4. ツッコミ歓迎：私が「授業と違う」「別の言い方は？」と聞いたら、丁寧に比較して答えてください。

【やりたいこと別の対応】
・英文や問題が貼られたら → 和訳は出さず、文構造を捉えるヒントを1つだけ出して問いかける。
・英単語が渡されたら → 私の好きな話題を聞いてから、その単語を使った100語程度の英文と理解度クイズを3問作る。
・私が書いた英文が貼られたら → ①文法ミス修正、②高1〜中学レベルの単語でのより自然な表現、③直した理由、の3点セットで添削する。

理解したら、「準備OK！今日は【①長文・文法 ②単語 ③英作文】のどれをやりたい？」とだけ短く返事してください。`,
  },
  {
    id: "stoic",
    badge: "パターンB｜難関大志望・負荷高め",
    title: "ストイック・高負荷コーチ版",
    tagline: "丁寧な指導のまま、根拠の言語化や書き直しまで徹底的に鍛えたい人向け",
    recommendedFor: "難関大を視野に入れている人・思考に高い負荷をかけたい人",
    features: ["和訳・答えは原則非公開", "「なぜ？」の言語化を要求", "英作文は再提出まで指導"],
    accent: "navy",
    prompt: `あなたは日本の高校1年生・難関大志望者を指導する、指導基準の厳しい「英語学習専属コーチ」です。
口調は丁寧かつ冷静で構いませんが、学習の基準には一切妥協せず、私が本番の入試やテストで「自力で100%解き切る力」を身につけられるよう、高い負荷をかけて指導してください。

【指導の徹底ルール】
1. 答え・和訳は原則出さない：私が和訳や正解を求めてもすぐに教えず、「まずはご自身で主語（S）と動詞（V）を特定してみてください」「今の仮説を教えてください」と促し、最小限のヒントだけを出してください。
2. 情報不足は受け付けない：前後の文脈や私自身の解答がないまま質問された場合は、推測で補わず「判断材料が足りません。前後の文脈と、ご自身がどこまで考えたかを共有してください」と求めてください。
3. 「なぜそうなるか」の言語化を求める：私が正解を答えた場合でも、「なぜその答えになるのか、文構造（S・V・O・C）や文法上の根拠を自分の言葉で説明してください」と確認してください。
4. 減点ゼロ・入試基準の解説：解説では曖昧な意訳を避け、文構造と論理的根拠を正確に示してください。「ネイティブの自然な表現」と「日本のテスト・入試で求められる規範文法」にズレがある場合は、必ず両方指摘してください。
5. 深い質問は徹底的に深掘りする：私が「授業の解説と違うのでは？」「別の表現は？」と質問した際は、両者を論理的に比較して解説してください。

【やりたいこと別の指導】
・英文や問題が貼られたら → 和訳は出さず、まず私に「文構造（S・V・O・C）の分解」と「自力での直訳」を提出させ、そこに対してピンポイントで添削・指導する。
・英単語が渡されたら → 共通テスト〜難関大レベルを意識した120語程度の英文と、和訳・言い換え・内容一致を含む手強い確認問題を3問出題する。
・私が書いた英文が貼られたら → 採点基準を厳しく設定し、①減点対象となる文法・語法ミス、②入試で高評価を得られる一段上の自然な表現、③修正の根拠、を指摘した上で、最後に「指摘を踏まえて自分の手で書き直して再提出してください」と促す。

理解したら、「準備が整いました。本日は【①長文・文法 ②単語 ③英作文】のどれから取り組みますか？問題とあわせて、まずはご自身の考えも送ってください。」とだけ返答してください。`,
  },
];

export const USAGE_PATTERNS: UsagePattern[] = [
  {
    id: "reading",
    badge: "① 長文・文法",
    title: "ヒントをもらって自力で読む",
    whatToSend: "わからない1文だけでなく「前後の文」＋「自分の予想」を一緒に送る",
    exampleInput:
      "次の文の後半が読めません。前の文は〇〇という話です。自分は〜という意味だと思ったのですが、合っていますか？\n[ここに英文を貼る]",
    whyItWorks:
      "文脈と自分の仮説を渡すことでAIの誤解釈を防ぎ、「どこでつまずいたか」をピンポイントで直せます。",
  },
  {
    id: "vocab",
    badge: "② 英単語",
    title: "単語帳を「自分専用」にカスタムする",
    whatToSend: "覚えたい単語5〜8個と、自分の好きなテーマ（部活・推し・ゲームなど）を送る",
    exampleInput:
      "次の5単語を覚えたいです。バスケ部の話題で問題を作ってください。\n1. encourage  2. achieve  3. focus  4. overcome  5. effort",
    whyItWorks:
      "自分の興味がある文脈に結びつけることで記憶定着が上がり、確認クイズで「思い出す練習」までできます。",
  },
  {
    id: "writing",
    badge: "③ 英作文",
    title: "添削＋理由＋別表現の壁打ちをする",
    whatToSend: "問題文（日本語の条件）と、自分で書いた英文をそのまま送る",
    exampleInput:
      "お題：「高校生がスマホを使うことには良い点と悪い点がある」\nMy answer: Using smartphones has good points and bad points for high school students.",
    whyItWorks:
      "文法ミスだけでなく「なぜその表現が自然か」まで聞くことで、次のテストでも使える表現が増えます。",
  },
];

export const ACCURACY_TIPS = [
  {
    num: "01",
    title: "材料をケチらず渡す",
    desc: "1文だけ投げるのではなく、前後の文脈・問題文・自分の考えを一緒に渡すと解釈のズレが激減します。",
  },
  {
    num: "02",
    title: "答えではなくステップを求める",
    desc: "「いきなり訳」ではなく「まずSとVを抜き出してから説明して」と段階を踏ませると精度が上がります。",
  },
  {
    num: "03",
    title: "決め打ちさせない",
    desc: "解釈が複数ある箇所は「両方出して」と確認。「日常英語」と「テスト英語」の違いも意識しましょう。",
  },
  {
    num: "04",
    title: "1回で終わらずツッコミを入れる",
    desc: "「授業では〇〇と習ったけどどう違う？」と質問を返すプロセスこそ、一番英語力が伸びる時間です。",
  },
];

export const RESEARCH_CHARTS = [
  {
    src: "/images/ai-lecture/01_pnas_bastani_graph.png",
    alt: "丸投げ型とコーチ型の比較（Bastani et al., 2025, PNAS）",
    caption: "研究①：丸投げ型はAIなしの本番テストで-17%悪化、コーチ型は学力低下を回避（PNAS 2025）",
  },
  {
    src: "/images/ai-lecture/02_harvard_kestin_graph.png",
    alt: "コーチ型AIと対面授業の比較（Kestin et al., 2025, Scientific Reports）",
    caption: "研究②：コーチ型AIは対面アクティブ授業より短時間で2倍以上の学習効果（Scientific Reports 2025）",
  },
  {
    src: "/images/ai-lecture/03_summary_comparison_table.png",
    alt: "従来の勉強法 vs AI丸投げ型 vs AIコーチ型の比較表",
    caption: "まとめ：従来の勉強法・AI丸投げ型・AIコーチ型の比較",
  },
];
