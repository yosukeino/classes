import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  PenTool,
  Sparkles,
  Wrench,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { PrintWorksheetButton } from "@/components/writing-bootcamp/PrintWorksheetButton";
import { WritingBootcampStudio } from "@/components/writing-bootcamp/WritingBootcampStudio";
import type { BootcampEpisodeConfig } from "@/components/writing-bootcamp/types";

export const metadata: Metadata = {
  title:
    "英作文特訓 Ep.3：「手段・目的」をキッチリ書く技術（英検2級リベンジ・A4一発印刷＆例題5問）｜教材保管庫",
  description:
    "英作文特訓シリーズ Ep.3（Sec.04 手段・Sec.05 目的）。by ~ingの主語一致ルールとif節への回避策、to不定詞 vs so that S can/will...の使い分け、例題5問×3段階模範解答、A4演習プリント一発印刷を収録。",
};

const EP3_CONFIG: BootcampEpisodeConfig = {
  episodeId: "ep3",
  printTitle: "英作文特訓 Ep.3「手段・目的を表す」演習プリント",
  strategyCalloutLead: "Ep.3「手段（Sec.04）・目的（Sec.05）」の2級攻略ポイント：",
  strategyCalloutBody:
    "「〜することによって（手段）」と「〜するために（目的）」は、どちらも『主語の一致』という同じ落とし穴を持っています。by ~ing や to 不定詞で無理をして減点されるのを防ぎ、主語が変わる瞬間に「if 節」や「so that S can/will ...」へパッと切り替えられるようにするのが今回のゴールです。",
  toolsSectionTitle: "1. 手段・目的を表す「3つの道具」と主語一致ルール",
  toolsSectionSub:
    "「誰がその動作をするのか？」を確認するだけで、減点ミスが一気に消えます",
  tools: [
    {
      badge: "道具①｜手段（〜することによって）",
      keyword: "by ~ing  /  if S + V",
      accent: "blue",
      formulaParts: [
        { text: "主語一致 →", variant: "dark" },
        { text: "by ~ing", variant: "accent" },
        { text: "／ 主語ズレ →", variant: "plain" },
        { text: "if S + V", variant: "soft" },
      ],
      description:
        "by ~ing の動名詞は、原則として「文の主語＝~ingする人」で一致させる（× Your dream will come true by working hard）。主語がズレる場合や迷った場合は、接続詞 if に変えるのが2級最強の安全策！",
      exampleHtml:
        "You can be successful <strong>by working</strong> hard. ／ Your dream will come true <strong>if you work</strong> hard.",
    },
    {
      badge: "道具②｜目的（主語が同じ）",
      keyword: "to + 動詞の原形（to不定詞）",
      accent: "teal",
      formulaParts: [
        { text: "主語S ＋ 動詞", variant: "dark" },
        { text: "＋", variant: "plain" },
        { text: "to + 動詞の原形", variant: "accent" },
        { text: "（同じSが〜するため）", variant: "soft" },
      ],
      description:
        "主文の主語と「〜する」主語が同じときは、中学英語の to 不定詞が一番シンプルで減点されない。ただし主語が変わる場面でそのまま使うと意味がズレるので注意。",
      exampleHtml:
        "Many students study abroad <strong>to improve</strong> their English skills.",
    },
    {
      badge: "道具③｜目的（主語が変わる！）",
      keyword: "so that S can / will ...",
      accent: "amber",
      formulaParts: [
        { text: "主語A ＋ 動詞", variant: "dark" },
        { text: "＋", variant: "plain" },
        { text: "so that", variant: "accent" },
        { text: "主語B ＋ can / will ...", variant: "soft" },
      ],
      description:
        "「ペットが健康でいられるように世話をする」のように途中で主語が変わるときの最強の道具。まだ達成前の目標なので、後ろには can / will（否定は won't、過去は could / would）を入れるのが鉄則。",
      exampleHtml:
        "You have to feed your pet carefully <strong>so that it can</strong> stay healthy.",
    },
  ],
  traps: [
    {
      icon: "alert",
      title: "鉄則①：by ~ing を書いたら「文の主語が〜ingできるか？」を指差し確認！",
      body: "× By learning English, more information is available.（情報が英語を学ぶわけではない！）→ 「人（you / students）」を主語にして By learning English, you can get more information. に直すか、迷ったら If you learn English, ... に逃げれば一発で満点表現になる。",
    },
    {
      icon: "bulb",
      title: "鉄則②：目的の主語が変わったら即 so that S can / will ... へ",
      body: "× Cities should build bike lanes to ride safely.（自治体が自転車に乗る意味になる！）→ so that people can ride safely と主語B（people）を明示する。接続詞（if / so that）を使う最大のメリットは「主語一致のミスをゼロにできること」。",
    },
  ],
  practiceSectionTitle: "2. 実践トレーニング：例題5問＆3段階模範解答",
  practiceSectionSub:
    "「手段（by ~ing / if）」と「目的（to 不定詞 / so that）」を主語チェックしながら書き分けます",
  selfChecks: [
    "①by ~ing の動作主と文の主語が一致（迷ったら if）",
    "②目的で主語が変わるとき so that S can/will を使えたか",
    "③so that の中に can / will / won't が入っているか",
  ],
  exercises: [
    {
      id: "ep3-q1-english",
      num: "Q1",
      tag: "教育・英語",
      topicTitle: "英語を学ぶ意義（手段）",
      focusBadge: "by ~ing の主語一致 vs if 節（Sec.04連動）",
      promptEn: "Students should learn English because ...",
      promptJa: "生徒は英語を学ぶべきだ。英語を学ぶことで〜",
      placeholder:
        "例）Students should learn English because they can get more information by learning it.",
      vocabHints: [
        { en: "get more information", ja: "より多くの情報を得る" },
        { en: "be available", ja: "利用できる" },
        { en: "English websites", ja: "英語のウェブサイト" },
        { en: "learn about the world", ja: "世界について学ぶ" },
      ],
      weakIdea: {
        ja: "× because by learning English, more information is available.",
        teacherNudge:
          "日本語の直訳だと自然に見えるけど、「情報（more information）」が英語を学ぶわけじゃないよね！ 主語を「生徒（they）」にするか、if を使ってみよう。",
      },
      strongIdea: {
        ja: "主語を they に揃えて by learning it、または if they learn English を使う",
        whyBetter:
          "テキストp.16–17の最重要ポイント。人主語＋by ~ing と if 節の両方を使い分けられるとミスが消える。",
      },
      lv1: {
        label: "Lv.1 基本（by ~ing・人主語で一致させる）",
        en: "Students should learn English because they can get more information by learning it.",
        ja: "英語を学ぶことでより多くの情報を得られるので、生徒は英語を学ぶべきだ。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（if 節・主語ズレを完全回避）",
        en: "Students should learn English because more information is available if they can read English.",
        ja: "英語が読めればより多くの情報が利用できるので、生徒は英語を学ぶべきだ。",
      },
      lv3A: {
        badge: "Lv.3A｜情報源を具体化（1文）",
        en: "Students should learn English because they can get much more information from books and the internet by learning it.",
        ja: "英語を学ぶことで本やインターネットからずっと多くの情報を得られるので、生徒は英語を学ぶべきだ。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "Students should learn English because they can get more information by reading English websites. This helps them learn about the world.",
        ja: "英語のウェブサイトを読むことでより多くの情報を得られるので、生徒は英語を学ぶべきだ。これは世界について学ぶ助けになる。",
      },
      checkpoints: [
        "information は不可算名詞なので a や -s をつけない（much more information）。",
        "同じ English の繰り返しを避けるため、後ろは by learning it と代名詞 it にすると自然。",
      ],
    },
    {
      id: "ep3-q2-pet",
      num: "Q2",
      tag: "生活・ペット",
      topicTitle: "ペットを飼う大変さ（目的）",
      focusBadge: "主語が変わる目的 so that S can / won't（Sec.05連動）",
      promptEn: "It is hard to keep a pet because ...",
      promptJa: "ペットを飼うのは大変だ。ペットが〜できるように",
      placeholder:
        "例）It is hard to keep a pet because you have to feed it carefully so that it can stay healthy.",
      vocabHints: [
        { en: "feed 〜 carefully", ja: "〜に気をつけてエサをやる" },
        { en: "stay healthy", ja: "健康を維持する" },
        { en: "walk your dog", ja: "犬を散歩させる" },
        { en: "get stressed", ja: "ストレスがたまる" },
      ],
      weakIdea: {
        ja: "× because you have to walk your dog to stay healthy.",
        teacherNudge:
          "to stay healthy だと「飼い主（you）が健康になるために犬を散歩させる」になっちゃうよ！ 『犬が』ストレスをためないように、主語が変わるときは何を使う？",
      },
      strongIdea: {
        ja: "主語が「飼い主→ペット」に変わるので so that it can stay healthy / won't get stressed を使う",
        whyBetter:
          "テキストp.20–21の核心。so that の後ろに助動詞 can / won't を入れる型をここで完全にマスターできる。",
      },
      lv1: {
        label: "Lv.1 基本（so that S can 〜）",
        en: "It is hard to keep a pet because you have to feed it carefully so that it can stay healthy.",
        ja: "ペットが健康を保てるように注意してエサを与えなければならないので、ペットを飼うのは大変だ。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（否定の目的 so that S won't 〜）",
        en: "It is hard to keep a pet because you have to walk your dog every day so that it won't get stressed.",
        ja: "犬にストレスがたまらないように毎日散歩させなければならないので、ペットを飼うのは大変だ。",
      },
      lv3A: {
        badge: "Lv.3A｜2つの世話を and でつなぐ",
        en: "It is hard to keep a pet because you have to feed it properly and play with it every day so that it can stay healthy.",
        ja: "ペットが健康でいられるように毎日きちんとエサをやり遊んであげなければならないので、ペットを飼うのは大変だ。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（Ep.2 例示と合体！）",
        en: "It is hard to keep a pet because you have to take care of it every day. For example, you must walk your dog so that it won't get stressed.",
        ja: "毎日世話をしなければならないので、ペットを飼うのは大変だ。例えば、ストレスがたまらないように犬を散歩させなければならない。",
      },
      checkpoints: [
        "so that の中身は未来・目標なので can / will / won't を必ず入れる（× so that it stays healthy よりも can/will が自然）。",
        "「ストレスがたまる」は get stressed（形容詞 stressed を使うと簡単！）。",
      ],
    },
    {
      id: "ep3-q3-goals",
      num: "Q3",
      tag: "学校・進路",
      topicTitle: "目標を達成する方法（手段）",
      focusBadge: "by ~ing（人主語）vs if（物主語でもOK）",
      promptEn: "High school students can achieve their goals ...",
      promptJa: "高校生は目標を達成できる。〜することによって",
      placeholder:
        "例）High school students can achieve their goals by studying a little every day.",
      vocabHints: [
        { en: "achieve one's goal", ja: "目標を達成する" },
        { en: "make a study plan", ja: "学習計画を立てる" },
        { en: "use one's time wisely", ja: "時間を賢く使う" },
        { en: "ask 〜 for help", ja: "〜に助けを求める" },
      ],
      weakIdea: {
        ja: "× Their dreams will come true by studying hard.",
        teacherNudge:
          "「夢（dreams）」が勉強するわけじゃないよね！ by ~ing を使うなら主語を「高校生（人）」に、dreams を主語にしたいなら if に変えよう。",
      },
      strongIdea: {
        ja: "「高校生」を主語にして by studying a little every day、または if they keep working hard",
        whyBetter:
          "「手段＝by ~ing（人主語）」と「条件＝if（どんな主語でもOK）」の使い分けがクリアになる。",
      },
      lv1: {
        label: "Lv.1 基本（人主語 ＋ by ~ing）",
        en: "High school students can achieve their goals by studying a little every day.",
        ja: "高校生は毎日少しずつ勉強することによって目標を達成できる。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（物主語 ＋ if 節）",
        en: "High school students' dreams will come true if they keep working hard.",
        ja: "一生懸命努力し続ければ、高校生の夢はかなうだろう。",
      },
      lv3A: {
        badge: "Lv.3A｜手段 by ~ing ＋ 目的 to 不定詞",
        en: "High school students can achieve their goals by making a daily study plan to use their time wisely.",
        ja: "高校生は時間を賢く使うために毎日の学習計画を立てることで目標を達成できる。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "High school students can achieve their goals by studying every day. If they ask teachers for help, they can improve even faster.",
        ja: "高校生は毎日勉強することで目標を達成できる。先生に助けを求めれば、さらに速く上達できる。",
      },
      checkpoints: [
        "by の後ろは必ず動名詞（-ing）。by study や by to study になっていないか確認。",
        "「努力し続ける」は keep working hard（keep + ~ing）。",
      ],
    },
    {
      id: "ep3-q4-study-abroad",
      num: "Q4",
      tag: "国際・進路",
      topicTitle: "留学する目的（目的）",
      focusBadge: "同じ主語の to 不定詞 vs so that S can",
      promptEn: "Many students study abroad ...",
      promptJa: "多くの生徒が留学する。〜するために",
      placeholder:
        "例）Many students study abroad to improve their English communication skills.",
      vocabHints: [
        { en: "improve 〜", ja: "〜を向上させる" },
        { en: "different cultures", ja: "異文化" },
        { en: "native speakers", ja: "ネイティブスピーカー" },
        { en: "broaden one's views", ja: "視野を広げる" },
      ],
      weakIdea: {
        ja: "because they want to study English.（毎回 because で処理）",
        teacherNudge:
          "間違いじゃないけど、毎回 because they want to ... だと単調になるよ！ 「〜するために」の to 不定詞や so that を使うと一気にスマートになる！",
      },
      strongIdea: {
        ja: "to improve their English skills や so that they can learn about different cultures directly",
        whyBetter:
          "目的表現を使うことで文章のバリエーションが増え、英検2級の文法評価が安定する。",
      },
      lv1: {
        label: "Lv.1 基本（同じ主語 → to 不定詞）",
        en: "Many students study abroad to improve their English communication skills.",
        ja: "多くの生徒は英語のコミュニケーション力を高めるために留学する。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（so that S can 〜）",
        en: "Many students study abroad so that they can learn about different cultures directly.",
        ja: "多くの生徒は異文化について直接学べるように留学する。",
      },
      lv3A: {
        badge: "Lv.3A｜目的 to 不定詞 ＋ 手段 by ~ing",
        en: "Many students study abroad to improve their English skills by talking with native speakers every day.",
        ja: "多くの生徒は毎日ネイティブと話して英語力を高めるために留学する。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "Many students study abroad to improve their English skills. They also want to make friends from other countries so that they can broaden their views.",
        ja: "多くの生徒は英語力を高めるために留学する。視野を広げられるように他国の友人も作りたいと考えている。",
      },
      checkpoints: [
        "主語が同じ（students が留学し、students が英語力を高める）なので、Lv.1はシンプルな to 不定詞がベスト。",
        "「外国で勉強する」は study abroad（× study in abroad と in をつけない！）。",
      ],
    },
    {
      id: "ep3-q5-parks",
      num: "Q5",
      tag: "地域・社会",
      topicTitle: "公園や自転車道の整備（目的の総仕上げ）",
      focusBadge: "主語チェンジの so that vs for＋人＋to V",
      promptEn: "Cities should build more parks and bike lanes ...",
      promptJa: "自治体は公園や自転車道を増やすべきだ。〜できるように",
      placeholder:
        "例）Cities should build more parks and bike lanes so that people can exercise safely.",
      vocabHints: [
        { en: "exercise safely", ja: "安全に運動する" },
        { en: "outdoor activities", ja: "屋外活動" },
        { en: "residents", ja: "住民" },
        { en: "play outside", ja: "外で遊ぶ" },
      ],
      weakIdea: {
        ja: "× Cities should build more bike lanes to ride safely.",
        teacherNudge:
          "これだと「自治体（Cities）が安全に自転車に乗る」になっちゃう！ 誰が安全に運動・運転するのか、主語を入れて書き直してみよう。",
      },
      strongIdea: {
        ja: "自治体→住民・子どもたちへ主語が変わるので so that people can exercise safely（または for children to play）",
        whyBetter:
          "「自治体・学校・政府が〜すべきだ」は英検2級の超頻出パターン！ so that people/students can ... が書ければ無敵。",
      },
      lv1: {
        label: "Lv.1 基本（主語チェンジ → so that S can）",
        en: "Cities should build more parks and bike lanes so that people can exercise safely.",
        ja: "人々が安全に運動できるように、自治体はもっと公園や自転車道を作るべきだ。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（for ＋ 人 ＋ to 不定詞）",
        en: "Cities should build more parks for children to play outside safely.",
        ja: "子どもたちが外で安全に遊べるように、自治体はもっと公園を作るべきだ。",
      },
      lv3A: {
        badge: "Lv.3A｜目的 so that ＋ 手段 by ~ing",
        en: "Cities should build more bike lanes so that residents can commute safely by riding bicycles.",
        ja: "住民が自転車に乗って安全に通勤・通学できるように、自治体はもっと自転車道を作るべきだ。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "Cities should build more parks and bike lanes so that people can enjoy outdoor activities safely. This will also help residents stay healthy.",
        ja: "人々が安全に屋外活動を楽しめるように、自治体はもっと公園や自転車道を作るべきだ。これは住民が健康を保つのにも役立つだろう。",
      },
      checkpoints: [
        "「学校・政府・自治体が〜すべきだ → 生徒・人々が…できるように」は英検2級の黄金パターン。so that students / people can ... を丸ごとストックさせよう。",
        "Lv.2の for + 人 + to V も便利だが、迷ったら接続詞 so that S can ... を使う方が時制や否定（won't）にも対応できて安全。",
      ],
    },
  ],
  guideSectionTitle: "3. 個別指導ガイド（4大つまずき＆声かけフロー）",
  guideSectionSub:
    "「誰がその動作をするの？」を毎回確認するだけで、手段・目的の文法ミスが激減します",
  pitfalls: [
    {
      num: "01",
      title: "by ~ing の意味上の主語がズレる",
      desc: "× Your dream will come true by working hard. / × By learning English, more information is available. 日本語訳では違和感がないため、最も見落とされやすい減点ポイント。",
    },
    {
      num: "02",
      title: "目的の主語が変わるのに to 不定詞で書いてしまう",
      desc: "× Cities should build parks to play safely. のように、主語が「自治体→人々」に変わっているのに to 不定詞のまま書いてしまう。",
    },
    {
      num: "03",
      title: "so that の中に助動詞（can / will）を入れ忘れる",
      desc: "目的の so that 節は「まだ起きていない目標」なので、so that it can stay healthy のように can / will（否定なら won't）を入れる癖をつける。",
    },
    {
      num: "04",
      title: "so ~ that ...（とても〜なので…）と混同する",
      desc: "今回の so that は2語くっつけて使う「〜するために（目的）」。中学で習った so 形容詞 that ...（程度・結果）とは別物だと一言確認しておく。",
    },
  ],
  coachingSteps: [
    {
      step: "STEP 1",
      time: "2分",
      title: "「誰がする動作？」を2か所チェックさせる",
      script:
        "「前半の主語は誰？（自治体だね）。後半の『安全に運動する』のは誰？（人々だね）。主語が違う！ じゃあ to 不定詞と so that のどっちを使う？」",
    },
    {
      step: "STEP 2",
      time: "2分",
      title: "by ~ing を使う前に「人主語チェック」",
      script:
        "「by ~ing を使いたい？ いいよ！ でもその前に、文の主語が『人』になってるかチェックしよう。もし物やコトが主語なら、迷わず if に逃げよう！」",
    },
    {
      step: "STEP 3",
      time: "4〜5分",
      title: "まずLv.1をミスゼロで書かせて声に出して読む",
      script:
        "「OK！ so that の後ろにちゃんと can / will 入ってる？ 入ってるね！ 声に出して読んでみて。すごく英語らしくなったよ！」",
    },
    {
      step: "STEP 4",
      time: "3〜4分",
      title: "Ep.1「理由」・Ep.2「例示」とつなげて2文ミニ段落にする",
      script:
        "「最後に、前回やった For example, か結果の2文目を1つ足してみよう！ ほら、これでもう英検2級の理由パラグラフ1本分が完成だよ！」",
    },
  ],
};

