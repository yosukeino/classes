import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Clock,
  CloudRain,
  Download,
  ExternalLink,
  FileText,
  Lightbulb,
  MessageCircle,
  Presentation,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "中2理科 指導ガイド：空気中にふくまれる水蒸気の量（50分・板書案つき）｜教材保管庫",
  description:
    "中学2年生理科「空気中にふくまれる水蒸気の量（飽和水蒸気量・露点・湿度）」を50分1コマで教えるための導入トーク、板書ガイド、つまずき対策、原本PDF資料（p.86〜91）。",
};

const SOURCE_PDF_PATH = "/pdfs/j2-science-humidity.pdf";
const SOURCE_DRIVE_URL =
  "https://drive.google.com/file/d/122iy1bbd1Q4En7r1zpr2jlDNtcXNbAAf/view?usp=drivesdk";

const SCHEDULE_ROWS = [
  {
    time: "0〜7分",
    duration: 7,
    phase: "導入",
    badgeClass: "badge-teal",
    segClass: styles.segIntro,
    pages: "板書・口頭",
    goal: "身近な結露から疑問を引き出し、「空気＝目に見えないコップ」のモデルを共有する",
  },
  {
    time: "7〜20分",
    duration: 13,
    phase: "展開①",
    badgeClass: "badge-blue",
    segClass: styles.segMain1,
    pages: "p.86「1」",
    goal: "飽和水蒸気量・露点・実験の「なぜ？」・水滴のしくみをグラフで理解する",
  },
  {
    time: "20〜30分",
    duration: 10,
    phase: "展開②",
    badgeClass: "badge-blue",
    segClass: styles.segMain2,
    pages: "p.86「2」",
    goal: "湿度の意味と計算、温度変化と湿度の関係（露点以下は100%止まり！）を押さえる",
  },
  {
    time: "30〜46分",
    duration: 16,
    phase: "演習・解説",
    badgeClass: "badge-teal",
    segClass: styles.segPractice,
    pages: "p.87・p.88",
    goal: "p.87全問（約8分）→解説 → p.88大問1・2（約6分）→解説で計算とグラフを定着させる",
  },
  {
    time: "46〜50分",
    duration: 4,
    phase: "まとめ",
    badgeClass: "badge-gray",
    segClass: styles.segWrap,
    pages: "板書・宿題",
    goal: "3語句（飽和水蒸気量・露点・湿度）の振り返りと、宿題（p.88大問3〜p.91）の注意点共有",
  },
];

const CUP_ANALOGIES = [
  {
    term: "飽和水蒸気量",
    meaning: "コップの満タンサイズ（容量）",
    sub: "温度が高いほど大きく、低いほど小さい",
  },
  {
    term: "実際の水蒸気量",
    meaning: "コップに今入っている水の量",
    sub: "水滴が出るまでは冷やしても変化しない",
  },
  {
    term: "露点（ろてん）",
    meaning: "コップが縮んで満タンになる温度",
    sub: "ここより冷やすと水滴があふれ始める",
  },
  {
    term: "湿度（％）",
    meaning: "コップが何％埋まっているか",
    sub: "満タンで100%（100%超えにはならない）",
  },
];

const EXPERIMENT_WHYS = [
  {
    title: "① くみ置きの水を使う",
    reason: "水温を室温と同じにするため（最初から冷たいとすぐ曇ってしまう）。",
  },
  {
    title: "② 金属製のコップを使う",
    reason: "熱をよく伝え、水温とコップ表面の温度を同じにするため。",
  },
  {
    title: "③ セロハンテープをはる",
    reason: "熱を伝えにくいため曇りにくく、曇り始めを比較して見やすくするため。",
  },
  {
    title: "④ 息を吹きかけない",
    reason: "息には大量の水蒸気がふくまれており、測定結果が狂うため。",
  },
];

