import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, ExternalLink, FileDown, Flame } from "lucide-react";
import { PrefecturalQ2Hub } from "@/components/PrefecturalQ2Hub";

export const metadata: Metadata = {
  title: "中3英語 県立入試大問2特訓（空所補充100問・A4一発印刷） | 教材ライブラリ",
  description:
    "県立高校入試の英語大問2（4択空所補充）を徹底攻略する全100問プリント集。1セット10問がA4用紙1枚にすっきり収まり、ワンクリックでそのまま印刷できます。",
};

export default function J3PrefecturalQ2Page() {
  return (
    <div className="container">
      <div className="print-hide">
        <Link href="/" className="back-link">
          <ArrowLeft size={16} /> 教材一覧に戻る
        </Link>

        <section className="hero">
          <div className="hero-eyebrow">
            <BookOpen size={14} /> 中学3年生 英語｜県立入試 大問2対策
          </div>
          <h1>県立入試 大問2特訓（空所補充100問・A4一発印刷）</h1>
          <p className="hero-lead">
            県立入試の大問2で出題される「2文前後のコンパクトな文脈×4択空所補充」を全100問収録。
            <strong>文法・語法70問＋文脈語彙30問</strong>を10問×10回に整理し、各回をワンクリックでA4・1枚に印刷できます。
          </p>
          <div className="hero-meta">
            <span className="hero-chip">攻略チートシート（A4×4枚）</span>
            <span className="hero-chip">全100問（10問×10回・各A4 1枚）</span>
            <span className="hero-chip">文法・語法7割＋文脈語彙3割</span>
            <span className="hero-chip">解答・和訳・解説PDFつき</span>
          </div>
          <div className="hero-actions">
            <a
              href="/pdfs/j3-prefectural-q2/summary_guide.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-white"
            >
              <FileDown size={16} /> 攻略まとめPDF（A4×4枚）
            </a>
            <a
              href="/pdfs/j3-prefectural-q2/all_sets.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FileDown size={16} /> 問題まとめPDF（10回分）
            </a>
            <a
              href="/pdfs/j3-prefectural-q2/answers.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <FileDown size={16} /> 解答・解説PDFを開く
            </a>
            <Link href="/materials/j3-camp-reading" className="btn btn-ghost">
              <BookOpen size={16} /> 合宿用・長文読解18本パックへ
            </Link>
            <Link href="/materials/j3-camp-vocab" className="btn btn-ghost">
              <BookOpen size={16} /> 長文連動 単語テスト（4セット）
            </Link>
            <a
              href="https://homework-delta-sepia.vercel.app/drills/j3-prefectural-q2"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Flame size={16} /> 20問連続オンライン特訓へ{" "}
              <ExternalLink size={14} />
            </a>
          </div>
        </section>
      </div>

      <PrefecturalQ2Hub />
    </div>
  );
}
