import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Lightbulb, Sparkles } from "lucide-react";
import { StarAnglesExplorer } from "@/components/StarAnglesExplorer";
import { QrShareButton } from "@/components/QrShareButton";

export const metadata: Metadata = {
  title:
    "星型（五芒星・七芒星）の角の和はなぜ180°？アニメーション図解（ブーメラン型つき）｜中学2年 数学｜教材保管庫",
  description:
    "星型五角形（五芒星）の5つの角の和と、鋭い七芒星{7/3}の7つの角の和がどちらも必ず180°になる理由を、外角の定理の角移動アニメーションと頂点ドラッグで体感できる中学2年数学教材。ブーメラン型も収録。",
};

const FORMULA_CARDS = [
  {
    name: "星型五角形・五芒星（ポイント3）",
    badge: "5つの角の和 ＝ 180°",
    badgeClass: "badge-blue",
    formula:
      "① △BDF：∠B＋∠D＝∠AFG\n② △CEG：∠C＋∠E＝∠AGF\n③ △AFG：∠A＋∠AFG＋∠AGF＝180°",
    desc: "外角の定理を左右1回ずつ（計2回）使うと、5つの角がすべて1つの三角形 △AFG に集まり、どんな形でも合計180°になります。",
  },
  {
    name: "鋭い七芒星 {7/3}（応用・定番入試問題）",
    badge: "7つの角の和 ＝ 180°",
    badgeClass: "badge-teal",
    formula:
      "右リレー：∠D＋∠G＝∠DHC → ＋∠C＝∠AQP\n左リレー：∠B＋∠E＝∠EIF → ＋∠F＝∠APQ\n△APQ：∠A＋∠AQP＋∠APQ＝180°",
    desc: "頂点を2つ飛ばしで結ぶ七芒星では、外角の定理を左右2回ずつリレーすると7つすべてが △APQ に集合！（※1つ飛ばしのふっくらした七芒星 {7/2} の和は 540° なので注意！）",
  },
  {
    name: "ブーメラン型（ポイント2）",
    badge: "くぼみの角 x ＝ 3つの角の和",
    badgeClass: "badge-gray",
    formula:
      "① 辺BDを延長して交点Eをつくる\n② △ABE：∠a＝∠A＋∠B\n③ △EDC：∠x＝∠a＋∠C＝∠A＋∠B＋∠C",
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
        <h1>五芒星・七芒星の角の和はなぜ180°？</h1>
        <p>
          バラバラに見える星型の先端の角が、三角形の「外角の定理」リレーでたった1つの三角形に集まる様子をアニメーションで体感できます。
          <strong>五芒星（5角＝180°）</strong>・<strong>七芒星（7角＝180°）</strong>・<strong>ブーメラン型</strong>を上のタブで切り替え、頂点をドラッグしてゆがめても和が変わらないことを確かめよう！
        </p>
        <div className="hero-actions">
          <QrShareButton
            label="生徒用QRコードを表示"
            description="カメラで読み取ると、五芒星・七芒星・ブーメラン型のアニメーション図解を手元のスマホ・タブレットで操作できます。"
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
          五芒星で仕組みをつかんだ直後に七芒星を見せると、「同じワザで解ける！」と一気に理解が深まります
        </span>
      </div>

      <section className="steps-grid">
        <div className="step-card">
          <span className="step-num">STEP 1</span>
          <div className="step-title">五芒星で「外角で集める」発想をつかむ</div>
          <p className="step-desc">
            △BDF の ∠B・∠D が F へ、△CEG の ∠C・∠E が G へ飛んで合体する動きを見せ、「1つの三角形に集める」感覚をつかみます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 2</span>
          <div className="step-title">七芒星で「外角リレー2連続」を体験</div>
          <p className="step-desc">
            上のタブを「七芒星（7つの角）＝180°」へ切替！右で2回・左で2回、外角の定理をリレーするだけで7つすべてが △APQ に集まる快感を体感できます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">STEP 3</span>
          <div className="step-title">「いびつな星」と「ブーメラン型」で定着</div>
          <p className="step-desc">
            頂点をぐにゃっと動かしても合計が180°のまま変わらないことを実演し、同じ「外角の定理リレー」を使うブーメラン型（ポイント2）とも結びつけます。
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
