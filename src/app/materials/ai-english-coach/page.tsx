import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Bot, Compass, Lightbulb, Sparkles } from "lucide-react";
import {
  ACCURACY_TIPS,
  COACH_PROMPTS,
  RESEARCH_CHARTS,
  USAGE_PATTERNS,
} from "@/data/materials";
import { PromptCopyCard } from "@/components/PromptCopyCard";
import { QrShareButton } from "@/components/QrShareButton";
import { StaticQrWidget } from "@/components/StaticQrWidget";

export const metadata: Metadata = {
  title: "AIを活用して英語を学習する｜AI専属コーチ起動プロンプト集",
  description:
    "高校1年生向け講義の配布ページ。ChatGPTやGeminiを英語専属コーチにするスタートプロンプト2種をワンタップでコピーできます。",
};

export default function AiEnglishCoachPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section className="hero">
        <div className="hero-kicker">
          <Bot size={14} /> 高校1年生向け講義・配布資料
        </div>
        <h1>AIを「専属英語コーチ」に変える起動プロンプト</h1>
        <p>
          AIに「答え」を丸投げすると本番のテストで力が落ちます。
          新しいチャットを開いたら、まず下のプロンプトをそのままコピーして送ってみましょう。
        </p>
        <div className="hero-actions">
          <a href="#prompt-gentle" className="btn btn-white">
            パターンA：優しい伴走コーチ
          </a>
          <a href="#prompt-stoic" className="btn btn-outline" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.35)" }}>
            パターンB：ストイック・高負荷コーチ
          </a>
          <QrShareButton />
        </div>
      </section>

      {/* 3 Steps */}
      <section className="steps-grid" aria-label="使い方3ステップ">
        <div className="step-card">
          <span className="step-num">STEP 1</span>
          <div className="step-title">コーチを選ぶ</div>
          <p className="step-desc">
            下の「パターンA（優しい）」か「パターンB（ストイック）」から、今の自分に合う方を選びます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 2</span>
          <div className="step-title">ワンタップでコピー</div>
          <p className="step-desc">
            「プロンプトをコピー」ボタンを押して、ChatGPTやGeminiの新しいチャットに貼り付けて送信します。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 3</span>
          <div className="step-title">教材を投げるだけ</div>
          <p className="step-desc">
            AIが「準備OK」と返したら、手元の英文・覚えたい単語・書いた英作文をそのまま送ってスタート！
          </p>
        </div>
      </section>

      {/* Prompts */}
      <div className="section-head">
        <h2>
          <Sparkles size={22} color="#0d9488" />
          最初に貼り付けるスタートプロンプト（2種類）
        </h2>
        <span className="section-sub">
          新しいチャットを開くたびに、最初の1回目に貼るだけでOKです
        </span>
      </div>

      <div className="prompt-stack">
        {COACH_PROMPTS.map((item) => (
          <PromptCopyCard key={item.id} item={item} />
        ))}
      </div>

      {/* 3 Usage Patterns */}
      <div className="section-head">
        <h2>
          <Compass size={22} color="#1d4ed8" />
          起動したあとの「素材の投げ方」3パターン
        </h2>
        <span className="section-sub">
          今夜まず1つだけ、手元の教材で試してみましょう
        </span>
      </div>

      <section className="usage-grid">
        {USAGE_PATTERNS.map((u) => (
          <article key={u.id} className="usage-card">
            <div>
              <span className="badge badge-blue">{u.badge}</span>
              <h3 style={{ fontSize: "17px", fontWeight: 800, marginTop: "8px" }}>
                {u.title}
              </h3>
            </div>
            <p style={{ fontSize: "13.5px", color: "var(--ink-soft)" }}>
              <strong>送るもの：</strong>
              {u.whatToSend}
            </p>
            <div className="usage-example">{u.exampleInput}</div>
            <p className="usage-why">✔ {u.whyItWorks}</p>
          </article>
        ))}
      </section>

      {/* 4 Accuracy Tips */}
      <div className="section-head">
        <h2>
          <Lightbulb size={22} color="#b45309" />
          AIの回答精度を劇的に上げる「4つの聞き方」
        </h2>
        <span className="section-sub">
          AIの精度は、こちらの質問の仕方で大きく変わります
        </span>
      </div>

      <section className="tips-grid">
        {ACCURACY_TIPS.map((tip) => (
          <div key={tip.num} className="tip-card">
            <div className="tip-num">{tip.num}</div>
            <div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-desc">{tip.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Lecture Figures */}
      <div className="section-head">
        <h2>講義の要点まとめ（研究データ・比較表）</h2>
        <span className="section-sub">
          なぜ「丸投げ」ではなく「コーチ型」にするのか？
        </span>
      </div>

      <section className="charts-grid">
        {RESEARCH_CHARTS.map((chart) => (
          <figure key={chart.src} className="chart-figure">
            <img src={chart.src} alt={chart.alt} loading="lazy" />
            <figcaption>{chart.caption}</figcaption>
          </figure>
        ))}
      </section>

      <StaticQrWidget variant="banner" />
    </>
  );
}
