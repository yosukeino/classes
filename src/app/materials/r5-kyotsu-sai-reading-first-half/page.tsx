import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Clock,
  ExternalLink,
  FileText,
  Layers,
  Presentation,
  Target,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { R5FirstHalfGuide } from "./R5FirstHalfGuide";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "R5 共通テスト追試 英語リーディング 前半（第1〜3問）授業ガイド（50分・板書案・全23問解説つき）｜教材保管庫",
  description:
    "令和5年度 大学入学共通テスト追・再試験『英語（リーディング）』前半（第1〜3問・配点45点・解答番号1〜23）の授業・解説ガイド。50分タイムライン、全23問の問いかけ台本・本文根拠・ひっかけ消去、3分割黒板レイアウトを収録。",
};

const SOURCE_DRIVE_URL =
  "https://drive.google.com/file/d/1j3PX_BcLq8NwKGzQcZmk4JnIFCvVSTl8/view?usp=drivesdk";

const SCHEDULE_ROWS = [
  {
    time: "0〜5分",
    duration: 5,
    phase: "導入・戦略",
    badgeClass: "badge-teal",
    segClass: styles.segIntro,
    target: "全体像・時間配分",
    goal: "前半（第1〜3問＝45点）は本番25〜28分で駆け抜ける鉄則を確認。「全訳せず設問先読み→根拠特定」を宣言",
  },
  {
    time: "5〜15分",
    duration: 10,
    phase: "第1問解説",
    badgeClass: "badge-blue",
    segClass: styles.segQ1,
    target: "1A・1B（問1〜5）",
    goal: "基本の言い換え（rooms→interiors）を確認し、問4「監督トークは初回限定」の条件トラップを回収",
  },
  {
    time: "15〜33分",
    duration: 18,
    phase: "第2問解説",
    badgeClass: "badge-blue",
    segClass: styles.segQ2,
    target: "2A・2B（問6〜15）",
    goal: "本授業のメイン！問7「Factかつ発話者限定（60gはPaul本人）」と2B「仮定法過去完了＝田舎に行っていない」を徹底解説",
  },
  {
    time: "33〜46分",
    duration: 13,
    phase: "第3問解説",
    badgeClass: "badge-teal",
    segClass: styles.segQ3,
    target: "3A・3B（問16〜23）",
    goal: "3AのNOT問題（hybrid vs pure-bred）と、3B「冒頭1文目が時系列では最後」の並べ替え構造を図解で定着",
  },
  {
    time: "46〜50分",
    duration: 4,
    phase: "まとめ",
    badgeClass: "badge-gray",
    segClass: styles.segWrap,
    target: "板書・言い換え復習",
    goal: "前半3大鉄則（条件見落とし禁止／発話者＆仮定法の線引き／結論先出しの時系列）とTOP言い換えを声出し確認",
  },
];

const FIVE_TRAPS = [
  {
    num: "01",
    title: "問[4] 監督トーク「初回上映限定」の見落とし（第1問B）",
    desc: "日曜夜7時に Chase to the Tower が上映されるため、③（監督トーク）に飛びつく生徒が激増します。「following the first screening（初回上映後）」に線を引かせ、初回＝金曜5時であることを確認させます。",
  },
  {
    num: "02",
    title: "問[7] 「Fact」だけ見て「誰の発言か」を見落とす（第2問A）",
    desc: "④ is lighter than 80 g は本文の 60 g と一致する『事実』ですが、書いたのは Paul 本人であり『one of Paul's friends』ではありません。設問の主語・発話者チェックの最高教材です。",
  },
  {
    num: "03",
    title: "問[14] 「時刻表を持ち歩く」の主語すり替え（第2問B）",
    desc: "本文の she had to keep a copy of the timetables の she は Chiaki の友人（旅行者）であり、①の local people（地元の人）ではありません。また名詞の produce（農産物）を動詞「生産する」と誤読しやすい点も要注意。",
  },
  {
    num: "04",
    title: "問[15] 仮定法過去完了＝「実際には行っていない」の混同（第2問B）",
    desc: "第2段落がまるごと田舎の描写なので、うっかり「Chiakiは田舎が美しいと思った（③）」を選びがち。If I had stayed in the countryside（もし滞在していたら）＝『行っていない』を板書で2列に分けて可視化します。",
  },
  {
    num: "05",
    title: "問[18〜21] 冒頭1文目が「時系列の最後」パターン（第3問B）",
    desc: "1行目の received an award（受賞）は最終学期の結末であり、時系列では4番目 [21]。共通テストの物語・エッセイでは「結果→回想」の順が超頻出なので、段落の順番＝出来事の順番ではないと釘を刺します。",
  },
];

