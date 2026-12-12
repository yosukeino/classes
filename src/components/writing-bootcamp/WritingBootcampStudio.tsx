"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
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
import { SeriesNavBar } from "./SeriesNavBar";
import type { BootcampEpisodeConfig } from "./types";
import styles from "./WritingBootcampStudio.module.css";

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

export function WritingBootcampStudio({
  config,
  extraBottomSection,
}: {
  config: BootcampEpisodeConfig;
  extraBottomSection?: React.ReactNode;
}) {
  const [teacherMode, setTeacherMode] = useState(false);
  const [activeId, setActiveId] = useState<string>(config.exercises[0].id);
  const [showAllExercises, setShowAllExercises] = useState(false);

  const [revealedHints, setRevealedHints] = useState<Record<string, boolean>>({});
  const [revealedIdeas, setRevealedIdeas] = useState<Record<string, boolean>>({});
  const [revealedAnswers, setRevealedAnswers] = useState<Record<string, boolean>>({});

  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [checks, setChecks] = useState<Record<string, [boolean, boolean, boolean]>>({});

  const visibleExercises = useMemo(() => {
    if (showAllExercises) return config.exercises;
    return config.exercises.filter((ex) => ex.id === activeId);
  }, [activeId, showAllExercises, config.exercises]);

  const toggleRecord = (
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    id: string
  ) => {
    setter((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCheck = (id: string, idx: 0 | 1 | 2) => {
    setChecks((prev) => {
      const current: [boolean, boolean, boolean] = prev[id] ?? [false, false, false];
      const next: [boolean, boolean, boolean] = [...current] as [
        boolean,
        boolean,
        boolean,
      ];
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
      <SeriesNavBar activeId={config.episodeId} />

      <div className="print-hide">
        {/* Strategy Callout */}
        <div className={styles.scopeCallout}>
          <strong>{config.strategyCalloutLead}</strong>
          {config.strategyCalloutBody}
        </div>

        {/* SECTION 1: 3 Tools */}
        <div id="tools" className="section-head" style={{ marginTop: "8px" }}>
          <h2>
            <Wrench size={22} color="#0d9488" />
            {config.toolsSectionTitle}
          </h2>
          <span className="section-sub">{config.toolsSectionSub}</span>
        </div>

        <section className={styles.toolsGrid}>
          {config.tools.map((tool) => {
            const cardAccentClass =
              tool.accent === "blue"
                ? styles.toolCardBlue
                : tool.accent === "teal"
                ? styles.toolCardTeal
                : styles.toolCardAmber;
            const badgeClass =
              tool.accent === "blue"
                ? "badge badge-blue"
                : tool.accent === "teal"
                ? "badge badge-teal"
                : styles.badgeAmber;

            return (
              <article
                key={tool.keyword}
                className={`${styles.toolCard} ${cardAccentClass}`}
              >
                <div className={styles.toolHeader}>
                  <span className={badgeClass}>{tool.badge}</span>
                  <div className={styles.toolKeyword}>{tool.keyword}</div>
                </div>
                <div className={styles.toolFormula}>
                  {tool.formulaParts.map((part, idx) => {
                    if (part.variant === "plain") {
                      return <span key={idx}>{part.text}</span>;
                    }
                    const pillClass =
                      part.variant === "dark"
                        ? styles.pillDark
                        : part.variant === "accent"
                        ? tool.accent === "blue"
                          ? styles.pillAccentBlue
                          : tool.accent === "teal"
                          ? styles.pillAccentTeal
                          : styles.pillAccentAmber
                        : tool.accent === "blue"
                        ? styles.pillSoftBlue
                        : tool.accent === "teal"
                        ? styles.pillSoftTeal
                        : styles.pillSoftAmber;
                    return (
                      <span key={idx} className={pillClass}>
                        {part.text}
                      </span>
                    );
                  })}
                </div>
                <p className={styles.toolDesc}>{tool.description}</p>
                <div
                  className={styles.toolExample}
                  dangerouslySetInnerHTML={{ __html: tool.exampleHtml }}
                />
              </article>
            );
          })}
        </section>

        <section className={styles.trapsBanner}>
          {config.traps.map((trap) => (
            <div key={trap.title} className={styles.trapBox}>
              <div className={styles.trapBoxTitle}>
                {trap.icon === "alert" ? (
                  <AlertTriangle size={16} />
                ) : (
                  <Lightbulb size={16} />
                )}
                {trap.title}
              </div>
              <p>{trap.body}</p>
            </div>
          ))}
        </section>

        {/* SECTION 2: Interactive 5 Exercises */}
        <div id="practice" className="section-head">
          <h2>
            <Sparkles size={22} color="#1d4ed8" />
            {config.practiceSectionTitle}
          </h2>
          <span className="section-sub">{config.practiceSectionSub}</span>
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
              className={`${styles.modeBtn} ${
                teacherMode ? styles.modeBtnActiveTeal : ""
              }`}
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
            {config.exercises.map((ex) => {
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
                    <div className={styles.promptLabel}>お題（英語で続けて書いてみよう）</div>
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
                            wordCount >= 12 ? styles.wordCountGood : ""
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
                      placeholder={
                        ex.placeholder ?? `例）${ex.promptEn.replace("...", "")}`
                      }
                      value={draft}
                      onChange={(e) =>
                        setDrafts((prev) => ({ ...prev, [ex.id]: e.target.value }))
                      }
                    />
                    <div className={styles.selfCheckRow}>
                      <span className={styles.selfCheckLabel}>書き終えたら3チェック：</span>
                      {config.selfChecks.map((label, idx) => {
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

                  {/* Accordion 2: Idea Comparison */}
                  <div className={styles.revealBlock}>
                    <button
                      type="button"
                      className={styles.revealBtn}
                      onClick={() => toggleRecord(setRevealedIdeas, ex.id)}
                      aria-expanded={isIdeaOpen}
                    >
                      <span>
                        <strong>ヒント②</strong> アイデア比較（Which is better? ＆ 講師の問いかけ）
                      </span>
                      {isIdeaOpen ? <ChevronUp size={17} /> : <ChevronDown size={17} />}
                    </button>
                    {isIdeaOpen && (
                      <div className={styles.revealContent}>
                        <div className={styles.ideaGrid}>
                          <div className={styles.ideaWeak}>
                            <div className={styles.ideaBadgeWeak}>△ ありがち・惜しい案</div>
                            <div className={styles.ideaMain}>{ex.weakIdea.ja}</div>
                            <p className={styles.ideaNote}>
                              <strong>先生の問いかけ：</strong>
                              {ex.weakIdea.teacherNudge}
                            </p>
                          </div>
                          <div className={styles.ideaStrong}>
                            <div className={styles.ideaBadgeStrong}>◎ 説得力・正確さ◎</div>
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

                          <div className={styles.lv3Grid}>
                            <div className={styles.lv3Box}>
                              <div className={styles.answerCardTop}>
                                <span className={styles.badgeIndigo}>{ex.lv3A.badge}</span>
                                <span className={styles.wcMini}>
                                  {countWords(ex.lv3A.en)} words
                                </span>
                              </div>
                              <p className={styles.answerEn}>{ex.lv3A.en}</p>
                              <p className={styles.answerJa}>{ex.lv3A.ja}</p>
                            </div>

                            <div className={`${styles.lv3Box} ${styles.lv3BoxSafe}`}>
                              <div className={styles.answerCardTop}>
                                <span className={styles.badgeGreen}>{ex.lv3B.badge}</span>
                                <span className={styles.wcMini}>
                                  {countWords(ex.lv3B.en)} words
                                </span>
                              </div>
                              <p className={styles.answerEn}>{ex.lv3B.en}</p>
                              <p className={styles.answerJa}>{ex.lv3B.ja}</p>
                            </div>
                          </div>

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
            {config.guideSectionTitle}
          </h2>
          <span className="section-sub">{config.guideSectionSub}</span>
        </div>

        <section className="tips-grid" style={{ marginBottom: "22px" }}>
          {config.pitfalls.map((trap) => (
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
            {config.coachingSteps.map((item) => (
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

        {extraBottomSection}
      </div>

      {/* PRINT-ONLY A4 WORKSHEET (~80% student writing area, ~20% prompts only) */}
      <div className="print-sheet-only">
        <section className={styles.printSheet} aria-label="A4印刷用演習プリント">
          <header className={styles.printHeader}>
            <h1 className={styles.printTitle}>{config.printTitle}</h1>
            <div className={styles.printMeta}>
              <span>日付：　　 / 　　</span>
              <span>氏名：　　　　　　　　　　　　</span>
            </div>
          </header>

          <div className={styles.printQuestions}>
            {config.exercises.map((ex) => (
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
