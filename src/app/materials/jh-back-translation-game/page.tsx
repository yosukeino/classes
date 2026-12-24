import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Clock, Printer, Sparkles } from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { BackTranslationGameHub } from "./BackTranslationGameHub";

export const metadata: Metadata = {
  title:
    "中学英語アクティビティ：和訳英訳伝言ゲーム（じゃばら折りA4印刷・進行スライド＆タイマー・全19問）｜教材保管庫",
  description:
    "中1〜中3向け「和訳英訳伝言ゲーム（バックトランスレーション）」の統合教材。前の人の回答を後ろへ折って隠せるA4ワークシート（4人・3人兼用）の一発印刷、授業投影用スライド＆ライブタイマー、学年別お題19問（中1×9・中2×5・中3×5）を収録。",
};

export default function JhBackTranslationGamePage() {
  return (
    <>
      <div className="print-hide">
        <Link href="/" className="breadcrumb">
          <ArrowLeft size={16} />
          教材保管庫一覧に戻る
        </Link>

        <section
          className="hero"
          style={{ padding: "30px 30px", marginBottom: "22px" }}
        >
          <div className="hero-kicker">
            <BookOpen size={14} /> 中学1〜3年生 英語アクティビティ｜和訳英訳伝言ゲーム
          </div>
          <h1>和訳英訳伝言ゲーム（進行スライド・タイマー・A4折り返しシート）</h1>
          <p>
            <strong>「元の英語 → 和訳 → 英訳 → 和訳（→ 英訳）」</strong>を辞書なしでリレーし、意味のズレを笑いながら文法を復習するアクティビティ教材。
            そのまま教室で映せる<strong>進行スライド＆ライブタイマー</strong>、<strong>A4じゃばら折りワークシート（4人／3人兼用）の一発印刷</strong>、
            <strong>中1〜中3お題全19問（中1×9・中2×5・中3×5）</strong>を1ページにまとめました。
          </p>
          <div className="hero-actions">
            <a href="#slides" className="btn btn-white">
              <Clock size={16} />
              進行スライド＆タイマーへ
            </a>
            <a
              href="#print-sheets"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Printer size={16} />
              A4折り返しシートを印刷
            </a>
            <a
              href="#prompts"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Sparkles size={16} />
              学年別お題19問を見る
            </a>
            <QrShareButton
              label="共有用QRコード"
              description="カメラで読み取ると、和訳英訳伝言ゲームの進行スライド・お題バンク・A4印刷ツールをすぐ開けます。"
            />
          </div>
        </section>
      </div>

      <BackTranslationGameHub />
    </>
  );
}
