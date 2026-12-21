"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  FileCheck2,
  Printer,
} from "lucide-react";
import {
  J3_CAMP_VOCAB_SETS,
  KANA,
  type VocabTestSet,
} from "./data";
import styles from "./page.module.css";

type PrintJob =
  | { mode: "single-q"; setNo: number }
  | { mode: "single-a"; setNo: number }
  | { mode: "all-q" }
  | { mode: "all-a" };

function StudentVocabPrintPage({ set }: { set: VocabTestSet }) {
  return (
    <section className={styles.printPage}>
      <header className={styles.pHeader}>
        <div>
          <div className={styles.pKicker}>中3英語 勉強合宿｜長文読解18本連動 単語テスト</div>
          <h1 className={styles.pTitle}>
            単語テスト {set.title}（全20問）
          </h1>
        </div>
        <div className={styles.pMeta}>
          <span className={styles.pName}>氏名：＿＿＿＿＿＿＿＿＿＿</span>
          <span className={styles.pScore}>　　 / 20</span>
        </div>
      </header>

      {/* Part 1 & Part 2 side by side */}
      <div className={styles.pTopGrid}>
        <div className={styles.pBox}>
          <div className={styles.pSectionTitle}>
            1. 次の英単語の日本語訳を書きなさい。（各1点）
          </div>
          <div className={styles.pShortList}>
            {set.enToJa.map((item) => (
              <div key={item.num} className={styles.pShortRow}>
                <span className={styles.pNum}>({item.num})</span>
                <span className={styles.pWord}>{item.word}</span>
                <span className={styles.pWriteLine} />
              </div>
            ))}
          </div>
        </div>

        <div className={styles.pBox}>
          <div className={styles.pSectionTitle}>
            2. 次の日本語に合う英単語を書きなさい。（各1点）
          </div>
          <div className={styles.pShortList}>
            {set.jaToEn.map((item) => (
              <div key={item.num} className={styles.pShortRow}>
                <span className={styles.pNum}>({item.num})</span>
                <span className={styles.pJaPrompt}>{item.ja}</span>
                <span className={styles.pWriteLine} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Part 3: 10 Fill-in-the-blank 4-choice questions */}
      <div className={styles.pPart3}>
        <div className={styles.pSectionTitle}>
          3. 次の各英文の［　　］に入る最も適切な語を、ア〜エから1つ選び、右の解答欄に記号を書きなさい。（各1点）
        </div>
        <div className={styles.pFillList}>
          {set.fillChoices.map((item) => (
            <div key={item.num} className={styles.pFillRow}>
              <span className={styles.pFillNum}>({item.num})</span>
              <div className={styles.pFillBody}>
                <div className={styles.pFillSentence}>
                  {item.before}
                  <span className={styles.pBlank}>&nbsp;</span>
                  {item.after}
                </div>
                <div className={styles.pChoicesRow}>
                  {item.choices.map((ch, idx) => (
                    <span key={ch} className={styles.pChoiceItem}>
                      <strong>{KANA[idx]}</strong> {ch}
                    </span>
                  ))}
                </div>
              </div>
              <div className={styles.pAnsBox}>
                <span className={styles.pAnsMiniNum}>{item.num}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AnswerKeyPrintPage({ sets }: { sets: VocabTestSet[] }) {
  return (
    <section className={styles.printPage}>
      <header className={styles.pHeader}>
        <div>
          <div className={styles.pKicker}>中3英語 勉強合宿｜長文連動 単語テスト</div>
          <h1 className={styles.pTitle}>
            解答・出典一覧（{sets.map((s) => `Set ${s.setNo}`).join("・")}）
          </h1>
        </div>
        <div className={styles.pMeta}>
          <span style={{ fontSize: "8.5pt", fontWeight: 700, color: "#475569" }}>
            教師用・答え合わせシート
          </span>
        </div>
      </header>

      <div className={styles.pAnsGrid}>
        {sets.map((set) => (
          <div key={set.setNo} className={styles.pAnsSetCard}>
            <div className={styles.pAnsSetHead}>
              <strong>{set.title}</strong>
              <span>{set.targetTiming}</span>
            </div>
            <div className={styles.pAnsTwoCol}>
              <div>
                <div className={styles.pAnsSubHead}>1. 英→日（1〜5）</div>
                {set.enToJa.map((it) => (
                  <div key={it.num} className={styles.pAnsRow}>
                    <span className={styles.pAnsNo}>({it.num})</span>
                    <span className={styles.pAnsMain}>
                      {it.word} → <strong>{it.answer}</strong>
                    </span>
                  </div>
                ))}
                <div className={styles.pAnsSubHead} style={{ marginTop: "2mm" }}>
                  2. 日→英（6〜10）
                </div>
                {set.jaToEn.map((it) => (
                  <div key={it.num} className={styles.pAnsRow}>
                    <span className={styles.pAnsNo}>({it.num})</span>
                    <span className={styles.pAnsMain}>
                      <strong>{it.answer}</strong>（{it.ja}）
                    </span>
                  </div>
                ))}
              </div>
              <div>
                <div className={styles.pAnsSubHead}>3. 4択穴埋め（11〜20）</div>
                {set.fillChoices.map((it) => (
                  <div key={it.num} className={styles.pAnsRow}>
                    <span className={styles.pAnsNo}>({it.num})</span>
                    <span className={styles.pAnsMain}>
                      <strong>
                        {KANA[it.answerIndex]} {it.choices[it.answerIndex]}
                      </strong>{" "}
                      <span className={styles.pAnsSrc}>[{it.source}]</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function J3CampVocabHub() {
  const [activeSetNo, setActiveSetNo] = useState<number>(1);
  const [showAnswers, setShowAnswers] = useState<boolean>(false);
  const [printJob, setPrintJob] = useState<PrintJob>({
    mode: "single-q",
    setNo: 1,
  });

  const currentSet =
    J3_CAMP_VOCAB_SETS.find((s) => s.setNo === activeSetNo) ??
    J3_CAMP_VOCAB_SETS[0];

  const triggerPrint = (job: PrintJob) => {
    flushSync(() => {
      setPrintJob(job);
    });
    window.print();
  };

  return (
    <>
      <div className="print-hide">
        {/* Bulk Print Bar */}
        <div className={styles.bulkBar}>
          <div>
            <strong>ワンクリックA4印刷（1セット＝A4縦ぴったり1枚）</strong>
            <span className={styles.bulkSub}>
              ブラウザの印刷画面が開いたら「用紙に合わせる」または「100%」でそのまま出力できます
            </span>
          </div>
          <div className={styles.bulkActions}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ padding: "8px 14px", fontSize: "13px" }}
              onClick={() => triggerPrint({ mode: "single-q", setNo: activeSetNo })}
            >
              <Printer size={15} />
              Set {activeSetNo} を印刷（A4・1枚）
            </button>
            <button
              type="button"
              className="btn btn-teal"
              style={{ padding: "8px 14px", fontSize: "13px" }}
              onClick={() => triggerPrint({ mode: "all-q" })}
            >
              <Printer size={15} />
              全4セット一括印刷（問題4枚）
            </button>
            <button
              type="button"
              className="btn btn-outline"
              style={{ padding: "8px 14px", fontSize: "13px" }}
              onClick={() => triggerPrint({ mode: "all-a" })}
            >
              <FileCheck2 size={15} />
              全4セット解答を印刷（2枚）
            </button>
          </div>
        </div>

        {/* Set Selector Tabs + Answer Toggle */}
        <div className={styles.controlBar}>
          <div className={styles.setTabs} role="tablist" aria-label="単語テストセット切替">
            {J3_CAMP_VOCAB_SETS.map((s) => (
              <button
                key={s.setNo}
                type="button"
                role="tab"
                aria-selected={activeSetNo === s.setNo}
                className={`${styles.setTab} ${
                  activeSetNo === s.setNo ? styles.setTabActive : ""
                }`}
                onClick={() => setActiveSetNo(s.setNo)}
              >
                <span className={styles.setTabNum}>Set {s.setNo}</span>
                <span className={styles.setTabName}>
                  {s.title.replace(/^Set \d｜/, "")}
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`${styles.ansToggleBtn} ${
              showAnswers ? styles.ansToggleActive : ""
            }`}
            onClick={() => setShowAnswers((prev) => !prev)}
          >
            {showAnswers ? <Eye size={15} /> : <EyeOff size={15} />}
            {showAnswers ? "解答・出典を表示中" : "解答・出典を表示する"}
          </button>
        </div>

        {/* Interactive Preview Card of Active Set */}
        <article className={styles.testCard}>
          <div className={styles.testCardHead}>
            <div>
              <div className={styles.testMetaRow}>
                <span className="badge badge-blue">全20問（英→日5 / 日→英5 / 4択10）</span>
                <span className="badge badge-teal">{currentSet.targetTiming}</span>
              </div>
              <h3 className={styles.testTitle}>{currentSet.title}</h3>
              <p className={styles.testSub}>{currentSet.subtitle}</p>
            </div>
            <div className={styles.testHeadActions}>
              <button
                type="button"
                className="btn btn-primary"
                style={{ padding: "8px 13px", fontSize: "13px" }}
                onClick={() => triggerPrint({ mode: "single-q", setNo: activeSetNo })}
              >
                <Printer size={15} />
                このSetを印刷
              </button>
              <button
                type="button"
                className="btn btn-outline"
                style={{ padding: "8px 13px", fontSize: "13px" }}
                onClick={() => triggerPrint({ mode: "single-a", setNo: activeSetNo })}
              >
                <CheckCircle2 size={15} />
                このSetの解答
              </button>
            </div>
          </div>

          <div className={styles.testBody}>
            {/* Part 1 & Part 2 */}
            <div className={styles.partTwoCol}>
              <div className={styles.partPanel}>
                <div className={styles.partHead}>
                  <span className={styles.partBadge}>大問 1</span>
                  英単語 → 日本語訳（5問）
                </div>
                <div className={styles.shortList}>
                  {currentSet.enToJa.map((it) => (
                    <div key={it.num} className={styles.shortItem}>
                      <span className={styles.qNo}>({it.num})</span>
                      <span className={styles.wordEn}>
                        {it.word}
                        <small className={styles.posTag}>{it.pos}</small>
                      </span>
                      {showAnswers ? (
                        <span className={styles.ansReveal}>
                          <strong>{it.answer}</strong>
                          <small>{it.source}</small>
                        </span>
                      ) : (
                        <span className={styles.blankLine} />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className={styles.partPanel}>
                <div className={styles.partHead}>
                  <span className={styles.partBadge}>大問 2</span>
                  日本語訳 → 英単語（5問）
                </div>
                <div className={styles.shortList}>
                  {currentSet.jaToEn.map((it) => (
                    <div key={it.num} className={styles.shortItem}>
                      <span className={styles.qNo}>({it.num})</span>
                      <span className={styles.wordJa}>{it.ja}</span>
                      {showAnswers ? (
                        <span className={styles.ansReveal}>
                          <strong className={styles.monoAns}>{it.answer}</strong>
                          <small>{it.source}</small>
                        </span>
                      ) : (
                        <span className={styles.blankLine} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Part 3: 10 Fill-in-the-blank 4-choice questions */}
            <div className={styles.partPanel}>
              <div className={styles.partHead}>
                <span className={styles.partBadge}>大問 3</span>
                英単語穴埋め（4択・10問）
              </div>
              <div className={styles.fillList}>
                {currentSet.fillChoices.map((it) => (
                  <div key={it.num} className={styles.fillItem}>
                    <div className={styles.fillTop}>
                      <span className={styles.qNo}>({it.num})</span>
                      <div className={styles.fillSentence}>
                        {it.before}
                        <span
                          className={`${styles.inlineBlank} ${
                            showAnswers ? styles.inlineBlankFilled : ""
                          }`}
                        >
                          {showAnswers ? it.choices[it.answerIndex] : "　　　　"}
                        </span>
                        {it.after}
                      </div>
                    </div>

                    <div className={styles.choiceGrid}>
                      {it.choices.map((ch, idx) => {
                        const isCorrect = showAnswers && idx === it.answerIndex;
                        return (
                          <span
                            key={ch}
                            className={`${styles.choiceChip} ${
                              isCorrect ? styles.choiceChipCorrect : ""
                            }`}
                          >
                            <strong>{KANA[idx]}</strong> {ch}
                          </span>
                        );
                      })}
                    </div>

                    {showAnswers && (
                      <div className={styles.fillMeta}>
                        <span>
                          正解：<strong>{KANA[it.answerIndex]}</strong>（{it.ja}）
                        </span>
                        <span className={styles.srcTag}>出典：{it.source}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>

      {/* PRINT-ONLY A4 SHEETS */}
      <div className="print-sheet-only">
        {printJob.mode === "single-q" && (
          <StudentVocabPrintPage
            set={
              J3_CAMP_VOCAB_SETS.find((s) => s.setNo === printJob.setNo) ??
              J3_CAMP_VOCAB_SETS[0]
            }
          />
        )}
        {printJob.mode === "single-a" && (
          <AnswerKeyPrintPage
            sets={[
              J3_CAMP_VOCAB_SETS.find((s) => s.setNo === printJob.setNo) ??
                J3_CAMP_VOCAB_SETS[0],
            ]}
          />
        )}
        {printJob.mode === "all-q" &&
          J3_CAMP_VOCAB_SETS.map((set) => (
            <StudentVocabPrintPage key={set.setNo} set={set} />
          ))}
        {printJob.mode === "all-a" && (
          <>
            <AnswerKeyPrintPage sets={J3_CAMP_VOCAB_SETS.slice(0, 2)} />
            <AnswerKeyPrintPage sets={J3_CAMP_VOCAB_SETS.slice(2, 4)} />
          </>
        )}
      </div>
    </>
  );
}
