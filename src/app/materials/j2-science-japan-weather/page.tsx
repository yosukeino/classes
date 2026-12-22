import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  Clock,
  CloudSun,
  Compass,
  ExternalLink,
  FileText,
  Lightbulb,
  PlayCircle,
  Presentation,
  Wind,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import { AnswerCheatSheet, TryItVideoSection } from "./J2WeatherClient";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "中2理科 指導ガイド：日本の天気（海風・陸風・季節風・気団・台風＋Try IT動画4本）｜教材保管庫",
  description:
    "中学2年生理科『18 日本の天気』（p.104〜107）の50分授業ガイド。フライパンと水の比喩でわかる海風・陸風・季節風、日本付近の気団マトリクス、四季の天気図、台風、板書案、Try IT公式YouTube動画4本、全問解答カンペを収録。",
};

const SOURCE_DRIVE_URL =
  "https://drive.google.com/file/d/1xvWEhtSs5zU6djKwPHQewyTX8K1SrGY_/view?usp=drivesdk";

const SCHEDULE_ROWS = [
  {
    time: "0〜6分",
    duration: 6,
    phase: "導入",
    badgeClass: "badge-teal",
    segClass: styles.segIntro,
    pages: "口頭・板書",
    goal: "「夏の昼の砂浜は熱いのに海は冷たい！」から、『フライパン（陸）と水（海）』の比喩を導入",
  },
  {
    time: "6〜18分",
    duration: 12,
    phase: "展開①",
    badgeClass: "badge-blue",
    segClass: styles.segMain1,
    pages: "p.104「1」",
    goal: "海風（昼）と陸風（夜）のしくみを『温度→上昇気流→低気圧』の1本道で理解し、季節風＝拡大版とつなぐ",
  },
  {
    time: "18〜32分",
    duration: 14,
    phase: "展開②",
    badgeClass: "badge-blue",
    segClass: styles.segMain2,
    pages: "p.104「2」",
    goal: "日本の3気団（2×2マトリクス）→ 四季の天気図3枚の見分け → 冬の日本海側大雪＆台風の特徴を整理",
  },
  {
    time: "32〜46分",
    duration: 14,
    phase: "演習・解説",
    badgeClass: "badge-teal",
    segClass: styles.segPractice,
    pages: "p.105・p.106",
    goal: "p.105確認問題（6分）→即答え合わせ → p.106基本問題の循環矢印（A〜H）と気団を定着させる",
  },
  {
    time: "46〜50分",
    duration: 4,
    phase: "まとめ",
    badgeClass: "badge-gray",
    segClass: styles.segWrap,
    pages: "板書・宿題",
    goal: "『風は吹いてくる元の名前』『西高東低＝冬・南高北低＝夏・停滞前線＝梅雨』を口頭確認し、p.107を宿題へ",
  },
];

const AIR_MASSES = [
  {
    name: "シベリア気団",
    pos: "北西（大陸）",
    prop: "冷たい・乾燥",
    season: "冬（西高東低）",
    badgeClass: "badge-blue",
    note: "大陸生まれなので乾いているが、日本海を渡るときに大量の水蒸気を吸って大雪を降らせる！",
  },
  {
    name: "オホーツク海気団",
    pos: "北東（海洋）",
    prop: "冷たい・湿っている",
    season: "つゆ・初夏",
    badgeClass: "badge-teal",
    note: "南の小笠原気団と押し合いをして、東西に長い「停滞前線（梅雨前線）」を作る。",
  },
  {
    name: "小笠原気団",
    pos: "南東（海洋）",
    prop: "あたたかい・湿っている",
    season: "夏（南高北低）",
    badgeClass: "badge-blue",
    note: "太平洋高気圧の正体。南東から蒸し暑い季節風をもたらし、台風の通り道（ふち）にもなる。",
  },
];

const SEASONS_SUMMARY = [
  {
    season: "冬",
    pattern: "西高東低",
    mapCue: "等圧線が「縦じま」にギッシリ並ぶ",
    detail: "シベリア高気圧から北西の季節風。日本海側は雪、太平洋側は晴れて乾燥。",
  },
  {
    season: "春・秋",
    pattern: "移動性高気圧と低気圧が交互",
    mapCue: "高気圧・低気圧が西から東へ並ぶ（9月は秋雨前線）",
    detail: "偏西風の影響で、4〜7日周期で晴れと雨がコロコロ変わる。",
  },
  {
    season: "つゆ（梅雨）",
    pattern: "停滞前線（梅雨前線）",
    mapCue: "日本列島に沿って東西に長いギザギザ＋丸の前線",
    detail: "北のオホーツク海気団と南の小笠原気団が引き分けでぶつかり長雨に。",
  },
  {
    season: "夏",
    pattern: "南高北低",
    mapCue: "日本の南東にどっしり大きな太平洋高気圧",
    detail: "小笠原気団（太平洋高気圧）が発達し、南東の季節風で蒸し暑い晴れ。",
  },
];

