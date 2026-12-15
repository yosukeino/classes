import styles from "./SummaryGuidePrint.module.css";

const VERBS = [
  { w: "borrow", desc: "借りる（傘を忘れたので借りる）", ref: "Q13" },
  { w: "share", desc: "分け合う（share A with B）", ref: "Q27" },
  { w: "follow", desc: "守る・従う（follow the rules）", ref: "Q37" },
  { w: "collect", desc: "集める・回収する（ゴミを集める）", ref: "Q43" },
  { w: "decide", desc: "決める（decide to + 原形）", ref: "Q53" },
  { w: "turn (off)", desc: "消す（turn off the lights）", ref: "Q63" },
  { w: "improve", desc: "上達する・改善する（発音が上達）", ref: "Q77" },
  { w: "send", desc: "送る（send A to B）", ref: "Q82" },
  { w: "invite", desc: "招待する（invite 人 to 〜）", ref: "Q92" },
  { w: "guess", desc: "推測する（前後の文から意味を推測）", ref: "Q99" },
];

const ADJECTIVES = [
  { w: "surprised", desc: "驚いた（なくした時計が見つかり）", ref: "Q6" },
  { w: "hot", desc: "熱い（やけどに注意）", ref: "Q20" },
  { w: "confident", desc: "自信がある（1か月練習した結果）", ref: "Q30" },
  { w: "necessary", desc: "必要な（持参不要＝not necessary）", ref: "Q40" },
  { w: "crowded", desc: "混雑した（座れず40分立った）", ref: "Q57" },
  { w: "useful", desc: "役に立つ（大雨の帰り道に傘が）", ref: "Q67" },
  { w: "safe", desc: "安全な（子どもが触っても安全）", ref: "Q80" },
  { w: "soft", desc: "（声が）小さい・弱い（後ろに届かず）", ref: "Q87" },
  { w: "proud", desc: "誇りに思う（be proud of 〜）", ref: "Q96" },
];

const NOUNS = [
  { w: "energy", desc: "エネルギー・元気（朝食がくれる）", ref: "Q16" },
  { w: "difference", desc: "違い（make a big difference）", ref: "Q33" },
  { w: "safety", desc: "安全（横断時の確認が大切）", ref: "Q47" },
  { w: "instructions", desc: "説明書・手順（手順を飛ばすな）", ref: "Q60" },
  { w: "reason", desc: "理由（欠席した理由を説明）", ref: "Q73" },
  { w: "chance", desc: "機会（a great chance to V）", ref: "Q84" },
  { w: "experience", desc: "経験（忘れない貴重な経験）", ref: "Q94" },
];

const ADVERBS = [
  { w: "Luckily", desc: "幸運なことに（ギリギリ電車に乗れた）", ref: "Q23" },
  { w: "However", desc: "しかしながら（前と反対の内容へ）", ref: "Q50" },
  { w: "Suddenly", desc: "突然（快晴から一転して雪に）", ref: "Q70" },
  { w: "Finally", desc: "ついに・ようやく（3時間登って頂上）", ref: "Q90" },
];

