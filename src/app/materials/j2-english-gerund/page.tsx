import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Clock,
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
  title: "中2英語 指導ガイド：動名詞（導入・動詞3チーム・板書案つき）｜教材保管庫",
  description:
    "中学2年生英語『19 動名詞』（p.108〜113）の導入回指導ガイド。不定詞からのブリッジ、進行形との1秒見分け法、動詞3チーム分け、黒板レイアウト、原本PDF資料を収録。",
};

const SOURCE_PDF_PATH = "/pdfs/j2-english-gerund.pdf";
const SOURCE_DRIVE_URL =
  "https://drive.google.com/file/d/1PRAGKJLRIjScwQZHql0tN_4UhG_Na5a_/view?usp=drivesdk";

const SCHEDULE_ROWS = [
  {
    time: "0〜15分",
    duration: 15,
    phase: "導入・解説",
    badgeClass: "badge-teal",
    segClass: styles.segIntro,
    pages: "板書・口頭",
    goal: "3ステップで核心を導入（動名詞の正体 → 進行形との区別 → 動詞3チーム＋go ~ing）",
  },
  {
    time: "15〜20分",
    duration: 5,
    phase: "落とし穴確認",
    badgeClass: "badge-gray",
    segClass: styles.segTrap,
    pages: "板書（右下）",
    goal: "-ing のつづり変化の復習（プリントに出る語だけ厳選して1分声出し確認）",
  },
  {
    time: "20〜35分",
    duration: 15,
    phase: "基礎演習①",
    badgeClass: "badge-blue",
    segClass: styles.segPractice1,
    pages: "p.108〜109",
    goal: "大問1〜6（enjoy / finish / stop / go ~ing）。時間に応じて奇数番のみ授業→残りは宿題も可",
  },
  {
    time: "35〜46分",
    duration: 11,
    phase: "基礎演習②",
    badgeClass: "badge-blue",
    segClass: styles.segPractice2,
    pages: "p.110",
    goal: "大問7（書きかえ）・大問8（不定詞との使い分け最重要！）・大問9（進行形との比較）",
  },
  {
    time: "46〜50分",
    duration: 4,
    phase: "まとめ",
    badgeClass: "badge-gray",
    segClass: styles.segWrap,
    pages: "板書・宿題",
    goal: "E・F・S 3兄弟の口頭チェックと、p.108〜110の残り（またはp.111）を宿題指示",
  },
];

const GO_ING_PHRASES = [
  "go swimming",
  "go shopping",
  "go fishing",
  "go skiing",
  "go camping",
  "go hiking",
];

const PITFALLS = [
  {
    num: "01",
    title: "-ing のつづり変化を中1の記憶から呼び起こす",
    desc: "プリント内で driving / making / writing / hiking（eをとる）、running / swimming / shopping（最後の文字を重ねる）、skiing（iはそのまま）がすべて出題されます。演習前に板書右下で1分だけ確認するとケアレスミスが激減します。",
  },
  {
    num: "02",
    title: "前の動詞の「三単現 -s」と「過去形 stopped」を落とす",
    desc: "動名詞に意識が集中するあまり、p.108大問2(1) Ken enjoys listening... の -s や、p.109大問5(3)(5) stopped（pを重ねてed！）を落としがちです。",
  },
  {
    num: "03",
    title: "to + ~ing という謎の形を書いてしまう（p.111大問1の定番トラップ）",
    desc: "p.111大問1には to playing / to drawing / to eating が選択肢として並んでいます。「to のうしろは原形、~ing はそのまま単体！合体させない！」と導入で釘を刺しておくと効果絶大です。",
  },
  {
    num: "04",
    title: "次回への伏線：stop ~ing vs stop to ~（p.112大問4(2)）",
    desc: "導入回では深入りせず、「stop のうしろに to ~ を置くと『〜するために立ち止まる』と意味が変わるよ（次回やるね！）」と予告にとどめると混乱を防げます。",
  },
];

