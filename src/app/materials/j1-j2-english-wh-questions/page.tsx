import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  HelpCircle,
  MessageCircle,
  Presentation,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "中1・中2英語 指導ガイド：疑問詞を使った疑問文の作り方（50分・板書案つき）｜教材保管庫",
  description:
    "中学1・2年生向け『疑問詞を使った疑問文の作り方』50分指導・学習ガイド。黄金ルール『疑問詞＋普通の疑問文』、指隠しチェック法、カタマリ疑問詞、中2発展（Who主語）、黒板レイアウト、ミニ演習を収録。",
};

const SCHEDULE_ROWS = [
  {
    time: "0〜8分",
    duration: 8,
    phase: "導入",
    badgeClass: "badge-teal",
    segClass: styles.segIntro,
    target: "口頭・板書",
    goal: "「Yes/Noで答えられない質問」を体感し、黄金ルール『疑問詞＋普通の疑問文』を宣言する",
  },
  {
    time: "8〜20分",
    duration: 12,
    phase: "展開①",
    badgeClass: "badge-blue",
    segClass: styles.segMain1,
    target: "作り方3ステップ",
    goal: "be動詞・一般動詞（do/does/did）・can すべて同じ公式で作れる実演＋『指隠しチェック法』",
  },
  {
    time: "20〜30分",
    duration: 10,
    phase: "展開②",
    badgeClass: "badge-blue",
    segClass: styles.segMain2,
    target: "応用と答え方",
    goal: "カタマリ疑問詞（What sport, How many books）、答え方の鉄則（Yes/No禁止・Why→Because）、中2向け「主語のWho」",
  },
  {
    time: "30〜46分",
    duration: 16,
    phase: "演習・解説",
    badgeClass: "badge-teal",
    segClass: styles.segPractice,
    target: "黒板ミニ演習",
    goal: "①間違い探し（指隠しチェック）→ ②日本語から英作（中1基礎／中2時制ミックスの2段階）",
  },
  {
    time: "46〜50分",
    duration: 4,
    phase: "まとめ",
    badgeClass: "badge-gray",
    segClass: styles.segWrap,
    target: "板書振り返り",
    goal: "3つの合言葉（疑問詞＋普通の疑問文／カタマリで先頭／Yes・No禁止）を声出し確認",
  },
];

const CHUNK_WH_LIST = [
  "What sport",
  "What time",
  "What color",
  "What subject",
  "Whose bag",
  "How many books",
  "How old",
  "How long",
];

const PITFALLS = [
  {
    num: "01",
    title: "be動詞と一般動詞のミックス事故（× Where is she live?）",
    desc: "「疑問詞を指で隠して、動詞が2個ぶつかっていないか見よう！」で自力修正させるのが一番定着します。",
  },
  {
    num: "02",
    title: "does / did を出したのに後ろを原形に戻し忘れる",
    desc: "× Where does he lives? / × What did you bought? — 「does と did が -s や過去形をぜんぶ吸い取ってくれるから、後ろは素っ裸（原形）！」と声かけします。",
  },
  {
    num: "03",
    title: "カタマリ疑問詞が分裂する（× What do you like color?）",
    desc: "日本語で「何の色が〜」「何本のペンを〜」の「〜が／〜を」の前までを1つのカッコ [ ] でくくらせると分裂を防げます。",
  },
  {
    num: "04",
    title: "How many のうしろを単数形のままにする",
    desc: "× How many book do you have? — 「いくつ？って聞くときは必ず2個以上かもしれないから複数形（-s）！」とセットで覚えさせます。",
  },
  {
    num: "05",
    title: "答えに Yes / No をつけてしまう",
    desc: "Where is my pen? → × Yes, it is on the desk. 冒頭で笑える日本語例（「今何時？」「はい、3時です！」）を出しておくと忘れなくなります。",
  },
];

