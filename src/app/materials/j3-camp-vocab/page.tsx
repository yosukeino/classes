import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Layers, Sparkles } from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { J3CampVocabHub } from "./J3CampVocabHub";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "中3英語 合宿用・長文連動 単語テスト（20問×4セット＝80問・A4一発印刷）｜教材保管庫",
  description:
    "中3英語合宿の長文18本から厳選した80語を、1セット20問（英→日5問・日→英5問・4択穴埋め10問）×4セットに整理。各セットA4縦ぴったり1枚でワンクリック印刷でき、解答・出典一覧も収録。",
};

export default function J3CampVocabPage() {
  return (
    <>
      <div className="print-hide">
        <Link href="/" className="breadcrumb">
          <ArrowLeft size={16} />
          教材保管庫一覧に戻る
        </Link>

        <section
          className="hero"
          style={{ padding: "30px 30px", marginBottom: "18px" }}
        >
          <div className="hero-kicker">
            <BookOpen size={14} /> 中学3年生 英語｜2泊3日・勉強合宿 長文18本連動 単語テスト
          </div>
          <h1>中3英語 合宿用・長文連動 単語テスト（20問×4セット）</h1>
          <p>
            合宿で扱う<strong>長文読解18本</strong>の本文から、読解のカギとなる入試頻出語を<strong>重複ゼロで80語</strong>厳選しました。
            1セットあたり<strong>英→日5問・日→英5問・4択穴埋め10問（計20問）</strong>を、
            <strong>A4縦ぴったり1枚</strong>でワンクリック印刷できます。
          </p>
          <div className="hero-actions">
            <Link href="/materials/j3-camp-reading" className="btn btn-white">
              <Sparkles size={16} />
              連動する長文18本パックへ
            </Link>
            <Link
              href="/materials/j3-prefectural-q2"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              大問2特訓100問へ
            </Link>
            <QrShareButton
              label="共有用QRコード"
              description="カメラで読み取ると、合宿用・長文連動 単語テスト（全4セット・80問）をスマホ・タブレットですぐ開けます。"
            />
          </div>
        </section>

        {/* 3-Part Camp Pack Navigation */}
        <nav className={styles.seriesNav} aria-label="中3英語 2泊3日合宿パック">
          <span className={styles.seriesNavLabel}>
            <Layers size={14} />
            中3英語 2泊3日合宿パック（全12コマ）
          </span>
          <div className={styles.seriesNavLinks}>
            <Link href="/materials/j3-prefectural-q2" className={styles.seriesLink}>
              ① 大問2特訓（空所補充100問）
            </Link>
            <Link href="/materials/j3-camp-reading" className={styles.seriesLink}>
              ② 長文読解パック（全18本）
            </Link>
            <Link
              href="/materials/j3-camp-vocab"
              className={`${styles.seriesLink} ${styles.seriesLinkActive}`}
              aria-current="page"
            >
              ③ 長文連動 単語テスト（4セット80問）
            </Link>
          </div>
        </nav>

        <div className={styles.scopeCallout}>
          <strong>合宿での効果的な使い方：</strong>
          長文演習に入る前の<strong>朝テスト（5〜7分）</strong>やコマ冒頭の小テストとして、
          <strong>Set 1（コア基礎）→ Set 2（異文化・食）→ Set 3（自然・IT・社会）→ Set 4（物語・歴史）</strong>の順に回すと、
          その日に読む長文のキーワードが事前に頭へ入った状態で演習に入れます。
        </div>
      </div>

      <J3CampVocabHub />
    </>
  );
}
