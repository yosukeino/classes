import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  Compass,
  PenTool,
  Sparkles,
  Wrench,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { SeriesNavBar } from "@/components/writing-bootcamp/SeriesNavBar";
import { PrintWorksheetButton } from "./PrintWorksheetButton";
import { WritingEp1Studio } from "./WritingEp1Studio";

export const metadata: Metadata = {
  title:
    "英作文特訓 Ep.1：「理由」をキッチリ書く技術（英検2級リベンジ・個別指導ガイド＆例題5問）｜教材保管庫",
  description:
    "英検2級リベンジ生・高校生向けの個別指導用英作文教材。理由を表す3つの道具（because / so / because of・due to・thanks to）、例題5問×3段階模範解答、語数カウンターつき演習、個別指導ガイド、Chapter 1優先順位マップを収録。",
};

export default function HsWritingEp1ReasonsPage() {
  return (
    <>
      <div className="print-hide">
        <Link href="/" className="breadcrumb">
          <ArrowLeft size={16} />
          教材保管庫一覧に戻る
        </Link>

        <section
          className="hero"
          style={{ padding: "30px 30px", marginBottom: "24px" }}
        >
          <div className="hero-kicker">
            <PenTool size={14} /> 英作文特訓シリーズ｜Episode 1（高校生・英検2級対策）
          </div>
          <h1>英作文特訓 Ep.1：「理由」をキッチリ書く技術</h1>
          <p>
            英検2級リベンジ生のための個別指導パック。論理的な英作文の土台である<strong>「理由を述べる」</strong>にフォーカスし、
            3つの道具の使い分け、<strong>例題5問×3段階模範解答（語数カウンターつき）</strong>、4ステップ声かけガイド、
            Chapter 1（全12セクション）の優先順位マップをまとめました。
          </p>
          <div className="hero-actions">
            <PrintWorksheetButton className="btn btn-white" label="A4プリントを一発印刷" />
            <a
              href="#practice"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Sparkles size={16} />
              例題5問に挑戦する
            </a>
            <a
              href="#tools"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Wrench size={16} />
              理由の3つの道具
            </a>
            <a
              href="#guide"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <BookOpen size={16} />
              個別指導ガイド
            </a>
            <a
              href="#roadmap"
              className="btn btn-outline"
              style={{
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                borderColor: "rgba(255,255,255,0.35)",
              }}
            >
              <Compass size={16} />
              Ch.1 優先順位マップ
            </a>
            <QrShareButton
              label="共有用QRコード"
              description="スマホやタブレットで読み取ると、英作文特訓 Ep.1（例題5問・語数カウンター・指導ガイド）をすぐに開けます。"
            />
          </div>
        </section>
      </div>

      <SeriesNavBar activeId="ep1" />
      <WritingEp1Studio />
    </>
  );
}