export default function R5KyotsuSaiReadingFirstHalfPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section
        className="hero"
        style={{ padding: "30px 30px", marginBottom: "18px" }}
      >
        <div className="hero-kicker">
          <BookOpen size={14} /> 高校3年・共通テスト対策｜R5追・再試験 英語リーディング（前半）指導ガイド
        </div>
        <h1>R5 共通テスト追試 英語リーディング 前半（第1〜3問）授業ガイド</h1>
        <p>
          令和5年度 共通テスト追・再試験（全6問）の前半にあたる<strong>第1問〜第3問（配点45点・解答番号1〜23）</strong>を、
          50分1コマでメリハリよく解説するための指導ガイドです。全23問の<strong>問いかけ台本・本文根拠・ひっかけ消去</strong>と、
          そのまま写せる<strong>3分割板書案</strong>をまとめました。
        </p>
        <div className="hero-actions">
          <a href="#explanations" className="btn btn-white">
            <Target size={16} />
            全23問の解説＆問いかけへ
          </a>
          <a
            href="#blackboard"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <Presentation size={16} />
            板書ガイドを見る
          </a>
          <a
            href="#traps"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <AlertTriangle size={16} />
            5大ひっかけトラップ
          </a>
          <a
            href={SOURCE_DRIVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <FileText size={16} />
            問題PDF（Google Drive）
          </a>
          <QrShareButton
            label="共有用QRコード"
            description="スマホやタブレットで読み取ると、R5共通テスト追試（前半）の授業ガイド・全23問解説をすぐに開けます。"
          />
        </div>
      </section>

      {/* First Half / Second Half Switcher */}
      <nav className={styles.seriesNav} aria-label="R5共通テスト追試 前半・後半切替">
        <span className={styles.seriesNavLabel}>
          <Layers size={14} />
          R5 共通テスト追試 英語リーディング
        </span>
        <div className={styles.seriesNavLinks}>
          <Link
            href="/materials/r5-kyotsu-sai-reading-first-half"
            className={`${styles.seriesLink} ${styles.seriesLinkActive}`}
            aria-current="page"
          >
            前半：第1〜3問（45点｜問1〜23）
          </Link>
          <Link
            href="/materials/r5-kyotsu-sai-reading-second-half"
            className={styles.seriesLink}
          >
            後半：第4〜6問（55点｜問24〜49）
          </Link>
        </div>
      </nav>

      <div className={styles.scopeCallout}>
        <strong>この授業の狙い（全訳しない解説授業）：</strong>
        共通テストリーディング（80分）で後半（第4〜6問＝55点）に十分な時間を残すには、
        前半（第1〜3問＝45点）を<strong>25〜28分以内・9割以上</strong>で通過するのが理想です。
        授業では1文ずつ和訳するのではなく、<strong>「設問の条件チェック → 本文の根拠をピンポイント発見 → 言い換え確認＆ひっかけ消去」</strong>の思考プロセスを問いかけながら実況するのが最も効果的です。
      </div>

      {/* Exam Pace Banner */}
      <section className={styles.paceStrip} aria-label="本番目標タイム目安">
        <div className={styles.paceItem}>
          <span className={styles.paceLabel}>第1問（1A・1B）</span>
          <strong className={styles.paceVal}>10点｜目標 6分</strong>
          <span className={styles.paceSub}>スキャニング＆条件照合</span>
        </div>
        <div className={styles.paceItem}>
          <span className={styles.paceLabel}>第2問（2A・2B）</span>
          <strong className={styles.paceVal}>20点｜目標 11分</strong>
          <span className={styles.paceSub}>Fact / 発話者 / 仮定法</span>
        </div>
        <div className={styles.paceItem}>
          <span className={styles.paceLabel}>第3問（3A・3B）</span>
          <strong className={styles.paceVal}>15点｜目標 9分</strong>
          <span className={styles.paceSub}>NOT問題＆時系列並べ替え</span>
        </div>
        <div className={`${styles.paceItem} ${styles.paceTotal}`}>
          <span className={styles.paceLabel}>前半トータル</span>
          <strong className={styles.paceVal}>45点｜目標 26分</strong>
          <span className={styles.paceSub}>後半3問に54分残す！</span>
        </div>
      </section>

      {/* Section 1: 50-min Timeline */}
      <div className="section-head" style={{ marginTop: "8px" }}>
        <h2>
          <Clock size={22} color="#1d4ed8" />
          1. 解説授業（50分1コマ）の進め方目安
        </h2>
        <span className="section-sub">
          難所が多い「第2問（問7・問14・問15）」と「第3問B（時系列）」に厚く時間を配分します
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
                <th>フェーズ</th>
                <th>扱う範囲</th>
                <th>指導のゴール・メリハリのつけ方</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE_ROWS.map((row) => (
                <tr key={row.phase}>
                  <td className={styles.tdTime}>{row.time}</td>
                  <td>
                    <span className={`badge ${row.badgeClass}`}>{row.phase}</span>
                  </td>
                  <td className={styles.tdTarget}>{row.target}</td>
                  <td>{row.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Interactive Question-by-Question Guide */}
      <div id="explanations" className="section-head">
        <h2>
          <Target size={22} color="#0d9488" />
          2. 大問別・全23問 解説＆生徒への問いかけガイド
        </h2>
        <span className="section-sub">
          授業中は「1問ずつ開く」で問いかけを出し、解説しながら根拠とひっかけを表示できます
        </span>
      </div>

      <R5FirstHalfGuide />

      {/* Section 3: 3-Column Blackboard Guide */}
      <div id="blackboard" className="section-head">
        <h2>
          <Presentation size={22} color="#0f766e" />
          3. そのまま写せる板書ガイド（3分割黒板レイアウト）
        </h2>
        <span className="section-sub">
          全訳は書かず、「解法の型」「対比表」「時系列図」だけをスッキリ残します
        </span>
      </div>

      <section className={styles.boardWrap} aria-label="黒板レイアウト図">
        <div className={styles.boardInner}>
          <div className={styles.chalkLegend}>
            <span className={styles.chalkLegendTitle}>
              黒板レイアウト（3分割）｜前半3大問の思考法を1枚に集約
            </span>
            <div className={styles.chalkChips}>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#ffffff" }} />
                白：本文の事実・構造
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fde047" }} />
                黄：正解の言い換え
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：枠組み・対比軸
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fda4af" }} />
                赤：定番のひっかけ罠
              </span>
            </div>
          </div>

          <div className={styles.boardColumns}>
            {/* Left: Q1 */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【左】第1問：スキャニング＆条件照合</span>
              <div className={styles.boardTitle}>
                第1問（10点｜目標6分）
              </div>

              <div className={styles.boardBox}>
                <strong>■ 1A：音声ガイド（言い換えの基本）</strong>
                <div className={styles.boardMono} style={{ marginTop: "5px" }}>
                  [1] rooms → <span className={styles.chalkYellow}>interiors of the castle</span>
                  <br />
                  [2] questionnaire → <span className={styles.chalkYellow}>give feedback</span>
                </div>
                <div style={{ marginTop: "5px" }}>
                  <span className={styles.chalkRed}>×「左の出口」</span>（正：出口の左のデスク）
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ 1B：短編映画祭（条件に線を引く！）</strong>
                <div style={{ marginTop: "5px" }}>
                  ★監督トーク＝<span className={styles.chalkYellow}>初回上映（1st）のみ</span>！
                </div>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  Chase to the Tower：
                  <br />
                  　初回＝金5時（トークあり）
                  <br />
                  　2回目＝日7時（<span className={styles.chalkRed}>トークなし！</span>）
                </div>
                <div style={{ marginTop: "5px" }}>
                  → [4] 日曜夜＝<span className={styles.chalkYellow}>special reception</span>（①）
                  <br />
                  → [5] 4作品×初回＝<span className={styles.chalkYellow}>4回トーク</span>（①）
                </div>
              </div>
            </div>

            {/* Center: Q2 */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】第2問：Fact・発話者・仮定法</span>
              <div className={styles.boardTitle}>
                第2問（20点｜目標11分）
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ 2A：スリム財布（二重フィルタ！）</strong>
                <div style={{ marginTop: "5px" }}>
                  [7] <span className={styles.chalkBlue}>Fact（事実）</span> かつ{" "}
                  <span className={styles.chalkBlue}>友人の発言</span>
                </div>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  <span className={styles.chalkRed}>× ④ lighter than 80g</span>（事実だが Paul本人！）
                  <br />
                  <span className={styles.chalkYellow}>○ ① half a dozen</span>（＝6 cards・友人！）
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>■ 2B：英国留学（現実 vs 仮定法）</strong>
                <div style={{ marginTop: "5px" }}>
                  <span className={styles.chalkBlue}>【都市 Punton＝現実】</span> Chiaki滞在
                  <br />
                  　・学割(discounts)→<span className={styles.chalkYellow}>reduced prices</span>
                  <br />
                  　・地元民とあまり話せず→<span className={styles.chalkYellow}>unexpected</span>
                </div>
                <div style={{ marginTop: "6px" }}>
                  <span className={styles.chalkRed}>【田舎＝仮定法！行ってない】</span> 友人の話
                  <br />
                  　・farmers sell produce → <span className={styles.chalkYellow}>buy food</span>
                  <br />
                  　・<span className={styles.chalkRed}>× 地元の人が時刻表</span>（正：友人）
                </div>
              </div>
            </div>

            {/* Right: Q3 */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】第3問：NOT ＆ 時系列図</span>
              <div className={styles.boardTitle}>
                第3問（15点｜目標9分）
              </div>

              <div className={styles.boardBox}>
                <strong>■ 3A：ゴースト鯉（NOT問題）</strong>
                <div className={styles.boardMono} style={{ marginTop: "5px" }}>
                  [16] is <span className={styles.chalkRed}>not</span> ___?
                  <br />
                  　hybrid（雑種） ⇔ <span className={styles.chalkYellow}>pure-bred（純血）</span>
                  <br />
                  [17] fade in & out → <span className={styles.chalkYellow}>vanish</span>
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>■ 3B：時系列は「本文順」に騙されるな！</strong>
                <div className={styles.boardMono} style={{ marginTop: "5px" }}>
                  <span className={styles.chalkRed}>※1行目「受賞」＝時系列では最後！</span>
                  <br />
                  <br />
                  [18] <span className={styles.chalkYellow}>②</span> 毎月の発表に苦戦（Para 1）
                  <br />
                  　　　↓
                  <br />
                  [19] <span className={styles.chalkYellow}>④</span> 歌手の変化に感化（Para 2）
                  <br />
                  　　　↓
                  <br />
                  [20] <span className={styles.chalkYellow}>①</span> 最終発表の開始時に緊張（Para 3）
                  <br />
                  　　　↓
                  <br />
                  [21] <span className={styles.chalkYellow}>③</span> 賞を受賞！（Para 1 冒頭）
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 5 Traps */}
      <div id="traps" className="section-head">
        <h2>
          <AlertTriangle size={22} color="#b45309" />
          4. 生徒がつまずく「5大ひっかけトラップ」先回りまとめ
        </h2>
        <span className="section-sub">
          この5問を重点解説するだけで、共通テストの典型的な失点パターンを一掃できます
        </span>
      </div>

      <section className="tips-grid" style={{ marginBottom: "28px" }}>
        {FIVE_TRAPS.map((tip) => (
          <div key={tip.num} className="tip-card">
            <div className="tip-num">{tip.num}</div>
            <div>
              <h3 className="tip-title">{tip.title}</h3>
              <p className="tip-desc">{tip.desc}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Section 5: Source Link */}
      <div id="source-pdf" className="section-head">
        <h2>
          <FileText size={22} color="#1d4ed8" />
          5. 元になった問題PDF（Google Drive）
        </h2>
        <span className="section-sub">
          授業準備・問題冊子の確認はこちらから開けます
        </span>
      </div>

      <section className={styles.sourceCard}>
        <div>
          <span className="badge badge-blue">Google Drive 共有PDF（全34ページ）</span>
          <h3 className={styles.sourceTitle}>R5 再 問題.pdf（令和5年度 共通テスト追・再試験 英語リーディング）</h3>
          <p className={styles.sourceDesc}>
            本ガイドの対応範囲：p.4〜17（第1問 1A・1B ／ 第2問 2A・2B ／ 第3問 3A・3B｜解答番号 1〜23）
          </p>
        </div>
        <a
          href={SOURCE_DRIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <ExternalLink size={16} />
          Google Drive で問題PDFを開く
        </a>
      </section>
    </>
  );
}
