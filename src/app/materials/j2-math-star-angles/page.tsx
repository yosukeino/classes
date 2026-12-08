import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Lightbulb, Sparkles } from "lucide-react";
import { StarAnglesExplorer } from "@/components/StarAnglesExplorer";
import { QrShareButton } from "@/components/QrShareButton";

export const metadata: Metadata = {
  title:
    "星型の5つの角の和はなぜ180°？アニメーション図解（ブーメラン型つき）｜中学2年 数学｜教材保管庫",
  description:
    "星型五角形の先端5つの角の和が必ず180°になる理由と、ブーメラン型のくぼみの角が先端3つの角の和になる理由を、外角の定理の角移動アニメーションと頂点ドラッグで体感できる中学2年数学教材。",
};

const FORMULA_CARDS = [
  {
    name: "外角の定理（スリッパの法則）",
    badge: "すべてのカギ！",
    badgeClass: "badge-blue",
    formula: "三角形の1つの外角 ＝ 隣り合わない2つの内角の和",
    desc: "2つの角を「外側の1か所」にまとめて引っ越しさせるワザです。星型もブーメラン型も、この定理を2回使うだけで解けます！",
  },
  {
    name: "星型五角形（ポイント3）",
    badge: "5つの角の和 ＝ 180°",
    badgeClass: "badge-teal",
    formula: "① △BDF：∠B＋∠D＝∠AFG\n② △CEG：∠C＋∠E＝∠AGF\n③ △AFG：∠A＋∠AFG＋∠AGF＝180°",
    desc: "どんなにゆがんだ星型でも、5つの角がすべて1つの三角形 △AFG に集まるため、合計は必ず180°になります。",
  },
  {
    name: "ブーメラン型（ポイント2）",
    badge: "くぼみの角 x ＝ 3つの角の和",
    badgeClass: "badge-gray",
    formula: "① 辺BDを延長して交点Eをつくる\n② △ABE：∠a＝∠A＋∠B\n③ △EDC：∠x＝∠a＋∠C＝∠A＋∠B＋∠C",
    desc: "補助線を1本引いて2つの三角形に分け、外角の定理を2連続で使うと「先端3つをぜんぶ足す」公式が導けます。",
  },
];

export default function J2MathStarAnglesPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section
        className="hero"
        style={{ padding: "28px 30px", marginBottom: "22px" }}
      >
        <div className="hero-kicker">
          <Sparkles size={14} /> 中2数学・図形の調べ方｜アニメーション図解教材
        </div>
        <h1>星型の5つの角の和はなぜ180°？</h1>
        <p>
          バラバラに見える星型の5つの角が、三角形の「外角の定理」で1つの三角形{" "}
          <strong>△AFG</strong> に集まる様子をアニメーションで体感できます。
          頂点 A〜E を自由に動かして、いびつな星型でも必ず180°になることを確かめよう！
          （<strong>ブーメラン型・ポイント2</strong> も上のタブで切り替えられます）
        </p>
        <div className="hero-actions">
          <QrShareButton
            label="生徒用QRコードを表示"
            description="カメラで読み取ると、このアニメーション図解を手元のスマホ・タブレットで操作できます。"
          />
        </div>
      </section>

      <StarAnglesExplorer />

      {/* Classroom 3-Step Guide */}
      <div className="section-head">
        <h2>
          <Compass size={22} color="#1d4ed8" />
          授業で見せるときの3ステップ
        </h2>
        <span className="section-sub">
          黒板の静止図だけでは見落としやすい「2つの三角形」を順番に浮かび上がらせます
        </span>
      </div>

      <section className="steps-grid">
        <div className="step-card">
          <span className="step-num">STEP 1</span>
          <div className="step-title">「アニメ再生」で角の引っ越しを見る</div>
          <p className="step-desc">
            △BDF の ∠B・∠D が F へ、△CEG の ∠C・∠E が G へ飛んで合体する動きを見せると、「外角の定理で1つの三角形に集める」発想が一瞬で伝わります。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 2</span>
          <div className="step-title">「いびつな星にする」で本質を確かめる</div>
          <p className="step-desc">
            「きれいな星だから 36°×5＝180° なのでは？」という疑問に対し、頂点をぐにゃっと動かしても合計が180°のまま変わらないことをライブで実演できます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 3</span>
          <div className="step-title">「ブーメラン型」タブと並べて共通点を確認</div>
          <p className="step-desc">
            上のタブでポイント2（ブーメラン型）に切り替えると、どちらも「三角形の外角の定理を2回つなげる」同じ仕組みだと整理できます。
          </p>
        </div>
      </section>

      {/* Formula Summary */}
      <div className="section-head">
        <h2>
          <Lightbulb size={22} color="#0d9488" />
          三角形の内角と外角の利用・要点まとめ
        </h2>
        <span className="section-sub">ノート整理・テスト直前の確認用</span>
      </div>

      <section className="usage-grid">
        {FORMULA_CARDS.map((card) => (
          <article key={card.name} className="usage-card">
            <div>
              <span className={`badge ${card.badgeClass}`}>{card.badge}</span>
              <h3
                style={{ fontSize: "17px", fontWeight: 800, marginTop: "8px" }}
              >
                {card.name}
              </h3>
            </div>
            <div className="usage-example">{card.formula}</div>
            <p className="usage-why">{card.desc}</p>
          </article>
        ))}
      </section>
    </>
  );
}
