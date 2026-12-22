"use client";

import { useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  EyeOff,
  Play,
  PlayCircle,
} from "lucide-react";
import styles from "./page.module.css";

interface TryItVideo {
  id: string;
  youtubeId: string;
  title: string;
  duration: string;
  scope: string;
  summary: string;
}

const TRY_IT_VIDEOS: TryItVideo[] = [
  {
    id: "v1",
    youtubeId: "Ma7Nc5WH6Nw",
    title: "【中2 理科 地学】海風・陸風の仕組み",
    duration: "13分",
    scope: "p.104「1」・p.106大問1・p.107大問1",
    summary:
      "陸と海の温まりやすさ・冷めやすさの違いから、昼の海風と夜の陸風が吹くしくみを図解で丁寧に解説。",
  },
  {
    id: "v2",
    youtubeId: "o9jfoecJi9s",
    title: "【中2 理科 地学】日本のまわりの気団",
    duration: "16分",
    scope: "p.104「2(1)」・p.106大問2",
    summary:
      "シベリア・オホーツク海・小笠原（＋揚子江）気団の位置と、冷暖・乾湿の性質の見分け方を整理。",
  },
  {
    id: "v3",
    youtubeId: "pCNQTPd0IXY",
    title: "【中2 理科 地学】日本の冬の天気",
    duration: "13分",
    scope: "p.104「2(2)」・p.107大問2",
    summary:
      "西高東低の気圧配置、北西の季節風、日本海側の大雪と太平洋側の晴れ・乾燥のしくみを完全攻略。",
  },
  {
    id: "v4",
    youtubeId: "bzbWgrR0X2g",
    title: "【中2 理科 地学】日本の春、夏、秋の天気",
    duration: "18分",
    scope: "p.104「2(3)〜(7)」・p.107大問3",
    summary:
      "偏西風と移動性高気圧（春・秋）、停滞前線（梅雨・秋雨）、南高北低（夏）、台風の動きまで総まとめ。",
  },
];

type AnswerTab = "p105" | "p106" | "p107";

const ANSWER_TABS: Record<
  AnswerTab,
  {
    label: string;
    subtitle: string;
    groups: { heading: string; items: { q: string; a: string; note?: string }[] }[];
  }
> = {
  p105: {
    label: "p.105 確認問題",
    subtitle: "要点の空欄チェック＆天気図3種（冬・夏・梅雨）の判別",
    groups: [
      {
        heading: "1 陸と海の間の大気の動き",
        items: [
          { q: "(1) ①", a: "高気圧（シベリア高気圧） ／ 北西 ／ 季節風" },
          { q: "(1) ②", a: "海洋（太平洋） ／ 南東" },
          { q: "(1) ③", a: "地面（陸） ／ 海面（海）" },
          { q: "(2) ①", a: "a：温度　b：気圧", note: "温度が高い方＝上昇気流＝気圧が低い！" },
          { q: "(2) ②", a: "A：海風　B：陸風", note: "風は「吹いてくる元」の名前をつける" },
        ],
      },
      {
        heading: "2 日本の四季の天気",
        items: [
          { q: "(1) ①", a: "冷たく（低く） ／ 乾燥" },
          { q: "(1) ②", a: "シベリア ／ 西高東低 ／ 北西 ／ 寒く ／ 日本海" },
          { q: "(1) ③", a: "偏西風 ／ 移動性高気圧 ／ 低気圧" },
          { q: "(1) ④", a: "オホーツク海 ／ 小笠原 ／ 梅雨" },
          { q: "(1) ⑤", a: "太平洋 ／ 南高北低 ／ 南東" },
          {
            q: "(2)",
            a: "A：冬　B：夏　C：梅雨",
            note: "A＝西高東低の縦じま、B＝南に太平洋高気圧、C＝日本列島に横長の停滞前線",
          },
        ],
      },
    ],
  },
  p106: {
    label: "p.106 基本問題",
    subtitle: "海陸風の矢印循環（A〜H）と気団・台風の基本",
    groups: [
      {
        heading: "1【陸と海の間の大気の動き】",
        items: [
          { q: "(1)", a: "陸上", note: "昼は陸のほうが温まりやすい" },
          { q: "(2)", a: "陸上：A　海上：D", note: "昼の循環は時計回り（A→G→D→F）！" },
          { q: "(3)", a: "地表：F　上空：G", note: "地表は海→陸（海風＝F）、上空は陸→海（G）" },
          { q: "(4) ①", a: "大陸", note: "温まりやすく冷めやすい＝年間の温度差が大きい" },
          { q: "(4) ②", a: "大陸", note: "冬は大陸にシベリア高気圧ができ、大陸から風が吹く" },
        ],
      },
      {
        heading: "2【日本の四季の天気】",
        items: [
          { q: "(1)", a: "① エ（低温乾燥）　② ア（高温多湿）" },
          { q: "(2)", a: "① 気圧の谷　② ウ（停滞前線）" },
          { q: "(3)", a: "A：シベリア気団　B：オホーツク海気団　C：小笠原気団" },
          { q: "(4)", a: "① 熱帯低気圧　② 台風", note: "最大風速 17.2 m/s 以上で台風！" },
        ],
      },
    ],
  },
  p107: {
    label: "p.107 標準問題",
    subtitle: "記述問題（冬の日本海側・太平洋側）＆ 台風の総合演習",
    groups: [
      {
        heading: "1（海風・陸風・季節風）",
        items: [
          { q: "(1)", a: "風A：海風　風B：陸風" },
          { q: "(2)", a: "① やすく　② やすい　③ 高く　④ 上昇　⑤ 低く" },
          { q: "(3)", a: "季節風" },
          { q: "(4)", a: "気団：シベリア気団　気圧配置：西高東低" },
        ],
      },
      {
        heading: "2（冬の季節風と日本の天気｜記述重要！）",
        items: [
          { q: "(1)", a: "シベリア気団" },
          {
            q: "(2) 記述",
            a: "暖流の流れる日本海から熱と水蒸気を吸収し、温度も湿度も高くなる。",
            note: "採点ポイント：「温度が上がる」＋「水蒸気をふくんで湿度が上がる」の両方を入れる",
          },
          {
            q: "(3) 記述",
            a: "晴れて乾燥していることが多い。",
            note: "山脈で雪を降らせたあと山を越えて乾いた風が吹くため",
          },
        ],
      },
      {
        heading: "3（台風）",
        items: [
          { q: "(1)", a: "最大風速", note: "17.2 m/s 以上が基準" },
          { q: "(2)", a: "前線", note: "温帯低気圧には前線あり／熱帯低気圧（台風）は前線なし" },
          { q: "(3)", a: "太平洋高気圧（小笠原高気圧）" },
          { q: "(4)", a: "積乱雲", note: "激しい上昇気流 → 垂直に発達する雲＝積乱雲" },
        ],
      },
    ],
  },
};

