import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  BookOpen,
  Download,
  ExternalLink,
  FileText,
  Lightbulb,
  Presentation,
  Printer,
} from "lucide-react";
import { QrShareButton } from "@/components/QrShareButton";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title:
    "中2英語 まとめ＆プリント：接続詞 that とその仲間（A4穴埋めプリント・板書案つき）｜教材保管庫",
  description:
    "中学2年生英語『22 接続詞（that節）』（p.126〜131）の要点まとめ＆授業用A4穴埋めプリント。接続詞thatの基本、I don't thinkの否定、時制の一致、be動詞＋形容詞＋that、tell＋人＋that、both A and B / between A and Bを収録。",
};

const WORKSHEET_PDF_PATH = "/pdfs/j2-english-that-clause-worksheet.pdf";
const SOURCE_PDF_PATH = "/pdfs/j2-english-that-clause-source.pdf";
const SOURCE_DRIVE_URL =
  "https://drive.google.com/file/d/1iMqnBrqqSxijX3T4dIICrIae_qNO8lAJ/view?usp=drivesdk";

const THAT_VERBS = [
  { en: "know", ja: "知っている" },
  { en: "think", ja: "思う" },
  { en: "hope", ja: "望む・だといい" },
  { en: "say", ja: "言う" },
  { en: "learn", ja: "知る・聞く" },
  { en: "feel", ja: "感じる・思う" },
];

const ADJ_PHRASES = [
  { en: "be glad (that) 〜", ja: "〜してうれしい" },
  { en: "be sorry (that) 〜", ja: "〜して残念だ・すみません" },
  { en: "be sure (that) 〜", ja: "きっと〜だと思う（確信）" },
  { en: "be afraid (that) 〜", ja: "〜ではないかと心配だ" },
];

const PITFALLS = [
  {
    num: "01",
    title: "that が2回つづく文にびっくりしない（p.126 基礎演習1(2)）",
    desc: "I think that that girl is kind. のように that が2つ並ぶことがあります。1つ目は接続詞「〜ということ」、2つ目は「あの（少女）」です。役割が別なので落ち着いて切り分けましょう。",
  },
  {
    num: "02",
    title: "「〜ではないと思う」は think を否定にする（p.127 基礎演習4(4)）",
    desc: "「彼女は日本語を話せないと思います」は、後ろの文を can't にするのではなく、前の文を否定にして I don't think (that) she can speak Japanese. とするのが英語の基本です。",
  },
  {
    num: "03",
    title: "「（人）に〜と言う」は say ではなく tell ＋ 人（目的格）",
    desc: "p.128大問9・p.129大問1(6)の頻出ポイントです。tell（過去形 told）のうしろには me / him / her / us / them を置きます。I told he that ... や I said him that ... のミスに注意しましょう。",
  },
  {
    num: "04",
    title: "Both A and B が主語のときは複数扱い（are）",
    desc: "p.128大問8(2)① Both Keiko and Yumi are good students. のように、主語が2人なので動詞は is ではなく are になります。また演習（p.129〜131）には既習の when / if / because / while も混ざるので意味で区別しましょう。",
  },
];

