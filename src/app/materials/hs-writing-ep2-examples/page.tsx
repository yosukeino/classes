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
    "英作文特訓 Ep.2：「例示」で具体化する技術（英検2級リベンジ・A4一発印刷＆例題5問）｜教材保管庫",
  description:
    "英作文特訓シリーズ Ep.2（Sec.09 例示）。For example,＋文 vs such as / like＋名詞の品詞ルール、抽象語を具体シーンに落とす技術、語数カウンターつき例題5問×3段階模範解答、A4演習プリント一発印刷を収録。",
};

const EP2_CONFIG: BootcampEpisodeConfig = {
  episodeId: "ep2",
  printTitle: "英作文特訓 Ep.2「例示で具体化する」演習プリント",
  strategyCalloutLead: "なぜEp.2で「例示（Sec.09）」を最優先するのか：",
  strategyCalloutBody:
    "英検2級に落ちる最大の壁は「理由が抽象的すぎる」＋「80〜100語に届かない」の2点です。Ep.1の理由の直後に「For example, ＋ 完全な文」を1文足すだけで、具体性と語数（＋12〜20語）を同時に解決できます。前置詞の such as / like との品詞の違いをここで完全に固定しましょう。",
  toolsSectionTitle: "1. 例示を表す「3つの道具」と2大ワナ",
  toolsSectionSub:
    "「後ろに文を置く副詞」か「後ろに名詞を置く前置詞」かで明確に使い分けます",
  tools: [
    {
      badge: "道具①｜2級最強・語数UP",
      keyword: "For example, / For instance, / In fact,",
      accent: "blue",
      formulaParts: [
        { text: "抽象的な主張（文）.", variant: "dark" },
        { text: "→", variant: "plain" },
        { text: "For example,", variant: "accent" },
        { text: "具体的な1文（主語＋動詞）.", variant: "soft" },
      ],
      description:
        "文と文を結ぶ「副詞」。後ろには必ず独立した完全な文（主語＋動詞）を続ける。語数が足りない2級リベンジ生には、名詞列挙よりこの「文で例示する型」が圧倒的におすすめ。In fact,（実際）も具体例を導ける。",
      exampleHtml:
        "Getting exercise is becoming popular. <strong>For example,</strong> many people go jogging after work.",
    },
    {
      badge: "道具②｜コンパクトに名詞列挙",
      keyword: "such as / like",
      accent: "teal",
      formulaParts: [
        { text: "名詞（抽象）", variant: "dark" },
        { text: "＋", variant: "plain" },
        { text: "such as / like", variant: "accent" },
        { text: "具体的な名詞・動名詞", variant: "soft" },
      ],
      description:
        "どちらも「前置詞」。後ろには名詞（または動名詞 ~ing）だけを続ける。文の中でサラッと1〜2個の具体物を挟みたいときに便利だが、語数を増やす力は弱い。",
      exampleHtml:
        "Getting exercise, <strong>such as</strong> going jogging, is becoming popular.",
    },
    {
      badge: "道具③｜余裕があれば・幅を見せる",
      keyword: "from A to B",
      accent: "amber",
      formulaParts: [
        { text: "from", variant: "accent" },
        { text: "身近な例（名詞/~ing）", variant: "soft" },
        { text: "to", variant: "accent" },
        { text: "大きな例（名詞/~ing）", variant: "soft" },
      ],
      description:
        "「AからBまで」と例の幅の広さを表す前置詞表現。AとBは必ず品詞（名詞と名詞、動名詞と動名詞）を揃える。2級ではまず道具①②を完璧にし、余裕が出てきたら取り入れる。",
      exampleHtml:
        "Getting exercise, <strong>from</strong> walking in a park <strong>to</strong> running a marathon, is popular.",
    },
  ],
  traps: [
    {
      icon: "alert",
      title: "鉄則①：For example, と such as / like を絶対に混ぜない！",
      body: "× For example, soccer and baseball.（主語・動詞がなく文になっていない！）や、△ Getting exercise, for example, going jogging... の混同が超頻出。「文で書くなら For example,」「名詞だけなら such as / like」と一発で仕分ける。",
    },
    {
      icon: "bulb",
      title: "鉄則②：「抽象語」を出したら、すぐ後ろで映像を見せる",
      body: "convenient（便利）・difficult（困難）・helpful（役立つ）・healthy（健康的）などの抽象語だけで終わらせず、「誰が・どこで・何をするか」という具体的な映像を1文で描くと、英検2級の内容点が大きく伸びる。",
    },
  ],
  practiceSectionTitle: "2. 実践トレーニング：例題5問＆3段階模範解答",
  practiceSectionSub:
    "抽象的な1文に対して、具体例を「文（For example,）」と「名詞（such as）」で書き分けます",
  selfChecks: [
    "①品詞（For example,＋文 ／ such as＋名詞）",
    "②抽象語を具体的なシーンに落とせているか",
    "③主語＋動詞がそろった完全な文か",
  ],
  exercises: [
    {
      id: "ep2-q1-smartphones",
      num: "Q1",
      tag: "IT・生活",
      topicTitle: "スマホの便利さ",
      focusBadge: "For example, ＋文 vs such as ＋名詞",
      promptEn: "Smartphones make our daily lives very convenient. ...",
      promptJa: "スマホは日常を便利にしてくれる。例えば〜",
      placeholder: "例）For example, people can check maps and shop online anytime.",
      vocabHints: [
        { en: "check maps", ja: "地図を調べる" },
        { en: "shop online", ja: "オンラインで買い物する" },
        { en: "train routes", ja: "電車の乗り換え" },
        { en: "save a lot of time", ja: "多くの時間を節約する" },
      ],
      weakIdea: {
        ja: "いろいろなことができる（we can do many things）",
        teacherNudge:
          "「便利」を「いろいろなことができる」と言い換えただけで抽象のまま！今日スマホを開いてやった行動を2つ挙げてみよう。",
      },
      strongIdea: {
        ja: "地図を調べたり、オンラインで買い物や切符の購入ができる",
        whyBetter:
          "読んだ瞬間に具体的な利用シーンが頭に浮かぶため、「convenient」の説得力が一気に増す。",
      },
      lv1: {
        label: "Lv.1 基本（For example, ＋ 完全な文）",
        en: "For example, people can check maps and shop online anytime.",
        ja: "例えば、人々はいつでも地図を調べたりオンラインで買い物をしたりできる。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（such as ＋ 名詞で1文に）",
        en: "Smartphones offer many useful tools, such as maps and online shopping apps.",
        ja: "スマホは地図やオンラインショッピングアプリといった多くの便利な道具を提供してくれる。",
      },
      lv3A: {
        badge: "Lv.3A｜場面を広げる（when節＋具体例）",
        en: "For example, when people visit a new city, they can easily find restaurants and train routes with one tap.",
        ja: "例えば、新しい街を訪れるとき、人々はワンタップで簡単にレストランや電車の経路を見つけられる。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（具体例＋結果の2文）",
        en: "For example, people can check maps and buy train tickets online. This saves a lot of time every day.",
        ja: "例えば、人々は地図を調べたりオンラインで電車の切符を買ったりできる。これで毎日多くの時間を節約できる。",
      },
      checkpoints: [
        "For example, の直後に必ずカンマ（,）を打ち、その後に「主語＋動詞」の完全な文を続けているか。",
        "× For example, maps and shopping. のように名詞だけで止まっていないかチェック！",
      ],
    },
    {
      id: "ep2-q2-elderly",
      num: "Q2",
      tag: "社会・高齢化",
      topicTitle: "車がない高齢者の困難",
      focusBadge: "抽象語（difficulties）の具体化（Sec.09連動）",
      promptEn: "Without cars, elderly people face many difficulties. ...",
      promptJa: "車がないと高齢者は多くの困難に直面する。例えば〜",
      placeholder:
        "例）For example, they cannot go to a supermarket or a hospital by themselves.",
      vocabHints: [
        { en: "by themselves", ja: "自分たちだけで" },
        { en: "grocery store", ja: "食料品店・スーパー" },
        { en: "ask 〜 for a ride", ja: "〜に車に乗せてと頼む" },
        { en: "essential places", ja: "生活に不可欠な場所" },
      ],
      weakIdea: {
        ja: "いろいろな場所に行けなくて不便だ（it is inconvenient）",
        teacherNudge:
          "「いろいろな場所」って具体的にどこ？ お年寄りが生活で絶対に行かなきゃいけない場所を2つ言ってみよう！",
      },
      strongIdea: {
        ja: "スーパーや病院へ一人で行けず、家族に送迎を頼まなければならなくなる",
        whyBetter:
          "「スーパー」「病院」という生活密着の名詞を入れると、テキストp.36–37の重要テーマと同じ説得力が出る。",
      },
      lv1: {
        label: "Lv.1 基本（For example, ＋ 完全な文）",
        en: "For example, they cannot go to a supermarket or a hospital by themselves.",
        ja: "例えば、彼らは自分たちだけでスーパーや病院に行くことができない。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（such as / like ＋ 名詞）",
        en: "They have trouble going to essential places, such as grocery stores and hospitals.",
        ja: "彼らは食料品店や病院といった不可欠な場所へ行くのに苦労する。",
      },
      lv3A: {
        badge: "Lv.3A｜具体的行動まで描く（1文）",
        en: "For example, even to visit a nearby grocery store or a hospital, they have to ask their family for a ride.",
        ja: "例えば、近くの食料品店や病院に行くためだけでも、彼らは家族に車で送ってくれるよう頼まなければならない。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "For example, they cannot easily go to a supermarket or a hospital. They have to ask someone to drive them.",
        ja: "例えば、彼らは簡単にスーパーや病院へ行けない。誰かに車で送ってもらうよう頼まなければならない。",
      },
      checkpoints: [
        "elderly people（複数）を後ろで they / themselves で一貫して受けているか。",
        "「誰かに〜してもらうよう頼む」は ask 人 to 動詞の原形（ask someone to drive them）。英検2級で超便利！",
      ],
    },
    {
      id: "ep2-q3-exercise",
      num: "Q3",
      tag: "健康・習慣",
      topicTitle: "定期的な運動のメリット",
      focusBadge: "For example, vs such as＋動名詞 / from〜to...",
      promptEn: "Getting regular exercise is good for your health. ...",
      promptJa: "定期的な運動は健康に良い。例えば〜",
      placeholder:
        "例）For example, walking for twenty minutes every day helps you reduce stress.",
      vocabHints: [
        { en: "reduce stress", ja: "ストレスを減らす" },
        { en: "stay healthy", ja: "健康を維持する" },
        { en: "go jogging", ja: "ジョギングに行く" },
        { en: "sleep better", ja: "よりよく眠る" },
      ],
      weakIdea: {
        ja: "サッカーや野球など（like soccer and baseball）",
        teacherNudge:
          "スポーツ名を並べただけだと「健康にどう良いのか」が見えないよ。運動すると体や心にどんな良い変化があるか文で言ってみよう。",
      },
      strongIdea: {
        ja: "毎日20分歩いたりジョギングしたりすると、ストレスが減ってよく眠れる",
        whyBetter:
          "「どんな運動か」＋「健康への具体的効果」のセットで書くと、一気に2級合格レベルの文になる。",
      },
      lv1: {
        label: "Lv.1 基本（For example, ＋ 完全な文）",
        en: "For example, walking for twenty minutes every day helps you reduce stress.",
        ja: "例えば、毎日20分歩くことはストレスを減らすのに役立つ。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（such as ＋ 動名詞）",
        en: "Simple activities, such as jogging and swimming, help people stay healthy.",
        ja: "ジョギングや水泳といった手軽な運動は、人々が健康を維持するのに役立つ。",
      },
      lv3A: {
        badge: "Lv.3A｜条件 if と組み合わせる",
        en: "For example, if you go jogging or walk in a nearby park every morning, you can sleep much better at night.",
        ja: "例えば、毎朝ジョギングをしたり近くの公園を歩いたりすれば、夜ずっとよく眠れるようになる。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "For example, many people walk or go to a gym after school. This helps them reduce stress and stay healthy.",
        ja: "例えば、多くの人が放課後に歩いたりジムへ行ったりする。これによりストレスが減り健康を保てる。",
      },
      checkpoints: [
        "お題の主語が your health なので、Lv.1/Lv.3Aでは you で揃える（途中で I に変えない）。",
        "such as の後ろに動作を置くときは動名詞（jogging and swimming）にする。from walking to jogging の形も余裕があれば紹介。",
      ],
    },
    {
      id: "ep2-q4-tablets",
      num: "Q4",
      tag: "教育・ICT",
      topicTitle: "学校でのタブレット活用",
      focusBadge: "In fact, / For example, で授業シーンを描く",
      promptEn: "Tablets are very helpful for students in school. ...",
      promptJa: "タブレットは学校で生徒に役立つ。例えば〜",
      placeholder:
        "例）For example, students can look up new English words right away during class.",
      vocabHints: [
        { en: "look up 〜", ja: "（単語などを）調べる" },
        { en: "right away", ja: "すぐに" },
        { en: "educational videos", ja: "学習動画" },
        { en: "share notes", ja: "ノートを共有する" },
      ],
      weakIdea: {
        ja: "勉強しやすい（they can study easily）",
        teacherNudge:
          "「勉強しやすい」はまだ抽象的！ 英語や理科の授業でタブレットを使うとしたら、具体的に何ができる？",
      },
      strongIdea: {
        ja: "授業中にわからない英単語をすぐ調べたり、学習動画を見て理解を深められる",
        whyBetter:
          "実際の学校生活の具体的な操作（調べる・動画を見る・共有する）を書くと説得力が抜群。",
      },
      lv1: {
        label: "Lv.1 基本（For example, ＋ 完全な文）",
        en: "For example, students can look up new English words right away during class.",
        ja: "例えば、生徒は授業中に新しい英単語をすぐ調べることができる。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（such as ＋ 名詞）",
        en: "Students can use many study tools on one tablet, such as dictionaries and notebooks.",
        ja: "生徒は辞書やノートといった多くの学習道具を1台のタブレットで使える。",
      },
      lv3A: {
        badge: "Lv.3A｜In fact, ＋ 2つの具体行動",
        en: "In fact, students can watch science videos and share their notes with classmates easily during lessons.",
        ja: "実際、生徒は授業中に理科の動画を見たりクラスメイトと簡単にノートを共有したりできる。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "For example, students can check English words and watch educational videos in class. This helps them understand lessons better.",
        ja: "例えば、生徒は授業中に英単語を調べたり学習動画を見たりできる。これにより授業をより深く理解できる。",
      },
      checkpoints: [
        "「単語を調べる」は look up words または check words（× search words だけだとやや不自然）。",
        "In fact, も For example, と同じ「副詞＋完全な文」で使えることをここで体感させる。",
      ],
    },
    {
      id: "ep2-q5-environment",
      num: "Q5",
      tag: "環境・エコ",
      topicTitle: "環境にやさしい日常行動",
      focusBadge: "具体行動を2つ並べて語数を安定させる",
      promptEn: "Everyone can do small things to protect nature. ...",
      promptJa: "環境を守るため誰でも小さなことからできる。例えば〜",
      placeholder:
        "例）For example, people can bring their own bags when they go shopping.",
      vocabHints: [
        { en: "reusable bags", ja: "マイバッグ・エコバッグ" },
        { en: "turn off lights", ja: "電気を消す" },
        { en: "recycle plastic bottles", ja: "ペットボトルをリサイクルする" },
        { en: "make a big difference", ja: "大きな違いを生む" },
      ],
      weakIdea: {
        ja: "エコな生活をする（live an eco-friendly life）",
        teacherNudge:
          "「エコな生活」って、今日コンビニや家の部屋で具体的に何をする行動？ 1つ1つの動作に分解してみよう！",
      },
      strongIdea: {
        ja: "買い物のときにマイバッグを持参したり、使っていない部屋の電気を消したりできる",
        whyBetter:
          "誰でも思い浮かぶ具体的な行動を2つ組み合わせると、英検2級の環境テーマすべてに使い回せる。",
      },
      lv1: {
        label: "Lv.1 基本（For example, ＋ 完全な文）",
        en: "For example, people can bring their own bags when they go shopping.",
        ja: "例えば、人々は買い物に行くときにマイバッグを持参できる。",
      },
      lv2: {
        label: "Lv.2 道具チェンジ（such as ＋ 動名詞）",
        en: "Simple habits, such as recycling plastic bottles and turning off lights, help protect nature.",
        ja: "ペットボトルのリサイクルや消灯といった簡単な習慣が自然を守るのに役立つ。",
      },
      lv3A: {
        badge: "Lv.3A｜具体行動を and で2連発",
        en: "For example, people can bring reusable bags to supermarkets and turn off lights when they leave a room.",
        ja: "例えば、人々はスーパーにエコバッグを持参したり、部屋を出るときに電気を消したりできる。",
      },
      lv3B: {
        badge: "Lv.3B｜英検2級安全策（2文に分割）",
        en: "For example, people can recycle plastic bottles and use reusable bags. Even these small actions make a big difference.",
        ja: "例えば、人々はペットボトルをリサイクルし、エコバッグを使える。こうした小さな行動でも大きな違いを生む。",
      },
      checkpoints: [
        "「エコバッグ」は reusable bags または their own bags（和製英語の eco bag は避けよう）。",
        "「小さな行動でも大きな違いを生む（Even small actions make a big difference.）」は2級の締め文として最強のストック表現！",
      ],
    },
  ],
  guideSectionTitle: "3. 個別指導ガイド（4大つまずき＆声かけフロー）",
  guideSectionSub:
    "「抽象語を出したら、映像で見せる」感覚を個別指導の対話で定着させます",
  pitfalls: [
    {
      num: "01",
      title: "For example, の後ろに名詞だけを並べて終わる",
      desc: "× For example, soccer, tennis, and baseball. は文になっていないため減点対象。必ず「主語＋動詞」を続けるルールを徹底する。",
    },
    {
      num: "02",
      title: "「具体例」と言いつつ抽象語の言い換えで終わる",
      desc: "「便利だ→いろいろなことができる」のように抽象度が下がっていないケース。具体的な「場所・モノ・動作」を1つ引き出す問いかけが鍵。",
    },
    {
      num: "03",
      title: "such as / like の後ろに文を置いてしまう",
      desc: "× such as people can shop online のように、前置詞の後ろに文をつなぐ品詞ミス。文を書きたいなら必ずピリオドで切って For example, へ。",
    },
    {
      num: "04",
      title: "具体例を1語で済ませて語数が伸びない",
      desc: "語数不足で悩む生徒ほど such as で名詞を1〜2個並べるだけになりがち。2級本番では For example, ＋完全な文で12〜20語稼ぐ習慣をつける。",
    },
  ],
  coachingSteps: [
    {
      step: "STEP 1",
      time: "2〜3分",
      title: "お題の中の「抽象語」にマルをつけさせる",
      script:
        "「この文の中で、まだフワッとしてる言葉（convenient / difficulties / helpful）はどれ？ そう！そこを映像で見せるのが今日のゴールだよ。」",
    },
    {
      step: "STEP 2",
      time: "2分",
      title: "日本語で「スマホ・場所・動作」を具体的に引き出す",
      script:
        "「『いろいろなことができる』はナシね！ 実際に『どこで』『何を』する場面を思い浮かべた？ スーパー？ 病院？ 授業中？ 2つだけ言ってみて！」",
    },
    {
      step: "STEP 3",
      time: "4〜5分",
      title: "まず For example, ＋ 主語＋動詞 のLv.1を完成させる",
      script:
        "「よし、それを For example, の後ろに『主語＋動詞』の完全な文で書こう！ カンマ忘れないでね。お、これだけで12語増えた！」",
    },
    {
      step: "STEP 4",
      time: "3〜4分",
      title: "such as への書き換えで品詞の違いを体に染み込ませる",
      script:
        "「今の文を such as を使って1文に縮めるとどうなる？ そう、後ろは名詞（または〜ing）だけ！ この2つの違いがわかれば例示は完璧！」",
    },
  ],
};

export default function HsWritingEp2ExamplesPage() {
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
            <PenTool size={14} /> 英作文特訓シリーズ｜Episode 2（高校生・英検2級対策／Sec.09 例示）
          </div>
          <h1>英作文特訓 Ep.2：「例示」で具体化する技術</h1>
          <p>
            Ep.1「理由」の次に最優先で身につけたい<strong>「例示（具体例）」</strong>の個別指導パック。
            <strong>For example, ＋ 完全な文</strong>と<strong>such as / like ＋ 名詞</strong>の使い分け、
            語数と説得力を一気に引き上げる例題5問×3段階模範解答、A4演習プリント一発印刷を収録しています。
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
              例示の3つの道具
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
              description="スマホやタブレットで読み取ると、英作文特訓 Ep.2（例示・例題5問・A4プリント印刷）をすぐに開けます。"
            />
          </div>
        </section>
      </div>

      <WritingBootcampStudio config={EP2_CONFIG} />
    </>
  );
}
