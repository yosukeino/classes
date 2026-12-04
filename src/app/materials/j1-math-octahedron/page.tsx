import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Lightbulb, Sparkles } from "lucide-react";
import { OctahedronExplorer } from "@/components/OctahedronExplorer";
import { QrShareButton } from "@/components/QrShareButton";

export const metadata: Metadata = {
  title:
    "正八面体 3D完全攻略（頂点・平行な面・平行な辺・ねじれの位置）｜中学1年 数学3D教材｜教材保管庫",
  description:
    "360度回転できる3D正八面体で、①1つの頂点に集まる辺と面、②平行な面（4組）、③平行な辺（6組）、④ねじれの位置の辺（各4本）を立体的に体感できる中学1年数学・空間図形インタラクティブ教材。",
};

const WORKSHEET_SUMMARY = [
  {
    q: "問(1) 1つの頂点に集まる辺の数と面の数",
    badge: "答え：辺 4本・面 4つ",
    badgeClass: "badge-blue",
    formula: "どの頂点（A〜F）でも同じ：辺 4本・正三角形 4つ",
    point:
      "四角すいを上下に2つ貼り合わせた形をイメージすると、1つの頂点に4つの正三角形が集まっていることがすぐわかります。",
  },
  {
    q: "問(2) 平行な面の組は全部で何組？",
    badge: "答え：4組",
    badgeClass: "badge-teal",
    formula: "8つの面 ÷ 2つで1組 ＝ 4組\n（ABC//DEF, ACD//BEF, ADE//BCF, ABE//CDF）",
    point:
      "「平行を真横から確認」ボタンで視点を合わせると、向かい合う2つの正三角形が平行な2本の線にぴったり重なって見えます。",
  },
  {
    q: "問(3) 平行な辺の組は全部で何組？",
    badge: "答え：6組",
    badgeClass: "badge-blue",
    formula: "1つの正方形に2組 × 隠れた正方形3つ ＝ 6組\n（辺12本 ÷ 2 ＝ 6組）",
    point:
      "正八面体の枠組みは、直角に交わる3つの正方形（BCDE・ABFD・ACFE）でできています。どの辺にも平行な相棒が1本だけあります。",
  },
  {
    q: "問(4) 1つの辺に対してねじれの位置にある辺は何本？",
    badge: "答え：4本ずつ",
    badgeClass: "badge-teal",
    formula: "全12本 − 基準1本 − 交わる6本 − 平行1本 ＝ 4本",
    point:
      "消去法が最強！基準の辺の両端（2頂点）から3本ずつ＝6本が交わり、向かい合う1本が平行。残った4本がすべてねじれの位置です。",
  },
];

export default function OctahedronMaterialPage() {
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
          <Sparkles size={14} /> 中1数学・空間図形 3D体験教材
        </div>
        <h1>正八面体の空間関係を3Dで完全攻略！</h1>
        <p>
          テストや問題集でよく出題される正八面体の定番4問（①頂点に集まる辺と面、②平行な面、③平行な辺、④ねじれの位置）を、
          360度自由に回せる3Dモデルを直接タップしながら立体的に確認できます。
        </p>
        <div className="hero-actions">
          <QrShareButton
            label="生徒用QRコードを表示"
            description="カメラで読み取ると、この3D正八面体教材を手元のスマホ・タブレットでそのまま回して操作できます。"
          />
        </div>
      </section>

      <OctahedronExplorer />

      {/* Guided classroom flow */}
      <div className="section-head">
        <h2>
          <Compass size={22} color="#1d4ed8" />
          授業・復習で使うときのポイント
        </h2>
        <span className="section-sub">
          4つのタブを切り替えると、3Dのタップ対象（頂点・面・辺）も自動で切り替わります
        </span>
      </div>

      <section className="steps-grid">
        <div className="step-card">
          <span className="step-num">POINT 1</span>
          <div className="step-title">「真横から確認」で平行な面を体感</div>
          <p className="step-desc">
            問(2)「平行な面」タブでは、選んだ2つの面を真横から見るカメラボタンを用意しています。立体が苦手でも「本当に平行だ！」と一目で納得できます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">POINT 2</span>
          <div className="step-title">3つの正方形で平行な辺を数える</div>
          <p className="step-desc">
            問(3)「平行な辺」タブで「3つの正方形を強調」を押すと、12本の辺が3つの正方形（2組×3＝6組）に分かれる構造が直感的にわかります。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">POINT 3</span>
          <div className="step-title">ねじれの位置は「消去法の色分け」で整理</div>
          <p className="step-desc">
            問(4)「ねじれの位置」タブでは、基準1本（青）・交わる6本（橙）・平行1本（緑）・ねじれ4本（ピンク）を同時に色分け表示し、12−1−6−1＝4を視覚化できます。
          </p>
        </div>
      </section>

      {/* Complete 4-question answer & explanation summary */}
      <div className="section-head">
        <h2>
          <Lightbulb size={22} color="#0d9488" />
          正八面体の定番4問・答えと解き方まとめ
        </h2>
        <span className="section-sub">問題演習の答え合わせ・ノート整理用</span>
      </div>

      <section className="tips-grid">
        {WORKSHEET_SUMMARY.map((item) => (
          <article key={item.q} className="usage-card">
            <div>
              <span className={`badge ${item.badgeClass}`}>{item.badge}</span>
              <h3
                style={{ fontSize: "16.5px", fontWeight: 800, marginTop: "8px" }}
              >
                {item.q}
              </h3>
            </div>
            <div className="usage-example">{item.formula}</div>
            <p className="usage-why">{item.point}</p>
          </article>
        ))}
      </section>
    </>
  );
}
