"use client";

import { useMemo, useState } from "react";
import { flushSync } from "react-dom";
import {
  BookOpenCheck,
  ExternalLink,
  Eye,
  EyeOff,
  FileDown,
  Flame,
  Printer,
  Sparkles,
} from "lucide-react";
import {
  KANA_LABELS,
  PREFECTURAL_Q2_QUESTIONS,
  PREFECTURAL_Q2_SETS,
  type PrefecturalQ2Question,
} from "@/data/j3PrefecturalQ2";
import { SummaryGuidePrintPages } from "./SummaryGuidePrint";
import styles from "./PrefecturalQ2Hub.module.css";

type PrintTarget =
  | { mode: "summary-guide" }
  | { mode: "set"; setNo: number }
  | { mode: "answer"; setNo: number }
  | { mode: "all-sets" }
  | { mode: "all-answers" };

function StudentPrintPage({
  setNo,
  questions,
}: {
  setNo: number;
  questions: PrefecturalQ2Question[];
}) {
  const qStart = (setNo - 1) * 10 + 1;
  const qEnd = setNo * 10;

  return (
    <div className={styles.printPage}>
      <div>
        <div className={styles.pHeader}>
          <div>
            <div className={styles.pEyebrow}>
              <span className={styles.pPill}>中3英語</span>
              <span>県立高校入試 大問2対策（全10回・100問）</span>
            </div>
            <div className={styles.pTitle}>
              県立入試 大問2特訓　第{setNo}回（Q{qStart}〜Q{qEnd}）
            </div>
          </div>
          <div className={styles.pHeaderRight}>
            <div className={styles.pNameField}>氏名</div>
            <div className={styles.pScoreBox}>/ 10</div>
          </div>
        </div>
        <div className={styles.pInstruction}>
          次の各英文の［　　］に入る最も適切な語句を、ア〜エから1つ選び、記号を右の解答欄に書きなさい。（目安：5分）
        </div>
      </div>

      <div className={styles.pQuestions}>
        {questions.map((q, idx) => {
          const isLong = Math.max(...q.choices.map((c) => c.length)) >= 16;
          return (
            <div key={q.id} className={styles.pQRow}>
              <div className={styles.pQNum}>({idx + 1})</div>
              <div className={styles.pQBody}>
                <div className={styles.pQSentence}>
                  {q.before}
                  <span className={styles.pBlankBox}>&nbsp;</span>
                  {q.after}
                </div>
                <div
                  className={`${styles.pChoices} ${
                    isLong ? styles.pChoicesTwoCol : ""
                  }`}
                >
                  {q.choices.map((ch, ci) => (
                    <div key={ch} className={styles.pChoice}>
                      <span className={styles.pKana}>{KANA_LABELS[ci]}</span>
                      <span className={styles.pCtext}>{ch}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className={styles.pAnsCell}>
                <div className={styles.pAnsBox}>
                  <span className={styles.pAnsNum}>{idx + 1}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.pFooter}>
        <span>第{setNo}回（全10問）｜文法・語法＆文脈語彙 4択特訓</span>
        <span>オンライン20問連続チャレンジ：homework-delta-sepia.vercel.app</span>
      </div>
    </div>
  );
}

function AnswerPrintPage({
  setNo,
  questions,
}: {
  setNo: number;
  questions: PrefecturalQ2Question[];
}) {
  const qStart = (setNo - 1) * 10 + 1;
  const qEnd = setNo * 10;

  return (
    <div className={styles.printPage}>
      <div>
        <div className={styles.pHeader} style={{ borderBottomColor: "#0f766e" }}>
          <div>
            <span className={styles.pPillTeal}>解答・解説</span>
            <span className={styles.pTitle}>
              県立入試 大問2特訓　第{setNo}回（Q{qStart}〜Q{qEnd}）
            </span>
          </div>
          <div style={{ fontSize: "8.5pt", fontWeight: 700, color: "#475569" }}>
            {setNo} / 10
          </div>
        </div>

        <div className={styles.pQuickBar}>
          {questions.map((q, idx) => {
            const ansIdx = q.choices.indexOf(q.answer);
            return (
              <div key={q.id} className={styles.pQuickCell}>
                <span>({idx + 1})</span>
                {KANA_LABELS[ansIdx]}
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.pAnsList}>
        {questions.map((q, idx) => {
          const ansIdx = q.choices.indexOf(q.answer);
          return (
            <div key={q.id} className={styles.pAnsItem}>
              <div className={styles.pAnsHead}>
                <strong>({idx + 1})</strong>
                <span className={styles.pAnsBadge}>
                  {KANA_LABELS[ansIdx]}　{q.answer}
                </span>
                <span className={styles.pAnsCat}>{q.category}</span>
              </div>
              <div className={styles.pAnsEn}>
                {q.before}
                <u>
                  <strong>{q.answer}</strong>
                </u>
                {q.after}
              </div>
              <div className={styles.pAnsJa}>【訳】{q.ja}</div>
              <div>【解説】{q.explanation}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function PrefecturalQ2Hub() {
  const [selectedSet, setSelectedSet] = useState<number>(1);
  const [showAnswers, setShowAnswers] = useState<boolean>(false);
  const [printTarget, setPrintTarget] = useState<PrintTarget>({
    mode: "set",
    setNo: 1,
  });

  const questionsBySet = useMemo(() => {
    const map = new Map<number, PrefecturalQ2Question[]>();
    for (let s = 1; s <= 10; s++) {
      map.set(
        s,
        PREFECTURAL_Q2_QUESTIONS.filter((q) => q.setNo === s)
      );
    }
    return map;
  }, []);

  const triggerPrint = (target: PrintTarget) => {
    flushSync(() => {
      setPrintTarget(target);
    });
    window.print();
  };

  const activeQuestions = questionsBySet.get(selectedSet) ?? [];

  return (
    <>
      <div className={`${styles.hub} print-hide`}>
        {/* STEP 0: 攻略まとめチートシート（A4×4枚・完成版） */}
        <section className={styles.summaryBanner}>
          <div className={styles.summaryBannerTop}>
            <div className={styles.actionLead}>
              <div>
                <span className={styles.summaryBadge}>
                  <Sparkles size={13} /> まずはこれ！導入講義・カンペ演習用
                </span>
              </div>
              <h2 className={styles.actionTitle} style={{ fontSize: "1.12rem" }}>
                攻略まとめプリント（完成版チートシート・A4×4枚）
              </h2>
              <p className={styles.actionSub}>
                中学3年分を単元順ではなく「選択肢の見分け方」で4枚に凝縮。第1〜3回はこの4枚を見ながら解き、第4回から見ずに実戦演習する最速ルート用です。
              </p>
            </div>
            <div className={styles.actionButtons}>
              <button
                type="button"
                className="btn btn-teal"
                onClick={() => triggerPrint({ mode: "summary-guide" })}
              >
                <Printer size={16} /> まとめ4枚をワンクリック印刷
              </button>
              <a
                href="/pdfs/j3-prefectural-q2/summary_guide.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
                style={{ background: "#ffffff" }}
              >
                <FileDown size={16} /> まとめPDFを開く（A4×4枚）
              </a>
            </div>
          </div>

          <div className={styles.summaryGrid}>
            <div className={styles.summaryMini}>
              <strong>1枚目：作戦マップ＆動詞の形5大スイッチ</strong>
              分詞後置修飾・現在完了・受動態・to不定詞・動名詞（約35問対応）
            </div>
            <div className={styles.summaryMini}>
              <strong>2枚目：中3入試の3大文構造</strong>
              関係代名詞・仮定法過去・間接疑問文＆条件のif（ミニ確認3問つき）
            </div>
            <div className={styles.summaryMini}>
              <strong>3枚目：比較・疑問詞＋to・SVOC・熟語8選</strong>
              one of the 最上級＋複数形・make O C・look forward to -ing 等
            </div>
            <div className={styles.summaryMini}>
              <strong>4枚目：文脈語彙の解き方＆必須30語表</strong>
              2文セットの4大ヒント構造＋100問に出る必須語彙・連語30選
            </div>
          </div>
        </section>

        {/* 一括アクションバー */}
        <section className={styles.actionStrip}>
          <div className={styles.actionLead}>
            <h2 className={styles.actionTitle}>
              全10回・100問を一括印刷 / PDFダウンロード
            </h2>
            <p className={styles.actionSub}>
              1セット10問＝A4ぴったり1枚設計。授業の小テスト・直前演習にそのまま配れます。
            </p>
          </div>
          <div className={styles.actionButtons}>
            <button
              type="button"
              className="btn btn-teal"
              onClick={() => triggerPrint({ mode: "all-sets" })}
            >
              <Printer size={16} /> 全10回をまとめて印刷（A4×10枚）
            </button>
            <a
              href="/pdfs/j3-prefectural-q2/all_sets.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <FileDown size={16} /> 問題まとめPDF
            </a>
            <a
              href="/pdfs/j3-prefectural-q2/answers.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <BookOpenCheck size={16} /> 解答・解説PDF
            </a>
            <a
              href="https://homework-delta-sepia.vercel.app/drills/j3-prefectural-q2"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <Flame size={16} /> オンライン20問連続特訓{" "}
              <ExternalLink size={14} />
            </a>
          </div>
        </section>

        {/* 全10セット ワンクリック印刷カード */}
        <section>
          <div className="section-head">
            <span className="section-num">STEP 1</span>
            <h2 className="section-title">
              各セットをワンクリックでA4・1枚印刷（第1回〜第10回）
            </h2>
          </div>

          <div className={styles.setGrid}>
            {PREFECTURAL_Q2_SETS.map((meta) => {
              const isSelected = selectedSet === meta.setNo;
              return (
                <article
                  key={meta.setNo}
                  className={`${styles.setCard} ${
                    isSelected ? styles.setCardActive : ""
                  }`}
                >
                  <div>
                    <div className={styles.setHead}>
                      <h3 className={styles.setTitle}>{meta.title}</h3>
                      <span className={styles.setRatio}>
                        文法{meta.grammarCount}・語彙{meta.vocabCount}
                      </span>
                    </div>
                    <div className={styles.tagWrap} style={{ marginTop: 8 }}>
                      {meta.focusTags.map((tag) => (
                        <span key={tag} className={styles.tagPill}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={styles.cardActions}>
                    <button
                      type="button"
                      className={styles.printPrimaryBtn}
                      onClick={() =>
                        triggerPrint({ mode: "set", setNo: meta.setNo })
                      }
                    >
                      <Printer size={15} /> 第{meta.setNo}回をA4印刷（1枚）
                    </button>

                    <div className={styles.cardSubRow}>
                      <a
                        href={meta.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.miniBtn}
                        title={`第${meta.setNo}回 PDFを開く`}
                      >
                        <FileDown size={13} /> PDF
                      </a>
                      <button
                        type="button"
                        className={styles.miniBtn}
                        onClick={() =>
                          triggerPrint({ mode: "answer", setNo: meta.setNo })
                        }
                        title={`第${meta.setNo}回 解答・解説を印刷`}
                      >
                        <BookOpenCheck size={13} /> 解答印刷
                      </button>
                      <button
                        type="button"
                        className={styles.miniBtn}
                        onClick={() => {
                          setSelectedSet(meta.setNo);
                          document
                            .getElementById("q2-preview-section")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                      >
                        <Eye size={13} /> 確認
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 問題プレビュー＆解答確認パネル */}
        <section id="q2-preview-section" className={styles.previewBox}>
          <div className={styles.previewHeader}>
            <div>
              <h2
                className="section-title"
                style={{ fontSize: "1.12rem", margin: 0 }}
              >
                問題プレビュー＆解答チェック：第{selectedSet}回（Q
                {(selectedSet - 1) * 10 + 1}〜Q{selectedSet * 10}）
              </h2>
            </div>
            <div className={styles.actionButtons}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setShowAnswers((prev) => !prev)}
              >
                {showAnswers ? <EyeOff size={15} /> : <Eye size={15} />}
                {showAnswers ? "解答・解説を隠す" : "解答・解説を表示"}
              </button>
              <button
                type="button"
                className="btn btn-teal"
                onClick={() =>
                  triggerPrint({ mode: "set", setNo: selectedSet })
                }
              >
                <Printer size={15} /> この回をA4印刷
              </button>
            </div>
          </div>

          <div className={styles.previewTabs} role="tablist">
            {PREFECTURAL_Q2_SETS.map((meta) => (
              <button
                key={meta.setNo}
                type="button"
                role="tab"
                aria-selected={selectedSet === meta.setNo}
                className={`${styles.tabBtn} ${
                  selectedSet === meta.setNo ? styles.tabBtnActive : ""
                }`}
                onClick={() => setSelectedSet(meta.setNo)}
              >
                第{meta.setNo}回
              </button>
            ))}
          </div>

          <div className={styles.qList}>
            {activeQuestions.map((q, idx) => {
              const ansIdx = q.choices.indexOf(q.answer);
              return (
                <div key={q.id} className={styles.qCard}>
                  <div className={styles.qCardTop}>
                    <span className={styles.qNo}>({idx + 1})</span>
                    <div className={styles.qEn}>
                      {q.before}
                      <span className={styles.blankInline}>
                        {showAnswers ? q.answer : "　　"}
                      </span>
                      {q.after}
                    </div>
                  </div>

                  <div className={styles.choiceRow}>
                    {q.choices.map((ch, ci) => {
                      const isCorrect = showAnswers && ch === q.answer;
                      return (
                        <div
                          key={ch}
                          className={`${styles.choiceItem} ${
                            isCorrect ? styles.choiceCorrect : ""
                          }`}
                        >
                          <strong>{KANA_LABELS[ci]}</strong> {ch}
                        </div>
                      );
                    })}
                  </div>

                  {showAnswers && (
                    <div className={styles.answerPanel}>
                      <div className={styles.answerMeta}>
                        <span className={styles.answerBadge}>
                          正解：{KANA_LABELS[ansIdx]} {q.answer}
                        </span>
                        <span className={styles.catBadge}>{q.category}</span>
                      </div>
                      <div>【和訳】{q.ja}</div>
                      <div>【解説】{q.explanation}</div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* 印刷専用A4シート（画面非表示、window.print()時のみA4ジャストで出力） */}
      <div className="print-sheet-only">
        {printTarget.mode === "summary-guide" && <SummaryGuidePrintPages />}
        {printTarget.mode === "set" && (
          <StudentPrintPage
            setNo={printTarget.setNo}
            questions={questionsBySet.get(printTarget.setNo) ?? []}
          />
        )}
        {printTarget.mode === "answer" && (
          <AnswerPrintPage
            setNo={printTarget.setNo}
            questions={questionsBySet.get(printTarget.setNo) ?? []}
          />
        )}
        {printTarget.mode === "all-sets" &&
          PREFECTURAL_Q2_SETS.map((meta) => (
            <StudentPrintPage
              key={meta.setNo}
              setNo={meta.setNo}
              questions={questionsBySet.get(meta.setNo) ?? []}
            />
          ))}
        {printTarget.mode === "all-answers" &&
          PREFECTURAL_Q2_SETS.map((meta) => (
            <AnswerPrintPage
              key={meta.setNo}
              setNo={meta.setNo}
              questions={questionsBySet.get(meta.setNo) ?? []}
            />
          ))}
      </div>
    </>
  );
}
