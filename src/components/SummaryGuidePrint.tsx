import styles from "./SummaryGuidePrint.module.css";

const VOCAB_EXPRESSIONS = [
  { en: "share A with B", ja: "AをBと分け合う" },
  { en: "follow the rules", ja: "ルールを守る" },
  { en: "make a difference", ja: "違いを生む" },
  { en: "turn off the lights", ja: "電気を消す" },
  { en: "decide to + 原形", ja: "〜すると決める" },
  { en: "invite 人 to 〜", ja: "人を〜に招待する" },
  { en: "a chance to + 原形", ja: "〜する機会" },
  { en: "However,", ja: "しかしながら（逆接）" },
  { en: "Luckily,", ja: "幸運なことに" },
  { en: "Suddenly,", ja: "突然" },
];

export function SummaryGuidePrintPages() {
  return (
    <>
      {/* ==================== PAGE 1 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div>
              <div className={styles.hEyebrow}>
                <span className={styles.pill}>中3英語</span>
                県立高校入試 大問2対策｜文法分野別まとめ（全4枚）
              </div>
              <div className={styles.hTitle}>1枚目：分詞・現在完了・受動態</div>
            </div>
            <div className={styles.hPage}>1 / 4</div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>① 分詞の後置修飾</span>
              <span className={styles.blockSub}>名詞を後ろから説明する</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                名詞 ＋ <span className={styles.hl}>〜ing</span>（〜している）　／　名詞 ＋{" "}
                <span className={styles.hl}>過去分詞</span>（〜された）
              </div>
              <ul className={styles.points}>
                <li>
                  <strong>現在分詞（-ing）</strong>：名詞が自分で動作をしているとき（能動）
                </li>
                <li>
                  <strong>過去分詞</strong>：名詞が動作をされる側（受動）。後ろに{" "}
                  <strong>by 〜</strong> があれば即確定！
                </li>
                <li>
                  文全体の動詞は後ろに別にあるので、空欄には過去形ではなく分詞を入れる。
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    The students <span className={styles.hl}>singing</span> on the
                    stage look excited.
                  </span>
                  <span className={styles.ja}>ステージで歌っている生徒たち</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    It is a traditional bag <span className={styles.hl}>made</span>{" "}
                    by her friend.
                  </span>
                  <span className={styles.ja}>彼女の友人によって作られたバッグ</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockHead}>
              <span>② 現在完了 ・ 現在完了進行形</span>
              <span className={styles.blockSub}>完了・経験・継続</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                have / has ＋ <span className={styles.hl}>過去分詞</span>　／　have /
                has been ＋ <span className={styles.hl}>〜ing</span>（ずっと〜し続けている）
              </div>
              <ul className={styles.points}>
                <li>
                  <strong>完了</strong>：just（ちょうど）／ already（すでに）／ yet（否定文末：まだ）
                </li>
                <li>
                  <strong>経験</strong>：ever（今までに）／ 〜 times（〜回）
                </li>
                <li>
                  <strong>継続</strong>：for ＋ 期間（5年間）／ since ＋ 起点（2018年から）
                </li>
                <li>
                  <strong>has gone to 〜</strong>：「行ってしまって今ここにいない」（× has been to：行ったことがある）
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    I&apos;ve just <span className={styles.hl}>finished</span> my
                    homework.
                  </span>
                  <span className={styles.ja}>ちょうど宿題を終えたところだ</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    It has been <span className={styles.hl}>raining</span> since this
                    morning.
                  </span>
                  <span className={styles.ja}>今朝からずっと雨が降り続いている</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>③ 受動態（＋ 過去進行形）</span>
              <span className={styles.blockSub}>〜される・〜された</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                <span className={styles.hl}>be動詞 ＋ 過去分詞</span>　／　助動詞 ＋{" "}
                <span className={styles.hl}>be ＋ 過去分詞</span>
              </div>
              <ul className={styles.points}>
                <li>
                  主語が「モノ・建物・イベント」のときは受動態を疑う（現在：is / are・過去：was / were）。
                </li>
                <li>
                  過去の「そのとき〜していた」（at 8 last night / then）は{" "}
                  <strong>過去進行形（was / were -ing）</strong>。
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    It <span className={styles.hl}>was built</span> more than fifty
                    years ago.
                  </span>
                  <span className={styles.ja}>それは50年以上前に建てられた</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Books cannot <span className={styles.hl}>be borrowed</span>{" "}
                    without your card.
                  </span>
                  <span className={styles.ja}>カードなしでは本は借りられない</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockBody} style={{ padding: "8px 11px", gap: "6px" }}>
              <div style={{ fontSize: "8.6pt", fontWeight: 800, color: "#334155" }}>
                ★ よく出る不規則動詞（原形 − 過去形 − 過去分詞）
              </div>
              <div className={styles.chipGrid4}>
                <div className={styles.chip}>make - made - <strong>made</strong></div>
                <div className={styles.chip}>speak - spoke - <strong>spoken</strong></div>
                <div className={styles.chip}>write - wrote - <strong>written</strong></div>
                <div className={styles.chip}>draw - drew - <strong>drawn</strong></div>
                <div className={styles.chip}>build - built - <strong>built</strong></div>
                <div className={styles.chip}>hold - held - <strong>held</strong></div>
                <div className={styles.chip}>take - took - <strong>taken</strong></div>
                <div className={styles.chip}>go - went - <strong>gone</strong></div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 文法まとめシート（全4枚）</span>
          <span>1 / 4</span>
        </div>
      </section>

      {/* ==================== PAGE 2 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div>
              <div className={styles.hEyebrow}>
                <span className={styles.pill}>中3英語</span>
                県立高校入試 大問2対策｜文法分野別まとめ（全4枚）
              </div>
              <div className={styles.hTitle}>2枚目：不定詞・動名詞・疑問詞＋to</div>
            </div>
            <div className={styles.hPage}>2 / 4</div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>④ 不定詞（to ＋ 動詞の原形）</span>
              <span className={styles.blockSub}>最重要4パターン</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                want / ask / tell ＋ 人 ＋ <span className={styles.hl}>to 原形</span>
                　／　It is 形容詞 for 人 <span className={styles.hl}>to 原形</span>
              </div>
              <ul className={styles.points}>
                <li>
                  <strong>want / ask / tell ＋ 人 ＋ to V</strong>：人に〜してほしい／〜するよう頼む／〜するよう言う
                </li>
                <li>
                  <strong>It is ＋ 形容詞 ＋ for 人 ＋ to V</strong>：人にとって〜することは…だ
                </li>
                <li>
                  <strong>too ＋ 形容詞 ＋ to V</strong>：〜すぎて…できない
                </li>
                <li>
                  <strong>something ＋ 形容詞 ＋ to V</strong>（〜するための何か）／{" "}
                  <strong>〜するために</strong>（目的）
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Our teacher asked us <span className={styles.hl}>to bring</span> an
                    apron.
                  </span>
                  <span className={styles.ja}>エプロンを持ってくるよう頼んだ</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    It is easy for young children{" "}
                    <span className={styles.hl}>to understand</span> them.
                  </span>
                  <span className={styles.ja}>子どもにとって理解するのは簡単だ</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    I am too tired <span className={styles.hl}>to walk</span> any
                    further.
                  </span>
                  <span className={styles.ja}>疲れすぎてこれ以上歩けない</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Would you like something cold{" "}
                    <span className={styles.hl}>to drink</span>?
                  </span>
                  <span className={styles.ja}>何か冷たい飲み物はいかが？</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockHead}>
              <span>⑤ 動名詞（動詞の -ing 形）</span>
              <span className={styles.blockSub}>〜すること</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                前置詞（for / at / in / to）＋ <span className={styles.hl}>〜ing</span>
                　／　enjoy・finish・stop ＋ <span className={styles.hl}>〜ing</span>
              </div>
              <ul className={styles.points}>
                <li>
                  <strong>前置詞の直後</strong>に動詞を置くときは、必ず{" "}
                  <strong>-ing形</strong> にする。
                </li>
                <li>
                  <strong>enjoy / finish / stop</strong> の後ろは to V ではなく必ず{" "}
                  <strong>-ing形</strong> をとる。
                </li>
              </ul>
              <div className={styles.warn}>
                ワナ注意：look forward to 〜ing（〜を楽しみにする）の to は前置詞なので必ず -ing！
              </div>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Thank you for <span className={styles.hl}>helping</span> me with my
                    homework.
                  </span>
                  <span className={styles.ja}>宿題を手伝ってくれてありがとう</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Everyone is looking forward to{" "}
                    <span className={styles.hl}>visiting</span> Nara.
                  </span>
                  <span className={styles.ja}>奈良を訪れるのを楽しみにしている</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    I haven&apos;t finished <span className={styles.hl}>reading</span>{" "}
                    this novel yet.
                  </span>
                  <span className={styles.ja}>この小説をまだ読み終えていない</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>⑥ 疑問詞 ＋ to 動詞の原形</span>
              <span className={styles.blockSub}>〜すべきか・〜のしかた</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                <span className={styles.hl}>where</span> to go（どこへ行くか） ／{" "}
                <span className={styles.hl}>how</span> to V（〜のしかた） ／{" "}
                <span className={styles.hl}>what</span> to V（何を〜すべきか）
              </div>
              <ul className={styles.points}>
                <li>
                  <strong>what</strong> と <strong>how</strong> の見分け：動詞の後ろに目的語（it 等）が
                  <strong>既にあれば how</strong>、<strong>なければ what</strong>！
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    I didn&apos;t know <span className={styles.hl}>where</span> to go
                    first.
                  </span>
                  <span className={styles.ja}>最初にどこへ行けばよいかわからなかった</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Could you show me <span className={styles.hl}>how</span> to use it?
                  </span>
                  <span className={styles.ja}>それの使い方を教えてくれませんか？</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    I have no idea <span className={styles.hl}>what</span> to choose.
                  </span>
                  <span className={styles.ja}>何を選べばよいかわからない</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 文法まとめシート（全4枚）</span>
          <span>2 / 4</span>
        </div>
      </section>

      {/* ==================== PAGE 3 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div>
              <div className={styles.hEyebrow}>
                <span className={styles.pill}>中3英語</span>
                県立高校入試 大問2対策｜文法分野別まとめ（全4枚）
              </div>
              <div className={styles.hTitle}>3枚目：関係代名詞・仮定法過去・間接疑問文</div>
            </div>
            <div className={styles.hPage}>3 / 4</div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>⑦ 関係代名詞（who / which / that）</span>
              <span className={styles.blockSub}>後ろの文で名詞を説明</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                人 ＋ <span className={styles.hl}>who</span>（that）　／　モノ・動物 ＋{" "}
                <span className={styles.hl}>which</span>（that）
              </div>
              <ul className={styles.points}>
                <li>
                  直前の名詞（先行詞）が <strong>人 → who</strong>、
                  <strong>モノ → which / that</strong> を選ぶ。
                </li>
                <li>
                  <strong>主格</strong>（後ろがすぐ動詞）のとき、動詞は
                  <strong>先行詞の単数・複数</strong>に合わせる！
                </li>
                <li>
                  <strong>目的格</strong>（後ろが主語＋動詞）のときも、モノなら{" "}
                  <strong>which / that</strong>（where / whose に注意）。
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    He is a kind boy who always{" "}
                    <span className={styles.hl}>sends</span> me letters.
                  </span>
                  <span className={styles.ja}>先行詞が単数 → sends</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    They are kind people who <span className={styles.hl}>help</span>{" "}
                    others.
                  </span>
                  <span className={styles.ja}>先行詞が複数 → help</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    It was the book <span className={styles.hl}>which</span> my teacher
                    recommended.
                  </span>
                  <span className={styles.ja}>先生がすすめてくれた本</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockHead}>
              <span>⑧ 仮定法過去</span>
              <span className={styles.blockSub}>現実と反対の「もし今〜なら…なのに」</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                If S ＋ <span className={styles.hl}>過去形</span>（beは{" "}
                <span className={styles.hl}>were</span>）, S ＋{" "}
                <span className={styles.hl}>would / could</span> ＋ 原形
                <div className={styles.formulaSub}>
                  I wish S ＋ 過去形（または could ＋ 原形）＝「今〜ならいいのに」
                </div>
              </div>
              <ul className={styles.points}>
                <li>今の話なのに<strong>動詞を過去形</strong>にするのが仮定法過去のルール。</li>
                <li>
                  前の文が現在形（lives in Canada now / can&apos;t speak French 等）なら仮定法過去のサイン！
                </li>
              </ul>
              <div className={styles.warn}>
                ワナ注意：if の中に will / would は絶対に入れない！（× If she would live → ○ If she lived）
              </div>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    If she <span className={styles.hl}>lived</span> closer, I could see
                    her every weekend.
                  </span>
                  <span className={styles.ja}>もっと近くに住んでいたら会えるのに</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    If I <span className={styles.hl}>were</span> a bird, I would fly
                    there.
                  </span>
                  <span className={styles.ja}>もし鳥だったら飛んでいくのに</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    I wish I <span className={styles.hl}>had</span> more free time.
                  </span>
                  <span className={styles.ja}>もっと自由な時間があればいいのに</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>⑨ 間接疑問文 ＆ 条件の if</span>
              <span className={styles.blockSub}>語順と時制の重要ルール</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.twoCol}>
                <div className={styles.subCard}>
                  <div className={styles.subCardTitle}>間接疑問文の語順</div>
                  <div style={{ fontWeight: 800, fontSize: "9.1pt" }}>
                    Do you know ＋ <span className={styles.hl}>疑問詞 ＋ 主語 ＋ 動詞</span>
                  </div>
                  <div style={{ fontSize: "8.3pt", color: "#334155" }}>
                    疑問文の語順にせず、<strong>普通の語順</strong>に戻す。
                  </div>
                  <div className={styles.en} style={{ fontSize: "8.8pt" }}>
                    <span className={styles.ng}>×</span> Do you know why is she excited?
                    <br />
                    <span className={styles.hl}>○</span> Do you know{" "}
                    <span className={styles.hl}>why she is</span> excited?
                  </div>
                  <div className={styles.en} style={{ fontSize: "8.8pt" }}>
                    <span className={styles.hl}>○</span> Could you tell me when{" "}
                    <span className={styles.hl}>the concert starts</span>?
                  </div>
                </div>
                <div className={styles.subCard}>
                  <div className={styles.subCardTitle}>条件の if（未来でも現在形）</div>
                  <div style={{ fontWeight: 800, fontSize: "9.1pt" }}>
                    If S ＋ <span className={styles.hl}>現在形</span>, S ＋{" "}
                    <span className={styles.hl}>will</span> ＋ 原形
                  </div>
                  <div style={{ fontSize: "8.3pt", color: "#334155" }}>
                    「もし明日〜なら」の if の中は will を入れず<strong>現在形</strong>。
                  </div>
                  <div className={styles.en} style={{ fontSize: "8.8pt" }}>
                    <span className={styles.ng}>×</span> If it will be sunny, we will go.
                    <br />
                    <span className={styles.hl}>○</span> If it{" "}
                    <span className={styles.hl}>is</span> sunny, we will go.
                  </div>
                  <div style={{ fontSize: "7.9pt", color: "#475569" }}>
                    ※後ろが <strong>will</strong> → 現在形 ／{" "}
                    <strong>would・could</strong> → 過去形
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 文法まとめシート（全4枚）</span>
          <span>3 / 4</span>
        </div>
      </section>

      {/* ==================== PAGE 4 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div>
              <div className={styles.hEyebrow}>
                <span className={styles.pill}>中3英語</span>
                県立高校入試 大問2対策｜文法分野別まとめ（全4枚）
              </div>
              <div className={styles.hTitle}>4枚目：比較・SVOC・重要熟語・文脈語彙</div>
            </div>
            <div className={styles.hPage}>4 / 4</div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>⑩ 比較（原級・比較級・最上級）</span>
              <span className={styles.blockSub}>4つの定番パターン</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.formula}>
                as <span className={styles.hl}>原級</span> as　／　
                <span className={styles.hl}>比較級</span> than　／　the{" "}
                <span className={styles.hl}>最上級</span> in・of　／　one of the 最上級 ＋{" "}
                <span className={styles.hl}>複数名詞</span>
              </div>
              <ul className={styles.points}>
                <li>
                  <strong>as 〜 as</strong> の中は必ず原級（モノ主語なら excited ではなく exciting）。
                </li>
                <li>
                  <strong>much ＋ 比較級</strong>＝「ずっと〜」（easy → easier、more easy は×）。
                </li>
                <li>
                  <strong>one of the 最上級 ＋ 複数名詞</strong>：「最も〜な…の1つ」→ 必ず複数形（cities）！
                </li>
              </ul>
              <div className={styles.examples}>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    It is much <span className={styles.hl}>easier</span> than the one we
                    solved yesterday.
                  </span>
                  <span className={styles.ja}>昨日解いたものよりずっと簡単</span>
                </div>
                <div className={styles.ex}>
                  <span className={styles.en}>
                    Kyoto is one of the most popular{" "}
                    <span className={styles.hl}>cities</span> in Japan.
                  </span>
                  <span className={styles.ja}>日本で最も人気のある都市の1つ</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={styles.blockHead}>
              <span>⑪ SVOC（make O C）＆ How 疑問詞</span>
              <span className={styles.blockSub}>語法と疑問詞</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.twoCol}>
                <div className={styles.subCard}>
                  <div className={styles.subCardTitle}>make ＋ 人 ＋ 形容詞</div>
                  <div className={styles.en} style={{ fontSize: "9pt" }}>
                    It always makes me <span className={styles.hl}>happy</span>.
                  </div>
                  <div style={{ fontSize: "8.1pt", color: "#991b1b", fontWeight: 700 }}>
                    ※副詞（happily）や名詞（happiness）は×
                  </div>
                </div>
                <div className={styles.subCard}>
                  <div className={styles.subCardTitle}>How 〜 は返答から選ぶ</div>
                  <div style={{ fontSize: "8.4pt" }}>
                    ・時間・期間（10 minutes）→ <strong>How long</strong>
                    <br />・回数（twice a week）→ <strong>How often</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadTeal}`}>
              <span>⑫ 頻出の重要熟語・前置詞 6選</span>
              <span className={styles.blockSub}>そのまま暗記</span>
            </div>
            <div className={styles.blockBody}>
              <div className={styles.idiomGrid}>
                <div className={styles.idiom}>
                  <span className={styles.idiomEn}>look forward to -ing</span>
                  <span className={styles.idiomJa}>〜を楽しみにする</span>
                </div>
                <div className={styles.idiom}>
                  <span className={styles.idiomEn}>be interested in 〜</span>
                  <span className={styles.idiomJa}>〜に興味がある</span>
                </div>
                <div className={styles.idiom}>
                  <span className={styles.idiomEn}>be famous for 〜</span>
                  <span className={styles.idiomJa}>〜で有名である</span>
                </div>
                <div className={styles.idiom}>
                  <span className={styles.idiomEn}>be good at -ing</span>
                  <span className={styles.idiomJa}>〜が得意である</span>
                </div>
                <div className={styles.idiom}>
                  <span className={styles.idiomEn}>take care of 〜</span>
                  <span className={styles.idiomJa}>〜の世話をする</span>
                </div>
                <div className={styles.idiom}>
                  <span className={styles.idiomEn}>be proud of 〜</span>
                  <span className={styles.idiomJa}>〜を誇りに思う</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.block}>
            <div className={`${styles.blockHead} ${styles.blockHeadAmber}`}>
              <span>⑬ 文脈語彙問題の解き方 ＆ よく出る表現10選</span>
              <span className={styles.blockSub}>選択肢がバラバラの4語のとき</span>
            </div>
            <div className={styles.blockBody}>
              <div style={{ fontSize: "8.8pt", fontWeight: 700, color: "#78350f" }}>
                鉄則：空欄のある1文だけで選ばず、
                <strong>「もう1つの文」のヒント（理由・逆接・言い換え）</strong>
                を必ず読む！
              </div>
              <div className={styles.vocabGrid}>
                {VOCAB_EXPRESSIONS.map((item) => (
                  <div key={item.en} className={styles.vocabRow}>
                    <span className={styles.vocabEn}>{item.en}</span>
                    <span className={styles.vocabJa}>{item.ja}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 文法まとめシート（全4枚）</span>
          <span>4 / 4</span>
        </div>
      </section>
    </>
  );
}