const WARMUP_QUESTIONS = [
  {
    num: "1",
    prompt: "Where are you live?",
    answer: "Where do you live?",
    note: "are と live がケンカしている → 一般動詞の疑問文 do you live に直す",
  },
  {
    num: "2",
    prompt: "What did you ate for lunch?（※中1なら What does he likes?）",
    answer: "What did you eat for lunch?（中1：What does he like?）",
    note: "did / does を出したら後ろの動詞は原形！",
  },
  {
    num: "3",
    prompt: "What do you study subject?",
    answer: "What subject do you study?",
    note: "「何の教科」はカタマリごと先頭へワープ！",
  },
];

const STEPUP_QUESTIONS = [
  {
    num: "①",
    level: "中1〜",
    ja: "あなたのカバンはどこにありますか？",
    en: "Where is your bag?",
  },
  {
    num: "②",
    level: "中1〜",
    ja: "あなたは放課後、何をしますか？",
    en: "What do you do after school?",
  },
  {
    num: "③",
    level: "中1〜",
    ja: "あなたは何のスポーツが好きですか？",
    en: "What sport do you like?",
  },
  {
    num: "④",
    level: "中2",
    ja: "あなたは昨夜、何時に寝ましたか？",
    en: "What time did you go to bed last night?",
  },
  {
    num: "⑤",
    level: "中2",
    ja: "あなたは明日、どこへ行くつもりですか？",
    en: "Where are you going to go tomorrow? / Where will you go tomorrow?",
  },
  {
    num: "⑥",
    level: "中2発展",
    ja: "だれがこの窓を割ったのですか？",
    en: "Who broke this window?",
  },
];

