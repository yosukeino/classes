"use client";

import { useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Printer,
  RotateCcw,
  Scissors,
  Sparkles,
} from "lucide-react";
import {
  BACK_TRANSLATION_PROMPTS,
  type BackTranslationPrompt,
  type GradeKey,
} from "./data";
import styles from "./page.module.css";

type PrintJob =
  | { mode: "single"; promptId: string }
  | { mode: "grade"; grade: GradeKey }
  | { mode: "blank" };

const SLIDE_TITLES = [
  "1. タイトル＆ミッション",
  "2. ゲームの基本ルール",
  "3. じゃばら折りの手順",
  "4. 本番タイマー＆ターン進行",
  "5. 答え合わせのやり方",
  "6. お題オープン＆注目ポイント",
  "7. まとめ（なぜズレた？）",
];

const TURN_STEPS = [
  { key: "A", label: "STEP 1｜生徒A", task: "元の英語 → 日本語に訳す", fold: "書き終えたら『元の英語』を後ろへ折って隠す！" },
  { key: "B", label: "STEP 2｜生徒B", task: "生徒Aの日本語 → 英語に訳す", fold: "書き終えたら『生徒Aの和訳』を後ろへ折って隠す！" },
  { key: "C", label: "STEP 3｜生徒C", task: "生徒Bの英語 → 日本語に訳す", fold: "3人班はここでゴール！4人班は『生徒Bの英訳』を後ろへ折る！" },
  { key: "D", label: "STEP 4｜生徒D", task: "生徒Cの日本語 → 英語に戻す", fold: "全員完了！シートをびよーんと開いて答え合わせ！" },
];

function AccordionWorksheetPrintPage({
  prompt,
}: {
  prompt: BackTranslationPrompt | null;
}) {
  return (
    <section className={styles.printPage}>
      {/* Band 0: Original English */}
      <div className={styles.pPromptBand}>
        <div className={styles.pTopBar}>
          <span className={styles.pTitle}>
            和訳英訳伝言ゲーム ワークシート
            {prompt ? `｜お題 #${prompt.num}（${prompt.gradeLabel}）` : "（フリーお題用）"}
          </span>
          <span className={styles.pGroupMeta}>グループ名：＿＿＿＿＿＿＿＿</span>
        </div>
        <div className={styles.pOriginalBox}>
          <span className={styles.pOrigTag}>元の英語</span>
          {prompt ? (
            <span className={styles.pOrigText}>{prompt.english}</span>
          ) : (
            <span className={styles.pOrigBlank} />
          )}
        </div>
      </div>

      {/* Fold Line 1 */}
      <div className={styles.pFoldLine}>
        <span>▲ 生徒Aは書き終えたら、この線で上（元の英語）を後ろへ山折りにして隠す ▲</span>
      </div>

      {/* Band 1: Student A (EN -> JA) */}
      <div className={styles.pStepBand}>
        <div className={styles.pStepHead}>
          <span className={styles.pStepBadge}>STEP 1｜生徒A【和訳】</span>
          <span className={styles.pStepInst}>上の英語を日本語に訳そう（辞書なし・知らない単語は予想OK！）</span>
          <span className={styles.pStepName}>氏名：＿＿＿＿＿＿</span>
        </div>
        <div className={styles.pWriteBox}>
          <div className={styles.pWriteRow} />
          <div className={styles.pWriteRowLast} />
        </div>
      </div>

      {/* Fold Line 2 */}
      <div className={styles.pFoldLine}>
        <span>▲ 生徒Bは書き終えたら、この線で上（生徒Aの日本語）を後ろへ山折りにして隠す ▲</span>
      </div>

      {/* Band 2: Student B (JA -> EN) */}
      <div className={styles.pStepBand}>
        <div className={styles.pStepHead}>
          <span className={styles.pStepBadgeAlt}>STEP 2｜生徒B【英訳】</span>
          <span className={styles.pStepInst}>生徒Aの日本語だけを見て、英語に訳そう！</span>
          <span className={styles.pStepName}>氏名：＿＿＿＿＿＿</span>
        </div>
        <div className={styles.pWriteBox}>
          <div className={styles.pWriteRow} />
          <div className={styles.pWriteRowLast} />
        </div>
      </div>

      {/* Fold Line 3 */}
      <div className={styles.pFoldLine}>
        <span>▲ 4人班の生徒Cは書き終えたら、この線で上（生徒Bの英語）を後ろへ山折りにして隠す ▲</span>
      </div>

      {/* Band 3: Student C (EN -> JA) */}
      <div className={styles.pStepBand}>
        <div className={styles.pStepHead}>
          <span className={styles.pStepBadge}>STEP 3｜生徒C【和訳】</span>
          <span className={styles.pStepInst}>生徒Bの英語だけを見て、日本語に訳そう！（3人班はここでゴール！）</span>
          <span className={styles.pStepName}>氏名：＿＿＿＿＿＿</span>
        </div>
        <div className={styles.pWriteBox}>
          <div className={styles.pWriteRow} />
          <div className={styles.pWriteRowLast} />
        </div>
      </div>

      {/* Divider for 3-person vs 4-person */}
      <div className={styles.pDividerNote}>
        <span>▼ 3人班はここでシートを開いて発表！ ／ 4人班は下の STEP 4 で英語に戻してゴール！ ▼</span>
      </div>

      {/* Band 4: Student D (JA -> EN) */}
      <div className={styles.pStepBand}>
        <div className={styles.pStepHead}>
          <span className={styles.pStepBadgeAlt}>STEP 4｜生徒D【英訳・ゴール】</span>
          <span className={styles.pStepInst}>生徒Cの日本語だけを見て、英語に戻そう！（最後に元の英語と対決！）</span>
          <span className={styles.pStepName}>氏名：＿＿＿＿＿＿</span>
        </div>
        <div className={styles.pWriteBox}>
          <div className={styles.pWriteRow} />
          <div className={styles.pWriteRowLast} />
        </div>
      </div>
    </section>
  );
}

