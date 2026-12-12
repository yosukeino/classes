"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Eye,
  EyeOff,
  Lightbulb,
  MessageSquare,
  PenTool,
  Printer,
  RotateCcw,
  Sparkles,
  Wrench,
} from "lucide-react";
import styles from "./page.module.css";

interface ExerciseItem {
  id: string;
  num: string;
  tag: string;
  topicTitle: string;
  focusBadge: string;
  promptEn: string;
  promptJa: string;
  vocabHints: { en: string; ja: string }[];
  weakIdea: {
    ja: string;
    teacherNudge: string;
  };
  strongIdea: {
    ja: string;
    whyBetter: string;
  };
  lv1: {
    label: string;
    en: string;
    ja: string;
  };
  lv2: {
    label: string;
    tool: string;
    en: string;
    ja: string;
  };
  lv3Textbook: {
    en: string;
    ja: string;
  };
  lv3Safe: {
    en: string;
    ja: string;
  };
  checkpoints: string[];
}

interface RoadmapItem {
  num: string;
  title: string;
  priority: "high" | "mid" | "skip";
  priorityLabel: string;
  tools: string;
  advice: string;
}

const EXERCISES: ExerciseItem[] = [
  {
    id: "q1-smartphone",
    num: "Q1",
    tag: "生活・健康",
    topicTitle: "スマホの夜間利用",
    focusBadge: "because / so ＋ 一般論 You",
    promptEn: "You should not use your smartphone late at night ...",
    promptJa: "夜遅くにスマートフォンを使うべきではない。なぜなら〜",
    vocabHints: [
      { en: "focus on 〜", ja: "〜に集中する" },
      { en: "enough sleep", ja: "十分な睡眠" },
      { en: "a lack of sleep", ja: "睡眠不足" },
      { en: "the next day", ja: "翌日" },
    ],
    weakIdea: {
      ja: "寝るのが遅くなるから（you go to bed late）",
      teacherNudge:
        "「夜遅く使うな→寝るのが遅くなる」はほぼ同じことの言い換え。その結果、次の日に何が困るのかまで言おう！",
    },
    strongIdea: {
      ja: "睡眠不足になり、翌日の授業に集中できなくなるから",
      whyBetter:
        "「夜ふかし」の先にある具体的なデメリット（授業への悪影響）まで踏み込むと一気に説得力が出る。",
    },
    lv1: {
      label: "Lv.1 基本（because・2級合格の土台）",
      en: "You should not use your smartphone late at night because you cannot focus on your classes the next day.",
      ja: "翌日の授業に集中できなくなるので、夜遅くにスマホを使うべきではない。",
    },
    lv2: {
      label: "Lv.2 道具チェンジ（so：原因 → 結論）",
      tool: "so",
      en: "You need enough sleep to focus on your classes, so you should not use your smartphone late at night.",
      ja: "授業に集中するには十分な睡眠が必要なので、夜遅くにスマホを使うべきではない。",
    },
    lv3Textbook: {
      en: "You should not use your smartphone late at night because you cannot focus on your classes the next day, especially when you have an important test.",
      ja: "翌日の授業に集中できなくなるので、特に大事なテストがあるときは、夜遅くにスマホを使うべきではない。",
    },
    lv3Safe: {
      en: "You should not use your smartphone late at night because it causes a lack of sleep. As a result, you cannot focus on your classes the next day.",
      ja: "睡眠不足を引き起こすため、夜遅くにスマホを使うべきではない。その結果、翌日の授業に集中できなくなる。",
    },
    checkpoints: [
      "途中で because I cannot focus... のように主語が I にズレていないか（一般論は you で統一）。",
      "because を文頭に置いた場合：文法ミスではないが、理由を強調するために「後ろ置き」を基本型にしよう。",
    ],
  },
  {
    id: "q2-public-transport",
    num: "Q2",
    tag: "環境・社会",
    topicTitle: "公共交通機関の利用",
    focusBadge: "because of / due to ＋ 名詞",
    promptEn: "People should use public transportation more often ...",
    promptJa: "人々はもっと頻繁に公共交通機関を使うべきだ。なぜなら〜",
    vocabHints: [
      { en: "reduce 〜", ja: "〜を減らす" },
      { en: "air pollution", ja: "大気汚染" },
      { en: "serious", ja: "深刻な" },
      { en: "protect the environment", ja: "環境を守る" },
    ],
    weakIdea: {
      ja: "環境にいいから（it is good for the environment）",
      teacherNudge:
        "便利だけど抽象的すぎる！「環境にどう良いのか？（何を減らせるのか？）」を1段階だけ具体化してみよう。",
    },
    strongIdea: {
      ja: "大気汚染を減らすのに役立つから",
      whyBetter:
        "「環境」→「大気汚染を減らす」と具体化することで、英検2級の内容評価がぐっと安定する。",
    },
    lv1: {
      label: "Lv.1 基本（because・2級合格の土台）",
      en: "People should use public transportation more often because it helps reduce air pollution.",
      ja: "大気汚染を減らすのに役立つので、人々はもっと頻繁に公共交通機関を使うべきだ。",
    },
    lv2: {
      label: "Lv.2 道具チェンジ（because of / due to ＋ 名詞）",
      tool: "because of / due to",
      en: "People should use public transportation more often because of serious air pollution.",
      ja: "深刻な大気汚染のため、人々はもっと頻繁に公共交通機関を使うべきだ。（due to the growing problem of air pollution でもOK）",
    },
    lv3Textbook: {
      en: "People should use public transportation more often because it helps reduce air pollution, especially when they travel short distances in big cities.",
      ja: "大気汚染を減らすのに役立つので、特に大都市で短距離を移動するときは、もっと頻繁に公共交通機関を使うべきだ。",
    },
    lv3Safe: {
      en: "People should use public transportation more often because it helps reduce air pollution. If fewer people drive cars, we can protect the environment.",
      ja: "大気汚染を減らすのに役立つので、もっと頻繁に公共交通機関を使うべきだ。車を運転する人が減れば、環境を守ることができる。",
    },
    checkpoints: [
      "× because of it reduces air pollution のように、because of / due to の後ろに「主語＋動詞（文）」を置いていないか必ずチェック！",
      "public transportation（不可算名詞）を受ける代名詞は単数の it。",
    ],
  },
  {
    id: "q3-part-time-job",
    num: "Q3",
    tag: "学校・進路",
    topicTitle: "高校生のアルバイト",
    focusBadge: "複数主語 they ＋ so 書き換え",
    promptEn: "High school students should have part-time jobs ...",
    promptJa: "高校生はアルバイトをするべきだ。なぜなら〜",
    vocabHints: [
      { en: "communication skills", ja: "コミュニケーション力" },
      { en: "people of different ages", ja: "異なる年代の人々" },
      { en: "experience", ja: "経験" },
      { en: "future career", ja: "将来の仕事・キャリア" },
    ],
    weakIdea: {
      ja: "お金が稼げるから（they can earn money）",
      teacherNudge:
        "それだけだと「遊びたいだけ？」に見えて弱い。親や先生も納得する「お金以外に身につく力」を挙げてみよう。",
    },
    strongIdea: {
      ja: "大切なコミュニケーション能力や社会性を学べるから",
      whyBetter:
        "「学校では得にくい学び・将来へのメリット」を理由にすると、主張の説得力が一気に上がる。",
    },
    lv1: {
      label: "Lv.1 基本（because・2級合格の土台）",
      en: "High school students should have part-time jobs because they can learn important communication skills.",
      ja: "大切なコミュニケーション能力を学べるので、高校生はアルバイトをするべきだ。",
    },
    lv2: {
      label: "Lv.2 道具チェンジ（so：原因 → 結論）",
      tool: "so",
      en: "Working part-time helps teenagers learn important communication skills, so high school students should have part-time jobs.",
      ja: "アルバイトは10代が大切なコミュニケーション能力を学ぶ助けになるので、高校生はアルバイトをするべきだ。",
    },
    lv3Textbook: {
      en: "High school students should have part-time jobs because they can learn important communication skills, especially when they work with people of different ages.",
      ja: "特に異なる年代の人々と一緒に働くときに大切なコミュニケーション能力を学べるので、高校生はアルバイトをするべきだ。",
    },
    lv3Safe: {
      en: "High school students should have part-time jobs because they can learn important communication skills. This experience will be very useful in their future careers.",
      ja: "大切なコミュニケーション能力を学べるので、高校生はアルバイトをするべきだ。この経験は将来のキャリアでとても役立つだろう。",
    },
    checkpoints: [
      "High school students（複数）を後ろで they / their で一貫して受けているか（途中で we や he にズレない）。",
      "part-time job は数えられる名詞なので、a part-time job または複数形 part-time jobs にする。",
    ],
  },
  {
    id: "q4-online-classes",
    num: "Q4",
    tag: "教育・IT",
    topicTitle: "オンライン授業のメリット",
    focusBadge: "thanks to ＋ 名詞（良い理由）",
    promptEn: "Online classes are useful for students ...",
    promptJa: "オンライン授業は生徒にとって便利だ。なぜなら〜",
    vocabHints: [
      { en: "save time", ja: "時間を節約する" },
      { en: "commute to school", ja: "通学する" },
      { en: "far from school", ja: "学校から遠くに" },
      { en: "extra time", ja: "余った時間" },
    ],
    weakIdea: {
      ja: "家で受けられるから（they can take classes at home）",
      teacherNudge:
        "「オンライン＝家で受けられる」は事実の説明だけ。家で受けられると、生徒にとって具体的に何がどう得なの？",
    },
    strongIdea: {
      ja: "通学時間を節約でき、勉強や休養に時間を使えるから",
      whyBetter:
        "「時間の節約」は英検2級のあらゆるテーマで使い回せる万能の理由ネタ。",
    },
    lv1: {
      label: "Lv.1 基本（because・2級合格の土台）",
      en: "Online classes are useful for students because they can save a lot of time.",
      ja: "たくさんの時間を節約できるので、オンライン授業は生徒にとって便利だ。",
    },
    lv2: {
      label: "Lv.2 道具チェンジ（thanks to ＋ 名詞：良い理由）",
      tool: "thanks to",
      en: "Students can save a lot of time thanks to online classes.",
      ja: "オンライン授業のおかげで、生徒はたくさんの時間を節約できる。",
    },
    lv3Textbook: {
      en: "Online classes are useful for students because they can save time, especially when they live far from school or the weather is bad.",
      ja: "特に学校から遠くに住んでいるときや悪天候のときに時間を節約できるので、オンライン授業は生徒にとって便利だ。",
    },
    lv3Safe: {
      en: "Online classes are useful for students because they do not need to commute to school. They can use that extra time to study or rest.",
      ja: "通学する必要がないため、オンライン授業は生徒にとって便利だ。その余った時間を勉強や休養に使うことができる。",
    },
    checkpoints: [
      "thanks to（〜のおかげで）は「ポジティブな結果」の理由限定！悪い結果には because of / due to を使う。",
      "このテーマは Chapter 1 のセクション03（条件）・07（対比）でも再登場するため、ここで基本語彙を仕込んでおくと後が楽になる。",
    ],
  },
  {
    id: "q5-reading-books",
    num: "Q5",
    tag: "日常・学習",
    topicTitle: "読書の習慣",
    focusBadge: "動名詞主語 ＋ 一般論 You 総仕上げ",
    promptEn: "You should read books regularly ...",
    promptJa: "定期的に本を読むべきだ。なぜなら〜",
    vocabHints: [
      { en: "improve 〜", ja: "〜を向上させる" },
      { en: "vocabulary", ja: "語彙力" },
      { en: "various topics", ja: "さまざまな話題" },
      { en: "express your ideas", ja: "自分の考えを表現する" },
    ],
    weakIdea: {
      ja: "面白いから／知識が増えるから（it is fun / you can get knowledge）",
      teacherNudge:
        "「知識が増える」をもう1歩だけ具体的に！本を読むとどんな力がついて、日常で何がうまくできるようになる？",
    },
    strongIdea: {
      ja: "語彙力や思考力が高まり、自分の考えをうまく伝えられるようになるから",
      whyBetter:
        "「語彙力・思考力 → 表現力」と因果がつながると、説得力のある論理になる。",
    },
    lv1: {
      label: "Lv.1 基本（because・2級合格の土台）",
      en: "You should read books regularly because reading improves your vocabulary and thinking skills.",
      ja: "読書は語彙力と思考力を高めてくれるので、定期的に本を読むべきだ。",
    },
    lv2: {
      label: "Lv.2 道具チェンジ（so：原因 → 結論）",
      tool: "so",
      en: "Reading improves your vocabulary and thinking skills, so you should read books regularly.",
      ja: "読書は語彙力と思考力を高めてくれるので、定期的に本を読むべきだ。",
    },
    lv3Textbook: {
      en: "You should read books regularly because reading improves your vocabulary, especially when you read books on various topics.",
      ja: "特にさまざまな話題の本を読むと語彙力が高まるので、定期的に本を読むべきだ。",
    },
    lv3Safe: {
      en: "You should read books regularly because reading improves your vocabulary. As a result, you will be able to express your ideas more clearly.",
      ja: "読書は語彙力を高めてくれるので、定期的に本を読むべきだ。その結果、自分の考えをより明確に表現できるようになる。",
    },
    checkpoints: [
      "× because read books improves... のように動詞の原形を主語にしてしまうのは2級不合格層の超定番ミス！動名詞 reading にするか、because you can improve... と人主語にする。",
      "一般論の you / your が最後までブレていないか確認。",
    ],
  },
];

