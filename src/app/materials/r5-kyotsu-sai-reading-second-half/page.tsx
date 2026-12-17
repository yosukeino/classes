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
import { R5SecondHalfGuide } from "./R5SecondHalfGuide";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "R5 共通テスト追試 英語リーディング 後半（第4〜6問）授業ガイド（50分・板書案・全26マーク解説つき）｜教材保管庫",
  description:
    "令和5年度 大学入学共通テスト追・再試験『英語（リーディング）』後半（第4〜6問・配点55点・解答番号24〜49）の授業・解説ガイド。50分タイムライン、全26マークの問いかけ台本・本文根拠・ひっかけ消去、第4問6区画比較図、3分割黒板レイアウトを収録。",
};

const SOURCE_DRIVE_URL =
  "https://drive.google.com/file/d/1j3PX_BcLq8NwKGzQcZmk4JnIFCvVSTl8/view?usp=drivesdk";

const SCHEDULE_ROWS = [
  {
    time: "0〜4分",
    duration: 4,
    phase: "導入・配分",
    badgeClass: "badge-teal",
    segClass: styles.segIntro,
    target: "後半55点の戦略",
    goal: "後半は配点の55％！『図に落とす（第4問）』『変化前後で捉える（第5問）』『設問→段落スキャン（第6問）』の3型を宣言",
  },
  {
    time: "4〜18分",
    duration: 14,
    phase: "第4問解説",
    badgeClass: "badge-blue",
    segClass: styles.segQ4,
    target: "問24〜29（16点）",
    goal: "問24「種4種（苗＆9月除外）」、問26〜27「6区画図でbeans/onions入替」、問28「neutral＝線なし」を図解で完全攻略",
  },
  {
    time: "18〜29分",
    duration: 11,
    phase: "第5問解説",
    badgeClass: "badge-blue",
    segClass: styles.segQ5,
    target: "問30〜38（15点）",
    goal: "物語の核『表面コピー → 内面(under the surface)を描く』を押さえ、5択から4つ並べ替え（ダミー除外）と問35・36の主客逆転を回収",
  },
  {
    time: "29〜38分",
    duration: 9,
    phase: "第6問A解説",
    badgeClass: "badge-teal",
    segClass: styles.segQ6a,
    target: "問39〜43（12点）",
    goal: "人名・施設名ごとの段落対応を確認し、問42「人間水槽の役割逆転」と問43「イラストD＝普通の水族館」の罠を実演",
  },
  {
    time: "38〜47分",
    duration: 9,
    phase: "第6問B解説",
    badgeClass: "badge-blue",
    segClass: styles.segQ6b,
    target: "問44〜49（12点）",
    goal: "問44「鉛筆の芯＝金属(metal)ではなく炭素」、問45「手順3連接続詞」、問48・49の「真逆消去法」を体感させる",
  },
  {
    time: "47〜50分",
    duration: 3,
    phase: "まとめ",
    badgeClass: "badge-gray",
    segClass: styles.segWrap,
    target: "後半3大鉄則",
    goal: "①必ず余白に図・メモを書く ②物語は変化の前後で切る ③科学長文は『1語真逆』の消去法、を声出し確認",
  },
];

const FIVE_TRAPS = [
  {
    num: "01",
    title: "問[24] 「種(●)」と「購入済みの苗(■)」＆「9月」の3重トラップ（第4問）",
    desc: "6種類の野菜のうち、トマトは苗（seedlings）かつ購入済み、玉ねぎは9月（2か月先ではない）。条件を1つでも落とすと⑤や⑥を選んでしまう第4問最大の落とし穴です。",
  },
  {
    num: "02",
    title: "問[28] 「neutral（中立）＝線を引かない」の見落とし（第4問）",
    desc: "Rachelのメールにある potatoes are neutral with onions を見落とすと、③④の「onions—◎—potatoes」に騙されます。中立＝線なし、と気づけば一発で2択に絞れます。",
  },
  {
    num: "03",
    title: "問[35・36] 「誰が誰を笑わせたか」の主客逆転（第5問）",
    desc: "④ her attempt to make a friend laugh（Lucyが友達を笑わせようとした）は主客が逆！ 本文では Cathy often made Lucy laugh であり、正解は①「描かずにはいられなかった友達」と③「母の助言」です。",
  },
  {
    num: "04",
    title: "問[43] イラストD「普通の水族館」vs 本文「人間水槽」（第6問A）",
    desc: "Coral World は「人間が水槽に入り、海の魚が外から人間を見に来る（people tank / human display）」。イラストDは水槽内にダイバーがいて親子が外から見ている普通の水族館なので完全に逆です。",
  },
  {
    num: "05",
    title: "問[44]・[48] 鉛筆の芯は「金属(metal)」ではない＆消去法（第6問B）",
    desc: "lead（鉛）と呼ぶためCの sheet of metal をスルーしがちですが、第1段落で not actually lead (Pb)... carbon と明言。また問48の light-sensitive chips は直接語句が出ないため、①③④の『本文と真逆』を消す訓練に最適です。",
  },
];