export function SummaryGuidePrintPages() {
  return (
    <>
      {/* ==================== PAGE 1 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div className={styles.hLeft}>
              <div className={styles.hEyebrow}>
                <span className={styles.badgeDark}>中3英語</span>
                <span className={styles.badgeTeal}>完成版チートシート</span>
                <span>県立高校入試 大問2（空所補充100問）完全対応</span>
              </div>
              <div className={styles.hTitle}>
                ① 作戦マップ ＆「動詞の形4択」5大スイッチ
              </div>
            </div>
            <div className={styles.hPage}>1 / 4</div>
          </div>

          <div className={styles.promiseBar}>
            <strong>【最速マスターのルール】</strong>
            第1回〜第3回は、この4枚を机に広げて<strong>「見ながら満点」</strong>
            を目指そう！ → 第4回からは見ずに解いて、間違えたスイッチだけ印をつければ最短で仕上がります。
          </div>

          <div className={styles.sec}>
            <div className={styles.secHead}>
              <span>STEP 0｜問題を見たら、いきなり訳さず「まず選択肢」を見る！</span>
              <span className={styles.secHeadTag}>最初の1秒で勝負が決まる</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.twoCol}>
                <div className={styles.flowGrammar}>
                  <div className={styles.flowTitleGrammar}>
                    A. 同じ語の変化形・文法語が並ぶ →【文法バトル（7割）】
                  </div>
                  <div className={styles.enBox}>
                    ア sing　イ sang　ウ singing　エ to sing
                  </div>
                  <div style={{ fontSize: "7.8pt" }}>
                    全文を訳す前に、<strong>空欄の前後2〜3語の「スイッチ」</strong>
                    を探す！<br />→ <strong>1〜3枚目</strong>のルール表で3秒で仕留める。
                  </div>
                </div>
                <div className={styles.flowVocab}>
                  <div className={styles.flowTitleVocab}>
                    B. 意味がバラバラの4語が並ぶ →【文脈バトル（3割）】
                  </div>
                  <div className={styles.enBox}>
                    ア busy　イ careful　ウ surprised　エ sleepy
                  </div>
                  <div style={{ fontSize: "7.8pt" }}>
                    空欄の文だけで悩まない！<strong>「もう1つの文」</strong>
                    に必ず答えのヒントがある。<br />→ <strong>4枚目</strong>
                    の4大ヒント構造＆語彙リストで仕留める。
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadTeal}`}>
              <span>STEP 1｜最頻出「動詞の形4択」を一瞬で見抜く5大スイッチ</span>
              <span className={styles.secHeadTag}>100問中 約35問をカバー</span>
            </div>
            <div className={styles.secBody}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={{ width: "23%" }}>空欄の直前・直後</th>
                    <th style={{ width: "23%" }}>選ぶ形 ＆ 意味</th>
                    <th style={{ width: "54%" }}>入試での見抜き方・実例（100問対応）</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className={styles.swNum}>スイッチ①</span>
                      <br />
                      <strong>名詞の直後</strong>に空欄
                      <br />
                      <span style={{ fontSize: "7.2pt", color: "#475569" }}>
                        ※文の後ろに別の動詞あり
                      </span>
                    </td>
                    <td>
                      <strong>分詞の後置修飾</strong>
                      <br />・<span className={styles.hl}>-ing</span>（〜している）
                      <br />・<span className={styles.hl}>過去分詞</span>（〜された）
                    </td>
                    <td>
                      ・名詞が<strong>自分でしている</strong> → 現在分詞{" "}
                      <span className={styles.hl}>-ing</span>
                      <br />
                      <span className={styles.en}>
                        The students <span className={styles.hl}>singing</span> on the
                        stage look very excited.
                      </span>{" "}
                      <span className={styles.qref}>[Q1,21,41,61,81]</span>
                      <br />
                      ・名詞が<strong>〜される側</strong>（後ろに <strong>by 〜</strong>{" "}
                      が大ヒント！）→ <span className={styles.hl}>過去分詞</span>
                      <br />
                      <span className={styles.en}>
                        It is a traditional bag <span className={styles.hl}>made</span>{" "}
                        by her friend.
                      </span>{" "}
                      <span className={styles.qref}>[Q2,14,31,51,71,91]</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className={styles.swNum}>スイッチ②</span>
                      <br />
                      <strong>have / has</strong> の後ろ
                      <br />
                      <span style={{ fontSize: "7.2pt", color: "#475569" }}>
                        （I&apos;ve / haven&apos;t も同じ）
                      </span>
                    </td>
                    <td>
                      <strong>現在完了・完了進行形</strong>
                      <br />・have + <span className={styles.hl}>過去分詞</span>
                      <br />・have been + <span className={styles.hl}>-ing</span>
                    </td>
                    <td>
                      ・完了：<strong>just / already / yet</strong>（否定文末）{" "}
                      <span className={styles.en}>
                        I&apos;ve just <span className={styles.hl}>finished</span> 〜
                      </span>{" "}
                      <span className={styles.qref}>[Q3,65]</span>
                      <br />
                      ・経験：<strong>ever / 〜 times</strong>　継続：
                      <strong>for</strong>（期間）/ <strong>since</strong>（起点）{" "}
                      <span className={styles.qref}>[Q24,32,54,83]</span>
                      <br />
                      ・<span className={styles.en}>
                        has <span className={styles.hl}>gone</span> to 〜
                      </span>
                      （行ってしまって今いない）{" "}
                      <span className={styles.qref}>[Q46]</span>
                      <br />
                      ・ずっと〜し続けている：
                      <span className={styles.en}>
                        has been <span className={styles.hl}>raining</span> since 〜
                      </span>{" "}
                      <span className={styles.qref}>[Q11,93]</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className={styles.swNum}>スイッチ③</span>
                      <br />
                      <strong>モノ主語</strong> / <strong>助動詞 be</strong>
                      <br />
                      <span style={{ fontSize: "7.2pt", color: "#475569" }}>
                        ／過去の一点（then等）
                      </span>
                    </td>
                    <td>
                      <strong>受動態 / 過去進行形</strong>
                      <br />・<span className={styles.hl}>be動詞 + 過去分詞</span>
                      <br />・<span className={styles.hl}>was/were + -ing</span>
                    </td>
                    <td>
                      ・モノが主語なら受動態を疑う！{" "}
                      <span className={styles.en}>
                        It <span className={styles.hl}>was built</span> 50 years ago.
                      </span>{" "}
                      <span className={styles.qref}>[Q9,44,66,86]</span>
                      <br />
                      ・助動詞＋受動態：
                      <span className={styles.en}>
                        Books cannot <span className={styles.hl}>be borrowed</span>{" "}
                        without 〜
                      </span>{" "}
                      <span className={styles.qref}>[Q26]</span>
                      <br />
                      ・過去の「そのとき〜していた」：
                      <span className={styles.en}>
                        I <span className={styles.hl}>was taking</span> a bath then.
                      </span>{" "}
                      <span className={styles.qref}>[Q72]</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className={styles.swNum}>スイッチ④</span>
                      <br />
                      <strong>want / ask / tell + 人</strong>
                      <br />
                      <strong>It is 〜 for 人</strong>
                      <br />
                      <strong>too 〜 / something 〜</strong>
                    </td>
                    <td>
                      <strong>to不定詞</strong>
                      <br />
                      <span className={styles.hl}>to + 動詞の原形</span>
                    </td>
                    <td>
                      ・人に〜するよう頼む/してほしい/言う：
                      <span className={styles.en}>
                        asked us <span className={styles.hl}>to bring</span>
                      </span>{" "}
                      <span className={styles.qref}>[Q5,12,34,95]</span>
                      <br />
                      ・人にとって〜することは…：
                      <span className={styles.en}>
                        It is easy for children{" "}
                        <span className={styles.hl}>to understand</span>.
                      </span>{" "}
                      <span className={styles.qref}>[Q25]</span>
                      <br />
                      ・〜すぎて…できない：
                      <span className={styles.en}>
                        too tired <span className={styles.hl}>to walk</span>
                      </span>{" "}
                      <span className={styles.qref}>[Q49]</span>
                      <br />
                      ・形容詞/副詞的用法：
                      <span className={styles.en}>
                        something cold <span className={styles.hl}>to drink</span>
                      </span>{" "}
                      /{" "}
                      <span className={styles.en}>
                        got up early <span className={styles.hl}>to see</span>
                      </span>{" "}
                      <span className={styles.qref}>[Q64,75]</span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className={styles.swNum}>スイッチ⑤</span>
                      <br />
                      <strong>前置詞</strong>（for/at/in/to）
                      <br />
                      <strong>enjoy / finish / stop</strong>
                    </td>
                    <td>
                      <strong>動名詞</strong>
                      <br />
                      <span className={styles.hl}>動詞の -ing 形</span>
                    </td>
                    <td>
                      ・前置詞の後ろは100%動名詞！{" "}
                      <span className={styles.en}>
                        Thank you for <span className={styles.hl}>helping</span>
                      </span>{" "}
                      /{" "}
                      <span className={styles.en}>
                        good at <span className={styles.hl}>designing</span>
                      </span>{" "}
                      <span className={styles.qref}>[Q8,88]</span>
                      <br />
                      ・<span className={styles.hlWarn}>超頻出ワナ</span>：
                      <span className={styles.en}>
                        look forward to <span className={styles.hl}>visiting</span>
                      </span>
                      （この to は前置詞！）{" "}
                      <span className={styles.qref}>[Q28]</span>
                      <br />
                      ・動詞の後ろが必ず -ing：
                      <span className={styles.en}>
                        finish <span className={styles.hl}>reading</span>
                      </span>{" "}
                      /{" "}
                      <span className={styles.en}>
                        enjoy <span className={styles.hl}>growing</span>
                      </span>{" "}
                      /{" "}
                      <span className={styles.en}>
                        stop <span className={styles.hl}>raining</span>
                      </span>{" "}
                      <span className={styles.qref}>[Q19,55,78]</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.miniCard}>
            <div className={styles.miniCardTitle}>
              ★ これだけは落とせない！100問に出る不規則動詞（原形 − 過去形 − 過去分詞）
            </div>
            <div className={styles.irregBar}>
              <div className={styles.irregChip}>make - made - <strong>made</strong></div>
              <div className={styles.irregChip}>speak - spoke - <strong>spoken</strong></div>
              <div className={styles.irregChip}>write - wrote - <strong>written</strong></div>
              <div className={styles.irregChip}>draw - drew - <strong>drawn</strong></div>
              <div className={styles.irregChip}>build - built - <strong>built</strong></div>
              <div className={styles.irregChip}>hold - held - <strong>held</strong></div>
              <div className={styles.irregChip}>take - took - <strong>taken</strong></div>
              <div className={styles.irregChip}>go - went - <strong>gone</strong></div>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 攻略チートシート（完成版）｜1枚目：作戦マップ＆動詞の形5大スイッチ</span>
          <span>1 / 4</span>
        </div>
      </section>

      {/* ==================== PAGE 2 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div className={styles.hLeft}>
              <div className={styles.hEyebrow}>
                <span className={styles.badgeDark}>中3英語</span>
                <span className={styles.badgeTeal}>完成版チートシート</span>
                <span>県立高校入試 大問2（空所補充100問）完全対応</span>
              </div>
              <div className={styles.hTitle}>
                ② 中3入試の得点源「3大文構造」（関係代名詞・仮定法・間接疑問文）
              </div>
            </div>
            <div className={styles.hPage}>2 / 4</div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadTeal}`}>
              <span>1. 関係代名詞（後ろの文で名詞をくわしく説明する）</span>
              <span className={styles.secHeadTag}>対応：Q7, 17, 29, 45, 59, 74, 85, 97</span>
            </div>
            <div className={styles.secBody}>
              <table className={styles.table} style={{ marginBottom: "6px" }}>
                <thead>
                  <tr>
                    <th style={{ width: "22%" }}>直前の名詞（先行詞）</th>
                    <th style={{ width: "16%" }}>選ぶ語</th>
                    <th style={{ width: "62%" }}>見抜き方と実例</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>人</strong>（boy / writer / people / librarian）</td>
                    <td><span className={styles.hl}>who</span>（that）</td>
                    <td>
                      <span className={styles.en}>
                        She is the writer <span className={styles.hl}>who</span> wrote
                        my favorite mystery novel.
                      </span>{" "}
                      <span className={styles.qref}>[Q29, 97]</span>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>モノ・動物</strong>（book / bike / gift / pasta）</td>
                    <td>
                      <span className={styles.hl}>which</span> /{" "}
                      <span className={styles.hl}>that</span>
                    </td>
                    <td>
                      <span className={styles.en}>
                        It is a light bike <span className={styles.hl}>which</span> can
                        go up steep hills easily.
                      </span>
                      （主格） <span className={styles.qref}>[Q45]</span>
                      <br />
                      <span className={styles.en}>
                        It was the book <span className={styles.hl}>which</span> my
                        teacher recommended.
                      </span>
                      （目的格） <span className={styles.qref}>[Q17, 59, 85]</span>
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className={styles.trapBox}>
                <strong>【超頻出トラップ】主格のうしろの動詞は「先行詞」に合わせる！</strong>
                <br />・先行詞が<strong>単数（a kind boy）</strong> → 動詞に三単現の{" "}
                <strong>-s</strong>：
                <span className={styles.en}>
                  a kind boy who always <span className={styles.hl}>sends</span> me
                  letters
                </span>{" "}
                <span className={styles.qref}>[Q7]</span>
                <br />・先行詞が<strong>複数（kind people）</strong> → 動詞は
                <strong>原形</strong>：
                <span className={styles.en}>
                  kind people who <span className={styles.hl}>help</span> others
                </span>{" "}
                <span className={styles.qref}>[Q74]</span>
                <br />・目的格で選択肢に where / whose が並んでも、「〜を（目的語）」が欠けていれば{" "}
                <strong>which / that</strong> を選ぶ！
              </div>
            </div>
          </div>

          <div className={styles.sec}>
            <div className={styles.secHead}>
              <span>2. 仮定法過去（現実と反対の「もし今〜なら…なのに」）</span>
              <span className={styles.secHeadTag}>対応：Q4, 22, 42, 62, 79, 89</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.twoCol} style={{ marginBottom: "6px" }}>
                <div className={styles.formulaBox}>
                  <div className={styles.formulaLabel}>
                    公式A：もし（今）〜なら、…するのに／できるのに
                  </div>
                  <div className={styles.formulaMain}>
                    If S + <span className={styles.hl}>過去形</span>, S + would / could
                    + 原形
                  </div>
                  <div className={styles.en}>
                    If she <span className={styles.hl}>lived</span> closer, I could see
                    her. <span className={styles.qref}>[Q4]</span>
                  </div>
                  <div className={styles.en}>
                    If I <span className={styles.hl}>could</span> speak French, I would
                    travel 〜 <span className={styles.qref}>[Q42]</span>
                  </div>
                  <div className={styles.en}>
                    If I <span className={styles.hl}>were</span> a bird, I would fly
                    there. <span className={styles.qref}>[Q79]</span>
                  </div>
                </div>
                <div className={styles.formulaBox}>
                  <div className={styles.formulaLabel}>
                    公式B：（今）〜であればいいのに／できればいいのに
                  </div>
                  <div className={styles.formulaMain}>
                    I wish S + <span className={styles.hl}>過去形</span>（または{" "}
                    <span className={styles.hl}>could</span> + 原形）
                  </div>
                  <div className={styles.en}>
                    I wish I <span className={styles.hl}>had</span> more free time.{" "}
                    <span className={styles.qref}>[Q22]</span>
                  </div>
                  <div className={styles.en}>
                    I wish we <span className={styles.hl}>could</span> play that match
                    again. <span className={styles.qref}>[Q89]</span>
                  </div>
                  <div style={{ fontSize: "7.4pt", color: "#475569", marginTop: "2px" }}>
                    ※「今の願望」なのに動詞を<strong>過去形</strong>にするのがルール！
                  </div>
                </div>
              </div>
              <div className={styles.trapBox}>
                <strong>【絶対ひっかかるな！】仮定法過去の3大チェック</strong>
                <br />① <strong>if節の中に will / would は絶対に入れない！</strong>（× If
                she would live → ○ If she <strong>lived</strong>）
                <br />② <strong>前の文が現在形</strong>（lives in Canada now /
                can&apos;t speak French / don&apos;t have a bike）なら、「現実と反対」＝仮定法過去確定！
                <br />③ 仮定法の if節で be動詞を使うときは、主語が I でも{" "}
                <strong>were</strong> を使うのが入試標準（If I <strong>were</strong> 〜）。
              </div>
            </div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadTeal}`}>
              <span>3. 間接疑問文の語順 ＆ 条件の if（仮定法との決定的な違い）</span>
              <span className={styles.secHeadTag}>対応：Q18, 36, 56</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.twoCol} style={{ marginBottom: "6px" }}>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>
                    ① 間接疑問文：「疑問詞 ＋ 主語 ＋ 動詞」の語順！
                  </div>
                  <p style={{ fontSize: "7.8pt", marginBottom: "3px" }}>
                    <strong>Do you know 〜?</strong> /{" "}
                    <strong>Could you tell me 〜?</strong> の後ろは疑問文の語順にせず、
                    <strong>普通の文の語順</strong>に戻す！
                  </p>
                  <div style={{ fontSize: "7.9pt", lineHeight: 1.5 }}>
                    × Do you know why <span className={styles.hlWarn}>is she</span> so
                    excited?
                    <br />○ Do you know <span className={styles.hl}>why she is</span> so
                    excited? <span className={styles.qref}>[Q18]</span>
                    <br />× Could you tell me when{" "}
                    <span className={styles.hlWarn}>does the concert start</span>?
                    <br />○ Could you tell me when{" "}
                    <span className={styles.hl}>the concert starts</span>?{" "}
                    <span className={styles.qref}>[Q56]</span>
                  </div>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>
                    ② 条件の if：未来のことでも「現在形」！
                  </div>
                  <p style={{ fontSize: "7.8pt", marginBottom: "3px" }}>
                    「もし明日〜なら（現実に起こり得る）」を表す{" "}
                    <strong>if / when</strong> の中では、未来の話でも{" "}
                    <strong>will を使わず現在形</strong>にする！
                  </p>
                  <div style={{ fontSize: "7.9pt", lineHeight: 1.5 }}>
                    × If it <span className={styles.hlWarn}>will be</span> sunny, we will
                    eat lunch outside.
                    <br />○ If it <span className={styles.hl}>is</span> sunny, we will
                    eat lunch outside. <span className={styles.qref}>[Q36]</span>
                  </div>
                </div>
              </div>

              <table className={styles.table}>
                <thead>
                  <tr>
                    <th style={{ width: "24%" }}>2つの If を一瞬で区別！</th>
                    <th style={{ width: "28%" }}>後ろの文（主節）の目印</th>
                    <th style={{ width: "22%" }}>If の中の動詞</th>
                    <th style={{ width: "26%" }}>例文</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>普通の条件（未来）</strong></td>
                    <td><strong>will</strong> / can / 命令文</td>
                    <td><span className={styles.hl}>現在形</span>（is / rains）</td>
                    <td className={styles.en}>If it <strong>is</strong> sunny, we <strong>will</strong> go.</td>
                  </tr>
                  <tr>
                    <td><strong>仮定法過去（現実の反対）</strong></td>
                    <td><strong>would / could</strong></td>
                    <td><span className={styles.hl}>過去形</span>（lived / had / were）</td>
                    <td className={styles.en}>If I <strong>had</strong> a bike, I <strong>would</strong> ride it.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className={styles.quizBox}>
            <div className={styles.quizHead}>
              <span>★ 授業ミニ確認：口頭で3秒チェック！（上の表を見てすぐ答えよう）</span>
              <span style={{ fontSize: "7.3pt", color: "#475569" }}>右端に答えあり</span>
            </div>
            <div className={styles.quizItem}>
              <span>(1) <span className={styles.en}>He is a boy who always [ send / sends ] me letters.</span></span>
              <span className={styles.quizAns}>答：sends（先行詞が単数）</span>
            </div>
            <div className={styles.quizItem}>
              <span>(2) <span className={styles.en}>If I [ have / had / would have ] a car, I could drive to the sea.</span></span>
              <span className={styles.quizAns}>答：had（仮定法過去）</span>
            </div>
            <div className={styles.quizItem} style={{ marginBottom: 0 }}>
              <span>(3) <span className={styles.en}>Do you know [ why is he / why he is ] late today?</span></span>
              <span className={styles.quizAns}>答：why he is（間接疑問文）</span>
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 攻略チートシート（完成版）｜2枚目：中3入試の3大文構造</span>
          <span>2 / 4</span>
        </div>
      </section>

      {/* ==================== PAGE 3 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div className={styles.hLeft}>
              <div className={styles.hEyebrow}>
                <span className={styles.badgeDark}>中3英語</span>
                <span className={styles.badgeTeal}>完成版チートシート</span>
                <span>県立高校入試 大問2（空所補充100問）完全対応</span>
              </div>
              <div className={styles.hTitle}>
                ③ 比較・疑問詞＋to・SVOC・鉄板熟語パーフェクト表
              </div>
            </div>
            <div className={styles.hPage}>3 / 4</div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadTeal}`}>
              <span>1. 比較の4大パターン ＆ 変化ルール早見表</span>
              <span className={styles.secHeadTag}>対応：Q15, 35, 52, 76, 98</span>
            </div>
            <div className={styles.secBody}>
              <table className={styles.table} style={{ marginBottom: "5px" }}>
                <thead>
                  <tr>
                    <th style={{ width: "19%" }}>パターン</th>
                    <th style={{ width: "27%" }}>形と目印</th>
                    <th style={{ width: "54%" }}>実例 ＆ 気をつけるワナ</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>原級比較</strong></td>
                    <td><span className={styles.hl}>as ＋ 原級 ＋ as</span></td>
                    <td>
                      <span className={styles.en}>
                        Badminton is as <span className={styles.hl}>exciting</span> as
                        tennis.
                      </span>{" "}
                      <span className={styles.qref}>[Q52]</span>
                      <br />※比較級・最上級は不可！スポーツ（モノ）主語は excited ではなく{" "}
                      <strong>exciting</strong>。
                    </td>
                  </tr>
                  <tr>
                    <td><strong>比較級</strong></td>
                    <td><span className={styles.hl}>比較級（-er / more）＋ than</span></td>
                    <td>
                      <span className={styles.en}>
                        It is much <span className={styles.hl}>easier</span> than the one
                        we solved yesterday.
                      </span>{" "}
                      <span className={styles.qref}>[Q76]</span>
                      <br />※much は比較級の強調（ずっと〜）。easy → easier（more easy は×）。
                    </td>
                  </tr>
                  <tr>
                    <td><strong>最上級</strong></td>
                    <td>
                      <span className={styles.hl}>the ＋ 最上級（-est / most）</span>
                      <br />
                      <span style={{ fontSize: "7.2pt", color: "#475569" }}>
                        目印：in 場所・集団 / of all・数
                      </span>
                    </td>
                    <td>
                      <span className={styles.en}>
                        the <span className={styles.hl}>highest</span> mountain in our
                        country
                      </span>{" "}
                      <span className={styles.qref}>[Q15]</span>
                      <br />
                      <span className={styles.en}>
                        the <span className={styles.hl}>most</span> interesting of all
                      </span>
                      （長い語は more / most） <span className={styles.qref}>[Q98]</span>
                    </td>
                  </tr>
                  <tr>
                    <td><strong>最重要表現</strong></td>
                    <td><span className={styles.hl}>one of the 最上級 ＋ 複数名詞</span></td>
                    <td>
                      <span className={styles.en}>
                        one of the most popular <span className={styles.hl}>cities</span>{" "}
                        in Japan
                      </span>{" "}
                      <span className={styles.qref}>[Q35]</span>
                      <br />
                      <span className={styles.hlWarn}>超頻出ワナ</span>
                      ：「〜の1つ」なので名詞は必ず<strong>複数形（cities）</strong>！
                    </td>
                  </tr>
                </tbody>
              </table>
              <div className={styles.irregBar}>
                <div className={styles.irregChip}>high - higher - <strong>highest</strong></div>
                <div className={styles.irregChip}>easy - <strong>easier</strong> - easiest</div>
                <div className={styles.irregChip}>good/well - <strong>better</strong> - best</div>
                <div className={styles.irregChip}>many/much - <strong>more</strong> - most</div>
              </div>
            </div>
          </div>

          <div className={styles.sec}>
            <div className={styles.secHead}>
              <span>2. 疑問詞＋to不定詞 ・ SVOC（make O C）・ How 疑問詞</span>
              <span className={styles.secHeadTag}>対応：Q10, 38, 39, 69, 100</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.twoCol}>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>
                    疑問詞 ＋ to 動詞の原形（〜すべきか）
                  </div>
                  <ul className={styles.compactList} style={{ fontSize: "7.8pt" }}>
                    <li>
                      <span className={styles.en}>
                        <span className={styles.hl}>where</span> to go
                      </span>
                      （どこへ行くべきか） <span className={styles.qref}>[Q10]</span>
                      <br />
                      <span style={{ color: "#475569" }}>
                        → go は場所が必要。「何を」ではないので what は×
                      </span>
                    </li>
                    <li>
                      <span className={styles.en}>
                        <span className={styles.hl}>how</span> to use it
                      </span>
                      （それの使い方） <span className={styles.qref}>[Q39]</span>
                      <br />
                      <span style={{ color: "#475569" }}>
                        → 後ろに目的語 <strong>it</strong> が既にあるので what は×
                      </span>
                    </li>
                    <li>
                      <span className={styles.en}>
                        <span className={styles.hl}>what</span> to choose
                      </span>
                      （何を選ぶべきか） <span className={styles.qref}>[Q100]</span>
                      <br />
                      <span style={{ color: "#475569" }}>
                        → choose の後ろに目的語がないので what が◎
                      </span>
                    </li>
                  </ul>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>
                    SVOC（make O C）＆ How 疑問詞
                  </div>
                  <ul className={styles.compactList} style={{ fontSize: "7.8pt" }}>
                    <li>
                      <strong>make ＋ 人 ＋ 形容詞</strong>（人を〜な状態にする）
                      <br />
                      <span className={styles.en}>
                        Listening to it always makes me{" "}
                        <span className={styles.hl}>happy</span>.
                      </span>{" "}
                      <span className={styles.qref}>[Q38]</span>
                      <br />
                      <span style={{ color: "#991b1b", fontWeight: 700 }}>
                        ※副詞 happily や名詞 happiness は不可！
                      </span>
                    </li>
                    <li style={{ marginTop: "3px" }}>
                      <strong>How 〜 は「返答」から逆算！</strong>
                      <br />・所要時間（About ten minutes.）→{" "}
                      <span className={styles.hl}>How long</span>{" "}
                      <span className={styles.qref}>[Q69]</span>
                      <br />・回数（Twice a week.）→ How often ／ 数 → How many
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadTeal}`}>
              <span>3. 大問2で即1点取れる！鉄板熟語・前置詞8選</span>
              <span className={styles.secHeadTag}>直前・直後の1語がヒント</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.idiomGrid}>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    look forward to -ing <span className={styles.qref}>[Q28]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜するのを楽しみにする{" "}
                    <span className={styles.hlWarn}>※to の後ろは必ず -ing！</span>
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    be interested in 〜 <span className={styles.qref}>[Q48]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜に興味がある（例：interested <strong>in</strong> space science）
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    be famous for 〜 <span className={styles.qref}>[Q58]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜で有名である（例：famous <strong>for</strong> its historic shrines）
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    be good at -ing <span className={styles.qref}>[Q88]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜が得意である（前置詞 at の後ろなので <strong>designing</strong>）
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    take care of 〜 <span className={styles.qref}>[Q68]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜の世話をする（例：take care <strong>of</strong> our dog）
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    be proud of 〜 <span className={styles.qref}>[Q96]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜を誇りに思う（例：looked very <strong>proud</strong> of herself）
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    Thank you for -ing <span className={styles.qref}>[Q8]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    〜してくれてありがとう（例：Thank you for <strong>helping</strong>）
                  </div>
                </div>
                <div className={styles.idiomItem}>
                  <div className={styles.idiomEn}>
                    for 期間 ／ since 起点 <span className={styles.qref}>[Q32, 54]</span>
                  </div>
                  <div className={styles.idiomJa}>
                    <strong>for</strong> five years（5年間） ／ <strong>since</strong>{" "}
                    2018（2018年から）
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.trapBox}>
            <strong>【前置詞のまとめワナ】</strong>
            for / at / in / of の直後に動詞がくるときは、迷わず <strong>-ing形</strong>{" "}
            を選ぶ！特に <strong>look forward to -ing</strong>{" "}
            は「toの後ろ＝原形」と思い込んだ受験生を狙う最頻出トラップなので最優先で暗記しよう。
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 攻略チートシート（完成版）｜3枚目：比較・疑問詞＋to・SVOC・鉄板熟語</span>
          <span>3 / 4</span>
        </div>
      </section>

      {/* ==================== PAGE 4 / 4 ==================== */}
      <section className={styles.page}>
        <div className={styles.pageBody}>
          <div className={styles.header}>
            <div className={styles.hLeft}>
              <div className={styles.hEyebrow}>
                <span className={styles.badgeDark}>中3英語</span>
                <span className={styles.badgeTeal}>完成版チートシート</span>
                <span>県立高校入試 大問2（空所補充100問）完全対応</span>
              </div>
              <div className={styles.hTitle}>
                ④ 残り3割「文脈語彙」の解き方 ＆ 必須30語チェック表
              </div>
            </div>
            <div className={styles.hPage}>4 / 4</div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadAmber}`}>
              <span>1. 語彙問題は「空欄の1文だけ」で選ばない！2文セットの4大ヒント構造</span>
              <span className={styles.secHeadTag}>文脈語彙30問を攻略</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.twoCol}>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>型A：因果関係（理由 → 結果）</div>
                  <div style={{ fontSize: "7.6pt" }}>
                    ・<strong>「40分ずっと立った」</strong> → 電車が{" "}
                    <span className={styles.hlAmber}>crowded</span>（混雑した）{" "}
                    <span className={styles.qref}>[Q57]</span>
                    <br />・<strong>「やけどするかも」</strong> → スープが{" "}
                    <span className={styles.hlAmber}>hot</span>（熱い）{" "}
                    <span className={styles.qref}>[Q20]</span>
                    <br />・<strong>「熱で欠席した」</strong> → その{" "}
                    <span className={styles.hlAmber}>reason</span>（理由）を説明{" "}
                    <span className={styles.qref}>[Q73]</span>
                  </div>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>型B：逆接・変化（前と後ろが反対）</div>
                  <div style={{ fontSize: "7.6pt" }}>
                    ・<strong>「最初は退屈 → 結末は感動」</strong> →{" "}
                    <span className={styles.hlAmber}>However</span>（しかし）{" "}
                    <span className={styles.qref}>[Q50]</span>
                    <br />・<strong>「消えたと思った時計を発見」</strong> →{" "}
                    <span className={styles.hlAmber}>surprised</span>（驚いた）{" "}
                    <span className={styles.qref}>[Q6]</span>
                    <br />・<strong>「快晴 → 暗い雲と雪」</strong> →{" "}
                    <span className={styles.hlAmber}>Suddenly</span>（突然）{" "}
                    <span className={styles.qref}>[Q70]</span>
                  </div>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>型C：言い換え（別の文の表現を換言）</div>
                  <div style={{ fontSize: "7.6pt" }}>
                    ・<strong>don&apos;t need to bring</strong> → not{" "}
                    <span className={styles.hlAmber}>necessary</span>（必要ない）{" "}
                    <span className={styles.qref}>[Q40]</span>
                    <br />・<strong>Don&apos;t skip any steps.</strong> →{" "}
                    <span className={styles.hlAmber}>instructions</span>（手順書）{" "}
                    <span className={styles.qref}>[Q60]</span>
                    <br />・<strong>後ろの列に聞こえない</strong> → 声が{" "}
                    <span className={styles.hlAmber}>soft</span>（小さい）{" "}
                    <span className={styles.qref}>[Q87]</span>
                  </div>
                </div>
                <div className={styles.miniCard}>
                  <div className={styles.miniCardTitle}>型D：セットで決まる連語（コロケーション）</div>
                  <div style={{ fontSize: "7.6pt" }}>
                    ・<span className={styles.hlAmber}>share</span> A with B（分け合う）／{" "}
                    <span className={styles.hlAmber}>invite</span> A to B（招待）
                    <br />・<span className={styles.hlAmber}>make a difference</span>
                    （違いを生む）／ <span className={styles.hlAmber}>follow</span> the
                    rules
                    <br />・<span className={styles.hlAmber}>turn</span> off the
                    lights（消す）／ a <span className={styles.hlAmber}>chance</span> to
                    V（機会）
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sec}>
            <div className={`${styles.secHead} ${styles.secHeadTeal}`}>
              <span>2. 100問に登場する必須語彙・連語30選（品詞別チェック表）</span>
              <span className={styles.secHeadTag}>これだけ覚えれば30問全制覇</span>
            </div>
            <div className={styles.secBody}>
              <div className={styles.vocabGrid}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <table className={styles.vocabTable}>
                    <thead>
                      <tr>
                        <th style={{ width: "34%" }}>動詞（10語）</th>
                        <th>意味・入試でのセット表現</th>
                      </tr>
                    </thead>
                    <tbody>
                      {VERBS.map((v) => (
                        <tr key={v.w}>
                          <td className={styles.vocabEn}>{v.w}</td>
                          <td>
                            {v.desc} <span className={styles.qref}>{v.ref}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <table className={styles.vocabTable}>
                    <thead>
                      <tr>
                        <th style={{ width: "34%" }}>名詞（7語）</th>
                        <th>意味・入試でのセット表現</th>
                      </tr>
                    </thead>
                    <tbody>
                      {NOUNS.map((v) => (
                        <tr key={v.w}>
                          <td className={styles.vocabEn}>{v.w}</td>
                          <td>
                            {v.desc} <span className={styles.qref}>{v.ref}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                  <table className={styles.vocabTable}>
                    <thead>
                      <tr>
                        <th style={{ width: "34%" }}>形容詞（9語）</th>
                        <th>意味・入試でのヒント</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ADJECTIVES.map((v) => (
                        <tr key={v.w}>
                          <td className={styles.vocabEn}>{v.w}</td>
                          <td>
                            {v.desc} <span className={styles.qref}>{v.ref}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <table className={styles.vocabTable}>
                    <thead>
                      <tr>
                        <th style={{ width: "34%" }}>副詞（4語）</th>
                        <th>意味・文のつながり</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ADVERBS.map((v) => (
                        <tr key={v.w}>
                          <td className={styles.vocabEn}>{v.w}</td>
                          <td>
                            {v.desc} <span className={styles.qref}>{v.ref}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div
                    className={styles.miniCard}
                    style={{ background: "#fffbeb", borderColor: "#fcd34d" }}
                  >
                    <div
                      className={styles.miniCardTitle}
                      style={{ color: "#92400e" }}
                    >
                      ★ 語彙問題で迷ったときの3秒チェック
                    </div>
                    <ul
                      className={styles.compactList}
                      style={{ fontSize: "7.4pt", color: "#78350f" }}
                    >
                      <li>「プラスの意味」か「マイナスの意味」かでまず2択に絞る</li>
                      <li>
                        空欄の直後に <strong>to / with / of / off</strong>{" "}
                        がないか確認する
                      </li>
                      <li>知らない語が1つあっても、他の3語を消去法で切る！</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.stepsBar}>
            <div className={styles.stepCard}>
              <strong>STEP 1｜カンペ演習（第1〜3回）</strong>
              この4枚を見ながら30問を解き、「どのスイッチで解くか」を目に焼きつける。
            </div>
            <div className={styles.stepCard}>
              <strong>STEP 2｜実戦タイム演習（第4〜10回）</strong>
              チートシートを伏せて1回5分で70問に挑戦。ミスした項目だけマーカーを引く。
            </div>
            <div className={styles.stepCard}>
              <strong>STEP 3｜20問連続チャレンジ</strong>
              Web特訓（homework-delta-sepia.vercel.app）で20連勝クリアして本番仕様に！
            </div>
          </div>
        </div>
        <div className={styles.footer}>
          <span>県立高校入試 大問2 攻略チートシート（完成版）｜4枚目：文脈語彙の解き方＆必須30語チェック表</span>
          <span>4 / 4</span>
        </div>
      </section>
    </>
  );
}