export default function J1J2EnglishWhQuestionsPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section className="hero" style={{ padding: "30px 30px", marginBottom: "24px" }}>
        <div className="hero-kicker">
          <HelpCircle size={14} /> 中学1・2年生 英語・英文法｜50分1コマ指導・学習ガイド
        </div>
        <h1>疑問詞を使った疑問文の作り方：黄金ルール・指隠し法・板書ガイド</h1>
        <p>
          「疑問詞のうしろに <code>is</code> を置くのか <code>do / does / did</code> を置くのかわからない」という迷いを一掃する講義ガイド。
          中1の基礎定着から中2の過去・未来・<code>Who</code>主語まで、たった1本の黄金ルールで整理します。
        </p>
        <div className="hero-actions">
          <a href="#blackboard" className="btn btn-white">
            <Presentation size={16} />
            板書ガイドを見る
          </a>
          <a
            href="#practice"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <CheckCircle2 size={16} />
            授業内ミニ演習へ
          </a>
          <QrShareButton
            label="共有用QRコード"
            description="カメラで読み取ると、この学習ガイドとミニ演習をスマホ・タブレットですぐに開けます。"
          />
        </div>
      </section>

      {/* Golden Rule Hero Banner */}
      <section className={styles.goldenBanner} aria-label="疑問詞の疑問文 黄金ルール">
        <span className={styles.goldenKicker}>新しく語順を覚える必要ゼロ！たった1つの黄金ルール</span>
        <div className={styles.goldenFormula}>
          <span className={styles.formulaPartWh}>疑問詞（カタマリ）</span>
          <span>＋</span>
          <span className={styles.formulaPartQ}>普通の疑問文（？）</span>
        </div>
        <p className={styles.goldenSub}>
          迷ったら<strong>「疑問詞を指で隠す」</strong>！残りがちゃんとした疑問文になっていれば正解です。
        </p>
      </section>

      {/* Section 1: 50-min Schedule */}
      <div className="section-head" style={{ marginTop: "12px" }}>
        <h2>
          <Clock size={22} color="#1d4ed8" />
          1. 50分間のタイムスケジュールと指導の流れ
        </h2>
        <span className="section-sub">
          中1は基本の定着、中2は時制ミックス＆Who主語まで一気に整理する構成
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
                <th>扱う内容</th>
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
                  <td style={{ whiteSpace: "nowrap", fontWeight: 700 }}>{row.target}</td>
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
          2. 導入トーク案（0〜8分）
        </h2>
        <span className="section-sub">
          5W1Hの丸暗記から入らず、「Yes/Noで答えられない会話のズレ」からスタート
        </span>
      </div>

      <section className={styles.talkGrid}>
        <div className={styles.talkBox}>
          <span className={styles.talkLabel}>導入の問いかけ例</span>
          <div className={styles.talkText}>
            <p>
              「みんなに英語で質問するよ。<code>Do you like sushi?</code> ……うん、<code>Yes, I do.</code> だね。これは『はい／いいえ』で答えられる質問。」
            </p>
            <p>
              「じゃあ次！『<strong>何の</strong>食べ物が好き？』『<strong>どこに</strong>住んでる？』『<strong>いつ</strong>生まれたの？』って聞かれたときに、『はい、そうです！』って答えたら変だよね。こういう{" "}
              <strong>“具体的に中身を聞く質問”</strong> を作るときに使うのが、<strong>疑問詞（ハテナの言葉）</strong>だよ！」
            </p>
          </div>
        </div>

        <div className={`${styles.talkBox} ${styles.talkBoxCore}`}>
          <span className={styles.talkLabel}>核心の宣言（生徒を安心させる一言）</span>
          <div className={styles.talkText}>
            <p>
              「『うわ、また新しい語順を覚えるの？』って思った人、安心して！実は、疑問詞の疑問文は
              <strong>新しい語順を覚える必要ゼロ</strong>！」
            </p>
            <p>
              「これまで習った<strong>『普通の疑問文』の一番前に、疑問詞をポンッと乗せるだけ</strong>で9割完成するんだよ！」
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: Main Teaching Points */}
      <div className="section-head">
        <h2>
          <BookOpen size={22} color="#1d4ed8" />
          3. 展開の指導ポイント（作り方・指隠し法・カタマリ・中2発展）
        </h2>
        <span className="section-sub">
          be動詞も一般動詞も過去形も、すべて同じ3ステップで組み立てる
        </span>
      </div>

      <section className={styles.phaseStack}>
        {/* Phase 1 */}
        <article className={styles.phaseCard}>
          <div className={styles.phaseHeader}>
            <h3>展開①：作り方3ステップ＆『指隠しチェック法』（8〜20分）</h3>
            <span className="badge badge-blue">全時制・全動詞で共通</span>
          </div>
          <div className={styles.phaseBody}>
            <div className={styles.machineGrid}>
              <div className={styles.machineStep}>
                <span className={styles.machineLabel}>STEP 1</span>
                <div className={styles.machineTitle}>元の文（答えの文）を思い浮かべる</div>
                <div className={styles.monoCode}>
                  You play <u>soccer</u> <u>on Sunday</u>.
                </div>
              </div>

              <div className={styles.machineStep}>
                <span className={styles.machineLabel}>STEP 2</span>
                <div className={styles.machineTitle}>知りたい部分を疑問詞にして先頭へワープ</div>
                <div className={styles.monoCode}>
                  soccer → <strong>What</strong>（先頭へ）
                  <br />
                  on Sunday → <strong>When</strong>（先頭へ）
                </div>
              </div>

              <div className={`${styles.machineStep} ${styles.machineStepFinal}`}>
                <span className={styles.machineLabel}>STEP 3</span>
                <div className={styles.machineTitle}>残りを「普通の疑問文」にして合体！</div>
                <div className={styles.monoCode}>
                  <strong>What</strong> do you play on Sunday?
                  <br />
                  <strong>When</strong> do you play soccer?
                </div>
              </div>
            </div>

            <div className={styles.fingerBox}>
              <div className={styles.fingerHead}>★授業で一番使える必殺技：『指隠しチェック法』</div>
              <p className={styles.fingerDesc}>
                「疑問詞のうしろが <code>is</code> か <code>do / does / did</code> か迷ったら、
                <strong>疑問詞を指で隠してみよう！</strong>」残りが普通の疑問文になっていれば正解、動詞がケンカしていれば間違い！
              </p>
              <div className={styles.checkGrid}>
                <div className={styles.checkRow}>
                  <strong style={{ color: "#15803d" }}>○ </strong>
                  <span className={styles.hidePill}>What</span>
                  <code>are you doing?</code>（進行形の疑問文 → OK！）
                </div>
                <div className={styles.checkRow}>
                  <strong style={{ color: "#15803d" }}>○ </strong>
                  <span className={styles.hidePill}>Where</span>
                  <code>does Ken live?</code>（三単現の疑問文 → OK！）
                </div>
                <div className={styles.checkRow}>
                  <strong style={{ color: "#15803d" }}>○ </strong>
                  <span className={styles.hidePill}>When</span>
                  <code>did you go to Tokyo?</code>（中2過去形 → OK！）
                </div>
                <div className={`${styles.checkRow} ${styles.checkRowNg}`}>
                  <strong style={{ color: "#be123c" }}>× </strong>
                  <span className={styles.hidePill}>Where</span>
                  <code>is Ken live?</code>（isとliveがケンカ → <strong>does Ken live</strong> に直す！）
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Phase 2 */}
        <article className={styles.phaseCard}>
          <div className={styles.phaseHeader}>
            <h3>展開②：カタマリ疑問詞・答え方の鉄則・中2発展（20〜30分）</h3>
            <span className="badge badge-teal">テストで最も差がつく3ポイント</span>
          </div>
          <div className={styles.phaseBody}>
            <div className={styles.subGrid}>
              <div className={`${styles.subBox} ${styles.subBoxAccent}`}>
                <div className={styles.subBoxTitle}>1. カタマリ疑問詞（「離れ離れ禁止」ルール）</div>
                <p style={{ fontSize: "13.5px" }}>
                  「何のスポーツ」「いくつの本」は<strong>手をつないだまま、カタマリごと先頭へワープ！</strong>
                  （<code>How many</code> のうしろは必ず<strong>複数形</strong>）
                </p>
                <div className={styles.chunkChips}>
                  {CHUNK_WH_LIST.map((chunk) => (
                    <span key={chunk} className={styles.chunkChip}>
                      {chunk}
                    </span>
                  ))}
                </div>
                <div className={styles.oxPair}>
                  <div className={styles.oxNg}>× What do you like sport?</div>
                  <div className={styles.oxOk}>○ What sport do you like?</div>
                  <div className={styles.oxNg}>× How many do you have books?</div>
                  <div className={styles.oxOk}>○ How many books do you have?</div>
                </div>
              </div>

              <div className={styles.subBox}>
                <div className={styles.subBoxTitle}>2. 答え方の鉄則</div>
                <p style={{ fontSize: "13.5px" }}>
                  <strong>絶対に Yes / No をつけない！</strong> 聞かれた情報にズバッと答えます。
                </p>
                <div className={styles.oxPair}>
                  <div className={styles.oxNg}>× Yes, I live in Tokyo.</div>
                  <div className={styles.oxOk}>○ I live in Tokyo.</div>
                </div>
                <div
                  style={{
                    background: "#ffffff",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    fontSize: "13.5px",
                  }}
                >
                  <strong>定番セット：</strong>
                  <code>Why ~?</code>（なぜ）で聞かれたら →{" "}
                  <strong style={{ color: "var(--primary)" }}>
                    <code>Because ~.</code>
                  </strong>
                  （〜だから）で答える！
                </div>
              </div>
            </div>

            <div className={styles.whoSubjectBox}>
              <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "8px" }}>
                <span className="badge badge-teal">中2発展・唯一の例外</span>
                <strong style={{ fontSize: "15.5px", color: "var(--ink)" }}>
                  3. 疑問詞そのものが「主語」のときだけ do / does / did 不要！
                </strong>
              </div>
              <p style={{ fontSize: "13.5px" }}>
                中1は「中2でこういう例外も出るよ」と聞くだけでOK、中2はテスト頻出としてマークします。
                <code>Who</code> がそのまま<strong>主語の席</strong>に座っているため、主語とひっくり返す必要がなく、
                <strong>肯定文の語順のまま</strong>並べます（現在形なら三単現の <code>-s</code>！）。
              </p>
              <div className={styles.monoCode}>
                ・<strong>Who</strong> plays the piano?（だれがピアノをひきますか？）
                <br />
                ・<strong>Who</strong> cleaned this room?（だれがこの部屋を掃除しましたか？）
              </div>
            </div>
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
          左・中・右の3ブロック構成。疑問詞（黄）＋普通の疑問文（青）の色分けを統一するのがコツ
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
                黄：黄金ルール・疑問詞
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：普通の疑問文パート
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fda4af" }} />
                赤：テストの罠・チェック法
              </span>
            </div>
          </div>

          <div className={styles.boardColumns}>
            {/* Left Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【左】黄金ルール＆疑問詞</span>
              <div className={styles.boardTitle}>★疑問詞を使った疑問文</div>

              <div className={styles.boardBox}>
                <span className={styles.chalkYellow}>疑問詞</span> ＋{" "}
                <span className={styles.chalkBlue}>普通の疑問文？</span>
              </div>

              <div>
                <strong>＜基本の疑問詞（5W1H）＞</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px", lineHeight: 1.75 }}>
                  <span className={styles.chalkYellow}>What</span>　（何）
                  <br />
                  <span className={styles.chalkYellow}>Who</span>　 （だれ）
                  <br />
                  <span className={styles.chalkYellow}>Where</span>（どこ）
                  <br />
                  <span className={styles.chalkYellow}>When</span> （いつ）
                  <br />
                  <span className={styles.chalkYellow}>Why</span>　（なぜ）
                  <br />
                  <span className={styles.chalkYellow}>How</span>　（どう・どの位）
                  <br />
                  <span className={styles.chalkYellow}>Which</span>（どちら）
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <span className={styles.chalkRed}>★最強チェック法！</span>
                <br />
                「疑問詞を指で隠す！」
                <br />
                残りが普通の疑問文なら大正解！
              </div>
            </div>

            {/* Center Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】作り方＆全時制共通</span>
              <div>
                <strong>＜作り方 3ステップ＞</strong>
                <div style={{ marginTop: "4px" }}>
                  例）<span className={styles.boardMono}>You play soccer.</span>
                  <br />
                  ① 知りたい語を疑問詞に
                  <br />
                  ② 疑問詞を先頭へワープ
                  <br />
                  ③ 残りを普通の疑問文に
                  <br />→ <span className={styles.chalkYellow}>What</span>{" "}
                  <span className={styles.chalkBlue}>do you play</span>?
                </div>
              </div>

              <div className={styles.boardDivider}>
                <strong>＜どんな文でも同じ！＞</strong>
                <div className={styles.boardMono} style={{ marginTop: "5px", lineHeight: 1.8 }}>
                  be　：<span className={styles.chalkYellow}>Where</span>{" "}
                  <span className={styles.chalkBlue}>is Ken</span>?
                  <br />
                  一般：<span className={styles.chalkYellow}>Where</span>{" "}
                  <span className={styles.chalkBlue}>does he live</span>?
                  <br />
                  can ：<span className={styles.chalkYellow}>What</span>{" "}
                  <span className={styles.chalkBlue}>can you cook</span>?
                  <br />
                  過去：<span className={styles.chalkYellow}>When</span>{" "}
                  <span className={styles.chalkBlue}>did you go</span>?
                  <br />
                  未来：<span className={styles.chalkYellow}>What</span>{" "}
                  <span className={styles.chalkBlue}>will you do</span>?
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <span className={styles.chalkRed}>※注意（ケンカ禁止！）</span>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  × Where is he live?
                  <br />
                  ○ Where does he live?
                </div>
                <div style={{ fontSize: "12px", marginTop: "2px" }}>
                  ※ does / did の後は<span className={styles.chalkRed}>原形！</span>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】カタマリ・答え方・中2</span>
              <div>
                <strong>＜カタマリ疑問詞＞</strong>
                <br />
                <span className={styles.chalkRed}>手をつないで先頭へ！</span>
                <div className={styles.boardMono} style={{ marginTop: "4px", lineHeight: 1.7 }}>
                  ・<span className={styles.chalkYellow}>What sport</span> /{" "}
                  <span className={styles.chalkYellow}>What time</span>
                  <br />
                  ・<span className={styles.chalkYellow}>Whose bag</span>
                  <br />
                  ・<span className={styles.chalkYellow}>How many books</span>
                  <br />
                  　※うしろは<span className={styles.chalkRed}>複数形！</span>
                </div>
                <div className={styles.boardMono} style={{ marginTop: "6px" }}>
                  × What do you like sport?
                  <br />
                  ○ <span className={styles.chalkYellow}>What sport</span>{" "}
                  <span className={styles.chalkBlue}>do you like</span>?
                </div>
              </div>

              <div className={styles.boardDivider}>
                <strong>＜答え方の鉄則＞</strong>
                <br />
                <span className={styles.chalkRed}>① Yes / No は絶対NG!</span>
                <br />
                ② Why 〜? → <span className={styles.chalkYellow}>Because 〜.</span>
              </div>

              <div className={styles.boardBox}>
                <strong>＜[中2発展] 唯一の例外＞</strong>
                <br />
                疑問詞＝主語 のとき
                <br />→ <span className={styles.chalkRed}>do/does/did 不要!</span>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  <span className={styles.chalkYellow}>Who</span> plays tennis?
                  <br />
                  <span className={styles.chalkYellow}>Who</span> broke this cup?
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Pitfalls */}
      <div className="section-head">
        <h2>
          <AlertTriangle size={22} color="#b45309" />
          5. 中1・中2がつまずきやすいポイント5選
        </h2>
        <span className="section-sub">
          授業中の声かけや、演習時の机間指導で拾いたい定番ミス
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

      {/* Section 6: Classroom Mini Practice */}
      <div id="practice" className="section-head">
        <h2>
          <CheckCircle2 size={22} color="#1d4ed8" />
          6. そのまま黒板で使えるミニ演習（30〜46分用）
        </h2>
        <span className="section-sub">
          各問題の「答えを見る」をタップすると正解が開きます（教室投影・復習兼用）
        </span>
      </div>

      <section className={styles.practiceGrid}>
        {/* Warmup */}
        <article className={styles.practiceCard}>
          <div>
            <span className="badge badge-teal">ウォームアップ（全員）</span>
            <h3 style={{ marginTop: "6px" }}>指隠し間違い探し（3問）</h3>
          </div>
          <p style={{ fontSize: "13.5px", color: "var(--ink-soft)" }}>
            疑問詞を指で隠しながら、次の3文のまちがいを直してみましょう。
          </p>
          <ul className={styles.questionList}>
            {WARMUP_QUESTIONS.map((q) => (
              <li key={q.num} className={styles.questionItem}>
                <div className={styles.questionText}>
                  ({q.num}) <code>{q.prompt}</code>
                </div>
                <details className={styles.answerDetails}>
                  <summary>答えとポイントを見る</summary>
                  <div className={styles.answerContent}>{q.answer}</div>
                  <div style={{ fontSize: "12.5px", color: "var(--ink-soft)", marginTop: "3px" }}>
                    {q.note}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </article>

        {/* Step-up */}
        <article className={styles.practiceCard}>
          <div>
            <span className="badge badge-blue">ステップアップ英作</span>
            <h3 style={{ marginTop: "6px" }}>日本語 → 疑問詞の疑問文（中1：①〜③／中2：①〜⑥）</h3>
          </div>
          <p style={{ fontSize: "13.5px", color: "var(--ink-soft)" }}>
            「疑問詞（カタマリ）＋普通の疑問文」で組み立てよう（⑥だけ例外！）。
          </p>
          <ul className={styles.questionList}>
            {STEPUP_QUESTIONS.map((q) => (
              <li key={q.num} className={styles.questionItem}>
                <div className={styles.questionText}>
                  <span className="badge badge-gray" style={{ marginRight: "6px" }}>
                    {q.level}
                  </span>
                  {q.num} {q.ja}
                </div>
                <details className={styles.answerDetails}>
                  <summary>答えを見る</summary>
                  <div className={styles.answerContent}>{q.en}</div>
                </details>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  );
}
