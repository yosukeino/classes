"use client";

import { useMemo, useState } from "react";
import {
  ArrowRightLeft,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  HelpCircle,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { PARAPHRASE_PAIRS, PASSAGE_GROUPS } from "./data";
import styles from "./page.module.css";

type SectionTab = "q1" | "q2" | "q3" | "summary";

export function R5FirstHalfGuide() {
  const [activeTab, setActiveTab] = useState<SectionTab>("q1");
  const [teacherMode, setTeacherMode] = useState(false);
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({});

  const visibleGroups = useMemo(() => {
    if (activeTab === "summary") return [];
    return PASSAGE_GROUPS.filter((g) => g.sectionKey === activeTab);
  }, [activeTab]);

  const toggleOpen = (id: string) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* Mode & Tab Controls */}
      <div className={styles.controlBar}>
        <div className={styles.tabGroup} role="tablist" aria-label="大問切替タブ">
          {[
            { id: "q1" as const, label: "第1問（1A・1B｜問1〜5）" },
            { id: "q2" as const, label: "第2問（2A・2B｜問6〜15）" },
            { id: "q3" as const, label: "第3問（3A・3B｜問16〜23）" },
            { id: "summary" as const, label: "全23問 解答＆言い換え一覧" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`${styles.tabBtn} ${
                activeTab === tab.id ? styles.tabBtnActive : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab !== "summary" && (
          <div className={styles.modeGroup}>
            <button
              type="button"
              className={`${styles.modeBtn} ${!teacherMode ? styles.modeBtnActive : ""}`}
              onClick={() => setTeacherMode(false)}
            >
              <EyeOff size={15} />
              授業投影モード（1問ずつ開く）
            </button>
            <button
              type="button"
              className={`${styles.modeBtn} ${
                teacherMode ? styles.modeBtnActiveTeal : ""
              }`}
              onClick={() => setTeacherMode(true)}
            >
              <Eye size={15} />
              講師カンペ（すべて開く）
            </button>
          </div>
        )}
      </div>

      {/* Detailed Passage Groups */}
      {activeTab !== "summary" ? (
        <div className={styles.groupStack}>
          {visibleGroups.map((group) => (
            <article key={group.id} className={styles.groupCard}>
              <div className={styles.groupHeader}>
                <div>
                  <div className={styles.groupBadges}>
                    <span className="badge badge-blue">{group.partLabel}</span>
                    <span className="badge badge-teal">{group.genre}</span>
                    <span className="badge badge-gray">本番目標：{group.targetTime}</span>
                  </div>
                  <h3 className={styles.groupTitle}>{group.title}</h3>
                </div>
              </div>

              <div className={styles.groupBody}>
                <div className={styles.overviewGrid}>
                  <div className={styles.overviewBox}>
                    <div className={styles.overviewLabel}>本文のあらすじ・構成</div>
                    <p>{group.overview}</p>
                  </div>
                  <div className={`${styles.overviewBox} ${styles.overviewBoxTeal}`}>
                    <div className={styles.overviewLabelTeal}>
                      <Sparkles size={14} />
                      この大問の指導ポイント（ここを強調！）
                    </div>
                    <p>{group.teachingPoint}</p>
                  </div>
                </div>

                <div className={styles.qList}>
                  {group.questions.map((q) => {
                    const isOpen = teacherMode || Boolean(openMap[q.id]);
                    const diffClass =
                      q.difficulty === "要注意ひっかけ"
                        ? styles.diffWarn
                        : q.difficulty === "標準"
                        ? styles.diffMid
                        : styles.diffEasy;

                    return (
                      <div key={q.id} className={styles.qItem}>
                        <button
                          type="button"
                          className={styles.qSummaryBtn}
                          onClick={() => toggleOpen(q.id)}
                          aria-expanded={isOpen}
                        >
                          <div className={styles.qSummaryLeft}>
                            <span className={styles.markPill}>解答 {q.markNum}</span>
                            <span className={styles.qName}>{q.qLabel}</span>
                            <span className={diffClass}>{q.difficulty}</span>
                            {isOpen && (
                              <span className={styles.ansInline}>
                                正解：{q.answerNum}
                              </span>
                            )}
                          </div>
                          <span className={styles.qChevron}>
                            {isOpen ? (
                              <>
                                閉じる <ChevronUp size={16} />
                              </>
                            ) : (
                              <>
                                問いかけ・正解を見る <ChevronDown size={16} />
                              </>
                            )}
                          </span>
                        </button>

                        {isOpen && (
                          <div className={styles.qDetail}>
                            {/* Teacher Prompt */}
                            <div className={styles.promptCallout}>
                              <div className={styles.promptCalloutHead}>
                                <MessageCircle size={15} />
                                生徒への問いかけ（答えを言う前にこれを聞く！）
                              </div>
                              <p>{q.promptToStudent}</p>
                            </div>

                            {/* Answer Banner */}
                            <div className={styles.answerBanner}>
                              <span className={styles.ansBigNum}>{q.answerNum}</span>
                              <span className={styles.ansBigText}>{q.answerText}</span>
                            </div>

                            {/* Evidence + Paraphrase */}
                            <div className={styles.evidenceBox}>
                              <div className={styles.evidenceLabel}>本文の決定的根拠</div>
                              <p className={styles.evidenceQuote}>{q.evidenceQuote}</p>
                              {q.paraphrase && (
                                <div className={styles.paraphraseLine}>
                                  <ArrowRightLeft size={14} />
                                  <span>{q.paraphrase}</span>
                                </div>
                              )}
                            </div>

                            {/* Trap Elimination */}
                            <div className={styles.trapLine}>
                              <HelpCircle size={15} />
                              <div>
                                <strong>ひっかけ消去・解説メモ：</strong>
                                {q.trapNote}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Summary Table + Paraphrase Dictionary */
        <div className={styles.summaryWrap}>
          <section className={styles.summaryCard}>
            <div className={styles.summaryCardHead}>
              <h3>第1問〜第3問 全23マーク 正解＆ポイント早見表</h3>
              <span className="badge badge-blue">配点合計 45点 / 100点</span>
            </div>
            <div className={styles.tableScroll}>
              <table className={styles.ansTable}>
                <thead>
                  <tr>
                    <th>大問</th>
                    <th>番号</th>
                    <th>正解</th>
                    <th>種別</th>
                    <th>正解内容・合言葉</th>
                  </tr>
                </thead>
                <tbody>
                  {PASSAGE_GROUPS.flatMap((g) =>
                    g.questions.map((q) => (
                      <tr key={q.id}>
                        <td className={styles.tdPart}>{g.partLabel.split("（")[0]}</td>
                        <td className={styles.tdNum}>[{q.markNum}]</td>
                        <td className={styles.tdAns}>{q.answerNum}</td>
                        <td>
                          <span
                            className={
                              q.difficulty === "要注意ひっかけ"
                                ? styles.diffWarn
                                : q.difficulty === "標準"
                                ? styles.diffMid
                                : styles.diffEasy
                            }
                          >
                            {q.difficulty}
                          </span>
                        </td>
                        <td className={styles.tdText}>{q.answerText}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className={styles.summaryCard}>
            <div className={styles.summaryCardHead}>
              <h3>
                <ArrowRightLeft size={18} color="#0d9488" />
                R5前半 頻出パラフレーズ（言い換え）辞典 TOP10
              </h3>
              <span className="badge badge-teal">共通テスト攻略の核心</span>
            </div>
            <div className={styles.paraGrid}>
              {PARAPHRASE_PAIRS.map((pair) => (
                <div key={pair.num} className={styles.paraCard}>
                  <span className={styles.paraNum}>問[{pair.num}]</span>
                  <div className={styles.paraFlow}>
                    <span className={styles.paraSrc}>{pair.text}</span>
                    <span className={styles.paraArrow}>→</span>
                    <span className={styles.paraDst}>{pair.choice}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