const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    num: "01",
    title: "理由",
    priority: "high",
    priorityLabel: "★ 最優先（今回）",
    tools: "because / so / because of / due to / thanks to",
    advice:
      "英検2級ライティングの命。まずは「当たり前の理由」から卒業し、品詞ミスと主語ズレ（一般論の you / they）をゼロにする。",
  },
  {
    num: "02",
    title: "譲歩",
    priority: "mid",
    priorityLabel: "△ 余裕があれば",
    tools: "even if / although / no matter + 疑問詞",
    advice:
      "反対意見に配慮できると内容点が上がるが、まずは even if（たとえ〜でも）の1つだけで十分。",
  },
  {
    num: "03",
    title: "条件",
    priority: "high",
    priorityLabel: "★ 最優先",
    tools: "if / unless / as long as",
    advice:
      "理由を広げるときの必須パーツ。まずは基本の if を使って「もし〜なら、…できる」をミスなく書けるようにする。",
  },
  {
    num: "04",
    title: "手段",
    priority: "high",
    priorityLabel: "★ 最優先",
    tools: "by ~ing / if",
    advice:
      "by ~ing は「意味上の主語」が文の主語と一致しないと減点（× Your dream will come true by working hard）。迷ったら if に逃げるのが2級の安全策。",
  },
  {
    num: "05",
    title: "目的",
    priority: "high",
    priorityLabel: "★ 最優先",
    tools: "to不定詞 / so that S can ...",
    advice:
      "主語が同じなら to 不定詞、途中で主語が変わるなら so that S can/will ... を使う。2級の理由説明で大活躍する。",
  },
  {
    num: "06",
    title: "対置",
    priority: "mid",
    priorityLabel: "△ 余裕があれば",
    tools: "instead of / rather than / without",
    advice:
      "「AではなくB」を言えるとかっこいい。まずは instead of + 名詞 / ~ing に絞って導入すると定着しやすい。",
  },
  {
    num: "07",
    title: "対比",
    priority: "mid",
    priorityLabel: "△ 余裕があれば",
    tools: "while / on the other hand / unlike",
    advice:
      "テキスト推奨の unlike は比較対象の形を揃えるのがやや難しい。2級ではまず while や On the other hand, を安全に使うのもアリ。",
  },
  {
    num: "08",
    title: "傍証",
    priority: "skip",
    priorityLabel: "× 今はスキップ",
    tools: "like / just like / as",
    advice:
      "たとえ話（アナロジー）は高度な表現で、2級不合格層が無理に使うと不自然な直訳になりやすい。今は後回しでOK。",
  },
  {
    num: "09",
    title: "例示",
    priority: "high",
    priorityLabel: "★ 最優先（次回候補）",
    tools: "For example, + 文 / such as + 名詞",
    advice:
      "Ep.2に最適！For example, の後ろは「完全な文」で続けるだけで語数と具体性が一気に稼げる。名詞列挙の such as と混同させない。",
  },
  {
    num: "10",
    title: "焦点化（強調）(1)",
    priority: "skip",
    priorityLabel: "× 今はスキップ",
    tools: "It is ... that ...",
    advice:
      "難関大の自由英作文向け。英検2級では強調構文を使わなくても満点近く取れるため、文法ミスの種を増やさない。",
  },
  {
    num: "11",
    title: "焦点化（強調）(2)",
    priority: "skip",
    priorityLabel: "× 今はスキップ",
    tools: "All / What / The only thing ... is (to) V",
    advice:
      "同上。準1級や国公立二次に進む段階で取り組めば十分。",
  },
  {
    num: "12",
    title: "仮定法",
    priority: "skip",
    priorityLabel: "× 今はスキップ",
    tools: "If S + 過去形, S + would / could ...",
    advice:
      "時制の一致と現実の事実（直説法）の混在はミスが多発する。まずは直説法（現在・未来）で正確に理由を書ける土台を優先。",
  },
];