const PITFALLS = [
  {
    num: "01",
    title: "「1 m³ あたり」か「部屋全体（容積をかける）」かの読み落とし",
    desc: "p.88大問3（300 m³）、p.89大問1(2)（200 m³）、p.89大問2(3)（10 m³）、p.91(8)③（240 m³）で頻出。「問題文に『容積 ○○ m³』と出てきたら、まず大きく丸で囲んでおこう！」と声かけすると防げます。",
  },
  {
    num: "02",
    title: "「室温と湿度の関係グラフ」（p.89 大問1(5)）",
    desc: "温度が上がると湿度が下がるので、つい「ア（反比例っぽい形）」を選びがちですが、露点（14℃）以下はずっと100%で横ばいになるため正解は「エ」です。",
  },
  {
    num: "03",
    title: "「計算なしで湿度を比べる問題」（p.89 大問2(4)）",
    desc: "点Aと点Dは同じ温度（20℃）なので飽和水蒸気量が同じ → 水蒸気量が多いAの方が湿度が高い、という論理を言葉で書かせる良問です。",
  },
  {
    num: "04",
    title: "【重要】p.90「トレーニング(1) 乾湿計」の扱いに注意",
    desc: "添付資料のp.86（要点）には乾湿計の解説が載っていません（既習前提）。前時に扱っていない場合は宿題から外すか、最後に1分だけ「乾球＝そのまま気温、乾球−湿球の差を上の行から探してクロスを読む」と補足しましょう。",
  },
];

