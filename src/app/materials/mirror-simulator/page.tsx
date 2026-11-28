import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Lightbulb, Sparkles } from "lucide-react";
import { MirrorSimulator } from "@/components/MirrorSimulator";
import { QrShareButton } from "@/components/QrShareButton";

export const metadata: Metadata = {
  title: "光と鏡シミュレーター（凹面鏡・平面鏡・凸面鏡）｜教材保管庫",
  description:
    "凹面鏡で上下左右が反転するしくみ、平面鏡との違い、凸面鏡（カーブミラー）で小さく広く映る理由を、横・真上の光線図と正面の鏡像で同時に体験できるインタラクティブ理科教材。",
};

const COMPARISON_ROWS = [
  {
    name: "凹面鏡（おうめんきょう）",
    badge: "お椀の内側",
    badgeClass: "badge-blue",
    rays: "光が内側へ集まり、焦点で×（バッテン）に交差する",
    image: "焦点より遠い：上下・左右が反転（実像）／ 焦点より近い：元の向きで拡大（虚像）",
    examples: "スプーンの内側、化粧用拡大鏡、天体望遠鏡の反射鏡",
  },
  {
    name: "平面鏡（へいめんきょう）",
    badge: "まっすぐ平ら",
    badgeClass: "badge-gray",
    rays: "そのままの向きで反射し、光は交差しない",
    image: "常に同じ大きさ・元の向き（上は上、右は右の虚像）",
    examples: "洗面台の鏡、姿見、ダンススタジオの鏡",
  },
  {
    name: "凸面鏡（とつめんきょう）",
    badge: "お椀の外側",
    badgeClass: "badge-teal",
    rays: "光が外側へ広がるように反射し、交差しない",
    image: "どの距離でも元の向き（正立）で小さく映り、広い範囲が見える（虚像）",
    examples: "道路のカーブミラー、車のサイドミラー、スプーンの裏側",
  },
];

export default function MirrorSimulatorPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section className="hero" style={{ padding: "28px 30px", marginBottom: "22px" }}>
        <div className="hero-kicker">
          <Sparkles size={14} /> 理科・光のはたらき インタラクティブ教材
        </div>
        <h1>光と鏡シミュレーター（凹面鏡・平面鏡・凸面鏡）</h1>
        <p>
          「なぜ凹面鏡（スプーンの内側）を見ると上下だけでなく左右も反転するの？」を、
          横から・真上からの光線図と、鏡を正面から見た像を同時に動かしながら体感できます。
        </p>
        <div className="hero-actions">
          <QrShareButton
            label="生徒用QRコードを表示"
            description="カメラで読み取ると、このシミュレーターを手元のスマホ・タブレットですぐに操作できます。"
          />
        </div>
      </section>

      <MirrorSimulator />

      {/* Guided 3-step classroom experience */}
      <div className="section-head">
        <h2>
          <Compass size={22} color="#1d4ed8" />
          感覚をつかむ体験3ステップ
        </h2>
        <span className="section-sub">
          授業で順番に操作すると、生徒の「わかった！」につながります
        </span>
      </div>

      <section className="steps-grid">
        <div className="step-card">
          <span className="step-num">STEP 1</span>
          <div className="step-title">「上下＋左右」を同時に比べる</div>
          <p className="step-desc">
            凹面鏡はお椀型なので、横から見ても真上から見ても同じカーブです。赤青（上下）と緑橙（左右）が両方とも焦点で×に交差することを確認しましょう。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 2</span>
          <div className="step-title">焦点の内側へ一気に近づける</div>
          <p className="step-desc">
            スライダーを右（鏡に近い方）へ動かして焦点を通過すると、反転がパッと解けて大きく映ります。スプーンを目に近づける実験と同じ現象です。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 3</span>
          <div className="step-title">平面鏡・凸面鏡と切り替える</div>
          <p className="step-desc">
            平面鏡では光が交差しないためそのまま映り、凸面鏡（カーブミラー）では光が外側に広がることでいつでも小さく広い範囲が映る違いを体験できます。
          </p>
        </div>
      </section>

      {/* Summary comparison */}
      <div className="section-head">
        <h2>
          <Lightbulb size={22} color="#0d9488" />
          3種類の鏡のちがいまとめ
        </h2>
        <span className="section-sub">
          実験のふり返り・ノート整理用
        </span>
      </div>

      <section className="usage-grid">
        {COMPARISON_ROWS.map((row) => (
          <article key={row.name} className="usage-card">
            <div>
              <span className={`badge ${row.badgeClass}`}>{row.badge}</span>
              <h3 style={{ fontSize: "17px", fontWeight: 800, marginTop: "8px" }}>
                {row.name}
              </h3>
            </div>
            <p style={{ fontSize: "13.5px", color: "var(--ink-soft)" }}>
              <strong>光の進み方：</strong>
              {row.rays}
            </p>
            <div className="usage-example">{row.image}</div>
            <p className="usage-why">身近な例：{row.examples}</p>
          </article>
        ))}
      </section>
    </>
  );
}
