import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Lightbulb, Mic } from "lucide-react";
import { VocalWarmupDojo } from "@/components/VocalWarmupDojo";
import { QrShareButton } from "@/components/QrShareButton";

export const metadata: Metadata = {
  title:
    "英語発声＆滑舌トレーニング（Vocal Warm-up）：英語版の「あえいうえおあお」＆「外郎売」｜教材保管庫",
  description:
    "英語圏の演劇やボイストレーニングで行われる定番の発声・滑舌練習4メニューを、ピアノ音階ガイド・メトロノーム・子音切替スケール・英語お手本音声・一息タイマーつきで体験できるインタラクティブ教材。",
};

const PRACTICE_POINTS = [
  {
    num: "01",
    title: "速さより「Over-articulation（大げさ＆クリア）」",
    desc: "英語の演劇発声では、ただ速く言うことよりも、語尾の子音（t, d, k, p など）を曖昧にせず最後までクリアに発音することが最も重視されます。",
  },
  {
    num: "02",
    title: "最初は「ゆっくり・大げさに口を動かす」",
    desc: "唇を突き出す・歯に舌先を当てる・顎の力を抜くといった筋肉の動きを、まずは 0.7x〜0.85x のゆっくりペースで大きく確認してから自然なスピードへ移行すると効果的です。",
  },
  {
    num: "03",
    title: "授業・音読の前の「1分ウォームアップ」に最適",
    desc: "MENU 01（The lips, the teeth...）や MENU 03（Mah, May, Mee, Moh, Moo）を声出し1分やるだけで、日本語モードの口から英語発声モードへ一気に切り替わります。",
  },
  {
    num: "04",
    title: "日本語の練習との対応でイメージしやすい",
    desc: "「あえいうえおあお」→ Mah/May/Mee/Moh/Moo、「かけきくけこかこ」→ Mommy made me... / Unique New York、「外郎売」→ 『ミカド（The Mikado）』と対応づけると生徒も楽しく取り組めます。",
  },
];

export default function EnglishVocalWarmupPage() {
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
          <Mic size={14} /> 英語発音・音読ウォームアップ｜インタラクティブ音声教材
        </div>
        <h1>英語発声＆滑舌トレーニング（Vocal Warm-up）</h1>
        <p>
          英語圏の演劇やボイストレーニングで行われる、日本の「あえいうえおあお」「外郎売」に相当する定番の滑舌・発声練習4メニュー。
          ピアノ音階ガイド・メトロノーム・英語音声・一息タイマーを使って、そのまま声出しトレーニングができます。
        </p>
        <div className="hero-actions">
          <QrShareButton
            label="生徒用QRコードを表示"
            description="カメラで読み取ると、手元のスマホ・タブレットからそのまま音声とピアノガイドつきで練習できます。"
          />
        </div>
      </section>

      <VocalWarmupDojo />

      {/* Quick overview of the 4 menus */}
      <div className="section-head">
        <h2>
          <Compass size={22} color="#1d4ed8" />
          4つのメニューと日本語ボイトレの対応
        </h2>
        <span className="section-sub">
          英語圏の演劇学校・ボイトレの定番メニューを段階別に構成
        </span>
      </div>

      <section className="steps-grid">
        <div className="step-card">
          <span className="step-num">MENU 01</span>
          <div className="step-title">唇・歯・舌先を起こす</div>
          <p className="step-desc">
            <code>The lips, the teeth, the tip of the tongue.</code> を順方向・逆順で繰り返し、調音器官（Articulators）のコントロールを高めます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">MENU 02 &amp; 03</span>
          <div className="step-title">子音の切替 ＆ 5母音スケール</div>
          <p className="step-desc">
            <code>Mommy made me...</code> の9音音階、<code>Unique New York</code>・<code>Red leather...</code> の早口言葉、さらに9子音切替の <code>Mah/May/Mee/Moh/Moo</code> で響きを広げます。
          </p>
        </div>
        <div className="step-card">
          <span className="step-num">MENU 04</span>
          <div className="step-title">英語版の「外郎売」一息挑戦</div>
          <p className="step-desc">
            『ミカド（The Mikado）』の名節 <code>To sit in solemn silence...</code> を、語尾の子音を崩さず一息で読み切るブレスコントロールに挑戦します。
          </p>
        </div>
      </section>

      {/* Practice Tips */}
      <div className="section-head">
        <h2>
          <Lightbulb size={22} color="#0d9488" />
          練習のポイント（Over-articulation の極意）
        </h2>
        <span className="section-sub">
          授業の導入・音読トレーニング・スピーチ前のウォーミングアップ用
        </span>
      </div>

      <section className="tips-grid">
        {PRACTICE_POINTS.map((tip) => (
          <div key={tip.num} className="tip-card">
            <div className="tip-num">{tip.num}</div>
            <div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-desc">{tip.desc}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