export function BackTranslationGameHub() {
  const [gradeFilter, setGradeFilter] = useState<"all" | GradeKey>("all");
  const [selectedId, setSelectedId] = useState<string>(BACK_TRANSLATION_PROMPTS[0].id);
  const [printJob, setPrintJob] = useState<PrintJob>({
    mode: "single",
    promptId: BACK_TRANSLATION_PROMPTS[0].id,
  });

  // Slideshow & Live Timer state
  const [slideIdx, setSlideIdx] = useState<number>(0);
  const [theaterMode, setTheaterMode] = useState<boolean>(false);
  const [turnIdx, setTurnIdx] = useState<number>(0);
  const [durationSec, setDurationSec] = useState<number>(90);
  const [remainingSec, setRemainingSec] = useState<number>(90);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [revealAnswerOnSlide, setRevealAnswerOnSlide] = useState<boolean>(false);

  const selectedPrompt = useMemo(
    () =>
      BACK_TRANSLATION_PROMPTS.find((p) => p.id === selectedId) ??
      BACK_TRANSLATION_PROMPTS[0],
    [selectedId]
  );

  const selectedGradeCount = useMemo(
    () =>
      BACK_TRANSLATION_PROMPTS.filter((p) => p.grade === selectedPrompt.grade)
        .length,
    [selectedPrompt.grade]
  );

  const gradeCounts = useMemo(
    () => ({
      all: BACK_TRANSLATION_PROMPTS.length,
      j1: BACK_TRANSLATION_PROMPTS.filter((p) => p.grade === "j1").length,
      j2: BACK_TRANSLATION_PROMPTS.filter((p) => p.grade === "j2").length,
      j3: BACK_TRANSLATION_PROMPTS.filter((p) => p.grade === "j3").length,
    }),
    []
  );

  const filteredPrompts = useMemo(() => {
    if (gradeFilter === "all") return BACK_TRANSLATION_PROMPTS;
    return BACK_TRANSLATION_PROMPTS.filter((p) => p.grade === gradeFilter);
  }, [gradeFilter]);

  // Countdown tick
  useEffect(() => {
    if (!isRunning) return;
    if (remainingSec <= 0) {
      setIsRunning(false);
      return;
    }
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning, remainingSec]);

  // Keyboard navigation in theater mode
  useEffect(() => {
    if (!theaterMode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setSlideIdx((i) => Math.min(SLIDE_TITLES.length - 1, i + 1));
      } else if (e.key === "ArrowLeft") {
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Escape") {
        setTheaterMode(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [theaterMode]);

  const setPresetSeconds = (sec: number) => {
    setIsRunning(false);
    setDurationSec(sec);
    setRemainingSec(sec);
  };

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  };

  const triggerPrint = (job: PrintJob) => {
    flushSync(() => {
      setPrintJob(job);
    });
    window.print();
  };

  const activeTurn = TURN_STEPS[turnIdx];

  const renderSlideBody = () => {
    switch (slideIdx) {
      case 0:
        return (
          <div className={styles.slideCenter}>
            <span className={styles.slidePill}>英語アクティビティ｜中1〜中3</span>
            <h2 className={styles.slideHeroTitle}>和訳英訳 伝言ゲーム</h2>
            <p className={styles.slideHeroSub}>Back-Translation Telephone Game</p>
            <div className={styles.slideRelayFlow}>
              <span className={styles.relayChipOrig}>元の英語</span>
              <span>→</span>
              <span className={styles.relayChipJa}>A 和訳</span>
              <span>→</span>
              <span className={styles.relayChipEn}>B 英訳</span>
              <span>→</span>
              <span className={styles.relayChipJa}>C 和訳</span>
              <span>→</span>
              <span className={styles.relayChipEn}>D 英訳</span>
            </div>
            <p className={styles.slideFootNote}>
              意味がズレるほど大爆笑！ズレた理由がそのまま英語の重要文法になる！
            </p>
          </div>
        );

      case 1:
        return (
          <div className={styles.slideContent}>
            <h3 className={styles.slideHeading}>ゲームの基本ルール（4つの約束）</h3>
            <div className={styles.ruleGrid}>
              <div className={styles.ruleBox}>
                <span className={styles.ruleNum}>01</span>
                <div>
                  <strong>前の人の欄「だけ」を見て訳す</strong>
                  <p>元の英語や、2人以上前の欄は絶対にめくって見ない！</p>
                </div>
              </div>
              <div className={styles.ruleBox}>
                <span className={styles.ruleNum}>02</span>
                <div>
                  <strong>辞書・スマホは禁止！（頭だけで勝負）</strong>
                  <p>思い出せない単語を別の表現に言い換えるのが一番おもしろい！</p>
                </div>
              </div>
              <div className={styles.ruleBox}>
                <span className={styles.ruleNum}>03</span>
                <div>
                  <strong>空欄にしない！知らない単語は予想でOK</strong>
                  <p>前後の文脈から「たぶんこんな意味！」と大胆に書こう。</p>
                </div>
              </div>
              <div className={styles.ruleBox}>
                <span className={styles.ruleNum}>04</span>
                <div>
                  <strong>制限時間は1人 60〜90秒</strong>
                  <p>合図が鳴ったら書きかけでも折って次の人へバトンタッチ！</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className={styles.slideContent}>
            <h3 className={styles.slideHeading}>
              <Scissors size={22} /> ワークシート「じゃばら折り」のやり方
            </h3>
            <div className={styles.foldGuideGrid}>
              <div className={styles.foldStepCard}>
                <div className={styles.foldStepBadge}>手順 ①</div>
                <strong>自分の欄に書く</strong>
                <p>まずは一番上に見えている文だけを読んで、自分の欄に訳を書きます。</p>
              </div>
              <div className={styles.foldStepCard}>
                <div className={styles.foldStepBadge}>手順 ②</div>
                <strong>点線で上を後ろへ「山折り」</strong>
                <p>書き終えたら、<strong>自分が読んだ上の段</strong>を点線に沿って後ろへ折って隠します。</p>
              </div>
              <div className={styles.foldStepCard}>
                <div className={styles.foldStepBadge}>手順 ③</div>
                <strong>自分の書いた欄だけ見せて渡す</strong>
                <p>次の人に見えるのは「自分の欄」だけ！ 3人班はSTEP 3、4人班はSTEP 4で終了！</p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className={styles.slideContent}>
            <div className={styles.timerTurnTabs}>
              {TURN_STEPS.map((t, idx) => (
                <button
                  key={t.key}
                  type="button"
                  className={`${styles.turnTab} ${
                    turnIdx === idx ? styles.turnTabActive : ""
                  }`}
                  onClick={() => {
                    setTurnIdx(idx);
                    setIsRunning(false);
                    setRemainingSec(durationSec);
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className={styles.timerStage}>
              <div className={styles.timerTaskBadge}>{activeTurn.task}</div>
              <div
                className={`${styles.timerClock} ${
                  remainingSec <= 10 && remainingSec > 0
                    ? styles.timerClockWarn
                    : remainingSec === 0
                    ? styles.timerClockDone
                    : ""
                }`}
              >
                {remainingSec === 0 ? "TIME UP!" : formatClock(remainingSec)}
              </div>
              <div className={styles.timerFoldHint}>{activeTurn.fold}</div>

              <div className={styles.timerControls}>
                <div className={styles.presetGroup}>
                  {[60, 90, 120].map((sec) => (
                    <button
                      key={sec}
                      type="button"
                      className={`${styles.presetBtn} ${
                        durationSec === sec ? styles.presetBtnActive : ""
                      }`}
                      onClick={() => setPresetSeconds(sec)}
                    >
                      {sec}秒
                    </button>
                  ))}
                </div>
                <div className={styles.playGroup}>
                  <button
                    type="button"
                    className={styles.timerPlayBtn}
                    onClick={() => setIsRunning((r) => !r)}
                  >
                    {isRunning ? <Pause size={18} /> : <Play size={18} />}
                    {isRunning ? "一時停止" : "スタート"}
                  </button>
                  <button
                    type="button"
                    className={styles.timerResetBtn}
                    onClick={() => {
                      setIsRunning(false);
                      setRemainingSec(durationSec);
                    }}
                  >
                    <RotateCcw size={16} />
                    リセット
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className={styles.slideContent}>
            <h3 className={styles.slideHeading}>答え合わせ＆発表のやり方</h3>
            <div className={styles.revealSteps}>
              <div className={styles.revealStepRow}>
                <span className={styles.revealCircle}>1</span>
                <div>
                  <strong>まだシートを開かずに「最後の人の文」だけ発表！</strong>
                  <p>各グループ代表が、STEP 3（和訳）または STEP 4（英訳）を声に出して読み上げます。</p>
                </div>
              </div>
              <div className={styles.revealStepRow}>
                <span className={styles.revealCircle}>2</span>
                <div>
                  <strong>せーのでシートをびよーんと全部開く！</strong>
                  <p>「元の英語」と「最後の文」を見比べて、どこで意味がワープしたか犯人捜し（笑顔で！）</p>
                </div>
              </div>
              <div className={styles.revealStepRow}>
                <span className={styles.revealCircle}>3</span>
                <div>
                  <strong>「ナイス言い換え賞」＆「大爆発賞」をみんなで拍手！</strong>
                  <p>元の表現と違っても意味が通じていたら大正解！ ズレた箇所はそのまま文法チェックへ。</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 5:
        return (
          <div className={styles.slideContent}>
            <div className={styles.slidePromptTop}>
              <span className={styles.slidePill}>
                選択中のお題 #{selectedPrompt.num}（{selectedPrompt.gradeLabel}｜{selectedPrompt.grammarFocus}）
              </span>
              <button
                type="button"
                className={styles.revealToggleSlideBtn}
                onClick={() => setRevealAnswerOnSlide((v) => !v)}
              >
                {revealAnswerOnSlide ? <EyeOff size={15} /> : <Eye size={15} />}
                {revealAnswerOnSlide ? "お題を隠す（ネタバレ防止）" : "元の英語＆注目ポイントをオープン！"}
              </button>
            </div>

            {revealAnswerOnSlide ? (
              <div className={styles.slideRevealBox}>
                <div className={styles.slideOrigEn}>{selectedPrompt.english}</div>
                <div className={styles.slideOrigJa}>訳の目安：{selectedPrompt.japaneseRef}</div>
                <div className={styles.slideDriftBox}>
                  <strong>▼ 答え合わせの注目ポイント（ここがズレやすい！）</strong>
                  <ul>
                    {selectedPrompt.driftPoints.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className={styles.slideHiddenBox}>
                <p>プレイ中のネタバレ防止のため、元の英文は非表示になっています。</p>
                <p>答え合わせのタイミングで上の「オープン！」ボタンを押してください。</p>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className={styles.slideContent}>
            <h3 className={styles.slideHeading}>振り返り：英語がズレる「3大ポイント」</h3>
            <div className={styles.wrapGrid}>
              <div className={styles.wrapCard}>
                <strong>① 時制と助動詞</strong>
                <p>現在・過去・未来・現在完了・must not など、時間のズレが意味を大きく変える！</p>
              </div>
              <div className={styles.wrapCard}>
                <strong>② 語順と修飾のかたまり</strong>
                <p>前置詞（under / in）や関係代名詞・分詞の位置がズレると、主語と目的語が入れ替わる！</p>
              </div>
              <div className={styles.wrapCard}>
                <strong>③ 言い換え力は最強の武器</strong>
                <p>知らない単語があっても止まらずに別の簡単な英語で伝える力こそ、入試＆英会話の本質！</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <div className="print-hide">
        {/* SECTION 1: Interactive Classroom Projection Slides & Live Timer */}
        <div id="slides" className="section-head" style={{ marginTop: "8px" }}>
          <h2>
            <Clock size={22} color="#1d4ed8" />
            1. 授業用・進行スライド＆ライブタイマー（全7枚）
          </h2>
          <span className="section-sub">
            電子黒板・プロジェクターにそのまま映して、ルール説明→タイマー進行→答え合わせまで完結します
          </span>
        </div>

        <section
          className={`${styles.slideDeck} ${theaterMode ? styles.slideDeckTheater : ""}`}
        >
          <div className={styles.slideTopBar}>
            <div className={styles.slideNavMeta}>
              <span className={styles.slideCounter}>
                {slideIdx + 1} / {SLIDE_TITLES.length}
              </span>
              <span className={styles.slideCurrentTitle}>
                {SLIDE_TITLES[slideIdx]}
              </span>
            </div>
            <div className={styles.slideTopActions}>
              <button
                type="button"
                className={styles.theaterBtn}
                onClick={() => setTheaterMode((v) => !v)}
              >
                {theaterMode ? <Minimize2 size={15} /> : <Maximize2 size={15} />}
                {theaterMode ? "通常表示に戻る (Esc)" : "投影モードで拡大"}
              </button>
            </div>
          </div>

          <div className={styles.slideStage}>{renderSlideBody()}</div>

          <div className={styles.slideBottomBar}>
            <button
              type="button"
              className={styles.slideArrowBtn}
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft size={16} /> 前へ
            </button>

            <div className={styles.slideDots}>
              {SLIDE_TITLES.map((t, idx) => (
                <button
                  key={t}
                  type="button"
                  className={`${styles.slideDotBtn} ${
                    slideIdx === idx ? styles.slideDotActive : ""
                  }`}
                  onClick={() => setSlideIdx(idx)}
                  title={t}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={styles.slideArrowBtn}
              disabled={slideIdx === SLIDE_TITLES.length - 1}
              onClick={() =>
                setSlideIdx((i) => Math.min(SLIDE_TITLES.length - 1, i + 1))
              }
            >
              次へ <ChevronRight size={16} />
            </button>
          </div>
        </section>

        {/* SECTION 2: 1-Click A4 Accordion-Fold Worksheet Print Bar */}
        <div id="print-sheets" className="section-head">
          <h2>
            <Printer size={22} color="#0d9488" />
            2. A4「じゃばら折り」ワークシート一発印刷（4人／3人兼用）
          </h2>
          <span className="section-sub">
            点線に沿って後ろへ山折りするだけで前の人の欄が隠れるA4・1枚シートをすぐ印刷できます
          </span>
        </div>

        <section className={styles.printControlCard}>
          <div className={styles.printControlTop}>
            <div>
              <div className={styles.selectedTag}>
                <CheckCircle2 size={14} /> 現在選択中のお題：#{selectedPrompt.num}（{selectedPrompt.gradeLabel}）
              </div>
              <div className={styles.selectedEn}>{selectedPrompt.english}</div>
              <div className={styles.selectedSub}>
                ※ 下のお題バンクから別のお題をクリックすると、ここが切り替わります（Slide 6の答え合わせにも連動）
              </div>
            </div>
            <div className={styles.printBtnGroup}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  triggerPrint({ mode: "single", promptId: selectedPrompt.id })
                }
              >
                <Printer size={16} />
                お題 #{selectedPrompt.num} をA4・1枚で印刷
              </button>
              <button
                type="button"
                className="btn btn-teal"
                onClick={() =>
                  triggerPrint({ mode: "grade", grade: selectedPrompt.grade })
                }
              >
                <Printer size={16} />
                {selectedPrompt.gradeLabel}の全{selectedGradeCount}問を一括印刷（{selectedGradeCount}枚）
              </button>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => triggerPrint({ mode: "blank" })}
              >
                <FileText size={16} />
                ブランク万能シート印刷（1枚）
              </button>
            </div>
          </div>
        </section>

        {/* SECTION 3: 19-Prompt Bank */}
        <div id="prompts" className="section-head">
          <h2>
            <Sparkles size={22} color="#1d4ed8" />
            3. 学年別・お題バンク全{gradeCounts.all}問（決定済み9問＋追加提案{gradeCounts.all - 9}問）
          </h2>
          <span className="section-sub">
            カードをクリックすると、上のワークシート印刷＆スライド答え合わせ（Slide 6）に即セットされます
          </span>
        </div>

        <div className={styles.filterBar} role="tablist" aria-label="学年フィルター">
          {[
            { key: "all" as const, label: `すべて（${gradeCounts.all}問）` },
            { key: "j1" as const, label: `中1レベル（${gradeCounts.j1}問）` },
            { key: "j2" as const, label: `中2レベル（${gradeCounts.j2}問）` },
            { key: "j3" as const, label: `中3レベル（${gradeCounts.j3}問）` },
          ].map((f) => (
            <button
              key={f.key}
              type="button"
              role="tab"
              aria-selected={gradeFilter === f.key}
              className={`${styles.filterBtn} ${
                gradeFilter === f.key ? styles.filterBtnActive : ""
              }`}
              onClick={() => setGradeFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <section className={styles.promptGrid}>
          {filteredPrompts.map((p) => {
            const isSelected = p.id === selectedId;
            return (
              <article
                key={p.id}
                className={`${styles.promptCard} ${
                  isSelected ? styles.promptCardSelected : ""
                }`}
                onClick={() => {
                  setSelectedId(p.id);
                  setRevealAnswerOnSlide(false);
                }}
              >
                <div className={styles.promptCardTop}>
                  <span className={styles.numChip}>#{p.num}</span>
                  <span className="badge badge-blue">{p.gradeLabel}</span>
                  {p.isOriginal ? (
                    <span className={styles.origChip}>決定済み</span>
                  ) : (
                    <span className={styles.addedChip}>＋追加提案</span>
                  )}
                  <button
                    type="button"
                    className={styles.miniPrintBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedId(p.id);
                      triggerPrint({ mode: "single", promptId: p.id });
                    }}
                    title="このお題のA4シートを印刷"
                  >
                    <Printer size={13} /> 印刷
                  </button>
                </div>

                <div className={styles.promptCardEn}>{p.english}</div>
                <div className={styles.promptCardJa}>{p.japaneseRef}</div>
                <div className={styles.promptCardFocus}>
                  <strong>狙い：</strong>
                  {p.grammarFocus}
                </div>
                <ul className={styles.promptDriftList}>
                  {p.driftPoints.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <div className={styles.promptTip}>{p.teacherTip}</div>
              </article>
            );
          })}
        </section>
      </div>

      {/* PRINT-ONLY A4 ACCORDION WORKSHEETS */}
      <div className="print-sheet-only">
        {printJob.mode === "single" && (
          <AccordionWorksheetPrintPage
            prompt={
              BACK_TRANSLATION_PROMPTS.find((p) => p.id === printJob.promptId) ??
              BACK_TRANSLATION_PROMPTS[0]
            }
          />
        )}
        {printJob.mode === "grade" &&
          BACK_TRANSLATION_PROMPTS.filter((p) => p.grade === printJob.grade).map(
            (p) => <AccordionWorksheetPrintPage key={p.id} prompt={p} />
          )}
        {printJob.mode === "blank" && (
          <AccordionWorksheetPrintPage prompt={null} />
        )}
      </div>
    </>
  );
}
