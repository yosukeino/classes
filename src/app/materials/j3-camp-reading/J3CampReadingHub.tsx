"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileText,
  Printer,
} from "lucide-react";
import {
  DESC_READINGS,
  MARK_READINGS,
  type CampReadingItem,
} from "./data";
import styles from "./page.module.css";

type TrackTab = "desc" | "mark" | "answers";

interface PreviewState {
  title: string;
  subtitle: string;
  pdfPath: string;
  downloadName: string;
}

const ANSWER_PACKS = [
  {
    id: "ans-desc",
    badge: "5教科記述式（2025〜2023）",
    title: "記述式 9本対応・公式解説＆解答合冊（全13ページ）",
    desc: "2025〜2023年度の5教科記述式・英語解答一覧、長文全訳、記述採点ポイント・解説をそのまま収録。",
    pdfPath: "/pdfs/j3-camp-reading/desc_answers.pdf",
    downloadName: "ALL_5教科記述式_解説解答（2025-2023）.pdf",
  },
  {
    id: "ans-mark",
    badge: "3教科マーク式（2025〜2023）",
    title: "マーク式 9本対応・公式解説＆解答合冊（全12ページ）",
    desc: "2025〜2023年度の3教科マーク式・英語解答一覧、長文全訳、設問ごとの解説をそのまま収録。",
    pdfPath: "/pdfs/j3-camp-reading/mark_answers.pdf",
    downloadName: "ALL_3教科マーク式_解説解答（2025-2023）.pdf",
  },
];