export function TryItVideoSection() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <section className={styles.videoGrid}>
      {TRY_IT_VIDEOS.map((v) => {
        const isPlaying = playingId === v.id;
        return (
          <article key={v.id} className={styles.videoCard}>
            <div className={styles.videoThumbWrap}>
              {isPlaying ? (
                <iframe
                  src={`https://www.youtube.com/embed/${v.youtubeId}?autoplay=1`}
                  title={v.title}
                  className={styles.videoIframe}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  className={styles.thumbBtn}
                  onClick={() => setPlayingId(v.id)}
                  aria-label={`${v.title}をページ内で再生`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`}
                    alt={v.title}
                    className={styles.thumbImg}
                  />
                  <span className={styles.playOverlay}>
                    <Play size={22} fill="#ffffff" />
                  </span>
                  <span className={styles.durBadge}>{v.duration}</span>
                </button>
              )}
            </div>

            <div className={styles.videoBody}>
              <div className={styles.videoMeta}>
                <span className={styles.ytBadge}>
                  <PlayCircle size={13} /> Try IT 公式
                </span>
                <span className={styles.scopeChip}>{v.scope}</span>
              </div>
              <h3 className={styles.videoTitle}>{v.title}</h3>
              <p className={styles.videoDesc}>{v.summary}</p>
              <div className={styles.videoActions}>
                <button
                  type="button"
                  className={styles.inlinePlayBtn}
                  onClick={() => setPlayingId(isPlaying ? null : v.id)}
                >
                  <Play size={14} />
                  {isPlaying ? "サムネに戻す" : "ここで再生"}
                </button>
                <a
                  href={`https://www.youtube.com/watch?v=${v.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ytLinkBtn}
                >
                  YouTubeで開く <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export function AnswerCheatSheet() {
  const [activeTab, setActiveTab] = useState<AnswerTab>("p105");
  const [revealed, setRevealed] = useState<boolean>(false);

  const current = ANSWER_TABS[activeTab];

  return (
    <section className={styles.ansWrap}>
      <div className={styles.ansControlBar}>
        <div className={styles.ansTabGroup} role="tablist" aria-label="問題ページ切替">
          {(["p105", "p106", "p107"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
              className={`${styles.ansTabBtn} ${
                activeTab === key ? styles.ansTabBtnActive : ""
              }`}
              onClick={() => setActiveTab(key)}
            >
              {ANSWER_TABS[key].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          className={`${styles.revealToggleBtn} ${
            revealed ? styles.revealToggleActive : ""
          }`}
          onClick={() => setRevealed((prev) => !prev)}
        >
          {revealed ? <Eye size={15} /> : <EyeOff size={15} />}
          {revealed ? "解答を表示中（クリックで隠す）" : "解答・解説を表示する"}
        </button>
      </div>

      <div className={styles.ansCard}>
        <div className={styles.ansCardHead}>
          <div>
            <h3>
              <CheckCircle2 size={18} color="#0d9488" />
              {current.label}
            </h3>
            <p>{current.subtitle}</p>
          </div>
        </div>

        <div className={styles.ansGroups}>
          {current.groups.map((grp) => (
            <div key={grp.heading} className={styles.ansGroup}>
              <div className={styles.ansGroupTitle}>{grp.heading}</div>
              <div className={styles.ansList}>
                {grp.items.map((it) => (
                  <div key={it.q} className={styles.ansRow}>
                    <span className={styles.ansQ}>{it.q}</span>
                    {revealed ? (
                      <div className={styles.ansValWrap}>
                        <strong className={styles.ansVal}>{it.a}</strong>
                        {it.note && <span className={styles.ansNote}>※ {it.note}</span>}
                      </div>
                    ) : (
                      <span className={styles.ansHidden}>
                        （上の「解答・解説を表示する」で表示）
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