const FOUR_TRAPS = [
  {
    num: "01",
    title: "日本語的「以心伝心」＆トートロジー",
    desc: "「ヘルメットは頭を守るから」「夜遅く使うと寝るのが遅くなるから」のように、当たり前すぎる理由や言い換えで止まってしまう。",
  },
  {
    num: "02",
    title: "道具の偏りと品詞ミス",
    desc: "毎回 Because ..., ... しか使えない。逆に because of + 主語＋動詞 や due to + 文 のような品詞ミスで減点される。",
  },
  {
    num: "03",
    title: "一般論なのに主語が I / we にブレる",
    desc: "お題が一般論（You / People）なのに、理由の途中で I think や we should に切り替わってしまう（テキストp.4の重要ポイント）。",
  },
  {
    num: "04",
    title: "1文が短すぎる／長くしすぎて崩壊",
    desc: "because it is good. で終わって語数不足になるか、逆に1文を30語以上に伸ばして動詞が抜けたり時制が崩壊したりする。",
  },
];

const COACHING_STEPS = [
  {
    step: "STEP 1",
    time: "2〜3分",
    title: "日本語で理由を2つ出し「Which is better?」で選ぶ",
    script:
      "「まず日本語で理由を2つ言ってみて！ …その第1案、『なんで？』って小学生に聞かれたらもう1回説明が必要じゃない？ 相手が『たしかに！』と思う方はどっち？」",
  },
  {
    step: "STEP 2",
    time: "1分",
    title: "書く前に「主語」と「道具」を宣言させる",
    script:
      "「これはあなた個人の話？ みんなに当てはまる一般論？（→ you か they で固定！） 今回は because（後ろに文）・so（原因→結論）・because of（後ろに名詞）のどれで行く？」",
  },
  {
    step: "STEP 3",
    time: "4〜5分",
    title: "まずLv.1（中学単語でミスゼロの1文）を完成させて即ほめる",
    script:
      "「難しい単語は使わなくてOK！『集中できない』『時間を節約できる』を一番カンタンな英語で言ってみよう。うん、これでまず合格ラインの1文ができた！」",
  },
  {
    step: "STEP 4",
    time: "3〜5分",
    title: "道具チェンジ（書き換え）＋ 1クッション足して語数UP",
    script:
      "「今の文を so に変えると順番はどうなる？ …OK！最後に『特にどんなとき？ (especially when ...)』か『その結果どうなる？ (2文目)』を1つだけ足してみよう！」",
  },
];

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function WritingEp1Studio() {
  const [teacherMode, setTeacherMode] = useState(false);
  const [activeId, setActiveId] = useState<string>(EXERCISES[0].id);
  const [showAllExercises, setShowAllExercises] = useState(false);

  // Per-exercise reveal states (only used when teacherMode is false)
  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedIdeas, setRevealedIdeas] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  // Student live draft + self-checklist per exercise
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [checks, setChecks] = useState<Record<string, [boolean, boolean, boolean]>>({});

  // Roadmap filter
  const [roadmapFilter, setRoadmapFilter] = useState<"all" | "high" | "mid" | "skip">("all");

  const visibleExercises = useMemo(() => {
    if (showAllExercises) return EXERCISES;
    return EXERCISES.filter((ex) => ex.id === activeId);
  }, [activeId, showAllExercises]);

  const filteredRoadmap = useMemo(() => {
    if (roadmapFilter === "all") return ROADMAP_ITEMS;
    return ROADMAP_ITEMS.filter((item) => item.priority === roadmapFilter);
  }, [roadmapFilter]);

  const toggleRecord = (
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    id: string
  ) => {
    setter((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCheck = (id: string, idx: 0 | 1 | 2) => {
    setChecks((prev) => {
      const current: [boolean, boolean, boolean] = prev[id] ?? [false, false, false];
      const next: [boolean, boolean, boolean] = [...current] as [boolean, boolean, boolean];
      next[idx] = !next[idx];
      return { ...prev, [id]: next };
    });
  };

  const resetDraft = (id: string) => {
    setDrafts((prev) => ({ ...prev, [id]: "" }));
    setChecks((prev) => ({ ...prev, [id]: [false, false, false] }));
  };

  return (
    <>
      <div className="print-hide">
      {/* Candid Strategy Callout */}
      <div className={styles.scopeCallout}>
        <strong>この講座の設計方針（英検2級リベンジ生向け）：</strong>
        『英作文ハイパートレーニング』Chapter 1は本来、難関大入試レベルの「長い1文」を作る教材です。
        英検2級リベンジ生に対しては、全12セクションを順番にやるのではなく、まず<strong>セクション01「理由」</strong>をミスゼロで書けるようにし、
        <strong>「1文は15〜20語以内・語数を伸ばすなら2文に分ける安全策」</strong>も併せて身につけるのが最短ルートです。
      </div>

      {/* SECTION 1: 3 Tools */}
      <div id="tools" className="section-head" style={{ marginTop: "8px" }}>
        <h2>
          <Wrench size={22} color="#0d9488" />
          1. 理由を表す「3つの道具」と2大ワナ
        </h2>
        <span className="section-sub">
          まずは「後ろに文が来るか、名詞が来るか」の品詞ルールを完全に固定します
        </span>
      </div>

      <section className={styles.toolsGrid}>
        <article className={`${styles.toolCard} ${styles.toolCardBlue}`}>
          <div className={styles.toolHeader}>
            <span className="badge badge-blue">道具①｜基本・理由を強調</span>
            <div className={styles.toolKeyword}>because</div>
          </div>
          <div className={styles.toolFormula}>
            <span className={styles.pillDark}>結論（文）</span>
            <span>＋</span>
            <span className={styles.pillAccentBlue}>because</span>
            <span>＋</span>
            <span className={styles.pillSoftBlue}>理由（主語＋動詞）</span>
          </div>
          <p className={styles.toolDesc}>
            従属接続詞。<strong>文の後ろに置いて理由を強調</strong>するのが基本型。
            文頭に <code>Because ..., ...</code> と置くとやや座りが悪くなるため、まずは後ろ置きを習慣化する。
          </p>
          <div className={styles.toolExample}>
            I stayed home <strong>because</strong> it was raining.
          </div>
        </article>

        <article className={`${styles.toolCard} ${styles.toolCardTeal}`}>
          <div className={styles.toolHeader}>
            <span className="badge badge-teal">道具②｜原因→結論の順</span>
            <div className={styles.toolKeyword}>, so</div>
          </div>
          <div className={styles.toolFormula}>
            <span className={styles.pillSoftTeal}>理由（主語＋動詞）</span>
            <span>＋</span>
            <span className={styles.pillAccentTeal}>, so</span>
            <span>＋</span>
            <span className={styles.pillDark}>結論（文）</span>
          </div>
          <p className={styles.toolDesc}>
            等位接続詞。日本語の「〜だから、…」と語順が同じで実は一番使いやすいのに、生徒が使えていない最強の道具。
            <strong>結論をやや強調</strong>したいときにも◎。
          </p>
          <div className={styles.toolExample}>
            It was raining<strong>, so</strong> I stayed home.
          </div>
        </article>

        <article className={`${styles.toolCard} ${styles.toolCardAmber}`}>
          <div className={styles.toolHeader}>
            <span className={styles.badgeAmber}>道具③｜後ろは「名詞」だけ！</span>
            <div className={styles.toolKeyword}>because of / due to / thanks to</div>
          </div>
          <div className={styles.toolFormula}>
            <span className={styles.pillDark}>結論（文）</span>
            <span>＋</span>
            <span className={styles.pillAccentAmber}>前置詞句</span>
            <span>＋</span>
            <span className={styles.pillSoftAmber}>名詞（カタマリ）</span>
          </div>
          <p className={styles.toolDesc}>
            後ろに<strong>主語＋動詞を置くのは絶対NG</strong>。
            <code>due to</code> はフォーマル寄り、<code>thanks to</code>（〜のおかげで）は<strong>ポジティブな理由限定</strong>で使う。
          </p>
          <div className={styles.toolExample}>
            The game was canceled <strong>due to</strong> the rain.
          </div>
        </article>
      </section>

      <section className={styles.trapsBanner}>
        <div className={styles.trapBox}>
          <div className={styles.trapBoxTitle}>
            <AlertTriangle size={16} />
            鉄則①：一般論で主語を I / we にブレさせない
          </div>
          <p>
            お題が <code>You must...</code> や <code>People should...</code> のような一般論のとき、
            理由の途中で <code>because I ...</code> に変えるのはNG。
            <strong>「一般論の you」</strong>または<strong>「複数名詞（People / Students）→ they」</strong>で最後まで揃える。
          </p>
        </div>
        <div className={styles.trapBox}>
          <div className={styles.trapBoxTitle}>
            <Lightbulb size={16} />
            鉄則②：語数UPは「especially when」か「2文分割」で安全に
          </div>
          <p>
            テキスト流の <code>... because 〜, especially when ...</code>（1文で伸ばす）は強力だが、
            2級リベンジ生は1文が長すぎると文法が崩れやすい。
            <strong>2文目（<code>As a result,</code> / <code>For example,</code>）に分ける安全策</strong>も必ずセットで持つ。
          </p>
        </div>
      </section>

      {/* SECTION 2: Interactive 5 Exercises */}
      <div id="practice" className="section-head">
        <h2>
          <Sparkles size={22} color="#1d4ed8" />
          2. 実践トレーニング：例題5問＆3段階模範解答
        </h2>
        <span className="section-sub">
          個別指導の画面共有にもそのまま使えます（生徒演習モードでは解答を隠せます）
        </span>
      </div>

      {/* Control Bar */}
      <div className={styles.controlBar}>
        <div className={styles.modeGroup}>
          <button
            type="button"
            className={`${styles.modeBtn} ${!teacherMode ? styles.modeBtnActive : ""}`}
            onClick={() => setTeacherMode(false)}
          >
            <EyeOff size={15} />
            生徒と演習モード（解答を隠す）
          </button>
          <button
            type="button"
            className={`${styles.modeBtn} ${teacherMode ? styles.modeBtnActiveTeal : ""}`}
            onClick={() => setTeacherMode(true)}
          >
            <Eye size={15} />
            講師カンペモード（すべて表示）
          </button>
        </div>

        <div className={styles.rightActions}>
          <button
            type="button"
            className={styles.printBarBtn}
            onClick={() => window.print()}
          >
            <Printer size={15} />
            A4プリントを一発印刷
          </button>
          <button
            type="button"
            className={styles.listToggleBtn}
            onClick={() => setShowAllExercises((prev) => !prev)}
          >
            {showAllExercises ? "1問ずつタブ表示に戻す" : "全5問を一覧で並べる"}
          </button>
        </div>
      </div>

      {/* Question Selector Tabs */}
      {!showAllExercises && (
        <div className={styles.qTabs} role="tablist" aria-label="例題セレクター">
          {EXERCISES.map((ex) => {
            const isActive = ex.id === activeId;
            const hasDraft = Boolean(drafts[ex.id]?.trim());
            return (
              <button
                key={ex.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.qTab} ${isActive ? styles.qTabActive : ""}`}
                onClick={() => setActiveId(ex.id)}
              >
                <span className={styles.qTabNum}>{ex.num}</span>
                <span className={styles.qTabTitle}>{ex.topicTitle}</span>
                {hasDraft && <span className={styles.qTabDot} title="下書きあり" />}
              </button>
            );
          })}
        </div>
      )}

      {/* Exercise Cards */}
      <div className={styles.exerciseStack}>
        {visibleExercises.map((ex) => {
          const isHintsOpen = teacherMode || Boolean(revealedHints[ex.id]);
          const isIdeaOpen = teacherMode || Boolean(revealedIdeas[ex.id]);
          const isAnsOpen = teacherMode || Boolean(revealedAnswers[ex.id]);
          const draft = drafts[ex.id] ?? "";
          const wordCount = countWords(draft);
          const itemChecks = checks[ex.id] ?? [false, false, false];

          return (
            <article key={ex.id} className={styles.exCard}>
              {/* Header */}
              <div className={styles.exCardHead}>
                <div className={styles.exTitleGroup}>
                  <span className={styles.exNumBadge}>{ex.num}</span>
                  <div>
                    <div className={styles.exMetaRow}>
                      <span className={styles.exTag}>{ex.tag}</span>
                      <span className={styles.exFocus}>{ex.focusBadge}</span>
                    </div>
                    <h3 className={styles.exTitle}>{ex.topicTitle}</h3>
                  </div>
                </div>
              </div>

              <div className={styles.exCardBody}>
                {/* Prompt Box */}
                <div className={styles.promptBox}>
                  <div className={styles.promptLabel}>お題（主張に理由をつなげよう）</div>
                  <div className={styles.promptEn}>{ex.promptEn}</div>
                  <div className={styles.promptJa}>{ex.promptJa}</div>
                </div>

                {/* Live Writing Area + Word Counter + Self-check */}
                <div className={styles.workspaceBox}>
                  <div className={styles.workspaceHead}>
                    <span className={styles.workspaceTitle}>
                      <PenTool size={15} />
                      ここに英作文を書いてみよう（口頭メモ・添削用にも）
                    </span>
                    <div className={styles.wordCountWrap}>
                      <span
                        className={`${styles.wordCountBadge} ${
                          wordCount >= 14 ? styles.wordCountGood : ""
                        }`}
                      >
                        {wordCount} words
                      </span>
                      {draft && (
                        <button
                          type="button"
                          className={styles.clearBtn}
                          onClick={() => resetDraft(ex.id)}
                          title="入力をクリア"
                        >
                          <RotateCcw size={13} />
                          クリア
                        </button>
                      )}
                    </div>
                  </div>
                  <textarea
                    className={styles.draftArea}
                    rows={3}
                    placeholder={`例）${ex.promptEn.replace("...", "because ...")}`}
                    value={draft}
                    onChange={(e) =>
                      setDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))
                    }
                  />
                  <div className={styles.selfCheckRow}>
                    <span className={styles.selfCheckLabel}>書き終えたら3チェック：</span>
                    {[
                      "①品詞（because＋文 / because of＋名詞）",
                      "②主語ブレなし（you / they 統一）",
                      "③「なんで？」と再質問されない具体性",
                    ].map((label, idx) => {
                      const checkIdx = idx as 0 | 1 | 2;
                      const checked = itemChecks[checkIdx];
                      return (
                        <label
                          key={label}
                          className={`${styles.checkChip} ${
                            checked ? styles.checkChipDone : ""
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCheck(ex.id, checkIdx)}
                          />
                          <span>{label}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Accordion 1: Vocab Hints */}
                <div className={styles.revealBlock}>
                  <button
                    type="button"
                    className={styles.revealBtn}
                    onClick={() => toggleRecord(setRevealedHints, ex.id)}
                    aria-expanded={isHintsOpen}
                  >
                    <span>
                      <strong>ヒント①</strong> 使える単語・フレーズ（中学〜2級レベル）
                    </span>
                    {isHintsOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {isHintsOpen && (
                    <div className={styles.revealContent}>
                      <div className={styles.vocabGrid}>
                        {ex.vocabHints.map((v) => (
                          <div key={v.en} className={styles.vocabChip}>
                            <span className={styles.vocabEn}>{v.en}</span>
                            <span className={styles.vocabJa}>{v.ja}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 2: Idea Comparison (Which is better?) */}
                <div className={styles.revealBlock}>
                  <button
                    type="button"
                    className={styles.revealBtn}
                    onClick={() => toggleRecord(setRevealedIdeas, ex.id)}
                    aria-expanded={isIdeaOpen}
                  >
                    <span>
                      <strong>ヒント②</strong> 理由のアイデア比較（Which is better? ＆ 講師の問いかけ）
                    </span>
                    {isIdeaOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {isIdeaOpen && (
                    <div className={styles.revealContent}>
                      <div className={styles.ideaGrid}>
                        <div className={styles.ideaWeak}>
                          <div className={styles.ideaBadgeWeak}>△ ありがち・弱い第1案</div>
                          <div className={styles.ideaMain}>{ex.weakIdea.ja}</div>
                          <p className={styles.ideaNote}>
                            <strong>先生の問いかけ：</strong>
                            {ex.weakIdea.teacherNudge}
                          </p>
                        </div>
                        <div className={styles.ideaStrong}>
                          <div className={styles.ideaBadgeStrong}>◎ 説得力ある第2案</div>
                          <div className={styles.ideaMain}>{ex.strongIdea.ja}</div>
                          <p className={styles.ideaNote}>
                            <strong>ここが強い：</strong>
                            {ex.strongIdea.whyBetter}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Accordion 3: 3-Level Model Answers & Checkpoints */}
                <div className={`${styles.revealBlock} ${styles.revealBlockAns}`}>
                  <button
                    type="button"
                    className={`${styles.revealBtn} ${styles.revealBtnAns}`}
                    onClick={() => toggleRecord(setRevealedAnswers, ex.id)}
                    aria-expanded={isAnsOpen}
                  >
                    <span>
                      <strong>模範解答（Lv.1〜Lv.3）＆ 添削チェックポイント</strong>を見る
                    </span>
                    {isAnsOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                  </button>
                  {isAnsOpen && (
                    <div className={styles.revealContent}>
                      <div className={styles.answerStack}>
                        {/* Lv.1 */}
                        <div className={styles.answerCard}>
                          <div className={styles.answerCardTop}>
                            <span className="badge badge-blue">{ex.lv1.label}</span>
                            <span className={styles.wcMini}>
                              {countWords(ex.lv1.en)} words
                            </span>
                          </div>
                          <p className={styles.answerEn}>{ex.lv1.en}</p>
                          <p className={styles.answerJa}>{ex.lv1.ja}</p>
                        </div>

                        {/* Lv.2 */}
                        <div className={styles.answerCard}>
                          <div className={styles.answerCardTop}>
                            <span className="badge badge-teal">{ex.lv2.label}</span>
                            <span className={styles.wcMini}>
                              {countWords(ex.lv2.en)} words
                            </span>
                          </div>
                          <p className={styles.answerEn}>{ex.lv2.en}</p>
                          <p className={styles.answerJa}>{ex.lv2.ja}</p>
                        </div>

                        {/* Lv.3 Dual Comparison */}
                        <div className={styles.lv3Grid}>
                          <div className={styles.lv3Box}>
                            <div className={styles.answerCardTop}>
                              <span className={styles.badgeIndigo}>
                                Lv.3A｜テキスト流（1文＋especially when）
                              </span>
                              <span className={styles.wcMini}>
                                {countWords(ex.lv3Textbook.en)} words
                              </span>
                            </div>
                            <p className={styles.answerEn}>{ex.lv3Textbook.en}</p>
                            <p className={styles.answerJa}>{ex.lv3Textbook.ja}</p>
                          </div>

                          <div className={`${styles.lv3Box} ${styles.lv3BoxSafe}`}>
                            <div className={styles.answerCardTop}>
                              <span className={styles.badgeGreen}>
                                Lv.3B｜英検2級安全策（2文に分割）
                              </span>
                              <span className={styles.wcMini}>
                                {countWords(ex.lv3Safe.en)} words
                              </span>
                            </div>
                            <p className={styles.answerEn}>{ex.lv3Safe.en}</p>
                            <p className={styles.answerJa}>{ex.lv3Safe.ja}</p>
                          </div>
                        </div>

                        {/* Checkpoints */}
                        <div className={styles.checkpointBox}>
                          <div className={styles.checkpointTitle}>
                            <CheckCircle2 size={15} />
                            個別指導・添削チェックポイント
                          </div>
                          <ul className={styles.checkpointList}>
                            {ex.checkpoints.map((cp) => (
                              <li key={cp}>{cp}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* SECTION 3: 1-on-1 Coaching Guide */}
      <div id="guide" className="section-head">
        <h2>
          <BookOpen size={22} color="#0f766e" />
          3. 個別指導ガイド（4大つまずき＆声かけフロー）
        </h2>
        <span className="section-sub">
          1問10〜15分で「答えを教えず、自分で気づかせる」個別指導プロトコル
        </span>
      </div>

      <section className="tips-grid" style={{ marginBottom: "22px" }}>
        {FOUR_TRAPS.map((trap) => (
          <div key={trap.num} className="tip-card">
            <div className="tip-num">{trap.num}</div>
            <div>
              <h3 className="tip-title">{trap.title}</h3>
              <p className="tip-desc">{trap.desc}</p>
            </div>
          </div>
        ))}
      </section>

      <section className={styles.flowCard}>
        <div className={styles.flowHead}>
          <h3>
            <MessageSquare size={18} color="#0d9488" />
            1問あたりの4ステップ指導フロー（声かけ台本つき）
          </h3>
          <span className="badge badge-teal">目安：1問 10〜15分</span>
        </div>
        <div className={styles.flowGrid}>
          {COACHING_STEPS.map((item) => (
            <div key={item.step} className={styles.flowStep}>
              <div className={styles.flowStepTop}>
                <span className={styles.flowStepBadge}>{item.step}</span>
                <span className={styles.flowTime}>{item.time}</span>
              </div>
              <h4 className={styles.flowStepTitle}>{item.title}</h4>
              <p className={styles.flowScript}>{item.script}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: Chapter 1 Roadmap */}
      <div id="roadmap" className="section-head">
        <h2>
          <Compass size={22} color="#1d4ed8" />
          4. Chapter 1（全12セクション）英検2級リベンジ生向け 優先順位マップ
        </h2>
        <span className="section-sub">
          全部を順番にやらず「2級合格に直結する5セクション」を最優先で固めます
        </span>
      </div>

      <div className={styles.filterBar}>
        {[
          { key: "all", label: "すべて（12）" },
          { key: "high", label: "★ 最優先（5）" },
          { key: "mid", label: "△ 余裕があれば（3）" },
          { key: "skip", label: "× 今はスキップ（4）" },
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            className={`${styles.filterBtn} ${
              roadmapFilter === tab.key ? styles.filterBtnActive : ""
            }`}
            onClick={() =>
              setRoadmapFilter(tab.key as "all" | "high" | "mid" | "skip")
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      <section className={styles.roadmapGrid}>
        {filteredRoadmap.map((item) => (
          <article
            key={item.num}
            className={`${styles.roadmapCard} ${
              item.priority === "high"
                ? styles.roadmapHigh
                : item.priority === "mid"
                ? styles.roadmapMid
                : styles.roadmapSkip
            }`}
          >
            <div className={styles.roadmapTop}>
              <div className={styles.roadmapNumTitle}>
                <span className={styles.roadmapNum}>Sec.{item.num}</span>
                <h3 className={styles.roadmapTitle}>{item.title}</h3>
              </div>
              <span
                className={
                  item.priority === "high"
                    ? styles.prioBadgeHigh
                    : item.priority === "mid"
                    ? styles.prioBadgeMid
                    : styles.prioBadgeSkip
                }
              >
                {item.priorityLabel}
              </span>
            </div>
            <div className={styles.roadmapTools}>{item.tools}</div>
            <p className={styles.roadmapAdvice}>{item.advice}</p>
          </article>
        ))}
      </section>
      </div>

      {/* PRINT-ONLY A4 WORKSHEET (~80% student writing area, ~20% prompts only) */}
      <div className="print-sheet-only">
        <section className={styles.printSheet} aria-label="A4印刷用演習プリント">
          <header className={styles.printHeader}>
            <h1 className={styles.printTitle}>
              英作文特訓 Ep.1「理由を述べる」演習プリント
            </h1>
            <div className={styles.printMeta}>
              <span>日付：　　 / 　　</span>
              <span>氏名：　　　　　　　　　　　　</span>
            </div>
          </header>

          <div className={styles.printQuestions}>
            {EXERCISES.map((ex) => (
              <div key={ex.id} className={styles.printQuestionBlock}>
                <div className={styles.printPromptRow}>
                  <span className={styles.printQNum}>{ex.num}</span>
                  <span className={styles.printPromptEn}>{ex.promptEn}</span>
                  <span className={styles.printPromptJa}>（{ex.promptJa}）</span>
                </div>
                <div className={styles.printAnswerBox}>
                  <div className={styles.printLine} />
                  <div className={styles.printLine} />
                  <div className={styles.printLine} />
                  <div className={styles.printLineLast} />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