export function J3CampReadingHub() {
  const [activeTab, setActiveTab] = useState<TrackTab>("desc");
  const [preview, setPreview] = useState<PreviewState>({
    title: `${DESC_READINGS[0].code}｜${DESC_READINGS[0].title}`,
    subtitle: `${DESC_READINGS[0].year}年度 ${DESC_READINGS[0].qNum}（${DESC_READINGS[0].pagesLabel}）`,
    pdfPath: DESC_READINGS[0].pdfPath,
    downloadName: DESC_READINGS[0].downloadName,
  });

  const currentItems: CampReadingItem[] =
    activeTab === "desc" ? DESC_READINGS : MARK_READINGS;

  const selectPreview = (item: CampReadingItem) => {
    setPreview({
      title: `${item.code}｜${item.title}`,
      subtitle: `${item.year}年度 ${item.qNum}（${item.pagesLabel}）｜解答：${item.answerPageHint}`,
      pdfPath: item.pdfPath,
      downloadName: item.downloadName,
    });
    const viewer = document.getElementById("pdf-previewer");
    viewer?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Track Tabs */}
      <div className={styles.tabBar} role="tablist" aria-label="長文パック切替">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "desc"}
          className={`${styles.tabBtn} ${
            activeTab === "desc" ? styles.tabBtnActive : ""
          }`}
          onClick={() => setActiveTab("desc")}
        >
          5教科記述式（9本｜県立本番レベル）
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "mark"}
          className={`${styles.tabBtn} ${
            activeTab === "mark" ? styles.tabBtnActiveTeal : ""
          }`}
          onClick={() => setActiveTab("mark")}
        >
          3教科マーク式（9本｜基礎・全問A4 1枚）
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "answers"}
          className={`${styles.tabBtn} ${
            activeTab === "answers" ? styles.tabBtnActive : ""
          }`}
          onClick={() => setActiveTab("answers")}
        >
          公式 解説・解答合冊（2冊）
        </button>
      </div>

      {/* Bulk Download Banner for Active Tab */}
      {activeTab !== "answers" && (
        <div className={styles.bulkBar}>
          <div>
            <strong>
              {activeTab === "desc"
                ? "5教科記述式 9本まとめPDF（全14ページ）"
                : "3教科マーク式 9本まとめPDF（全9ページ・各1枚）"}
            </strong>
            <span className={styles.bulkSub}>
              {activeTab === "desc"
                ? "一括印刷して合宿冊子にする場合はこちらが便利です（不要な文法・リスニングカット済）"
                : "9本すべてA4・1枚完結！朝テストや初日導入にそのまま配れます"}
            </span>
          </div>
          <div className={styles.bulkActions}>
            <a
              href={
                activeTab === "desc"
                  ? "/pdfs/j3-camp-reading/desc_all.pdf"
                  : "/pdfs/j3-camp-reading/mark_all.pdf"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{ padding: "8px 14px", fontSize: "13px" }}
            >
              <Printer size={15} />
              9本まとめPDFを開く
            </a>
            <a
              href={
                activeTab === "desc"
                  ? "/pdfs/j3-camp-reading/desc_answers.pdf"
                  : "/pdfs/j3-camp-reading/mark_answers.pdf"
              }
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-teal"
              style={{ padding: "8px 14px", fontSize: "13px" }}
            >
              <FileText size={15} />
              対応する解説解答PDF
            </a>
          </div>
        </div>
      )}

      {/* Cards Grid */}
      {activeTab !== "answers" ? (
        <section className={styles.cardGrid}>
          {currentItems.map((item) => {
            const isSelected = preview.pdfPath === item.pdfPath;
            return (
              <article
                key={item.id}
                className={`${styles.itemCard} ${
                  isSelected ? styles.itemCardSelected : ""
                }`}
              >
                <div className={styles.cardTop}>
                  <span
                    className={
                      item.track === "desc"
                        ? styles.codeBadgeBlue
                        : styles.codeBadgeTeal
                    }
                  >
                    {item.code}
                  </span>
                  <span className={styles.metaChip}>{item.pagesLabel}</span>
                  <span className={styles.dayChip}>{item.recommendedDay}</span>
                </div>

                <div className={styles.cardSubMeta}>
                  {item.year}年度 {item.qNum} ｜ {item.genre}
                </div>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardSummary}>{item.summary}</p>

                <div className={styles.cardActions}>
                  <button
                    type="button"
                    className={styles.previewBtn}
                    onClick={() => selectPreview(item)}
                  >
                    <Eye size={14} />
                    {isSelected ? "プレビュー中" : "プレビュー"}
                  </button>
                  <a
                    href={item.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.openBtn}
                  >
                    <Printer size={14} />
                    印刷 / 開く
                  </a>
                  <a
                    href={item.pdfPath}
                    download={item.downloadName}
                    className={styles.dlBtn}
                    title="PDFをダウンロード"
                  >
                    <Download size={14} />
                  </a>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className={styles.answerPackGrid}>
          {ANSWER_PACKS.map((pack) => (
            <article key={pack.id} className={styles.answerPackCard}>
              <span className="badge badge-teal">{pack.badge}</span>
              <h3 className={styles.answerPackTitle}>{pack.title}</h3>
              <p className={styles.answerPackDesc}>{pack.desc}</p>
              <div className={styles.answerPackActions}>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => {
                    setPreview({
                      title: pack.title,
                      subtitle: pack.badge,
                      pdfPath: pack.pdfPath,
                      downloadName: pack.downloadName,
                    });
                    document
                      .getElementById("pdf-previewer")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }}
                >
                  <Eye size={15} />
                  下でプレビュー
                </button>
                <a
                  href={pack.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <ExternalLink size={15} />
                  別タブで開く
                </a>
                <a
                  href={pack.pdfPath}
                  download={pack.downloadName}
                  className="btn btn-teal"
                >
                  <Download size={15} />
                  ダウンロード
                </a>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* Embedded Live PDF Previewer */}
      <section id="pdf-previewer" className={styles.viewerCard}>
        <div className={styles.viewerHeader}>
          <div>
            <div className={styles.viewerKicker}>
              <CheckCircle2 size={14} /> A4印刷プレビュー（そのまま印刷できます）
            </div>
            <h3 className={styles.viewerTitle}>{preview.title}</h3>
            <p className={styles.viewerSub}>{preview.subtitle}</p>
          </div>
          <div className={styles.viewerActions}>
            <a
              href={preview.pdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <Printer size={15} />
              別タブで開いて印刷
            </a>
            <a
              href={preview.pdfPath}
              download={preview.downloadName}
              className="btn btn-outline"
            >
              <Download size={15} />
              ダウンロード
            </a>
          </div>
        </div>

        <div className={styles.viewerFrameWrap}>
          <iframe
            key={preview.pdfPath}
            src={`${preview.pdfPath}#view=FitH`}
            title={preview.title}
            className={styles.viewerIframe}
          />
          <p className={styles.viewerHint}>
            ※ 印刷時は「用紙に合わせる」または「100%（実際のサイズ）」でA4縦に綺麗に収まります。2ページのプリントは両面印刷（長辺とじ）で1枚になります。
          </p>
        </div>
      </section>
    </>
  );
}
