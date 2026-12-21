import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Calendar,
  ExternalLink,
  FileDown,
  Layers,
  Printer,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { CAMP_12_SCHEDULE } from "./data";
import { J3CampReadingHub } from "./J3CampReadingHub";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "中3英語 合宿用・長文読解特訓パック（全18本・A4一発印刷＆解説解答つき）｜教材保管庫",
  description:
    "2泊3日・12コマの中3英語勉強合宿向け長文読解プリント集。記述式（県立入試本番レベル）9本＋マーク式（導入・基礎）9本の全18本を、不要な文法・リスニングを省いたA4印刷用PDF＋公式解説解答つきで収録。",
};

export default function J3CampReadingPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section
        className="hero"
        style={{ padding: "30px 30px", marginBottom: "18px" }}
      >
        <div className="hero-kicker">
          <BookOpen size={14} /> 中学3年生 英語｜2泊3日・勉強合宿（12コマ対応）長文読解パック
        </div>
        <h1>中3英語 合宿用・長文読解特訓パック（全18本・A4印刷つき）</h1>
        <p>
          県立入試本番レベルの<strong>「5教科記述式（9本）」</strong>と、導入・スピード演習向けの
          <strong>「3教科マーク式（9本）」</strong>の全18本を、不要な文法問題・リスニング台本をすべてカットして
          <strong>A4印刷用PDF（各1枚〜両面1枚）</strong>に整理しました。公式の解説・解答合冊もそのまま確認できます。
        </p>
        <div className="hero-actions">
          <a
            href="/pdfs/j3-camp-reading/desc_all.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-white"
          >
            <Printer size={16} />
            記述式9本まとめPDF（14p）
          </a>
          <a
            href="/pdfs/j3-camp-reading/mark_all.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <FileDown size={16} />
            マーク式9本まとめPDF（9p）
          </a>
          <a
            href="/pdfs/j3-camp-reading/desc_answers.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <FileDown size={16} />
            解説解答PDF（記述式）
          </a>
          <Link
            href="/materials/j3-prefectural-q2"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            大問2特訓100問へ <ExternalLink size={14} />
          </Link>
          <QrShareButton
            label="共有用QRコード"
            description="カメラで読み取ると、合宿用・長文読解特訓パック（全18本A4プリント＆解説解答）をすぐ開けます。"
          />
        </div>
      </section>

      {/* Companion Camp Series Switcher */}
      <nav className={styles.seriesNav} aria-label="中3英語 合宿教材パック">
        <span className={styles.seriesNavLabel}>
          <Layers size={14} />
          中3英語 2泊3日合宿パック（全12コマ）
        </span>
        <div className={styles.seriesNavLinks}>
          <Link href="/materials/j3-prefectural-q2" className={styles.seriesLink}>
            ① 県立入試 大問2特訓（空所補充100問）
          </Link>
          <Link
            href="/materials/j3-camp-reading"
            className={`${styles.seriesLink} ${styles.seriesLinkActive}`}
            aria-current="page"
          >
            ② 長文読解特訓パック（全18本・A4印刷）
          </Link>
          <Link href="/materials/j3-camp-vocab" className={styles.seriesLink}>
            ③ 長文連動 単語テスト（4セット80問）
          </Link>
        </div>
      </nav>

      <div className={styles.scopeCallout}>
        <strong>印刷のしやすさ設計：</strong>
        原本のB5サイズを文字を縮めずにA4縦へ再構成し、各プリント上部に<strong>タイトル＋氏名欄</strong>を配置しています。
        <strong>マーク式9本はすべてA4片面1枚</strong>、<strong>記述式9本もA4片面1枚（4本）または両面1枚（5本）</strong>でそのまま配布できます。
      </div>

      {/* Section 1: Interactive 18-Passage Library + Live PDF Viewer */}
      <div id="library" className="section-head" style={{ marginTop: "8px" }}>
        <h2>
          <Printer size={22} color="#1d4ed8" />
          1. 全18本・個別A4プリントライブラリ＆解説解答
        </h2>
        <span className="section-sub">
          1本ずつプレビュー確認・印刷、または9本まとめPDFを一括印刷できます
        </span>
      </div>

      <J3CampReadingHub />

      {/* Section 2: 2-Night 3-Day 12-Session Model Plan */}
      <div id="schedule" className="section-head">
        <h2>
          <Calendar size={22} color="#0d9488" />
          2. 2泊3日・全12コマ 合宿カリキュラム配分モデル
        </h2>
        <span className="section-sub">
          「大問2特訓100問」と「長文18本」を組み合わせた進行目安（クラス習熟度に合わせて調整可）
        </span>
      </div>

      <section className={styles.scheduleGrid}>
        {CAMP_12_SCHEDULE.map((item) => (
          <article key={item.day} className={styles.scheduleCard}>
            <div className={styles.scheduleHead}>
              <span className={`badge ${item.badgeClass}`}>{item.day}</span>
              <h3 className={styles.scheduleTheme}>{item.theme}</h3>
            </div>
            <ul className={styles.scheduleList}>
              {item.sessions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </>
  );
}