export default function HsWritingEp3MeansPurposePage() {
  return (
    <>
      <div className="print-hide">
        <Link href="/" className="breadcrumb">
          <ArrowLeft size={16} />
          教材保管庫一覧に戻る
        </Link>

        <section
          className="hero"
          style={{ padding: "30px 30px", marginBottom: "20px" }}
        >
          <div className="hero-kicker">
            <PenTool size={14} /> 英作文特訓シリーズ｜Episode 3（高校生・英検2級対策／Sec.04 手段・Sec.05 目的）
          </div>
          <h1>英作文特訓 Ep.3：「手段・目的」をキッチリ書く技術</h1>
          <p>
            英検2級の理由説明で頻出する<strong>「〜することによって（手段）」</strong>と<strong>「〜するために（目的）」</strong>を完全攻略。
            <strong>by ~ing の主語一致ワナと if への回避策</strong>、<strong>to 不定詞 vs so that S can/will ...</strong>の使い分け、
            例題5問×3段階模範解答、A4演習プリント一発印刷を収録しています。
          </p>
          <div className="hero-actions">
            <PrintWorksheetButton className="btn btn-white" label="A4プリントを一発印刷" />
            <a
              href="#practice"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Sparkles size={16} />
              例題5問に挑戦する
            </a>
            <a
              href="#tools"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Wrench size={16} />
              手段・目的の3つの道具
            </a>
            <a
              href="#guide"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <BookOpen size={16} />
              個別指導ガイド
            </a>
            <QrShareButton
              label="共有用QRコード"
              description="スマホやタブレットで読み取ると、英作文特訓 Ep.3（手段・目的・例題5問・A4プリント印刷）をすぐに開けます。"
            />
          </div>
        </section>
      </div>

      <WritingBootcampStudio config={EP3_CONFIG} />
    </>
  );
}