export default function J2EnglishGerundPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section className="hero" style={{ padding: "30px 30px", marginBottom: "24px" }}>
        <div className="hero-kicker">
          <BookOpen size={14} /> 中学2年生 英語・英文法｜導入回（50分）指導ガイド
        </div>
        <h1>動名詞（動詞＋ing）：導入トーク・動詞3チーム・板書ガイド</h1>
        <p>
          既習の<strong>「不定詞」</strong>と<strong>「進行形」</strong>を橋渡しにして、動名詞の正体と動詞の使い分けを一気に腑に落とす導入ガイド。
          添付プリント（p.108〜113）の設計に合わせてポイントを厳選し、原本PDFもページ下部に収録しています。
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
            元資料PDF（p.108〜113）
          </a>
          <QrShareButton
            label="共有用QRコード"
            description="カメラで読み取ると、この指導ガイドと元資料PDFをスマホ・タブレットですぐに開けます。"
          />
        </div>
      </section>

      <div className={styles.scopeCallout}>
        <strong>このプリント（p.108〜113）の設計ポイント：</strong>
        全6ページが<strong>「動詞のうしろに置く動名詞（目的語）」「go ~ing」「不定詞・進行形との使い分け」</strong>に完全特化しています（主語になる動名詞や前置詞のうしろは含まれません）。
        1コマ目は欲張らず<strong>p.108〜110（基礎演習）の攻略</strong>に絞り、p.111〜113（形式別演習）は2コマ目・宿題へ回すのがベストです。
      </div>

      {/* Section 1: 50-min Schedule */}
      <div className="section-head" style={{ marginTop: "12px" }}>
        <h2>
          <Clock size={22} color="#1d4ed8" />
          1. 導入回（50分1コマ）の進め方目安
        </h2>
        <span className="section-sub">
          最初の20分で導入とつづりの罠を終わらせ、後半30分でp.108〜110を解き切る構成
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

      {/* Section 2: Intro 3 Steps */}
      <div className="section-head">
        <h2>
          <MessageCircle size={22} color="#0d9488" />
          2. 導入トーク案（0〜15分｜3ステップ）
        </h2>
        <span className="section-sub">
          直前の「不定詞」と中1の「進行形」を橋渡しにすると、丸暗記せず納得できる
        </span>
      </div>

      <section className={styles.stepStack}>
        {/* Step 1 */}
        <article className={styles.introCard}>
          <div className={styles.introCardHeader}>
            <h3>ステップ①：不定詞からのブリッジ（動名詞の正体）</h3>
            <span className="badge badge-teal">既習の知識から1歩だけ広げる</span>
          </div>
          <div className={styles.introCardBody}>
            <div className={styles.talkQuote}>
              <span className={styles.talkQuoteLabel}>語りかけ例</span>
              <p>
                「まずは超かんたんな文から。『ぼくは野球が好きだ』を英語にすると？ ……そう、
                <code>I like baseball.</code> だよね。<code>like</code> のうしろには『モノの名前（名詞）』が来る。」
              </p>
              <p>
                「じゃあ『ぼくは野球を<strong>すること</strong>が好きだ』は？ これも習ったよね、
                <code>I like to play baseball.</code>（不定詞の名詞的用法）！
                実は、動詞を『〜すること（名詞）』に変身させる魔法が<strong>もう1つ</strong>あるんだ。それが、動詞のうしろに{" "}
                <strong><code>-ing</code> をつけるだけ</strong>の『<strong>動名詞</strong>』！{" "}
                <code>I like playing baseball.</code> これで同じ意味になるよ。」
              </p>
            </div>

            <div className={styles.bridgeGrid}>
              <div className={styles.bridgeItem}>
                <span className={styles.bridgeTag}>① 名詞（モノ）</span>
                <div className={styles.bridgeEn}>
                  I like <em>baseball</em>.
                </div>
                <div className={styles.bridgeJa}>ぼくは野球が好きだ</div>
              </div>
              <div className={styles.bridgeItem}>
                <span className={styles.bridgeTag}>② 不定詞（to＋原形）</span>
                <div className={styles.bridgeEn}>
                  I like <em>to play</em> baseball.
                </div>
                <div className={styles.bridgeJa}>ぼくは野球をすることが好きだ</div>
              </div>
              <div className={`${styles.bridgeItem} ${styles.bridgeItemHighlight}`}>
                <span className={styles.bridgeTag}>③ 動名詞（動詞＋ing）</span>
                <div className={styles.bridgeEn}>
                  I like <em>playing</em> baseball.
                </div>
                <div className={styles.bridgeJa}>ぼくは野球をすることが好きだ</div>
              </div>
            </div>

            <div className={styles.nameBreak}>
              <strong>名前の分解で一発定着：</strong>
              <strong>動</strong>詞 ＋ <strong>名</strong>詞 ＝ <strong>動名詞</strong>
              （「見た目は動詞に <code>-ing</code>、はたらきは名詞『〜すること』」）
            </div>
          </div>
        </article>

        {/* Step 2 */}
        <article className={styles.introCard}>
          <div className={styles.introCardHeader}>
            <h3>ステップ②：生徒の「？」を先回り① — 進行形との1秒見分け方</h3>
            <span className="badge badge-blue">p.110 大問9 が全問クリア</span>
          </div>
          <div className={styles.introCardBody}>
            <div className={styles.talkQuote}>
              <span className={styles.talkQuoteLabel}>語りかけ例</span>
              <p>
                「ちょっと待って！『<code>-ing</code> って中1でやった進行形（〜している）と同じじゃん！見分けられないよ！』って思った人？ いいツッコミ！でも見分け方はたった1秒、
                <strong>直前を見るだけ</strong>！」
              </p>
            </div>

            <div className={styles.compareGrid}>
              <div className={styles.compareBox}>
                <span className="badge badge-gray">中1 進行形</span>
                <div className={styles.compareRule}>be動詞 ＋ ~ing ＝「〜している」</div>
                <div className={styles.compareEx}>
                  He <strong style={{ color: "#475569", textDecoration: "underline" }}>is</strong> playing soccer.
                </div>
                <div className={styles.compareJa}>彼はサッカーをしている。</div>
              </div>

              <div className={`${styles.compareBox} ${styles.compareBoxGerund}`}>
                <span className="badge badge-blue">中2 動名詞</span>
                <div className={styles.compareRule}>一般動詞 ＋ ~ing ＝「〜すること」</div>
                <div className={styles.compareEx}>
                  He <strong style={{ color: "#1d4ed8", textDecoration: "underline" }}>likes</strong> playing soccer.
                </div>
                <div className={styles.compareJa}>彼はサッカーをすることが好きだ。</div>
              </div>
            </div>
          </div>
        </article>

        {/* Step 3 */}
        <article className={styles.introCard}>
          <div className={styles.introCardHeader}>
            <h3>ステップ③：生徒の「？」を先回り② — なぜ2つある？動詞の3チーム分け</h3>
            <span className="badge badge-blue">p.110 大問8 の核心</span>
          </div>
          <div className={styles.introCardBody}>
            <div className={styles.talkQuote}>
              <span className={styles.talkQuoteLabel}>語りかけ例</span>
              <p>
                「もう1個、大事な疑問。『<code>to play</code> も <code>playing</code> も同じ“〜すること”なら、<code>to ~</code> だけ使えばよくない？』
                それがね、英語の動詞には<strong>『うしろに何を連れてくるかの好き嫌い（相性）』</strong>があるんだ！3チームに分かれるよ。」
              </p>
            </div>

            <div className={styles.teamGrid}>
              <div className={`${styles.teamCard} ${styles.teamIng}`}>
                <span className="badge badge-blue">チームA｜~ing だけOK</span>
                <div className={styles.teamTitle}>動名詞専用（E・F・S 3兄弟）</div>
                <div className={styles.verbChips}>
                  <span className={styles.verbChip}>enjoy（楽しむ）</span>
                  <span className={styles.verbChip}>finish（終える）</span>
                  <span className={styles.verbChip}>stop（やめる）</span>
                </div>
                <p className={styles.teamWhy}>
                  <strong>イメージ：</strong>「今やっている・やってきたリアルな行動」。まだやってないことは「終える」も「やめる」もできない！まずこの3兄弟を暗記！
                </p>
              </div>

              <div className={`${styles.teamCard} ${styles.teamTo}`}>
                <span className="badge badge-teal">チームB｜to ~ だけOK</span>
                <div className={styles.teamTitle}>不定詞専用（未来→系）</div>
                <div className={styles.verbChips}>
                  <span className={styles.verbChip}>want（したい）</span>
                  <span className={styles.verbChip}>would like（したい）</span>
                  <span className={styles.verbChip}>hope（望む）</span>
                  <span className={styles.verbChip}>need（必要）</span>
                  <span className={styles.verbChip}>decide（決める）</span>
                </div>
                <p className={styles.teamWhy}>
                  <strong>イメージ：</strong><code>to</code> はもともと「→（未来への矢印）」。これから先（まだやってない未来）を向く動詞のチーム！
                </p>
              </div>

              <div className={`${styles.teamCard} ${styles.teamBoth}`}>
                <span className="badge badge-gray">チームC｜どっちもOK</span>
                <div className={styles.teamTitle}>仲良し組（書きかえ可能）</div>
                <div className={styles.verbChips}>
                  <span className={styles.verbChip}>like（好き）</span>
                  <span className={styles.verbChip}>start（始める）</span>
                  <span className={styles.verbChip}>begin（始める）</span>
                </div>
                <p className={styles.teamWhy}>
                  <strong>イメージ：</strong><code>to ~</code> でも <code>~ing</code> でもほぼ同じ意味になるチーム（p.110大問7・大問8の「○」で出題）。
                </p>
              </div>
            </div>

            <div className={styles.goIngBanner}>
              <div>
                <strong>プラス定番セット：</strong>
                <code>go + ~ing</code>（〜しに行く）— スポーツ・レジャー・買い物に出かけるときの定番（<code>go to swim</code> ではなく <code>go swimming</code>！／p.109 大問6）
              </div>
              <div className={styles.goIngList}>
                {GO_ING_PHRASES.map((phrase) => (
                  <span key={phrase} className={styles.goIngChip}>
                    {phrase}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Section 3: Blackboard Guide */}
      <div id="blackboard" className="section-head">
        <h2>
          <Presentation size={22} color="#0f766e" />
          3. 導入板書ガイド（黒板・ホワイトボード構成案）
        </h2>
        <span className="section-sub">
          左・中・右の3ブロック構成。導入〜演習中もずっと参照できるレイアウト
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
                黄：最重要ルール・動詞
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：動名詞（~ing）
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fda4af" }} />
                赤：テストのひっかけ・つづり注意
              </span>
            </div>
          </div>

          <div className={styles.boardColumns}>
            {/* Left Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【左】動名詞とは？</span>
              <div className={styles.boardTitle}>
                19 <span className={styles.chalkYellow}>動名詞</span>（動詞＋ing）
              </div>
              <div>
                ＝「<span className={styles.chalkYellow}>〜すること</span>」
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue} ${styles.boardMono}`}>
                I like baseball.
                <br />
                I like to play ~.
                <br />
                I like <span className={styles.chalkBlue}>playing</span> ~.
              </div>

              <div>
                [動]詞 ＋ [名]詞 ＝ <strong>動名詞</strong>
                <br />
                ・見た目：動詞 ＋ ing
                <br />
                ・働き　：名詞（「〜すること」）
              </div>

              <div className={styles.boardDivider}>
                <strong>★定番フレーズ</strong>
                <br />
                <span className={styles.chalkYellow}>go</span> ＋{" "}
                <span className={styles.chalkBlue}>~ing</span> ＝「〜しに行く」
                <div className={styles.boardMono} style={{ marginTop: "6px" }}>
                  go swimming / shopping
                  <br />
                  go fishing / skiing
                  <br />
                  go camping / hiking
                </div>
              </div>
            </div>

            {/* Center Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】動詞の3チーム分け</span>
              <div>
                <strong>★なぜ2つある？ → 相性がある！</strong>
              </div>

              <div className={styles.boardBox}>
                <strong>
                  ① <span className={styles.chalkBlue}>~ing</span> だけOK（3兄弟）
                </strong>
                <div style={{ marginTop: "4px" }}>
                  <span className={styles.chalkYellow}>enjoy</span>（楽しむ）
                  <br />
                  <span className={styles.chalkYellow}>finish</span>（終える）
                  <br />
                  <span className={styles.chalkYellow}>stop</span>（やめる）
                </div>
                <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "4px" }}>
                  （今やっているリアルな行動系！）
                </div>
              </div>

              <div>
                <strong>② to ~ だけOK（未来→系）</strong>
                <div className={styles.boardMono} style={{ marginTop: "3px" }}>
                  want / hope / need
                  <br />
                  decide / would like
                </div>
              </div>

              <div>
                <strong>③ どっちもOK（仲良し組）</strong>
                <div className={styles.boardMono} style={{ marginTop: "3px" }}>
                  like / start / begin
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <span className={styles.chalkRed}>※注意：「to + ~ing」は絶対NG!</span>
                <div className={styles.boardMono} style={{ marginTop: "3px" }}>
                  × enjoy to playing
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】進行形との区別＆罠</span>
              <div>
                <strong>＜進行形との見分け方＞</strong>
                <br />
                <span className={styles.chalkRed}>直前を見るだけ!!</span>
              </div>

              <div>
                ・<strong>be動詞 ＋ ~ing</strong>
                <br />
                　→ 進行形「〜している」
                <div className={styles.boardMono} style={{ color: "#e2e8f0" }}>
                  He is playing soccer.
                </div>
              </div>

              <div>
                ・<strong>一般動詞 ＋ ~ing</strong>
                <br />
                　→ <span className={styles.chalkBlue}>動名詞</span>「〜すること」
                <div className={styles.boardMono} style={{ color: "#7dd3fc" }}>
                  He likes playing ~.
                </div>
              </div>

              <div className={styles.boardDivider}>
                <span className={styles.chalkRed}>＜つづり＆時制の罠＞</span>
                <div className={styles.boardMono} style={{ marginTop: "5px", lineHeight: 1.75 }}>
                  eをとる：drive→driving
                  <br />
                  　　　　 make→making
                  <br />
                  　　　　 write→writing
                  <br />
                  　　　　 hike→hiking
                  <br />
                  重ねる ：run→running
                  <br />
                  　　　　 swim→swimming
                  <br />
                  　　　　 shop→shopping
                  <br />
                  そのまま：ski→skiing
                  <br />
                  過去形 ：stop→<span className={styles.chalkRed}>stopped</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Pitfalls */}
      <div className="section-head">
        <h2>
          <AlertTriangle size={22} color="#b45309" />
          4. このプリント（p.108〜113）ならではのつまずき先回りポイント
        </h2>
        <span className="section-sub">
          演習に入る前にひと言釘を刺しておくと、ケアレスミスと混乱が激減します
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

      {/* Section 5: Original PDF & Google Drive */}
      <div id="source-pdf" className="section-head">
        <h2>
          <FileText size={22} color="#1d4ed8" />
          5. 元になった資料（p.108〜113 原本PDF・Google Drive）
        </h2>
        <span className="section-sub">
          授業で扱うプリント原本（全6ページ）をそのまま確認・ダウンロードできます
        </span>
      </div>

      <section className={styles.pdfCard}>
        <div className={styles.pdfHeader}>
          <div className={styles.pdfMeta}>
            <span className="badge badge-blue">原本PDF（全6ページ / p.108〜113）</span>
            <h3>19 動名詞（動名詞　中2.pdf）</h3>
            <p>
              p.108〜110 基礎演習（大問1〜9：導入回の範囲） / p.111〜113 問題形式別演習（大問1〜9：2コマ目・宿題用）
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
              download="中2英語_19_動名詞.pdf"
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
            title="中2英語 19 動名詞 原本PDF"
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