const PITFALLS = [
  {
    num: "01",
    title: "「海風」と「陸風」が逆になる（p.105・p.106大問1）",
    desc: "生徒は「海へ吹く風＝海風」と逆に覚えがち！『風は「出身地（吹いてくる元）」の名前がつくよ（海出身＝海風）』と最初に一言伝えておくとミスが激減します。",
  },
  {
    num: "02",
    title: "「温度が高い＝気圧が高い」と勘違いする（p.105(2)①・p.107大問1(2)）",
    desc: "『温まった空気は軽くなって上へ逃げる（上昇気流）→ 地面の空気がスカスカになる＝気圧が「低い」！』とセットで図解します。温度と気圧は逆になるのが鉄則です。",
  },
  {
    num: "03",
    title: "シベリア気団は「乾燥」なのに、なぜ日本海側は大雪？（p.107大問2(2)）",
    desc: "記述問題の超頻出！もともと冷たく乾いた空気でも、暖流の流れる日本海を通る間に「熱（温度上昇）」と「水蒸気（湿度上昇）」をたっぷり吸収して雪雲になる流れを3ステップで押さえます。",
  },
  {
    num: "04",
    title: "台風（熱帯低気圧）と温帯低気圧の違い（p.106大問2(4)・p.107大問3）",
    desc: "テストで必ず問われる4点セット：①最大風速 17.2 m/s 以上、②前線をともなわない（等圧線が同心円状）、③太平洋高気圧のふちを回って偏西風で北東へ、④発達する雲は積乱雲。",
  },
];