export default function R5KyotsuSaiReadingSecondHalfPage() {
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
          <BookOpen size={14} /> 高校3年・共通テスト対策｜R5追・再試験 英語リーディング（後半）指導ガイド
        </div>
        <h1>R5 共通テスト追試 英語リーディング 後半（第4〜6問）授業ガイド</h1>
        <p>
          令和5年度 共通テスト追・再試験の勝負どころである<strong>後半・第4問〜第6問（配点55点・解答番号24〜49）</strong>の授業ガイドです。
          <strong>第4問6区画比較図</strong>・全26マークの<strong>問いかけ台本・本文根拠・ひっかけ消去</strong>・そのまま写せる<strong>3分割黒板レイアウト</strong>を収録しています。
        </p>
        <div className="hero-actions">
          <a href="#explanations" className="btn btn-white">
            <Target size={16} />
            全26マークの解説＆問いかけへ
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
            description="スマホやタブレットで読み取ると、R5共通テスト追試（後半：第4〜6問）の授業ガイドをすぐに開けます。"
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
            className={styles.seriesLink}
          >
            前半：第1〜3問（45点｜問1〜23）
          </Link>
          <Link
            href="/materials/r5-kyotsu-sai-reading-second-half"
            className={`${styles.seriesLink} ${styles.seriesLinkActive}`}
            aria-current="page"
          >
            後半：第4〜6問（55点｜問24〜49）
          </Link>
        </div>
      </nav>

      <div className={styles.scopeCallout}>
        <strong>後半解説の進め方（1コマ圧縮版 ／ 2コマ分割版）：</strong>
        後半（第4〜6問）は情報量が多いため、<strong>50分1コマ</strong>で扱う場合は下のタイムラインどおり<strong>「全訳ゼロ・ひっかけ難問と図解だけに集中」</strong>します。
        じっくり精読したい場合は<strong>【1コマ目：第4問＋第5問】【2コマ目：第6問A＋第6問B】</strong>の2分割にするのもおすすめです。
      </div>

      {/* Exam Pace Banner */}
      <section className={styles.paceStrip} aria-label="後半の本番目標タイム目安">
        <div className={styles.paceItem}>
          <span className={styles.paceLabel}>第4問（家庭菜園）</span>
          <strong className={styles.paceVal}>16点｜目標 14分</strong>
          <span className={styles.paceSub}>表×6区画×相性図</span>
        </div>
        <div className={styles.paceItem}>
          <span className={styles.paceLabel}>第5問（物語文）</span>
          <strong className={styles.paceVal}>15点｜目標 13分</strong>
          <span className={styles.paceSub}>変化前後＆4/5並べ替え</span>
        </div>
        <div className={styles.paceItem}>
          <span className={styles.paceLabel}>第6問 A（海洋生物）</span>
          <strong className={styles.paceVal}>12点｜目標 13分</strong>
          <span className={styles.paceSub}>人名スキャン＆イラスト</span>
        </div>
        <div className={`${styles.paceItem} ${styles.paceTotal}`}>
          <span className={styles.paceLabel}>第6問 B（グラフェン）</span>
          <strong className={styles.paceVal}>12点｜目標 14分</strong>
          <span className={styles.paceSub}>後半計55点／54分！</span>
        </div>
      </section>

      {/* Section 1: 50-min Timeline */}
      <div className="section-head" style={{ marginTop: "8px" }}>
        <h2>
          <Clock size={22} color="#1d4ed8" />
          1. 後半解説（50分1コマ）の進め方目安
        </h2>
        <span className="section-sub">
          情報処理が重い第4問（14分）と物語の核を押さえる第5問（11分）をテンポよくさばきます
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
          2. 大問別・全26マーク 解説＆生徒への問いかけガイド
        </h2>
        <span className="section-sub">
          第4問には「6区画比較図」も収録。授業投影モードで1問ずつ開いて使えます
        </span>
      </div>

      <R5SecondHalfGuide />

      {/* Section 3: 3-Column Blackboard Guide */}
      <div id="blackboard" className="section-head">
        <h2>
          <Presentation size={22} color="#0f766e" />
          3. そのまま写せる板書ガイド（3分割黒板レイアウト）
        </h2>
        <span className="section-sub">
          後半の3大問は「図解・対比・手順」の3フレームを板書するだけで圧倒的に見通しが良くなります
        </span>
      </div>

      <section className={styles.boardWrap} aria-label="黒板レイアウト図">
        <div className={styles.boardInner}>
          <div className={styles.chalkLegend}>
            <span className={styles.chalkLegendTitle}>
              黒板レイアウト（3分割）｜後半3大問（55点）の思考フレーム
            </span>
            <div className={styles.chalkChips}>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#ffffff" }} />
                白：事実・手順
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fde047" }} />
                黄：正解・キーワード
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：構造・対比軸
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fda4af" }} />
                赤：ひっかけ・除外条件
              </span>
            </div>
          </div>

          <div className={styles.boardColumns}>
            {/* Left: Q4 */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【左】第4問：家庭菜園（図に落とす！）</span>
              <div className={styles.boardTitle}>第4問（16点｜目標14分）</div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ [24] 2か月で買う「種(●)」</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  ○ potatoes / carrots / cabbages / beans
                  <br />
                  <span className={styles.chalkRed}>× tomatoes</span>（苗■ ＆ 購入済み）
                  <br />
                  <span className={styles.chalkRed}>× onions</span>（9月＝先すぎる）
                  <br />
                  → 計 <span className={styles.chalkYellow}>4種類（②）</span>！
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>■ [26][27] Rachelの6区画（北/南）</strong>
                <div className={styles.boardMono} style={{ marginTop: "5px" }}>
                  北：[Ⅰ]<span className={styles.chalkYellow}>beans</span>｜[Ⅱ]potatoes｜[Ⅲ]carrots
                  <br />
                  南：[Ⅳ]cabbages｜[Ⅴ]<span className={styles.chalkYellow}>onions</span>｜[Ⅵ]tomatoes
                  <br />
                  → Daniel案と入替：<span className={styles.chalkYellow}>beans &amp; onions</span>
                </div>
                <div style={{ marginTop: "5px" }}>
                  [28] potatoes &amp; onions＝<span className={styles.chalkRed}>neutral（線なし！）</span>
                </div>
              </div>
            </div>

            {/* Center: Q5 */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】第5問：Lucyの成長（Before→After）</span>
              <div className={styles.boardTitle}>第5問（15点｜目標13分）</div>

              <div className={styles.boardBox}>
                <strong>■ 主人公の変化（これが全問の軸！）</strong>
                <div style={{ marginTop: "5px" }}>
                  <span className={styles.chalkBlue}>【Before】</span> 父の助言＝正確にコピー
                  <br />
                  　→ 落選（父を失望させたと思い謝罪 [37]④）
                  <br />
                  　→ 不満・行き詰まり（frustrated）
                </div>
                <div style={{ marginTop: "6px" }}>
                  <span className={styles.chalkYellow}>【転機 2つ】[35・36]</span>
                  <br />
                  　① 母の助言：look <span className={styles.chalkYellow}>under the surface</span>
                  <br />
                  　② 親友 Cathy の変顔を夢中でスケッチ
                </div>
                <div style={{ marginTop: "6px" }}>
                  <span className={styles.chalkBlue}>【After】</span> 目＋心で内面まで描く！
                  <br />
                  　→ [38] 声優への応用＝<span className={styles.chalkYellow}>人物の深い理解</span>
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ [31〜34] 5択から4つ並べ替え</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  <span className={styles.chalkRed}>× ②誰にも見せない（ダミー）</span>
                  <br />
                  <span className={styles.chalkYellow}>④ギフト → ⑤猛練習 → ①不満 → ③心で描く</span>
                </div>
              </div>
            </div>

            {/* Right: Q6A & Q6B */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】第6問A・B：スキャン＆真逆消去</span>
              <div className={styles.boardTitle}>第6問 A・B（24点｜目標27分）</div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>■ 6A：海洋生物（固有名詞で対応！）</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  ・McSweeney：クジラ→マグロ（絵A）
                  <br />
                  ・Anderson：親切な人を記憶（[40]<span className={styles.chalkYellow}>⑤</span>）
                  <br />
                  ・Naples：実験非協力・破壊（[41]<span className={styles.chalkYellow}>③</span>）
                  <br />
                  ・Godfrey-Smith：タコが案内（絵B）
                  <br />
                  ・Coral World：<span className={styles.chalkYellow}>人間水槽＝役割逆転</span>
                  <br />
                  　→ <span className={styles.chalkRed}>絵Dは普通の水族館（[43]④）</span>
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ 6B：グラフェン（科学×消去法）</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  [44] 鉛筆の芯＝<span className={styles.chalkRed}>×metal</span>（正：carbon）
                  <br />
                  [45] テープ手順：<span className={styles.chalkYellow}>C → B → A</span>
                  <br />
                  [46・47] 常温最高伝導<span className={styles.chalkYellow}>①</span>・光98%透過<span className={styles.chalkYellow}>④</span>
                  <br />
                  [48] <span className={styles.chalkYellow}>②</span>（①気体不可 ③抵抗逆 ④軽量逆）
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
          4. 後半で差がつく「5大ひっかけトラップ」先回りまとめ
        </h2>
        <span className="section-sub">
          時間がない後半こそ「定番の引っ掛けパターン」を知っているだけで失点が激減します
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
            本ガイドの対応範囲：p.18〜39（第4問 ／ 第5問 ／ 第6問A・B｜解答番号 24〜49）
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
