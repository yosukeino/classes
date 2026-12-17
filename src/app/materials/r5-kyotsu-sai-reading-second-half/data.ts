export interface QuestionGuide {
  id: string;
  markNum: string;
  qLabel: string;
  answerNum: string;
  answerText: string;
  difficulty: "基本" | "標準" | "要注意ひっかけ";
  promptToStudent: string;
  evidenceQuote: string;
  paraphrase?: string;
  trapNote: string;
}

export interface PassageGroup {
  id: string;
  sectionKey: "q4" | "q5" | "q6a" | "q6b";
  partLabel: string;
  title: string;
  genre: string;
  points: string;
  targetTime: string;
  overview: string;
  teachingPoint: string;
  questions: QuestionGuide[];
}

export const PASSAGE_GROUPS_SECOND_HALF: PassageGroup[] = [
  {
    id: "q4",
    sectionKey: "q4",
    partLabel: "第4問（配点16点｜解答番号 24〜29）",
    title: "Our Garden Plan（家庭菜園メール3通：植付け表・6区画・相性図）",
    genre: "複数メール＋図表照合",
    points: "16点",
    targetTime: "目安 14分",
    overview:
      "3人で借りた市民農園の計画メール。Daniel（3/23）が栽培スケジュール表と南北2分割案を提案し、Rachel（3/24）が野菜同士の相性（friends / enemies）に基づく6区画案を提案。自分（3/25）が両者の案を統合する返信メールの空欄を埋める。",
    teachingPoint:
      "頭の中だけで処理すると必ずミスる！余白に「6区画（北3・南3）」と「種(●) vs 苗(■)」をメモ書きさせれば満点が狙える得点源。特に問1[24]の「4種類」と問4[28]の「neutral＝線を引かない」を丁寧に実演しよう。",
    questions: [
      {
        id: "m24",
        markNum: "24",
        qLabel: "問1",
        answerNum: "②",
        answerText: "4",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「③の『5』や④の『6』を選んだ人！ 設問の条件は『これから2か月で植える』『これから買う』『種（seeds）』だよ。トマトと玉ねぎが外れる理由は？」",
        evidenceQuote:
          "●=seeds / ■=seedlings. (Mar.–May) potatoes(●), carrots(●), cabbages(●), beans(●). / I have bought tomato seedlings... / onions (Sept.)",
        paraphrase:
          "これから2か月で買う「種」＝ potatoes, carrots, cabbages, beans の4種類！",
        trapNote:
          "2大トラップ：①トマトは「苗（seedlings）」で、しかもDanielが購入済み（I have bought）！ ②玉ねぎ（onions）は9月なので「over the next two months」外！",
      },
      {
        id: "m25",
        markNum: "25",
        qLabel: "問2",
        answerNum: "③",
        answerText: "[A] carrots / [B] cabbages / [C] beans / [D] tomatoes",
        difficulty: "基本",
        promptToStudent:
          "「Danielのメールの『同じ時期（at the same time）』『翌月（the next month）』『4月末（toward the end of April）』を順に当てはめよう！」",
        evidenceQuote:
          "plant the potatoes now (late March)... carrots at the same time as the potatoes, and the cabbages the next month... beans toward the end of April, and the tomatoes the following month.",
        paraphrase:
          "Mar.=carrots → Early Apr.=cabbages → Late Apr.=beans → May=tomatoes",
        trapNote:
          "表の●■とメール本文の順番が完全一致。ここで確実に点を稼がせる。",
      },
      {
        id: "m26",
        markNum: "26",
        qLabel: "問3（レイアウト）",
        answerNum: "②",
        answerText:
          "[Ⅰ] beans / [Ⅱ] potatoes / [Ⅲ] carrots ｜ [Ⅳ] cabbages / [Ⅴ] onions / [Ⅵ] tomatoes",
        difficulty: "標準",
        promptToStudent:
          "「まず南西[Ⅳ]に cabbages を置くところから確定させよう！ tomatoes と cabbages は敵同士だから、tomatoes は南の反対側[Ⅵ]になるね！」",
        evidenceQuote:
          "South: cabbages in southwest corner [Ⅳ], onions in middle [Ⅴ], tomatoes separated [Ⅵ]. North: beans in western corner [Ⅰ], potatoes in middle [Ⅱ], carrots in eastern corner [Ⅲ].",
        paraphrase:
          "北列（西→東）：beans / potatoes / carrots ｜ 南列（西→東）：cabbages / onions / tomatoes",
        trapNote:
          "東西南北の向きを図に書き込めば迷わない。[Ⅳ]southwest（南西）＝左下、[Ⅲ]eastern corner（北東）＝右上。",
      },
      {
        id: "m27",
        markNum: "27",
        qLabel: "問3（比較）",
        answerNum: "①",
        answerText: "beans and onions",
        difficulty: "標準",
        promptToStudent:
          "「Danielの案（地上＝南／地下＝北）とRachelの案を上下で見比べて、北と南が入れ替わったのはどの2つ？」",
        evidenceQuote:
          "Daniel: South={beans, cabbages, tomatoes}, North={carrots, potatoes, onions}. → Rachel: South={cabbages, onions, tomatoes}, North={beans, potatoes, carrots}.",
        paraphrase: "入れ替わった2種 ＝ beans（南→北）と onions（北→南）",
        trapNote:
          "図を2つ並べて丸をつければ3秒で出る。暗算でやると間違う典型問題。",
      },
      {
        id: "m28",
        markNum: "28",
        qLabel: "問4（相性図）",
        answerNum: "①",
        answerText: "チャート①",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「potatoes と onions の関係は『neutral（中立）』だったよね。中立のペアに◎や×の線を引いているチャートをまず消そう！」",
        evidenceQuote:
          "Friends(◎): onions-tomatoes, onions-cabbages, beans-cabbages, carrots-tomatoes, potatoes-beans. Enemies(×): tomatoes-cabbages. Neutral(線なし): potatoes-onions.",
        paraphrase: "neutral（敵でも味方でもない） → 線なし（③④即消去！）",
        trapNote:
          "③④は onions—◎—potatoes を結んでいる時点で即×！ 残った①②は『beans—×—tomatoes（本文に記載なし）』の有無で①に一発確定。",
      },
      {
        id: "m29",
        markNum: "29",
        qLabel: "問5",
        answerNum: "②",
        answerText: "the responsibilities of caring for the garden",
        difficulty: "基本",
        promptToStudent:
          "「『まだ話し合っていないこと』を探す消去法！ ①③④はそれぞれ誰のメールで話題に出ていたっけ？」",
        evidenceQuote:
          "①seeds/seedlings→Daniel冒頭、③harvest timing→Danielの☆印と本文、④planted together→Rachelの相性話。よって未議論は②「世話の役割分担」。",
        paraphrase: "not yet discussed → 誰が水やりや世話を担当するか（responsibilities）",
        trapNote:
          "③ collecting the crops ＝ harvest（収穫）の言い換えに気づけば自信を持って消せる。",
      },
    ],
  },
  {
    id: "q5",
    sectionKey: "q5",
    partLabel: "第5問（配点15点｜解答番号 30〜38）",
    title: "Becoming an Artist（物語文：Lucy の挫折とアーティストへの覚醒）",
    genre: "物語文・ワークシート完成",
    points: "15点",
    targetTime: "目安 13分",
    overview:
      "町の絵画コンテストで優勝すると思い込んでいたLucyは落選し、父に謝る。正確さばかり追求していた彼女に、翻訳家の母は「表面の奥（under the surface）を見なさい」と助言。やがて親友Cathyの変顔を夢中でスケッチしたことで、内面まで描き出す本当の表現に目覚める。",
    teachingPoint:
      "物語文は『主人公の変化の前後（Before：正確にコピー → After：内面・精神まで描く）』を対比させると全問が一気につながる！ 問2は「5つから4つ選ぶ（ダミー1つ除外）」形式に注意。",
    questions: [
      {
        id: "m30",
        markNum: "30",
        qLabel: "問1",
        answerNum: "①",
        answerText: "gives Lucy some drawing tips",
        difficulty: "基本",
        promptToStudent:
          "「第4段落の父の描写を確認しよう。『画家ではないけれど、時々〜をくれた』と書いてあるね！」",
        evidenceQuote:
          "He was no artist himself, but sometimes gave her advice, suggesting that she look very carefully at what she was drawing and copy as accurately as possible.",
        paraphrase: "gave her advice → gives Lucy some drawing tips",
        trapNote:
          "③ spends weekends drawing with Lucy は『Lucy一人で週末に描いていた』のすり替え。④「画家になってほしい」も本文にない。",
      },
      {
        id: "m31-34",
        markNum: "31〜34",
        qLabel: "問2（5択から4つ並べ替え）",
        answerNum: "④ → ⑤ → ① → ③",
        answerText:
          "[31]④ 贈り物として楽しく描く → [32]⑤ 才能証明のため猛練習 → [33]① 絵に行き詰まり不満 → [34]③ 目だけでなく心で描く（※②はダミー）",
        difficulty: "標準",
        promptToStudent:
          "「まず本文に一度も出てこない『ダミー1つ』を消去しよう！ Lucyは『誰にも絵を見せないと決めた』かな？」",
        evidenceQuote:
          "[④] spent many happy hours drawing pictures to give to Mommy and Daddy → [⑤] thought her artistic ability would be recognized, practiced every evening → [①] her art left her feeling unsatisfied → [③] caught not only her odd expression but also kindness and humor",
        paraphrase:
          "unsatisfied → frustrated ／ things under the surface → with her feelings as well as her eyes",
        trapNote:
          "②「誰にも見せないと決めた」は本文にないダミー（落ち込んだ後も描き続けている）。時系列は幼児期→大会準備→落選後の悩み→Cathyのスケッチの4段階。",
      },
      {
        id: "m35-36",
        markNum: "35・36",
        qLabel: "問3（2つ選択・順不同）",
        answerNum: "① ・ ③",
        answerText:
          "① a friend she couldn't help sketching ／ ③ advice she received from her mother",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「④『友達を笑わせようとした試み』を選んじゃう人がいるよ！ 笑わせたのは Lucy と Cathy のどっち？」",
        evidenceQuote:
          "Mother: 'you need to look under the surface.' / Cathy: 'Cathy had such a funny expression on her face that Lucy felt she had to draw it.'",
        paraphrase:
          "felt she had to draw it（描かずにはいられなかった） → couldn't help sketching",
        trapNote:
          "④は主客逆転の罠（笑わせていたのは Cathy → Lucy）。②も『小説からのメッセージ』ではなく、翻訳家の母が小説の翻訳にたとえて助言しただけ。",
      },
      {
        id: "m37",
        markNum: "37",
        qLabel: "問4",
        answerNum: "④",
        answerText: "was worried she had disappointed her father",
        difficulty: "基本",
        promptToStudent:
          "「『ごめんねパパ』とささやいた直前の2文に、両親（特に父）の期待について何て書いてある？」",
        evidenceQuote:
          "She glanced at her parents, her eyes filled with tears of disappointment. They had expected her to do well, especially her father. 'Oh Daddy, I'm sorry I didn't win,' she whispered.",
        paraphrase: "expected her to do well → 期待を裏切って失望させたと思った",
        trapNote:
          "③『父の助言に従えばよかった』は逆！ 彼女は父の助言どおり正確にコピーしたからこそ勝てなかった。",
      },
      {
        id: "m38",
        markNum: "38",
        qLabel: "問5（教訓の応用）",
        answerNum: "①",
        answerText: "achieve a better understanding of people",
        difficulty: "標準",
        promptToStudent:
          "「声優志望の発表者が、この物語のテーマ『表面の奥を見る（under the surface）』を演技に応用するとしたらどれ？ ③が逆な理由は？」",
        evidenceQuote:
          "capture not only the meaning, but also the spirit... look under the surface. / caught not only her odd expression but also her friend's kindness and her sense of humor",
        paraphrase:
          "look under the surface（外見だけでなく優しさや人柄を捉える） → achieve a better understanding of people",
        trapNote:
          "③ describe accurately（周囲を正確に描写する）は、Lucyが失敗した『前半のやり方』なので正反対！",
      },
    ],
  },
  {
    id: "q6a",
    sectionKey: "q6a",
    partLabel: "第6問 A（配点12点｜解答番号 39〜43）",
    title: "Getting to Know Aquatic Species（クジラ・タコ・人間水槽）",
    genre: "論説文・要約＋イラストクイズ",
    points: "12点",
    targetTime: "目安 13分",
    overview:
      "海の生き物との交流は人間から近づくだけでなく、生き物側からも起こり得るという記事。マグロをくれたクジラ、顔を覚えるタコ（Anderson実験）、いたずらして実験を壊したタコ（Naples実験）、手を引いて案内するタコ（Godfrey-Smith）、人間が水槽に入るCoral Worldを紹介。",
    teachingPoint:
      "固有名詞（McSweeney / Anderson / Naples / Godfrey-Smith / Kahn）ごとに1段落ずつ対応している超わかりやすい構造！ 設問の要約欄を先に見て、人名でスキャンさせよう。",
    questions: [
      {
        id: "m39",
        markNum: "39",
        qLabel: "問1（主旨）",
        answerNum: "③",
        answerText: "interactions with sea creatures can be started by either side",
        difficulty: "標準",
        promptToStudent:
          "「①『タコと交流する良い場所は海』は悪くないけど狭すぎるよ！ 第1段落のクジラと最終段落のCoral Worldまで全部を包めるのはどれ？」",
        evidenceQuote:
          "What if we go to them? Despite what you may expect, certain ocean animals will come right up to you. ... curious fish and sea creatures come to look at you.",
        paraphrase:
          "人間から海へ行くことも、海の生き物の方から近づいてくることもある → started by either side",
        trapNote:
          "①はタコ限定で狭すぎ（しかも泳げない人向けのCoral Worldが漏れる）。④「家で飼うべき」は第4段落（水槽から脱走する）と逆。",
      },
      {
        id: "m40",
        markNum: "40",
        qLabel: "問2（Anderson実験）",
        answerNum: "⑤",
        answerText: "recognize that someone they have met before is kind",
        difficulty: "基本",
        promptToStudent:
          "「第3段落のAndersonの実験：同じ制服を着た似た2人に対して、タコの反応が変わった理由は何だった？」",
        evidenceQuote:
          "They may even remember you. ... The friendly person, who had fed and socialized with them, got a completely different reaction from the cephalopods than the other person who had not.",
        paraphrase:
          "remember you + friendly person → recognize that someone they have met before is kind",
        trapNote:
          "⑥ sense light and color like humans は第2段落の differently from humans と逆なので即消去！",
      },
      {
        id: "m41",
        markNum: "41",
        qLabel: "問2（Naples実験）",
        answerNum: "③",
        answerText: "be uncooperative with humans in a laboratory setting",
        difficulty: "基本",
        promptToStudent:
          "「第4段落の1959年Naples実験で、タコのCharlesは何をしでかしたっけ？」",
        evidenceQuote:
          "Two of them, Albert and Bertram, cooperated with the experiment, but Charles, a clever cephalopod, refused to do so. He shot water at the scientists and ended the experiment by breaking the equipment.",
        paraphrase:
          "refused to cooperate / broke the equipment → be uncooperative with humans in a laboratory setting",
        trapNote:
          "① philosophical theories は第5段落の Godfrey-Smith の話なので混同注意。",
      },
      {
        id: "m42",
        markNum: "42",
        qLabel: "問3（Coral World）",
        answerNum: "④",
        answerText: "reversing the roles of people and sea creatures",
        difficulty: "標準",
        promptToStudent:
          "「最終段落の『human display（人間の展示）』『people tank（人間水槽）』って、普通の水族館と何が逆転してる？」",
        evidenceQuote:
          "creating a 'human display.' Rather than the sea-life performances at many aquariums, you find yourself in a 'people tank,' where curious fish and sea creatures, swimming freely in the ocean, come to look at you.",
        paraphrase:
          "人間が水槽に入り、魚が人間を見に来る → reversing the roles of people and sea creatures",
        trapNote:
          "②「泳ぐのに便利な場所」は逆（if you don't swim の人のための施設！）。",
      },
      {
        id: "m43",
        markNum: "43",
        qLabel: "問4（イラストNOT問題）",
        answerNum: "④",
        answerText: "D（ダイバーが水槽の中にいて、親子が外から見ている絵）",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「イラストDをよく見て！ ガラスの『内側（水中）』にいるのは誰で、『外側』から見ているのは誰？ 本文のCoral Worldと比べてみよう！」",
        evidenceQuote:
          "A=クジラがダイバーにマグロを渡す(Para 1)、B=タコがダイバーの手を引いて案内(Para 5)、C=水槽のフタを押して脱走し科学者に会いに来るタコ(Para 4)。Dは普通の水族館でCoral Worldの逆！",
        paraphrase: "not represent a story from the article → D（普通の水族館）",
        trapNote:
          "パッと見で「水槽の絵だからCoral Worldだ！」と勘違いしやすい傑作イラスト問題。親子が外から水槽内のダイバーを見ているので本文と真逆！",
      },
    ],
  },
  {
    id: "q6b",
    sectionKey: "q6b",
    partLabel: "第6問 B（配点12点｜解答番号 44〜49）",
    title: "Graphene（鉛筆の芯＋セロハンテープから生まれた奇跡の素材）",
    genre: "科学記事・ポスター作成",
    points: "12点",
    targetTime: "目安 14分",
    overview:
      "鉛筆の芯の黒鉛（graphite）から、2004年にGeimとNovoselovが安いセロハンテープだけで原子1個分の薄さの2次元物質「グラフェン（graphene）」を単離しノーベル賞級の発見をした経緯と、その驚異的な性質・未来の応用を紹介。",
    teachingPoint:
      "科学長文だが、ポスターの4枠（基本情報→5ステップ手順→性質→未来の用途）が本文の段落順と1対1対応している！ 問1[44]の「鉛(metal)ではなく炭素(carbon)」と問4[48]の消去法が見どころ。",
    questions: [
      {
        id: "m44",
        markNum: "44",
        qLabel: "問1（誤り削除）",
        answerNum: "③",
        answerText: "C（is an extremely thin sheet of metal.）",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「E『金網（wire mesh）みたい』とC『金属（metal）のシート』で迷ったら第1段落の2〜4文目に戻ろう！ 鉛筆の芯は鉛（金属）だっけ？」",
        evidenceQuote:
          "This dark gray material is not actually lead (Pb), but a different substance, graphite. ... It is made up of thin layers of carbon. / forms a six-sided, honeycomb-patterned structure.",
        paraphrase:
          "not actually lead (metal), made of carbon → C（metal＝金属）が明確な誤り！",
        trapNote:
          "E looks like a sheet of wire mesh は六角形ハニカム構造（金網状）なので正しい！ 鉛筆の芯を lead（鉛＝金属）と呼ぶ引っ掛けを第1段落で丁寧に否定している。",
      },
      {
        id: "m45",
        markNum: "45",
        qLabel: "問2（手順並べ替え）",
        answerNum: "①",
        answerText: "C → B → A",
        difficulty: "基本",
        promptToStudent:
          "「第3段落の接続詞『Next → Then → once more → Repeat』を順番に指で追うだけで決まるよ！」",
        evidenceQuote:
          "Next, fold the tape in half... Then pull the tape apart [C]. Fold the tape together once more in a slightly different position [B]. Repeat this procedure 10 or 20 times [A].",
        paraphrase:
          "fold & pull apart (C) → fold in a slightly different position (B) → repeat over and over (A)",
        trapNote:
          "Step 1 と Step 5 が与えられているので、第3段落の真ん中3文とそのまま照合すれば100%取れるボーナス問題。",
      },
      {
        id: "m46-47",
        markNum: "46・47",
        qLabel: "問3（性質を2つ・順不同）",
        answerNum: "① ・ ④",
        answerText:
          "① 常温で世界最高効率の電気伝導体 ／ ④ ほとんどすべての光を通す",
        difficulty: "標準",
        promptToStudent:
          "「②と⑤は『1語だけ正反対』になっているよ！ resistant（抵抗する）と allows gas to pass（気体を通す）を本文と比べてみよう。」",
        evidenceQuote:
          "[①] at laboratory temperatures (20-25°C), graphene conducts electricity faster than any known substance. / [④] It allows 98% of light to pass through it",
        paraphrase:
          "laboratory temperatures (20-25°C) → average room temperature ／ 98% of light → almost all light",
        trapNote:
          "②は resistant to electricity（電気を通しにくい）が逆！ ⑤は even one molecule of helium gas cannot pass through（ヘリウム1分子すら通さない）の逆！",
      },
      {
        id: "m48",
        markNum: "48",
        qLabel: "問4（未来の用途）",
        answerNum: "②",
        answerText: "Developing light-sensitive chips",
        difficulty: "要注意ひっかけ",
        promptToStudent:
          "「『light-sensitive chips』という言葉そのままは本文にないよね。①③④が本文と『真逆』であることを証明して消去法で仕留めよう！」",
        evidenceQuote:
          "It can also convert light into electricity. ... potential to revolutionize the development of computer chips, rechargeable batteries, and strong, light-weight materials.",
        paraphrase:
          "convert light into electricity ＋ computer chips → light-sensitive chips",
        trapNote:
          "消去法が最強！ ①ヘリウム（最小気体）すら通さないのでフィルタ不可×、③電気抵抗×（超伝導的によく通す）、④電池の重量を増やす×（超軽量）。",
      },
      {
        id: "m49",
        markNum: "49",
        qLabel: "問5（筆者の態度推測）",
        answerNum: "③",
        answerText:
          "was impressed by the fact that graphene and all its properties had lain hidden in every pencil mark until being revealed by Geim and Novoselov",
        difficulty: "標準",
        promptToStudent:
          "「①『多くのノーベル賞』②『製造コスト削減』④『時間がかかって驚いた』、それぞれ本文にない言葉・逆の言葉を探そう！」",
        evidenceQuote:
          "Opening: 'you probably have a pencil in your hand.' / Closing: 'Quite simply, this material found in pencil lead has the potential to revolutionize...'",
        paraphrase:
          "身近な鉛筆の芯の中に驚異のスーパー素材が隠れていたことへの感嘆（impressed）",
        trapNote:
          "② production costs（製造コスト）は未記載！ ④ how long it took は only a matter of weeks（ほんの数週間）と真逆！ ① many Nobel Prizes も言い過ぎ（1件のみ）。",
      },
    ],
  },
];

export const SECOND_HALF_PARAPHRASES = [
  { num: "24", text: "bought tomato seedlings (■)", choice: "買うべき「種(●)」から除外 → 4種" },
  { num: "28", text: "neutral with onions", choice: "相性チャートで線を引かない" },
  { num: "29", text: "harvest (☆)", choice: "collecting the crops（すでに議論済み）" },
  { num: "30", text: "gave her advice", choice: "gives Lucy some drawing tips" },
  { num: "35", text: "felt she had to draw it", choice: "couldn't help sketching" },
  { num: "38", text: "look under the surface", choice: "achieve a better understanding of people" },
  { num: "42", text: "human display / people tank", choice: "reversing the roles of people & sea creatures" },
  { num: "44", text: "not lead (Pb), made of carbon", choice: "sheet of metal は誤り（削除）" },
  { num: "46", text: "laboratory temperatures (20-25°C)", choice: "average room temperature" },
  { num: "48", text: "convert light into electricity + chips", choice: "light-sensitive chips" },
];