export default function J2ScienceHumidityPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section className="hero" style={{ padding: "30px 30px", marginBottom: "24px" }}>
        <div className="hero-kicker">
          <CloudRain size={14} /> 中学2年生 理科・気象｜50分1コマ指導ガイド
        </div>
        <h1>空気中にふくまれる水蒸気の量：導入・板書・つまずき対策</h1>
        <p>
          中2理科でつまずきやすい「飽和水蒸気量・露点・湿度」を、
          <strong>「空気＝目に見えないコップ」</strong>の比喩とグラフの読み方で一気に腑に落とす50分授業ガイド。
          元になったテキスト資料（p.86〜91）のPDFもページ下部に収録しています。
        </p>
        <div className="hero-actions">
          <a href="#blackboard" className="btn btn-white">
            <Presentation size={16} />
            板書ガイドを見る
          </a>
          <a
            href="#source-pdf"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <FileText size={16} />
            元資料PDF（p.86〜91）
          </a>
          <QrShareButton
            label="共有用QRコード"
            description="カメラで読み取ると、この指導ガイドと元資料PDFをスマホ・タブレットですぐに開けます。"
          />
        </div>
      </section>

      {/* Section 1: 50-min Schedule */}
      <div className="section-head" style={{ marginTop: "12px" }}>
        <h2>
          <Clock size={22} color="#1d4ed8" />
          1. 50分間のタイムスケジュールと設計方針
        </h2>
        <span className="section-sub">
          全6ページを詰め込まず、「p.86理解 → p.87・p.88前半定着 → 残りは宿題」で確実に仕上げる
        </span>
      </div>

      <section className={styles.timelineCard}>
        <div className={styles.timeBar} aria-label="50分授業の時間配分">
          {SCHEDULE_ROWS.map((row) => (
            <div
              key={row.phase}
              className={`${styles.timeSeg} ${row.segClass}`}
              style={{ flex: row.duration }}
              title={`${row.phase}（${row.time}）`}
            >
              {row.phase} {row.duration}分
            </div>
          ))}
        </div>

        <div className={styles.scheduleTableWrap}>
          <table className={styles.scheduleTable}>
            <thead>
              <tr>
                <th>時間</th>
                <th>区分</th>
                <th>扱う箇所</th>
                <th>ねらい・やること</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE_ROWS.map((row) => (
                <tr key={row.phase}>
                  <td className={styles.timeCell}>{row.time}</td>
                  <td>
                    <span className={`badge ${row.badgeClass}`}>{row.phase}</span>
                  </td>
                  <td style={{ whiteSpace: "nowrap", fontWeight: 700 }}>{row.pages}</td>
                  <td>{row.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Intro Talk */}
      <div className="section-head">
        <h2>
          <MessageCircle size={22} color="#0d9488" />
          2. 導入トーク案（0〜7分）
        </h2>
        <span className="section-sub">
          いきなり定義に入らず、身近な結露の違和感から「空気＝コップ」のモデルへつなぐ
        </span>
      </div>

      <section className={styles.talkGrid}>
        <div className={styles.talkBox}>
          <span className={styles.talkLabel}>導入の問いかけ例</span>
          <div className={styles.talkText}>
            <p>
              「夏、キンキンに冷えた麦茶をコップに注ぐと、コップの外側がびしょびしょになるよね。あれ、コップに穴が空いて麦茶がしみ出してるのかな？ ……違うよね、
              <strong>空気中の目に見えない水（水蒸気）が、冷やされて水滴になった</strong>んだ。」
            </p>
            <p>
              「じゃあもう1つ。冬は部屋が乾燥して加湿器をつけるのに、朝の窓ガラスは水滴でびしょびしょ（結露）になる。なんで『冷やす』と水が出てくるんだろう？」
            </p>
          </div>
        </div>

        <div className={`${styles.talkBox} ${styles.talkBoxCore}`}>
          <span className={styles.talkLabel}>核心のイメージづけ（コップの比喩）</span>
          <div className={styles.talkText}>
            <p>
              「実は空気は、<strong>『水蒸気を入れておける目に見えないコップ』</strong>みたいなもの。しかもこのコップ、
              <strong>温度が高いほど大きく、温度が低いほど小さくなる</strong>んだ。」
            </p>
            <p>
              「暖かい部屋の大きいコップに水蒸気を入れておいて、冷たい窓ガラスや麦茶で冷やすと……コップがキュッと縮む。すると、
              <strong>入りきらなくなってあふれた水蒸気＝水滴</strong>になるんだよ！」
            </p>
          </div>
        </div>
      </section>

      <section className={styles.analogyGrid} aria-label="コップの比喩と4用語の対応">
        {CUP_ANALOGIES.map((item) => (
          <div key={item.term} className={styles.analogyCard}>
            <div className={styles.analogyTerm}>{item.term}</div>
            <div className={styles.analogyMeaning}>＝ {item.meaning}</div>
            <div className={styles.analogySub}>{item.sub}</div>
          </div>
        ))}
      </section>

      {/* Section 3: Phase-by-phase guidance */}
      <div className="section-head">
        <h2>
          <BookOpen size={22} color="#1d4ed8" />
          3. 各フェーズの指導ポイント
        </h2>
        <span className="section-sub">
          p.86の要点解説からp.87・88の演習まで、つまずきを防ぐ教え方のコツ
        </span>
      </div>

      <section className={styles.phaseStack}>
        <article className={styles.phaseCard}>
          <div className={styles.phaseHeader}>
            <h3>展開①：飽和水蒸気量・露点・実験（7〜20分 / p.86「1」）</h3>
            <span className="badge badge-blue">グラフと実験のセット理解</span>
          </div>
          <div className={styles.phaseBody}>
            <div>
              <strong>1. グラフの「点の打ち方」を徹底する</strong>
              <ul className={styles.pointList} style={{ marginTop: "6px" }}>
                <li>
                  p.86右下のグラフ（30℃・水蒸気量 17.3 g/m³ の例）を使い、<strong>「今の空気の状態をグラフ上に点（●）で打つ」</strong>クセをつける。
                </li>
                <li>
                  <strong>真上</strong>までの長さ ＝ あとふくめる水蒸気量（30.4 − 17.3 ＝ 13.1 g）
                </li>
                <li>
                  <strong>真左</strong>へ移動して曲線にぶつかる温度 ＝ <strong>露点</strong>（20℃）
                </li>
                <li>
                  さらに左（10℃）へ下げて<strong>曲線からはみ出た縦の長さ</strong> ＝ 水滴になる量（17.3 − 9.4 ＝ 7.9 g）
                </li>
              </ul>
            </div>

            <div>
              <strong>2. 金属コップ実験の「なぜ？」4点セット（テスト超頻出）</strong>
              <div className={styles.whyGrid} style={{ marginTop: "8px" }}>
                {EXPERIMENT_WHYS.map((w) => (
                  <div key={w.title} className={styles.whyItem}>
                    <strong>{w.title}</strong>
                    <span>{w.reason}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.callout}>
              <strong>★最大の納得ポイント：なぜ露点（14℃）をはかると今の水蒸気量がわかるのか？</strong>
              <br />
              「冷やしても水滴が出るまでは<strong>中の水蒸気の量は変わらない</strong>から！ 満タンになった瞬間のコップのサイズ（14℃の飽和水蒸気量 12.1 g/m³）を調べれば、入っていた量が逆算できる」とコップの絵で説明します。
            </div>
          </div>
        </article>

        <article className={styles.phaseCard}>
          <div className={styles.phaseHeader}>
            <h3>展開②：湿度と温度変化（20〜30分 / p.86「2」）</h3>
            <span className="badge badge-blue">割合イメージ＆100%の壁</span>
          </div>
          <div className={styles.phaseBody}>
            <div className={styles.formulaBox}>
              <span>湿度（％）＝</span>
              <span className={styles.fraction}>
                <span className={styles.fractionNum}>
                  空気 1 m³ 中にふくまれる水蒸気量（g/m³）
                </span>
                <span className={styles.fractionDen}>
                  その温度での飽和水蒸気量（g/m³）
                </span>
              </span>
              <span>× 100</span>
            </div>

            <ul className={styles.pointList}>
              <li>
                <strong>公式は「割合」で言い換える：</strong>「分母＝今の温度のコップの大きさ、分子＝今入っている水（露点の飽和水蒸気量）」と言い換えると立式ミスが激減します。
              </li>
              <li>
                <strong>逆算もさらっと確認：</strong>p.87大問2(3)②に備え、「水蒸気量 ＝ 飽和水蒸気量 × (湿度 ÷ 100)」を1例見せておきます。
              </li>
              <li>
                <strong>温度を下げると湿度が上がる（図1・図2）：</strong>水蒸気量が同じでも温度が下がるとコップが小さくなるため、満タン度（湿度）は上がります。
              </li>
            </ul>

            <div className={styles.callout}>
              <strong>★ひっかけ予防：「露点より冷やしたら湿度は120%になる？」とあえて質問！</strong>
              <br />
              「あふれて水滴になるだけで、コップは満タンのまま＝<strong>ずっと100%</strong>！」と強調しておくと、p.88大問2(4)やp.89大問1(5)の正答率が跳ね上がります。
            </div>
          </div>
        </article>

        <article className={styles.phaseCard}>
          <div className={styles.phaseHeader}>
            <h3>演習・解説（30〜46分 / p.87・p.88）</h3>
            <span className="badge badge-teal">机間指導＆ひっかけ確認</span>
          </div>
          <div className={styles.phaseBody}>
            <ul className={styles.pointList}>
              <li>
                <strong>p.87（確認問題）：</strong>全員で解く（約8分）。大問2(3)の小数計算で止まる生徒を机間指導でフォローし、<strong>「整数」「小数第1位」などの四捨五入指定に線を引かせる</strong>。
              </li>
              <li>
                <strong>p.88（基本問題）：</strong>授業内は<strong>大問1・大問2</strong>に絞って解説まで完走（約6分）。特に大問2(4)の <code>x = y &gt; z</code>（イ）は全員で確認。
              </li>
              <li>
                <strong>余裕があれば：</strong>大問3の(1)(2)に触れ、「1 m³ あたり」か「部屋全体（× 300 m³）」かの罠だけ予告して宿題へつなぐ。
              </li>
            </ul>
          </div>
        </article>
      </section>

      {/* Section 4: Blackboard Guide */}
      <div id="blackboard" className="section-head">
        <h2>
          <Presentation size={22} color="#0f766e" />
          4. 板書ガイド（黒板・ホワイトボード構成案）
        </h2>
        <span className="section-sub">
          左・中・右の3ブロック構成。迷ったらすべて真ん中のグラフへ戻るのがコツ
        </span>
      </div>

      <section className={styles.blackboardWrap} aria-label="黒板レイアウト案">
        <div className={styles.blackboard}>
          <div className={styles.chalkLegend}>
            <span className={styles.chalkLegendTitle}>チョーク／ペン色分けルール</span>
            <div className={styles.chalkChips}>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#f8fafc" }} />
                白：基本内容
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fde047" }} />
                黄：重要語句・公式
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：水蒸気・水滴・冷却
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fda4af" }} />
                赤：テストの注意点
              </span>
            </div>
          </div>

          <div className={styles.boardColumns}>
            {/* Left Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【左】導入・飽和水蒸気量</span>
              <div className={styles.boardTitle}>15 空気中にふくまれる水蒸気の量</div>
              <div>
                <span className={styles.chalkYellow}>★空気＝目に見えないコップ</span>
              </div>

              {/* Cup comparison chalk SVG */}
              <div className={styles.boardSvgWrap}>
                <svg
                  viewBox="0 0 260 118"
                  className={styles.boardSvg}
                  role="img"
                  aria-label="低温は小さいコップ、高温は大きいコップの比較図"
                >
                  {/* Small cup */}
                  <rect
                    x="32"
                    y="46"
                    width="44"
                    height="42"
                    rx="3"
                    fill="none"
                    stroke="#f8fafc"
                    strokeWidth="2.2"
                  />
                  <rect x="34" y="62" width="40" height="24" fill="rgba(125,211,252,0.35)" />
                  <text x="54" y="38" fill="#7dd3fc" fontSize="11" fontWeight="700" textAnchor="middle">
                    低温（小）
                  </text>
                  <text x="54" y="105" fill="#e2e8f0" fontSize="10.5" textAnchor="middle">
                    少ししか入らない
                  </text>

                  {/* Arrow */}
                  <text x="112" y="68" fill="#fde047" fontSize="15" fontWeight="800" textAnchor="middle">
                    ＜
                  </text>

                  {/* Large cup */}
                  <rect
                    x="146"
                    y="22"
                    width="74"
                    height="66"
                    rx="4"
                    fill="none"
                    stroke="#f8fafc"
                    strokeWidth="2.2"
                  />
                  <rect x="148" y="60" width="70" height="26" fill="rgba(125,211,252,0.35)" />
                  <text x="183" y="15" fill="#fda4af" fontSize="11" fontWeight="700" textAnchor="middle">
                    高温（大）
                  </text>
                  <text x="183" y="45" fill="#fde047" fontSize="10" textAnchor="middle">
                    まだ余裕あり
                  </text>
                  <text x="183" y="105" fill="#e2e8f0" fontSize="10.5" textAnchor="middle">
                    たくさん入る！
                  </text>
                </svg>
              </div>

              <div>
                <strong>1. </strong>
                <span className={styles.chalkYellow}>飽和水蒸気量</span>
                <br />
                空気 1 m³ にふくめる水蒸気の最大量（g/m³）
                <br />→ 温度が高いほど大
              </div>

              <div>
                <strong>2. </strong>
                <span className={styles.chalkYellow}>露点（ろてん）</span>
                <br />
                水蒸気が冷やされて水滴に変わるときの温度
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <span className={styles.chalkRed}>★露点の飽和水蒸気量</span>
                <br />
                <span className={styles.chalkRed}>＝ 今の空気の水蒸気量！</span>
              </div>
            </div>

            {/* Center Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】グラフ・実験・露点</span>
              <div>
                <strong>＜水滴ができるしくみ（p.86例）＞</strong>
              </div>

              {/* Saturation curve chalk SVG */}
              <div className={styles.boardSvgWrap}>
                <svg
                  viewBox="0 0 320 218"
                  className={styles.boardSvg}
                  role="img"
                  aria-label="飽和水蒸気量曲線と露点・水滴量の読み取りグラフ"
                >
                  {/* Axes */}
                  <line x1="48" y1="18" x2="48" y2="184" stroke="#f8fafc" strokeWidth="1.8" />
                  <line x1="48" y1="184" x2="300" y2="184" stroke="#f8fafc" strokeWidth="1.8" />
                  <text x="12" y="18" fill="#e2e8f0" fontSize="10.5" fontWeight="700">
                    水蒸気量
                  </text>
                  <text x="12" y="31" fill="#cbd5e1" fontSize="9.5">
                    (g/m³)
                  </text>
                  <text x="278" y="205" fill="#e2e8f0" fontSize="10.5" fontWeight="700">
                    温度(℃)
                  </text>

                  {/* Curve: (0,4.8)->(48,162), (10,9.4)->(116,141), (20,17.3)->(184,104), (30,30.4)->(252,42) */}
                  <path
                    d="M 48 162 Q 125 140 184 104 T 268 28"
                    fill="none"
                    stroke="#f8fafc"
                    strokeWidth="2.4"
                  />
                  <text x="200" y="34" fill="#e2e8f0" fontSize="10">
                    飽和水蒸気量曲線
                  </text>

                  {/* Dashed guidelines */}
                  {/* 30°C vertical */}
                  <line
                    x1="252"
                    y1="42"
                    x2="252"
                    y2="184"
                    stroke="rgba(255,255,255,0.35)"
                    strokeDasharray="3 3"
                  />
                  {/* 20°C vertical */}
                  <line
                    x1="184"
                    y1="104"
                    x2="184"
                    y2="184"
                    stroke="#fde047"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />
                  {/* 10°C vertical */}
                  <line
                    x1="116"
                    y1="104"
                    x2="116"
                    y2="184"
                    stroke="#7dd3fc"
                    strokeWidth="1.4"
                    strokeDasharray="3 3"
                  />

                  {/* Horizontal lines for 30.4, 17.3, 9.4 */}
                  <line
                    x1="48"
                    y1="42"
                    x2="252"
                    y2="42"
                    stroke="rgba(255,255,255,0.28)"
                    strokeDasharray="3 3"
                  />
                  <line
                    x1="48"
                    y1="104"
                    x2="252"
                    y2="104"
                    stroke="#7dd3fc"
                    strokeWidth="1.6"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1="48"
                    y1="141"
                    x2="116"
                    y2="141"
                    stroke="rgba(255,255,255,0.35)"
                    strokeDasharray="3 3"
                  />

                  {/* Remaining capacity arrow (red) at 30°C */}
                  <line x1="252" y1="45" x2="252" y2="100" stroke="#fda4af" strokeWidth="2.6" />
                  <text x="258" y="70" fill="#fda4af" fontSize="10" fontWeight="800">
                    あと
                  </text>
                  <text x="258" y="83" fill="#fda4af" fontSize="10" fontWeight="800">
                    13.1g
                  </text>

                  {/* Water droplet segment (blue) at 10°C */}
                  <line x1="116" y1="106" x2="116" y2="139" stroke="#7dd3fc" strokeWidth="3.2" />
                  <text x="58" y="120" fill="#7dd3fc" fontSize="10" fontWeight="800">
                    水滴7.9g
                  </text>

                  {/* Cooling arrow */}
                  <line x1="244" y1="104" x2="192" y2="104" stroke="#7dd3fc" strokeWidth="2" />
                  <polygon points="190,104 197,100 197,108" fill="#7dd3fc" />

                  {/* Current state dot */}
                  <circle cx="252" cy="104" r="5" fill="#7dd3fc" stroke="#ffffff" strokeWidth="1.5" />
                  <text x="260" y="114" fill="#7dd3fc" fontSize="10" fontWeight="800">
                    今の空気
                  </text>

                  {/* Dew point dot */}
                  <circle cx="184" cy="104" r="4.5" fill="#fde047" />

                  {/* Y-axis labels */}
                  <text x="43" y="45" fill="#f8fafc" fontSize="10" textAnchor="end">
                    30.4
                  </text>
                  <text x="43" y="107" fill="#7dd3fc" fontSize="10" fontWeight="700" textAnchor="end">
                    17.3
                  </text>
                  <text x="43" y="144" fill="#f8fafc" fontSize="10" textAnchor="end">
                    9.4
                  </text>
                  <text x="43" y="186" fill="#cbd5e1" fontSize="10" textAnchor="end">
                    0
                  </text>

                  {/* X-axis labels */}
                  <text x="116" y="198" fill="#f8fafc" fontSize="10" textAnchor="middle">
                    10
                  </text>
                  <text x="184" y="198" fill="#fde047" fontSize="10.5" fontWeight="800" textAnchor="middle">
                    20(露点)
                  </text>
                  <text x="252" y="198" fill="#f8fafc" fontSize="10" textAnchor="middle">
                    30
                  </text>
                </svg>
              </div>

              <div>
                <strong>＜実験のなぜ？4つ＞</strong>
                <br />
                ①くみ置き：水温を室温と同じに
                <br />
                ②金属コップ：熱をよく伝える
                <br />
                ③テープ：くもりを見やすく
                <br />
                ④息NG：水蒸気が増える
              </div>

              <div className={styles.boardBox}>
                (例) 室温20℃ → 露点14℃
                <br />
                ⇒ <span className={styles.chalkYellow}>今の水蒸気量 ＝ 12.1 g/m³</span>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】湿度と計算のコツ</span>
              <div>
                <strong>3. </strong>
                <span className={styles.chalkYellow}>湿度（％）</span> ＝ コップの満タン度
              </div>

              <div className={styles.boardBox}>
                <div className={styles.boardFormula}>
                  <span className={styles.chalkYellow}>湿度＝</span>
                  <span className={styles.boardFrac}>
                    <span className={styles.boardFracNum}>今の水蒸気量(g/m³)</span>
                    <span className={styles.boardFracDen}>その温度の飽和水蒸気量</span>
                  </span>
                  <span className={styles.chalkYellow}>×100</span>
                </div>
              </div>

              <div>
                <strong>★水蒸気量が同じなら…</strong>
                <br />
                温度↓ ⇒ 湿度↑
                <br />
                露点以下 ⇒ <span className={styles.chalkRed}>ずっと100％!!</span>
              </div>

              <div style={{ borderTop: "1px dashed rgba(255,255,255,0.28)", paddingTop: "10px" }}>
                <strong>【例題メモ（p.87 大問2(3)）】</strong>
                <br />
                ① 12℃(10.7) で 6.2 g
                <br />
                　6.2 ÷ 10.7 × 100 ＝ 57.9… → <span className={styles.chalkYellow}>58％</span>
                <br />
                ② 22℃(19.4) で 湿度76％
                <br />
                　19.4 × 0.76 ＝ 14.744 → <span className={styles.chalkYellow}>14.7 g</span>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <span className={styles.chalkRed}>※「1 m³ あたり」か</span>
                <br />
                <span className={styles.chalkRed}>　「部屋全体」かに要注意！</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.boardTips}>
        <strong>板書運用のコツ</strong>
        <ul>
          <li>
            <strong>真ん中のグラフは大きく・丁寧に描く：</strong>
            授業中、何かにつまずいたらすべて真ん中のグラフに指を差して戻ります。「点（●）から上に伸ばせば余裕分、左に伸ばせば露点、下にはみ出せば水滴」を視覚的に焼き付けるのが狙いです。
          </li>
          <li>
            <strong>右下の例題メモ：</strong>
            p.87大問2(3)の解説時に書き足すと、50分終了時点で板書がきれいに完結します。
          </li>
        </ul>
      </div>

      {/* Section 5: Pitfalls & Homework */}
      <div className="section-head">
        <h2>
          <AlertTriangle size={22} color="#b45309" />
          5. 中2がつまずきやすいポイント＆宿題（p.88〜91）の補足
        </h2>
        <span className="section-sub">
          授業の最後（46〜50分）に軽く予告しておくか、次時の冒頭で拾うとスムーズ
        </span>
      </div>

      <section className="tips-grid">
        {PITFALLS.map((tip) => (
          <div key={tip.num} className="tip-card">
            <div className="tip-num">{tip.num}</div>
            <div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-desc">{tip.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Section 6: Original PDF & Google Drive */}
      <div id="source-pdf" className="section-head">
        <h2>
          <FileText size={22} color="#1d4ed8" />
          6. 元になった資料（p.86〜91 原本PDF・Google Drive）
        </h2>
        <span className="section-sub">
          授業で扱うプリント原本（全6ページ）をそのまま確認・ダウンロードできます
        </span>
      </div>

      <section className={styles.pdfCard}>
        <div className={styles.pdfHeader}>
          <div className={styles.pdfMeta}>
            <span className="badge badge-blue">原本PDF（全6ページ / p.86〜91）</span>
            <h3>15 空気中にふくまれる水蒸気の量（Default Folder_20261201.pdf）</h3>
            <p>
              p.86 要点まとめ / p.87 確認問題 / p.88 基本問題 / p.89 標準問題 / p.90〜91 トレーニング
            </p>
          </div>
          <div className={styles.pdfActions}>
            <a
              href={SOURCE_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              PDFを別タブで開く
            </a>
            <a
              href={SOURCE_PDF_PATH}
              download="中2理科_15_空気中にふくまれる水蒸気の量.pdf"
              className="btn btn-outline"
            >
              <Download size={16} />
              ダウンロード
            </a>
            <a
              href={SOURCE_DRIVE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-teal"
            >
              <Lightbulb size={16} />
              Google Driveで開く
            </a>
          </div>
        </div>

        <div className={styles.pdfViewerWrap}>
          <iframe
            src={`${SOURCE_PDF_PATH}#view=FitH`}
            title="中2理科 15 空気中にふくまれる水蒸気の量 原本PDF"
            className={styles.pdfIframe}
          />
          <p className={styles.pdfHint}>
            ※ スマホ等でプレビューが表示されにくい場合は、上の「PDFを別タブで開く」または「Google Driveで開く」をご利用ください。
          </p>
        </div>
      </section>
    </>
  );
}