export default function J2ScienceJapanWeatherPage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section
        className="hero"
        style={{ padding: "30px 30px", marginBottom: "22px" }}
      >
        <div className="hero-kicker">
          <CloudSun size={14} /> 中学2年生 理科・気象｜単元18（50分1コマ）指導ガイド
        </div>
        <h1>日本の天気：海風・陸風・季節風・四季の気団と台風</h1>
        <p>
          テキストp.104〜107『18 日本の天気』を、理科が専門でなくても50分で分かりやすく教えられる指導ガイド。
          <strong>「フライパン（陸）と水（海）」</strong>のたとえ、<strong>Try IT公式YouTube動画4本</strong>、
          <strong>3分割板書案</strong>、p.105〜107全問の解答カンペをまとめました。
        </p>
        <div className="hero-actions">
          <a href="#tryit-videos" className="btn btn-white">
            <PlayCircle size={16} />
            Try IT動画（4本）を見る
          </a>
          <a
            href="#core-models"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <Lightbulb size={16} />
            授業の要点まとめ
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
            板書ガイド
          </a>
          <a
            href="#answers"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <CheckCircle2 size={16} />
            p.105〜107 解答カンペ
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
            原本PDF（Drive）
          </a>
          <QrShareButton
            label="共有用QRコード"
            description="スマホやタブレットで読み取ると、中2理科『日本の天気』指導ガイドとTry IT動画4本をすぐ開けます。"
          />
        </div>
      </section>

      <div className={styles.scopeCallout}>
        <strong>この単元を一気につなげるコツ：</strong>
        単元18は盛りだくさんに見えますが、実は<strong>「陸は温まりやすく冷めやすい、海は温まりにくく冷めにくい」</strong>というたった1つのルールが土台です。
        1日バージョンが<strong>海風・陸風</strong>、1年バージョンが<strong>夏の季節風・冬の季節風</strong>だと最初に種明かししておくと、生徒の暗記負担が半分になります！
      </div>

      {/* Section 1: Try IT YouTube Videos */}
      <div id="tryit-videos" className="section-head" style={{ marginTop: "8px" }}>
        <h2>
          <PlayCircle size={22} color="#dc2626" />
          1. 家庭教師のトライ「映像授業 Try IT」該当YouTube動画（全4本）
        </h2>
        <span className="section-sub">
          授業前の予習（倍速視聴）や、生徒の復習用リンクとしてもそのまま使えます
        </span>
      </div>

      <TryItVideoSection />

      {/* Section 2: 50-min Schedule */}
      <div className="section-head">
        <h2>
          <Clock size={22} color="#1d4ed8" />
          2. 50分1コマ授業の進め方目安
        </h2>
        <span className="section-sub">
          前半32分で「風と四季」のストーリーを話し切り、後半でp.105〜106を演習・解説します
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
                <th>対応箇所</th>
                <th>授業のゴール・声かけポイント</th>
              </tr>
            </thead>
            <tbody>
              {SCHEDULE_ROWS.map((row) => (
                <tr key={row.phase}>
                  <td className={styles.tdTime}>{row.time}</td>
                  <td>
                    <span className={`badge ${row.badgeClass}`}>{row.phase}</span>
                  </td>
                  <td className={styles.tdPages}>{row.pages}</td>
                  <td>{row.goal}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 3: 3 Core Intuitive Models */}
      <div id="core-models" className="section-head">
        <h2>
          <Lightbulb size={22} color="#0d9488" />
          3. 専門外でもスッと教えられる「3つの核心モデル」
        </h2>
        <span className="section-sub">
          p.104の要点を、生徒にそのまま話せる身近なたとえ＆整理表に落とし込みました
        </span>
      </div>

      <section className={styles.modelStack}>
        {/* Model 1: Sea & Land Breeze + Monsoon */}
        <article className={styles.modelCard}>
          <div className={styles.modelHead}>
            <h3>
              <Wind size={18} color="#1d4ed8" />
              モデル①：海風・陸風と季節風 ＝「フライパン（陸）と水（海）」
            </h3>
            <span className="badge badge-blue">p.104「1」</span>
          </div>
          <div className={styles.modelBody}>
            <p className={styles.leadText}>
              導入トーク例：<em>「真夏の昼、ビーチの砂浜は裸足で歩けないほどアツアツなのに、海に入ると冷たいよね？ 陸は鉄のフライパンみたいに<strong>すぐ温まってすぐ冷める</strong>。海は大きな鍋の水みたいに<strong>温まりにくく冷めにくい</strong>んだ！」</em>
            </p>

            <div className={styles.breezeGrid}>
              <div className={styles.breezeBoxDay}>
                <div className={styles.breezeTitle}>☀ 昼（＝夏の季節風と同じ！）</div>
                <div className={styles.breezeFlow}>
                  陸がアツアツ → 陸で<strong>上昇気流</strong> → 陸が<strong>低気圧</strong>
                  <br />
                  ⇒ 気圧の高い海から陸へ風がふく ＝ <strong>海風</strong>（夏：<strong>南東の季節風</strong>）
                </div>
              </div>
              <div className={styles.breezeBoxNight}>
                <div className={styles.breezeTitle}>🌙 夜（＝冬の季節風と同じ！）</div>
                <div className={styles.breezeFlow}>
                  陸がすぐ冷える → 相対的に海が暖かい → 海で<strong>上昇気流</strong>
                  <br />
                  ⇒ 気圧の高い陸から海へ風がふく ＝ <strong>陸風</strong>（冬：<strong>北西の季節風</strong>）
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Model 2: Air Masses & 4 Seasons */}
        <article className={styles.modelCard}>
          <div className={styles.modelHead}>
            <h3>
              <Compass size={18} color="#0d9488" />
              モデル②：日本の3気団と四季の天気図の見分け方
            </h3>
            <span className="badge badge-teal">p.104「2(1)〜(6)」</span>
          </div>
          <div className={styles.modelBody}>
            <div className={styles.ruleBanner}>
              <strong>気団の性質は丸暗記不要！2つの座標で決まる：</strong>
              【北＝冷たい ／ 南＝あたたかい】×【大陸＝乾燥 ／ 海洋＝湿っている】
            </div>

            <div className={styles.airMassGrid}>
              {AIR_MASSES.map((am) => (
                <div key={am.name} className={styles.airMassCard}>
                  <div className={styles.airMassTop}>
                    <strong>{am.name}</strong>
                    <span className={`badge ${am.badgeClass}`}>{am.season}</span>
                  </div>
                  <div className={styles.airMassProps}>
                    <span>場所：{am.pos}</span>
                    <span>性質：<strong>{am.prop}</strong></span>
                  </div>
                  <p className={styles.airMassNote}>{am.note}</p>
                </div>
              ))}
            </div>

            <div className={styles.seasonTableWrap}>
              <table className={styles.seasonTable}>
                <thead>
                  <tr>
                    <th>季節</th>
                    <th>気圧配置・主役</th>
                    <th>天気図の1秒見分けポイント</th>
                    <th>天気の特徴</th>
                  </tr>
                </thead>
                <tbody>
                  {SEASONS_SUMMARY.map((s) => (
                    <tr key={s.season}>
                      <td className={styles.tdSeason}>{s.season}</td>
                      <td className={styles.tdPattern}>{s.pattern}</td>
                      <td>{s.mapCue}</td>
                      <td>{s.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </article>

        {/* Model 3: Winter Snow + Typhoon */}
        <article className={styles.modelCard}>
          <div className={styles.modelHead}>
            <h3>
              <CloudSun size={18} color="#b45309" />
              モデル③：冬の「日本海側の大雪 vs 太平洋側の晴れ」＆ 台風4点セット
            </h3>
            <span className="badge badge-blue">p.104「2(2)(7)」・p.107記述頻出</span>
          </div>
          <div className={styles.modelBody}>
            <div className={styles.snowFlow}>
              <div className={styles.snowStep}>
                <span className={styles.snowNum}>STEP 1</span>
                <strong>大陸から出発</strong>
                <p>シベリア気団から<strong>冷たく乾燥</strong>した北西の季節風がふき出す</p>
              </div>
              <div className={styles.snowStep}>
                <span className={styles.snowNum}>STEP 2</span>
                <strong>日本海で吸収</strong>
                <p><strong>暖流</strong>の流れる日本海を通る間に、熱と<strong>大量の水蒸気</strong>を吸収（温度↑・湿度↑）</p>
              </div>
              <div className={styles.snowStep}>
                <span className={styles.snowNum}>STEP 3</span>
                <strong>山脈で雪→乾燥</strong>
                <p>山脈にぶつかり<strong>日本海側に大雪</strong>。水分を出し切って山を越えるため<strong>太平洋側は晴れ・乾燥</strong>！</p>
              </div>
            </div>

            <div className={styles.typhoonBox}>
              <strong>★ 台風（熱帯低気圧）のテスト必出4ポイント：</strong>
              <ul>
                <li><strong>定義</strong>：熱帯低気圧が発達し、<strong>最大風速 17.2 m/s 以上</strong>になったもの。</li>
                <li><strong>天気図の特徴</strong>：等圧線が<strong>同心円状</strong>で、温帯低気圧とちがい<strong>前線をともなわない</strong>。</li>
                <li><strong>進路</strong>：北西へ進んだあと、<strong>太平洋高気圧のふち</strong>に沿って<strong>偏西風</strong>に乗り、北東へカーブする。</li>
                <li><strong>雲と天気</strong>：中心へ強い風が吹き込み激しい上昇気流 → <strong>積乱雲</strong>が発達し強い風雨。</li>
              </ul>
            </div>
          </div>
        </article>
      </section>

      {/* Section 4: 3-Column Blackboard Guide */}
      <div id="blackboard" className="section-head">
        <h2>
          <Presentation size={22} color="#0f766e" />
          4. そのまま写せる板書ガイド（3分割黒板レイアウト）
        </h2>
        <span className="section-sub">
          授業しながら左→中→右へ書き進めるだけで、単元18の全体像が黒板1枚に完成します
        </span>
      </div>

      <section className={styles.boardWrap} aria-label="黒板レイアウト図">
        <div className={styles.boardInner}>
          <div className={styles.chalkLegend}>
            <span className={styles.chalkLegendTitle}>
              黒板レイアウト（3分割）｜18. 日本の天気（p.104〜107）
            </span>
            <div className={styles.chalkChips}>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#ffffff" }} />
                白：基本
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fde047" }} />
                黄：必修キーワード
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：海・冬・冷気
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fda4af" }} />
                赤：暖気・テストの罠
              </span>
            </div>
          </div>

          <div className={styles.boardColumns}>
            {/* Left */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【左】海風・陸風・季節風</span>
              <div className={styles.boardTitle}>1. 陸と海の温度差</div>

              <div className={styles.boardBox}>
                ・陸（フライパン）：<span className={styles.chalkRed}>温まりやすく冷めやすい</span>
                <br />
                ・海（鍋の水）：<span className={styles.chalkBlue}>温まりにくく冷めにくい</span>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>★ 風の公式（1本道！）</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  温度<span className={styles.chalkRed}>高</span> → 上昇気流 → 気圧
                  <span className={styles.chalkYellow}>低</span>
                  <br />
                  ⇒ 気圧「高→低」へ風がふく！
                </div>
                <div style={{ marginTop: "6px" }}>
                  ☀ 昼＝<span className={styles.chalkYellow}>海風</span>（海→陸）
                  <br />
                  　→ 1年版＝夏の<span className={styles.chalkYellow}>南東</span>の季節風
                  <br />
                  🌙 夜＝<span className={styles.chalkYellow}>陸風</span>（陸→海）
                  <br />
                  　→ 1年版＝冬の<span className={styles.chalkYellow}>北西</span>の季節風
                </div>
              </div>
            </div>

            {/* Center */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】気団と日本の四季</span>
              <div className={styles.boardTitle}>2. 日本の3気団＆天気図</div>

              <div className={styles.boardBox}>
                <strong>■ 気団（北＝冷／南＝暖、陸＝乾／海＝湿）</strong>
                <div className={styles.boardMono} style={{ marginTop: "5px" }}>
                  ・<span className={styles.chalkBlue}>シベリア気団</span>：冷・乾（冬）
                  <br />
                  ・<span className={styles.chalkBlue}>オホーツク海気団</span>：冷・湿（梅雨）
                  <br />
                  ・<span className={styles.chalkRed}>小笠原気団</span>：暖・湿（夏）
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ 四季の天気図 1秒チェック</strong>
                <div style={{ marginTop: "5px" }}>
                  冬：<span className={styles.chalkYellow}>西高東低</span>（縦じま）
                  <br />
                  春・秋：<span className={styles.chalkYellow}>偏西風</span>で移動性高・低交互
                  <br />
                  梅雨：<span className={styles.chalkYellow}>停滞前線</span>（梅雨前線）
                  <br />
                  夏：<span className={styles.chalkYellow}>南高北低</span>（太平洋高気圧）
                </div>
              </div>
            </div>

            {/* Right */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】冬の雪＆台風の4語</span>
              <div className={styles.boardTitle}>3. テスト記述＆台風</div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>■ 冬の日本海側＝大雪の理由</strong>
                <div style={{ marginTop: "4px" }}>
                  ① 冷たく乾いた北西の季節風
                  <br />
                  ② <span className={styles.chalkYellow}>暖流</span>の日本海で水蒸気吸収
                  <br />
                  　（温度↑・湿度↑）
                  <br />
                  ③ 山脈で日本海側に<span className={styles.chalkBlue}>大雪</span>
                  <br />
                  ④ 太平洋側は<span className={styles.chalkRed}>晴れ・乾燥</span>！
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                <strong>■ 台風＝熱帯低気圧</strong>
                <div style={{ marginTop: "4px" }}>
                  ・最大風速 <span className={styles.chalkYellow}>17.2 m/s</span> 以上
                  <br />
                  ・<span className={styles.chalkRed}>前線なし</span>（等圧線が同心円）
                  <br />
                  ・<span className={styles.chalkYellow}>太平洋高気圧</span>のふち→北東へ
                  <br />
                  ・雲は <span className={styles.chalkYellow}>積乱雲</span>！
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
          5. つまずき先回りポイント（p.105〜107対応）
        </h2>
        <span className="section-sub">
          問題演習に入る前にこの4点だけ先回りして釘を刺しておくと正答率が大きく上がります
        </span>
      </div>

      <section className="tips-grid" style={{ marginBottom: "28px" }}>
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

      {/* Section 6: Interactive Answer Cheat Sheet */}
      <div id="answers" className="section-head">
        <h2>
          <CheckCircle2 size={22} color="#0d9488" />
          6. 授業用・全問解答＆解説カンペ（p.105〜107）
        </h2>
        <span className="section-sub">
          授業中に手元のスマホ・タブレットでパッと答え合わせ＆記述採点できます
        </span>
      </div>

      <AnswerCheatSheet />

      {/* Section 7: Source Link */}
      <div id="source-pdf" className="section-head">
        <h2>
          <FileText size={22} color="#1d4ed8" />
          7. 元になったテキスト資料（Google Drive）
        </h2>
        <span className="section-sub">
          1222理科.pdf（単元18「日本の天気」p.104〜107・全4ページ）
        </span>
      </div>

      <section className={styles.sourceCard}>
        <div>
          <span className="badge badge-blue">Google Drive 共有PDF（全4ページ）</span>
          <h3 className={styles.sourceTitle}>1222理科.pdf｜18 日本の天気（p.104〜107）</h3>
          <p className={styles.sourceDesc}>
            p.104 要点まとめ ／ p.105 確認問題 ／ p.106 基本問題 ／ p.107 標準問題
          </p>
        </div>
        <a
          href={SOURCE_DRIVE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <ExternalLink size={16} />
          Google Drive で原本PDFを開く
        </a>
      </section>
    </>
  );
}