export default function J2EnglishThatClausePage() {
  return (
    <>
      <Link href="/" className="breadcrumb">
        <ArrowLeft size={16} />
        教材保管庫一覧に戻る
      </Link>

      <section
        className="hero"
        style={{ padding: "30px 30px", marginBottom: "24px" }}
      >
        <div className="hero-kicker">
          <BookOpen size={14} /> 中学2年生 英語・英文法｜単元22 まとめ＆授業プリント
        </div>
        <h1>接続詞 that とその仲間：要点まとめ＆A4穴埋めプリント</h1>
        <p>
          授業中に生徒が手を動かしながら整理できる<strong>A4穴埋めまとめプリント（生徒用＋教師用解答）</strong>と、
          「主語・動詞」「前の文・後ろの文」の言葉だけでスッキリ理解できる要点・板書ガイドをまとめました。
        </p>
        <div className="hero-actions">
          <a href="#worksheet-pdf" className="btn btn-white">
            <Printer size={16} />
            A4穴埋めプリントPDF（印刷用）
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
            href="#source-pdf"
            className="btn btn-outline"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderColor: "rgba(255,255,255,0.35)",
            }}
          >
            <FileText size={16} />
            演習原本PDF（p.126〜131）
          </a>
          <QrShareButton
            label="共有用QRコード"
            description="カメラで読み取ると、このまとめページと配布プリントPDFをスマホ・タブレットですぐに開けます。"
          />
        </div>
      </section>

      <div className={styles.scopeCallout}>
        <strong>このページの使い方：</strong>
        下の<strong>A4穴埋めプリント（1ページ目：生徒配布用 ／ 2ページ目：教師用・赤字解答）</strong>を印刷して配り、
        講義を聞きながら穴埋め → テキスト演習（p.126〜131）へ進む流れに完全対応しています。専門用語（S・Vなど）は使わず、<strong>「主語・動詞」「前の文・後ろの文」</strong>で統一しています。
      </div>

      {/* Section 1: Printable A4 Worksheet PDF */}
      <div id="worksheet-pdf" className="section-head" style={{ marginTop: "12px" }}>
        <h2>
          <Printer size={22} color="#0d9488" />
          1. 講義用・A4穴埋めまとめプリント（そのまま印刷OK）
        </h2>
        <span className="section-sub">
          1ページ目：生徒配布用（穴埋め） ／ 2ページ目：教師用（赤字解答入り）
        </span>
      </div>

      <section className={styles.pdfCard}>
        <div className={`${styles.pdfHeader} ${styles.pdfHeaderTeal}`}>
          <div className={styles.pdfMeta}>
            <span className="badge badge-teal">A4縦・全2ページ（生徒用＋解答用）</span>
            <h3>中2英語 まとめプリント「接続詞 that とその仲間」</h3>
            <p>
              講義中に書き込みながら整理できるシンプル設計。1ページ目だけ人数分印刷して配布できます。
            </p>
          </div>
          <div className={styles.pdfActions}>
            <a
              href={WORKSHEET_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-teal"
            >
              <ExternalLink size={16} />
              プリントPDFを開く
            </a>
            <a
              href={WORKSHEET_PDF_PATH}
              download="中2英語_22_接続詞that_まとめプリント.pdf"
              className="btn btn-outline"
            >
              <Download size={16} />
              ダウンロード
            </a>
          </div>
        </div>

        <div className={styles.pdfViewerWrap}>
          <iframe
            src={`${WORKSHEET_PDF_PATH}#view=FitH`}
            title="中2英語 接続詞that A4穴埋めまとめプリント"
            className={styles.pdfIframe}
          />
          <p className={styles.pdfHint}>
            ※ 印刷時は「実際のサイズ（100%）」または「用紙に合わせる」でA4縦にぴったり収まります。
          </p>
        </div>
      </section>

      {/* Section 2: 4 Core Grammar Points */}
      <div className="section-head">
        <h2>
          <BookOpen size={22} color="#1d4ed8" />
          2. 授業の要点まとめ（プリントの①〜④に対応）
        </h2>
        <span className="section-sub">
          穴埋めプリントの順番そのままに4つの柱で整理しています
        </span>
      </div>

      <section className={styles.pointStack}>
        {/* Point 1 */}
        <article className={styles.pointCard}>
          <div className={styles.pointCardHeader}>
            <h3>
              <span className={styles.pointNum}>1</span>
              接続詞 that の基本と使い方
            </h3>
            <span className="badge badge-blue">p.126〜127 基礎演習 1〜5</span>
          </div>
          <div className={styles.pointCardBody}>
            <div className={styles.formulaBox}>
              <div className={styles.formulaRow}>
                <span className={styles.clausePill}>前の文（主語＋動詞）</span>
                <span>＋</span>
                <span className={styles.thatBadge}>that</span>
                <span>＋</span>
                <span className={styles.clausePillSoft}>後ろの文（主語＋動詞 〜）</span>
              </div>
              <div className={styles.formulaDesc}>
                はたらき：後ろの文を<strong>「〜ということ」</strong>という1つのカタマリにして、前の文につなぐ！
              </div>
            </div>

            <div>
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 800,
                  color: "var(--muted)",
                  marginBottom: "8px",
                }}
              >
                ▼ that の前によく使う6つの動詞
              </div>
              <div className={styles.verbGrid}>
                {THAT_VERBS.map((verb) => (
                  <div key={verb.en} className={styles.verbChip}>
                    <span className={styles.verbEn}>{verb.en}</span>
                    <span className={styles.verbJa}>{verb.ja}</span>
                  </div>
                ))}
              </div>
            </div>

            <ul className={styles.ruleList}>
              <li>
                動詞の後ろの <strong>that</strong> は<strong>省略</strong>できる。（例：
                <code>I know (that) she is kind.</code>）
              </li>
              <li>
                疑問文・否定文にするときは、<strong>前</strong>の文だけを変える！（後ろの文はそのまま）
              </li>
            </ul>

            <div className={styles.warnCallout}>
              <div className={styles.warnTitle}>
                ★注意！「〜ではないと思う」は think を否定にする！
              </div>
              <div className={styles.exampleLine}>
                例）I <em>don&apos;t think</em> (that) she can speak Japanese.
              </div>
              <div className={styles.exampleJa}>
                （わたしは彼女が日本語を話せないと思います。／話せるとは思わない）
              </div>
            </div>
          </div>
        </article>

        {/* Point 2 */}
        <article className={styles.pointCard}>
          <div className={styles.pointCardHeader}>
            <h3>
              <span className={styles.pointNum}>2</span>
              時制の一致（前の動詞が過去形のとき）
            </h3>
            <span className="badge badge-blue">p.127 基礎演習 6</span>
          </div>
          <div className={styles.pointCardBody}>
            <p style={{ fontSize: "14.5px" }}>
              前の動詞が<strong>過去形</strong>になると、<code>that</code> の後ろの動詞もつられて<strong>過去形</strong>に合わせます。
            </p>
            <div className={styles.exPanel}>
              <div className={styles.exampleLine}>
                I know that she is busy. → I <em>knew</em> that she <em>was</em> busy.
              </div>
              <div className={styles.exampleJa}>
                （わたしは彼女が忙しいということを知っていました。）
              </div>
            </div>
          </div>
        </article>

        {/* Point 3 */}
        <article className={styles.pointCard}>
          <div className={styles.pointCardHeader}>
            <h3>
              <span className={styles.pointNum}>3</span>
              「be動詞＋形容詞＋(that)〜」と「tell＋人＋(that)〜」
            </h3>
            <span className="badge badge-teal">p.128 基礎演習 7・9</span>
          </div>
          <div className={styles.pointCardBody}>
            <div className={styles.adjGrid}>
              {ADJ_PHRASES.map((item) => (
                <div key={item.en} className={styles.adjCard}>
                  <span className={styles.adjEn}>{item.en}</span>
                  <span className={styles.adjJa}>{item.ja}</span>
                </div>
              ))}
            </div>
            <div className={styles.exPanel}>
              <div style={{ fontSize: "14.5px", fontWeight: 700 }}>
                「（人）に〜と言う」＝{" "}
                <span className={styles.exampleLine}>
                  <em>tell</em> ＋ 人（me / him / her など）＋ (that) 〜
                </span>
              </div>
              <div className={styles.exampleJa}>
                ※ 過去形は <strong>told</strong>。後ろに「人」を置くときは <code>say</code> ではなく <code>tell</code> を使う！
              </div>
            </div>
          </div>
        </article>

        {/* Point 4 */}
        <article className={styles.pointCard}>
          <div className={styles.pointCardHeader}>
            <h3>
              <span className={styles.pointNum}>4</span>
              セットで覚える2つの表現
            </h3>
            <span className="badge badge-teal">p.128 基礎演習 8</span>
          </div>
          <div className={styles.pointCardBody}>
            <div className={styles.pairGrid}>
              <div className={styles.pairCard}>
                <span className={styles.pairLabel}>① AとBの両方（AもBも）</span>
                <div className={styles.pairEn}>both A and B</div>
                <p className={styles.pairNote}>
                  主語になるときは<strong>複数扱い</strong>（be動詞は <strong>are</strong>）。
                </p>
              </div>
              <div className={styles.pairCard}>
                <span className={styles.pairLabel}>② AとBの間に</span>
                <div className={styles.pairEn}>between A and B</div>
                <p className={styles.pairNote}>
                  例：<code>between the bank and the post office</code>
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Section 3: Blackboard Layout */}
      <div id="blackboard" className="section-head">
        <h2>
          <Presentation size={22} color="#0f766e" />
          3. そのまま写せる板書ガイド（3分割黒板レイアウト）
        </h2>
        <span className="section-sub">
          穴埋めプリントの空欄とチョークの色を対応させています
        </span>
      </div>

      <section className={styles.boardWrap} aria-label="黒板レイアウト図">
        <div className={styles.boardInner}>
          <div className={styles.chalkLegend}>
            <span className={styles.chalkLegendTitle}>
              黒板レイアウト（3分割）｜プリントの穴埋めを色チョークで強調
            </span>
            <div className={styles.chalkChips}>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#ffffff" }} />
                白：基本
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#fde047" }} />
                黄：キーワード・動詞
              </span>
              <span className={styles.chalkChip}>
                <span className={styles.chalkDot} style={{ background: "#7dd3fc" }} />
                青：that・セット表現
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
              <span className={styles.boardColHead}>【左】接続詞 that の基本</span>
              <div className={styles.boardTitle}>
                22. 接続詞 <span className={styles.chalkBlue}>that</span> とその仲間
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxBlue}`}>
                <strong>［前の文（主語＋動詞）］</strong>
                <br />
                　＋ <span className={styles.chalkBlue}>that</span>（＝〜ということ）
                <br />
                　＋ <strong>［後ろの文（主語＋動詞〜）］</strong>
              </div>

              <div>
                <strong>▼ よく使う動詞（6つ）</strong>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  <span className={styles.chalkYellow}>know</span>（知っている） /{" "}
                  <span className={styles.chalkYellow}>think</span>（思う）
                  <br />
                  <span className={styles.chalkYellow}>hope</span>（望む） /{" "}
                  <span className={styles.chalkYellow}>say</span>（言う）
                  <br />
                  <span className={styles.chalkYellow}>learn</span>（知る・聞く） /{" "}
                  <span className={styles.chalkYellow}>feel</span>（感じる）
                </div>
              </div>

              <div className={`${styles.boardBox} ${styles.boardBoxRed}`}>
                ・<span className={styles.chalkBlue}>that</span> は{" "}
                <span className={styles.chalkYellow}>省略</span> OK！
                <br />
                ・疑問・否定は <span className={styles.chalkRed}>前</span> の文だけ変える
                <br />
                <span className={styles.chalkRed}>★「〜ではないと思う」</span>
                <div className={styles.boardMono} style={{ marginTop: "4px" }}>
                  I <span className={styles.chalkRed}>don&apos;t think</span> (that)
                  <br />
                  　she can speak Japanese.
                </div>
              </div>
            </div>

            {/* Center Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【中】時制の一致＆形容詞＋that</span>

              <div>
                <strong>② 時制の一致</strong>
                <br />
                前の動詞が <span className={styles.chalkRed}>過去形</span> → 後ろも{" "}
                <span className={styles.chalkRed}>過去形</span>！
                <div className={styles.boardMono} style={{ marginTop: "6px" }}>
                  I know that she is busy.
                  <br />
                  → I <span className={styles.chalkRed}>knew</span> that she{" "}
                  <span className={styles.chalkRed}>was</span> busy.
                </div>
              </div>

              <div className={styles.boardDivider}>
                <strong>③ be動詞＋形容詞＋(that)〜</strong>
                <div className={styles.boardBox} style={{ marginTop: "6px" }}>
                  <div className={styles.boardMono}>
                    be <span className={styles.chalkYellow}>glad</span>（うれしい）
                    <br />
                    be <span className={styles.chalkYellow}>sorry</span>（残念・すみません）
                    <br />
                    be <span className={styles.chalkYellow}>sure</span>（確信・きっと）
                    <br />
                    be <span className={styles.chalkYellow}>afraid</span>（心配だ）
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className={styles.boardCol}>
              <span className={styles.boardColHead}>【右】tell＋人 ＆ セット表現</span>

              <div>
                <strong>「（人）に〜と言う」</strong>
                <div className={`${styles.boardBox} ${styles.boardBoxRed}`} style={{ marginTop: "5px" }}>
                  <span className={styles.chalkYellow}>tell</span> ＋ 人（me/him/her）＋ (that)〜
                  <br />
                  <span className={styles.chalkRed}>※過去形 told ／ sayは×！</span>
                </div>
              </div>

              <div className={styles.boardDivider}>
                <strong>④ セットで覚える2つ</strong>
                <div style={{ marginTop: "6px" }}>
                  ① <span className={styles.chalkBlue}>both</span> A{" "}
                  <span className={styles.chalkBlue}>and</span> B（両方）
                  <br />
                  　<span className={styles.chalkRed}>※主語なら複数 → are!</span>
                </div>
                <div style={{ marginTop: "8px" }}>
                  ② <span className={styles.chalkBlue}>between</span> A{" "}
                  <span className={styles.chalkBlue}>and</span> B（AとBの間）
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
          4. つまずき先回りポイント（p.126〜131対応）
        </h2>
        <span className="section-sub">
          演習に入る前にひと言伝えておくとミスが大きく減ります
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

      {/* Section 5: Original Source PDF & Google Drive */}
      <div id="source-pdf" className="section-head">
        <h2>
          <FileText size={22} color="#1d4ed8" />
          5. 元になった演習資料（p.126〜131 原本PDF・Google Drive）
        </h2>
        <span className="section-sub">
          授業で扱う演習プリント原本（全6ページ）を確認・ダウンロードできます
        </span>
      </div>

      <section className={styles.pdfCard}>
        <div className={styles.pdfHeader}>
          <div className={styles.pdfMeta}>
            <span className="badge badge-blue">原本PDF（全6ページ / p.126〜131）</span>
            <h3>22 接続詞（that節）（1208英語.pdf）</h3>
            <p>
              p.126〜128 基礎演習（大問1〜9） ／ p.129〜131 問題形式別演習（大問1〜9）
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
              download="中2英語_22_接続詞that節_演習原本.pdf"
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
            title="中2英語 22 接続詞（that節） 原本PDF"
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
