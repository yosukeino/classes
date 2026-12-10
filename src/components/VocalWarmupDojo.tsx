"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeftRight,
  CheckCircle2,
  Flame,
  Music,
  Pause,
  Play,
  RotateCcw,
  Timer,
  Volume2,
  Wind,
} from "lucide-react";
import {
  playChime,
  playMetronomeTick,
  playPianoNote,
  playVocalClip,
  stopSpeaking,
} from "@/lib/vocal-audio";
import styles from "./VocalWarmupDojo.module.css";

type DrillTab = "articulators" | "twisters" | "scale" | "mikado";

const KEY_OPTIONS = [
  { label: "C (ド)", rootMidi: 60 },
  { label: "C#", rootMidi: 61 },
  { label: "D (レ)", rootMidi: 62 },
  { label: "Eb", rootMidi: 63 },
  { label: "E (ミ)", rootMidi: 64 },
  { label: "F (ファ)", rootMidi: 65 },
  { label: "G (ソ)", rootMidi: 67 },
];

const MOMMY_SYLLABLES = [
  { text: "Mom-", solfege: "ド", offset: 0, lift: 0 },
  { text: "my", solfege: "レ", offset: 2, lift: 8 },
  { text: "made", solfege: "ミ", offset: 4, lift: 16 },
  { text: "me", solfege: "ファ", offset: 5, lift: 22 },
  { text: "mash", solfege: "ソ", offset: 7, lift: 28 },
  { text: "my", solfege: "ファ", offset: 5, lift: 22 },
  { text: "M", solfege: "ミ", offset: 4, lift: 16 },
  { text: "&", solfege: "レ", offset: 2, lift: 8 },
  { text: "M's!", solfege: "ド", offset: 0, lift: 0 },
];

const SCALE_CONSONANTS = [
  { c: "M", label: "M（両唇・鼻に響かせる）", tip: "唇を軽く閉じて鼻の奥に響きを集める" },
  { c: "P", label: "P（無声破裂音）", tip: "唇から息を「パッ」と鋭く弾く" },
  { c: "B", label: "B（有声破裂音）", tip: "声帯を鳴らしながら唇をしっかり弾く" },
  { c: "T", label: "T（舌先の弾き）", tip: "上の歯ぐきの裏を舌先で鋭く叩く" },
  { c: "D", label: "D（有声の舌先）", tip: "Tの位置で声を乗せてクリアに出す" },
  { c: "K", label: "K（舌の奥）", tip: "舌の奥と上あごの奥で息を弾く" },
  { c: "G", label: "G（有声・舌の奥）", tip: "Kの位置で喉を締めずに響かせる" },
  { c: "L", label: "L（明るい舌先）", tip: "舌先を上の歯の裏に当てて滑らかに離す" },
  { c: "R", label: "R（舌を引く共鳴）", tip: "舌先をどこにも触れず奥に引いて響かせる" },
];

const VOWEL_ENDINGS = [
  { suffix: "ah", kana: "アー", ipa: "/ɑː/", offset: 0, solfege: "ド" },
  { suffix: "ay", kana: "エイ", ipa: "/eɪ/", offset: 2, solfege: "レ" },
  { suffix: "ee", kana: "イー", ipa: "/iː/", offset: 4, solfege: "ミ" },
  { suffix: "oh", kana: "オー", ipa: "/oʊ/", offset: 5, solfege: "ファ" },
  { suffix: "oo", kana: "ウー", ipa: "/uː/", offset: 7, solfege: "ソ" },
];

const MIKADO_LINES = [
  {
    en: "To sit in solemn silence in a dull, dark dock,",
    jp: "薄暗く陰気な被告人席に、厳粛な静寂の中で座り、",
    focus: "S音・D音・K音の語尾をはっきり",
  },
  {
    en: "In a pestilential prison, with a life-long lock,",
    jp: "疫病の満ちる牢獄で、一生解けぬ錠をかけられ、",
    focus: "P音の破裂とL音・K音を崩さず",
  },
  {
    en: "Awaiting the sensation of a short, sharp shock,",
    jp: "短く鋭い衝撃の感覚を待ちわびる、",
    focus: "S音とSH音・T/P/K語尾をクリアに",
  },
  {
    en: "From a cheap and chippy chopper on a big black block!",
    jp: "大きくて黒い処刑台の上の、安物で欠けた斧からの！",
    focus: "CH音・P音・B音・CK語尾を一気に言い切る",
  },
];

const MIKADO_FULL_TEXT = MIKADO_LINES.map((l) => l.en).join(" ");

function renderHighlightedConsonants(text: string, mode: "over" | "rl" | "kn") {
  return text.split("").map((ch, idx) => {
    const lower = ch.toLowerCase();
    if (mode === "rl") {
      if (lower === "r") {
        return (
          <span key={idx} className={styles.hlRoseLine}>
            {ch}
          </span>
        );
      }
      if (lower === "l") {
        return (
          <span key={idx} className={styles.hlBlueLine}>
            {ch}
          </span>
        );
      }
    } else if (mode === "kn") {
      if (lower === "k" || lower === "q") {
        return (
          <span key={idx} className={styles.hlAmberLine}>
            {ch}
          </span>
        );
      }
      if (lower === "n" || lower === "t" || lower === "d") {
        return (
          <span key={idx} className={styles.hlCyan}>
            {ch}
          </span>
        );
      }
    } else if (mode === "over") {
      if (["t", "d", "k", "p"].includes(lower)) {
        return (
          <span key={idx} className={styles.hlRose}>
            {ch}
          </span>
        );
      }
      if (lower === "s") {
        return (
          <span key={idx} className={styles.hlIndigo}>
            {ch}
          </span>
        );
      }
    }
    return <span key={idx}>{ch}</span>;
  });
}

export function VocalWarmupDojo() {
  const [activeTab, setActiveTab] = useState<DrillTab>("articulators");
  const [completedDrills, setCompletedDrills] = useState<Record<DrillTab, boolean>>({
    articulators: false,
    twisters: false,
    scale: false,
    mikado: false,
  });

  // Menu 1: Articulators
  const [isReversed, setIsReversed] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [activeOrganIdx, setActiveOrganIdx] = useState<number | null>(null);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);

  // Menu 2: Mommy scale & Tongue Twisters
  const [mommyKeyIdx, setMommyKeyIdx] = useState<number>(0);
  const [mommyPlayingIdx, setMommyPlayingIdx] = useState<number | null>(null);
  const mommyTimersRef = useRef<number[]>([]);

  const [bpm, setBpm] = useState<number>(96);
  const [metronomeOn, setMetronomeOn] = useState<boolean>(false);
  const [beatStep, setBeatStep] = useState<number>(0);
  const [twisterReps, setTwisterReps] = useState<{ ny: number; rl: number }>({
    ny: 0,
    rl: 0,
  });

  // Menu 3: Mah May Mee Moh Moo scale
  const [selectedConsonantIdx, setSelectedConsonantIdx] = useState<number>(0);
  const [scaleKeyIdx, setScaleKeyIdx] = useState<number>(0);
  const [scalePattern, setScalePattern] = useState<"ascending" | "unison">("ascending");
  const [scalePlayingIdx, setScalePlayingIdx] = useState<number | null>(null);
  const scaleTimersRef = useRef<number[]>([]);

  // Menu 4: Mikado one-breath challenge
  const [showMikadoJp, setShowMikadoJp] = useState<boolean>(true);
  const [highlightMikadoConsonants, setHighlightMikadoConsonants] = useState<boolean>(true);
  const [breathRunning, setBreathRunning] = useState<boolean>(false);
  const [breathMs, setBreathMs] = useState<number>(0);
  const [bestBreathMs, setBestBreathMs] = useState<number | null>(null);
  const breathStartRef = useRef<number>(0);

  const completedCount = Object.values(completedDrills).filter(Boolean).length;

  const toggleCompleted = useCallback((tab: DrillTab) => {
    setCompletedDrills((prev) => {
      const next = { ...prev, [tab]: !prev[tab] };
      const allDone = Object.values(next).every(Boolean);
      if (allDone && !Object.values(prev).every(Boolean)) {
        playChime("allDone");
      } else if (next[tab]) {
        playChime("done");
      } else {
        playChime("click");
      }
      return next;
    });
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
      mommyTimersRef.current.forEach((id) => window.clearTimeout(id));
      scaleTimersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (!metronomeOn) {
      setBeatStep(0);
      return;
    }
    const intervalMs = Math.round((60 / bpm) * 1000);
    let step = 0;
    playMetronomeTick(true);
    setBeatStep(1);

    const id = window.setInterval(() => {
      step = (step + 1) % 4;
      playMetronomeTick(step === 0);
      setBeatStep(step + 1);
    }, intervalMs);

    return () => window.clearInterval(id);
  }, [metronomeOn, bpm]);

  useEffect(() => {
    if (!breathRunning) return;
    breathStartRef.current = performance.now();
    const id = window.setInterval(() => {
      setBreathMs(performance.now() - breathStartRef.current);
    }, 50);
    return () => window.clearInterval(id);
  }, [breathRunning]);

  const playClipWithStatus = useCallback(
    (clipName: string, fallbackText: string, rate = 1.0, onEnd?: () => void) => {
      playVocalClip(clipName, fallbackText, {
        rate,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          onEnd?.();
        },
      });
    },
    []
  );

  const playArticulatorPhrase = (bothDirections: boolean) => {
    stopSpeaking();
    const forward = "The lips, the teeth, the tip of the tongue.";
    const backward = "The tip of the tongue, the teeth, the lips.";

    const animateOrgans = (reverse: boolean) => {
      const order = reverse ? [2, 1, 0] : [0, 1, 2];
      const stepMs = Math.round(780 / speechRate);
      setActiveOrganIdx(order[0]);
      window.setTimeout(() => setActiveOrganIdx(order[1]), stepMs);
      window.setTimeout(() => setActiveOrganIdx(order[2]), stepMs * 2);
      window.setTimeout(() => setActiveOrganIdx(null), stepMs * 3 + 250);
    };

    if (bothDirections) {
      setIsReversed(false);
      animateOrgans(false);
      playVocalClip("lips-forward", forward, {
        rate: speechRate,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsReversed(true);
          animateOrgans(true);
          playClipWithStatus("lips-backward", backward, speechRate);
        },
      });
    } else {
      animateOrgans(isReversed);
      playClipWithStatus(
        isReversed ? "lips-backward" : "lips-forward",
        isReversed ? backward : forward,
        speechRate
      );
    }
  };

  const playMommyScale = () => {
    mommyTimersRef.current.forEach((id) => window.clearTimeout(id));
    mommyTimersRef.current = [];
    const rootMidi = KEY_OPTIONS[mommyKeyIdx].rootMidi;
    const noteGapMs = 310;

    MOMMY_SYLLABLES.forEach((syl, idx) => {
      const tid = window.setTimeout(() => {
        setMommyPlayingIdx(idx);
        const isLast = idx === MOMMY_SYLLABLES.length - 1;
        playPianoNote(rootMidi + syl.offset, isLast ? 0.65 : 0.34, 0.24);
      }, idx * noteGapMs);
      mommyTimersRef.current.push(tid);
    });

    const endTid = window.setTimeout(() => {
      setMommyPlayingIdx(null);
    }, MOMMY_SYLLABLES.length * noteGapMs + 420);
    mommyTimersRef.current.push(endTid);
  };

  const playVowelScale = () => {
    scaleTimersRef.current.forEach((id) => window.clearTimeout(id));
    scaleTimersRef.current = [];
    const rootMidi = KEY_OPTIONS[scaleKeyIdx].rootMidi;
    const noteGapMs = 540;

    VOWEL_ENDINGS.forEach((v, idx) => {
      const tid = window.setTimeout(() => {
        setScalePlayingIdx(idx);
        const midi =
          scalePattern === "ascending" ? rootMidi + v.offset : rootMidi;
        const isLast = idx === VOWEL_ENDINGS.length - 1;
        playPianoNote(midi, isLast ? 0.85 : 0.52, 0.24);
      }, idx * noteGapMs);
      scaleTimersRef.current.push(tid);
    });

    const endTid = window.setTimeout(() => {
      setScalePlayingIdx(null);
    }, VOWEL_ENDINGS.length * noteGapMs + 550);
    scaleTimersRef.current.push(endTid);
  };

  const selectedConsonant = SCALE_CONSONANTS[selectedConsonantIdx];
  const vowelPhraseText = VOWEL_ENDINGS.map(
    (v) => `${selectedConsonant.c}${v.suffix}`
  ).join(", ");

  const organs = [
    {
      id: 0,
      emoji: "👄",
      en: "The lips",
      jp: "唇（くちびる）",
      tip: "唇をしっかり突き出して閉じる・開く",
    },
    {
      id: 1,
      emoji: "🦷",
      en: "the teeth",
      jp: "歯（は）",
      tip: "th の音で舌先を上の歯に軽く当てる",
    },
    {
      id: 2,
      emoji: "👅",
      en: "the tip of the tongue",
      jp: "舌先（したさき）",
      tip: "t の破裂音を舌先でキレよく弾く",
    },
  ];
  const displayedOrgans = isReversed ? [...organs].reverse() : organs;

  return (
    <div className={styles.shell}>
      {/* Progress bar */}
      <div className={styles.progressBarRow}>
        <span className={styles.progressText}>
          <span>今日の英語ウォームアップ進捗</span>
          <span
            className={`${styles.progressBadge} ${
              completedCount === 4 ? styles.progressBadgeAll : ""
            }`}
          >
            {completedCount} / 4 メニュー完了
          </span>
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          {isSpeaking ? (
            <button
              type="button"
              onClick={() => {
                stopSpeaking();
                setIsSpeaking(false);
              }}
              className={`${styles.actionBtn} ${styles.btnRose}`}
              style={{ padding: "5px 11px", fontSize: "12px" }}
            >
              <Pause size={13} />
              音声を停止
            </button>
          ) : (
            <span style={{ fontSize: "12px", color: "var(--muted)", fontWeight: 600 }}>
              ※ ネイティブ英語MP3音声＆内蔵ピアノ音階でそのまま再生できます
            </span>
          )}
        </div>
      </div>

      {/* 4 Menu Tabs */}
      <div className={styles.menuTabs} role="tablist" aria-label="発声メニュー切替">
        {[
          {
            id: "articulators" as DrillTab,
            num: "MENU 01",
            title: "唇・歯・舌先",
            sub: "The lips, the teeth...",
            activeClass: styles.tabActiveRose,
          },
          {
            id: "twisters" as DrillTab,
            num: "MENU 02",
            title: "子音＆早口言葉",
            sub: "M&M's / New York / R・L",
            activeClass: styles.tabActiveAmber,
          },
          {
            id: "scale" as DrillTab,
            num: "MENU 03",
            title: "5母音スケール",
            sub: "Mah May Mee Moh Moo",
            activeClass: styles.tabActiveTeal,
          },
          {
            id: "mikado" as DrillTab,
            num: "MENU 04",
            title: "長文・一息挑戦",
            sub: "英語版「外郎売」ミカド",
            activeClass: styles.tabActiveViolet,
          },
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          const isDone = completedDrills[tab.id];
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                setMetronomeOn(false);
              }}
              className={`${styles.menuTab} ${isActive ? tab.activeClass : ""}`}
            >
              <div className={styles.menuTabTop}>
                <span className={styles.menuTabNum}>{tab.num}</span>
                {isDone && <CheckCircle2 size={16} color="#15803d" />}
              </div>
              <div className={styles.menuTabTitle}>{tab.title}</div>
              <div className={styles.menuTabSub}>{tab.sub}</div>
            </button>
          );
        })}
      </div>

      {/* ================= MENU 01: ARTICULATORS ================= */}
      {activeTab === "articulators" && (
        <section className={styles.drillCard}>
          <div className={styles.drillHeader}>
            <div>
              <span className="badge badge-blue">
                MENU 01｜調音器官（Articulators）の基礎ウォームアップ
              </span>
              <h2 className={styles.drillTitle}>唇・舌・あごをほぐす定番フレーズ</h2>
              <p className={styles.drillSub}>
                日本の「あえいうえおあお」に最も近い、口まわりの筋肉を起こす演劇の定番練習です。
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleCompleted("articulators")}
              className={`${styles.actionBtn} ${
                completedDrills.articulators ? styles.btnDone : styles.btnLight
              }`}
            >
              <CheckCircle2 size={15} />
              <span>
                {completedDrills.articulators ? "完了済み！" : "練習完了にする"}
              </span>
            </button>
          </div>

          <div className={styles.drillBody}>
            <div className={styles.phraseStage}>
              <div className={styles.phraseModeLabel}>
                {isReversed ? "REVERSE MODE（逆順）" : "FORWARD MODE（順方向）"}
              </div>
              <div className={styles.phraseEn}>
                {isReversed
                  ? "The tip of the tongue, the teeth, the lips."
                  : "The lips, the teeth, the tip of the tongue."}
              </div>
              <div className={styles.phraseJp}>
                {isReversed ? "（舌先、歯、唇）" : "（唇、歯、舌先）"}
              </div>
            </div>

            <div className={styles.organGrid}>
              {displayedOrgans.map((organ, i) => {
                const isLit = activeOrganIdx === organ.id;
                return (
                  <div
                    key={organ.id}
                    className={`${styles.organCard} ${
                      isLit ? styles.organCardLit : ""
                    }`}
                  >
                    <div className={styles.organTop}>
                      <span className={styles.organEmoji}>{organ.emoji}</span>
                      <span className={styles.organStep}>STEP {i + 1}</span>
                    </div>
                    <div className={styles.organEn}>{organ.en}</div>
                    <div className={styles.organJp}>{organ.jp}</div>
                    <div className={styles.organTip}>{organ.tip}</div>
                  </div>
                );
              })}
            </div>

            <div className={styles.controlStrip}>
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  onClick={() => playArticulatorPhrase(false)}
                  className={`${styles.actionBtn} ${styles.btnRose}`}
                >
                  <Volume2 size={16} />
                  お手本を聴く
                </button>
                <button
                  type="button"
                  onClick={() => playArticulatorPhrase(true)}
                  className={`${styles.actionBtn} ${styles.btnIndigo}`}
                >
                  <Play size={15} />
                  順 → 逆 を連続再生
                </button>
                <button
                  type="button"
                  onClick={() => setIsReversed((prev) => !prev)}
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <ArrowLeftRight size={15} />
                  {isReversed ? "順方向に戻す" : "逆順にする"}
                </button>
              </div>

              <div className={styles.chipGroup}>
                <span className={styles.chipLabel}>速度:</span>
                {[
                  { label: "0.75x ゆっくり", val: 0.75 },
                  { label: "1.0x 標準", val: 1.0 },
                  { label: "1.25x 速め", val: 1.25 },
                ].map((s) => (
                  <button
                    key={s.val}
                    type="button"
                    onClick={() => setSpeechRate(s.val)}
                    className={`${styles.chipBtn} ${
                      speechRate === s.val ? styles.chipBtnActive : ""
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= MENU 02: CONSONANTS & TONGUE TWISTERS ================= */}
      {activeTab === "twisters" && (
        <>
          <section className={styles.drillCard}>
            <div className={styles.drillHeader}>
              <div>
                <span className="badge badge-blue">
                  MENU 02-A｜両唇音 M ＆ ピアノ音階トレーニング
                </span>
                <h2 className={styles.drillTitle}>
                  Mommy made me mash my M&amp;M&apos;s.
                </h2>
                <p className={styles.drillSub}>
                  （ママが僕にM&amp;M&apos;sをつぶさせた）— ドレミファソファミレドの音階に乗せて唇をしっかり開閉！
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleCompleted("twisters")}
                className={`${styles.actionBtn} ${
                  completedDrills.twisters ? styles.btnDone : styles.btnLight
                }`}
              >
                <CheckCircle2 size={15} />
                <span>
                  {completedDrills.twisters ? "MENU 02 完了済み" : "MENU 02 を完了にする"}
                </span>
              </button>
            </div>

            <div className={styles.drillBody}>
              <div className={styles.archGrid}>
                {MOMMY_SYLLABLES.map((syl, idx) => {
                  const isLit = mommyPlayingIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setMommyPlayingIdx(idx);
                        playPianoNote(
                          KEY_OPTIONS[mommyKeyIdx].rootMidi + syl.offset,
                          0.45,
                          0.24
                        );
                        window.setTimeout(() => setMommyPlayingIdx(null), 350);
                      }}
                      className={`${styles.archNoteBtn} ${
                        isLit ? styles.archNoteLit : ""
                      }`}
                      style={{ marginBottom: `${syl.lift}px` }}
                    >
                      <div className={styles.solfege}>{syl.solfege}</div>
                      <div className={styles.syllableText}>{syl.text}</div>
                    </button>
                  );
                })}
              </div>

              <div className={styles.controlStrip}>
                <div className={styles.btnGroup}>
                  <button
                    type="button"
                    onClick={playMommyScale}
                    className={`${styles.actionBtn} ${styles.btnAmber}`}
                  >
                    <Music size={16} />
                    ピアノ音階ガイドを鳴らす
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      playClipWithStatus(
                        "mommy",
                        "Mommy made me mash my M and M's.",
                        0.95
                      )
                    }
                    className={`${styles.actionBtn} ${styles.btnLight}`}
                  >
                    <Volume2 size={15} />
                    英語で聴く
                  </button>
                </div>

                <div className={styles.chipGroup}>
                  <span className={styles.chipLabel}>キー移調:</span>
                  {KEY_OPTIONS.map((k, idx) => (
                    <button
                      key={k.label}
                      type="button"
                      onClick={() => {
                        setMommyKeyIdx(idx);
                        playPianoNote(k.rootMidi, 0.35, 0.18);
                      }}
                      className={`${styles.chipBtn} ${
                        mommyKeyIdx === idx ? styles.chipBtnActive : ""
                      }`}
                    >
                      {k.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Metronome Bar */}
          <div className={styles.metronomeBar}>
            <div className={styles.btnGroup}>
              <button
                type="button"
                onClick={() => setMetronomeOn((v) => !v)}
                className={`${styles.actionBtn} ${
                  metronomeOn ? styles.btnRose : styles.btnTeal
                }`}
              >
                {metronomeOn ? <Pause size={15} /> : <Play size={15} />}
                <span>{metronomeOn ? "メトロノーム停止" : "メトロノーム開始"}</span>
              </button>
              <div className={styles.beatDots} aria-hidden="true">
                {[1, 2, 3, 4].map((b) => (
                  <span
                    key={b}
                    className={`${styles.beatDot} ${
                      metronomeOn && beatStep === b
                        ? b === 1
                          ? styles.beatDotAccent
                          : styles.beatDotActive
                        : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className={styles.chipGroup}>
              <span className={styles.bpmText}>BPM {bpm}</span>
              {[72, 96, 116, 136].map((val) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setBpm(val)}
                  className={`${styles.bpmChip} ${
                    bpm === val ? styles.bpmChipActive : ""
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          {/* 2 Tongue Twister Cards */}
          <div className={styles.twisterGrid}>
            <article className={styles.twisterCard}>
              <div>
                <span className="badge badge-teal">
                  MENU 02-B｜舌の奥 (k) ↔ 前 (n/t/d) 高速切替
                </span>
                <h3 className={styles.twisterPhrase}>
                  {renderHighlightedConsonants(
                    "Unique New York, you know you need unique New York.",
                    "kn"
                  )}
                </h3>
                <p className={styles.twisterDesc} style={{ marginTop: "8px" }}>
                  （ユニークなニューヨーク、君にはユニークなニューヨークが必要だと分かっているだろう）
                  <br />
                  <strong style={{ color: "#b45309" }}>橙：舌の奥 (k/q)</strong> ／{" "}
                  <strong style={{ color: "#0891b2" }}>青：舌の前 (n/t/d)</strong>
                </p>
              </div>
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus(
                      "new-york",
                      "Unique New York, you know you need unique New York.",
                      0.82
                    )
                  }
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <Volume2 size={14} />
                  ゆっくり
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus(
                      "new-york",
                      "Unique New York, you know you need unique New York.",
                      1.15
                    )
                  }
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <Volume2 size={14} />
                  速め
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playChime("click");
                    setTwisterReps((p) => ({ ...p, ny: p.ny + 1 }));
                  }}
                  className={`${styles.actionBtn} ${styles.btnTeal}`}
                  style={{ marginLeft: "auto" }}
                >
                  <Flame size={14} />
                  言えた！ ({twisterReps.ny}回)
                </button>
              </div>
            </article>

            <article className={styles.twisterCard}>
              <div>
                <span className="badge badge-blue">
                  MENU 02-C｜R と L の切り替え ＆ 舌先の弾き
                </span>
                <h3 className={styles.twisterPhrase}>
                  {renderHighlightedConsonants("Red leather, yellow leather.", "rl")}
                </h3>
                <p className={styles.twisterDesc} style={{ marginTop: "8px" }}>
                  （赤い革、黄色い革）— 一定のリズムを保ちながら、少しずつ速度を上げて3回連続で挑戦！
                  <br />
                  <strong style={{ color: "#e11d48" }}>赤：R（舌を引く）</strong> ／{" "}
                  <strong style={{ color: "#2563eb" }}>青：L（歯の裏に当てる）</strong>
                </p>
              </div>
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus(
                      "red-leather-2",
                      "Red leather, yellow leather. Red leather, yellow leather.",
                      0.85
                    )
                  }
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <Volume2 size={14} />
                  ゆっくり×2
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus(
                      "red-leather-3",
                      "Red leather, yellow leather. Red leather, yellow leather. Red leather, yellow leather.",
                      1.15
                    )
                  }
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <Volume2 size={14} />
                  高速×3
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playChime("click");
                    setTwisterReps((p) => ({ ...p, rl: p.rl + 1 }));
                  }}
                  className={`${styles.actionBtn} ${styles.btnRose}`}
                  style={{ marginLeft: "auto" }}
                >
                  <Flame size={14} />
                  言えた！ ({twisterReps.rl}回)
                </button>
              </div>
            </article>
          </div>
        </>
      )}

      {/* ================= MENU 03: 5-VOWEL RESONANCE SCALE ================= */}
      {activeTab === "scale" && (
        <section className={styles.drillCard}>
          <div className={styles.drillHeader}>
            <div>
              <span className="badge badge-teal">
                MENU 03｜英語版の「あえいうえおあお」
              </span>
              <h2 className={styles.drillTitle}>
                母音と共鳴を広げるスケール練習（Mah, May, Mee, Moh, Moo）
              </h2>
              <p className={styles.drillSub}>
                子音を入れ替えながら5つの基本母音を発声し、顎の力を抜いて響きを一定に保ちます。
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleCompleted("scale")}
              className={`${styles.actionBtn} ${
                completedDrills.scale ? styles.btnDone : styles.btnLight
              }`}
            >
              <CheckCircle2 size={15} />
              <span>{completedDrills.scale ? "完了済み！" : "練習完了にする"}</span>
            </button>
          </div>

          <div className={styles.drillBody}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  gap: "6px",
                  fontSize: "13px",
                  fontWeight: 800,
                }}
              >
                <span>① 子音を選ぶ（五十音の行を変えるイメージ）</span>
                <span style={{ color: "#0f766e" }}>{selectedConsonant.label}</span>
              </div>

              <div className={styles.consonantRow}>
                {SCALE_CONSONANTS.map((item, idx) => (
                  <button
                    key={item.c}
                    type="button"
                    onClick={() => setSelectedConsonantIdx(idx)}
                    className={`${styles.consonantBtn} ${
                      selectedConsonantIdx === idx ? styles.consonantBtnActive : ""
                    }`}
                  >
                    {item.c}
                  </button>
                ))}
              </div>

              <div className={styles.tipBanner}>
                <strong>発声ポイント：</strong>
                {selectedConsonant.tip}。顎の力を抜き、口腔内の響き（Resonance）を一定に保つのがコツです。
              </div>
            </div>

            <div className={styles.vowelGrid}>
              {VOWEL_ENDINGS.map((v, idx) => {
                const isLit = scalePlayingIdx === idx;
                const syllable = `${selectedConsonant.c}${v.suffix}`;
                return (
                  <button
                    key={v.suffix}
                    type="button"
                    onClick={() => {
                      setScalePlayingIdx(idx);
                      const midi =
                        scalePattern === "ascending"
                          ? KEY_OPTIONS[scaleKeyIdx].rootMidi + v.offset
                          : KEY_OPTIONS[scaleKeyIdx].rootMidi;
                      playPianoNote(midi, 0.55, 0.24);
                      window.setTimeout(() => setScalePlayingIdx(null), 480);
                    }}
                    className={`${styles.vowelTile} ${
                      isLit ? styles.vowelTileLit : ""
                    }`}
                  >
                    <div className={styles.solfege}>
                      {scalePattern === "ascending" ? v.solfege : "同音"}
                    </div>
                    <div className={styles.vowelBig}>{syllable}</div>
                    <div className={styles.vowelKana}>{v.kana}</div>
                    <div className={styles.vowelIpa}>{v.ipa}</div>
                  </button>
                );
              })}
            </div>

            <div className={styles.controlStrip}>
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  onClick={playVowelScale}
                  className={`${styles.actionBtn} ${styles.btnTeal}`}
                >
                  <Music size={16} />
                  ピアノガイド再生
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus(
                      `scale-${selectedConsonant.c.toLowerCase()}`,
                      vowelPhraseText,
                      0.95
                    )
                  }
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <Volume2 size={15} />
                  英語で聴く
                </button>
                <div className={styles.chipGroup}>
                  <button
                    type="button"
                    onClick={() => setScalePattern("ascending")}
                    className={`${styles.chipBtn} ${
                      scalePattern === "ascending" ? styles.chipBtnActive : ""
                    }`}
                  >
                    音階（ド〜ソ）
                  </button>
                  <button
                    type="button"
                    onClick={() => setScalePattern("unison")}
                    className={`${styles.chipBtn} ${
                      scalePattern === "unison" ? styles.chipBtnActive : ""
                    }`}
                  >
                    同音キープ
                  </button>
                </div>
              </div>

              <div className={styles.chipGroup}>
                <span className={styles.chipLabel}>キー:</span>
                {KEY_OPTIONS.map((k, idx) => (
                  <button
                    key={k.label}
                    type="button"
                    onClick={() => {
                      setScaleKeyIdx(idx);
                      playPianoNote(k.rootMidi, 0.35, 0.18);
                    }}
                    className={`${styles.chipBtn} ${
                      scaleKeyIdx === idx ? styles.chipBtnActive : ""
                    }`}
                  >
                    {k.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= MENU 04: THE MIKADO (ONE-BREATH CHALLENGE) ================= */}
      {activeTab === "mikado" && (
        <section className={styles.drillCard}>
          <div className={styles.drillHeader}>
            <div>
              <span className="badge badge-blue">
                MENU 04｜英語版の「外郎売」・長文＆ブレスコントロール
              </span>
              <h2 className={styles.drillTitle}>
                『ミカド（The Mikado）』一息チャレンジ
              </h2>
              <p className={styles.drillSub}>
                ギルバート＆サリヴァンのオペレッタより。S音・D音・P音・語尾子音を崩さず一息で読み切ろう！
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleCompleted("mikado")}
              className={`${styles.actionBtn} ${
                completedDrills.mikado ? styles.btnDone : styles.btnLight
              }`}
            >
              <CheckCircle2 size={15} />
              <span>{completedDrills.mikado ? "完了済み！" : "練習完了にする"}</span>
            </button>
          </div>

          <div className={styles.drillBody}>
            <div className={styles.timerBar}>
              <div className={styles.timerLeft}>
                <span className={styles.timerIconBox} aria-hidden="true">
                  <Wind size={22} />
                </span>
                <div>
                  <div className={styles.timerLabel}>ワンブレス（一息）タイマー</div>
                  <div className={styles.timerValue}>
                    {(breathMs / 1000).toFixed(2)}s
                  </div>
                </div>
                {bestBreathMs !== null && (
                  <span className={styles.bestBadge}>
                    BEST {(bestBreathMs / 1000).toFixed(2)}s
                  </span>
                )}
              </div>

              <div className={styles.btnGroup}>
                {!breathRunning ? (
                  <button
                    type="button"
                    onClick={() => {
                      setBreathMs(0);
                      setBreathRunning(true);
                    }}
                    className={`${styles.actionBtn} ${styles.btnViolet}`}
                  >
                    <Timer size={15} />
                    息を吸ってスタート！
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setBreathRunning(false);
                      const finalMs = performance.now() - breathStartRef.current;
                      setBreathMs(finalMs);
                      setBestBreathMs((prev) =>
                        prev === null || finalMs < prev ? finalMs : prev
                      );
                      playChime("done");
                    }}
                    className={`${styles.actionBtn} ${styles.btnRose}`}
                  >
                    <Pause size={15} />
                    読み切った！（ストップ）
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setBreathRunning(false);
                    setBreathMs(0);
                  }}
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                  title="タイマーリセット"
                >
                  <RotateCcw size={15} />
                </button>
              </div>
            </div>

            <div className={styles.mikadoStack}>
              {MIKADO_LINES.map((line, idx) => (
                <div key={idx} className={styles.mikadoRow}>
                  <div>
                    <div className={styles.mikadoEn}>
                      {highlightMikadoConsonants
                        ? renderHighlightedConsonants(line.en, "over")
                        : line.en}
                    </div>
                    {showMikadoJp && (
                      <div className={styles.mikadoJp}>{line.jp}</div>
                    )}
                    <div className={styles.mikadoFocus}>🎯 {line.focus}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      playClipWithStatus(`mikado-${idx + 1}`, line.en, 0.95)
                    }
                    className={`${styles.actionBtn} ${styles.btnLight}`}
                    style={{ flexShrink: 0 }}
                  >
                    <Volume2 size={14} />
                    1行聴く
                  </button>
                </div>
              ))}
            </div>

            <div className={styles.controlStrip}>
              <div className={styles.btnGroup}>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus("mikado-full", MIKADO_FULL_TEXT, 0.85)
                  }
                  className={`${styles.actionBtn} ${styles.btnViolet}`}
                >
                  <Volume2 size={15} />
                  全文をゆっくり聴く (0.85x)
                </button>
                <button
                  type="button"
                  onClick={() =>
                    playClipWithStatus("mikado-full", MIKADO_FULL_TEXT, 1.05)
                  }
                  className={`${styles.actionBtn} ${styles.btnLight}`}
                >
                  <Volume2 size={15} />
                  標準スピードで聴く
                </button>
              </div>

              <div className={styles.checkOptions}>
                <label>
                  <input
                    type="checkbox"
                    checked={highlightMikadoConsonants}
                    onChange={(e) =>
                      setHighlightMikadoConsonants(e.target.checked)
                    }
                  />
                  <span>子音 (t/d/k/p/s) 色分け</span>
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={showMikadoJp}
                    onChange={(e) => setShowMikadoJp(e.target.checked)}
                  />
                  <span>和訳を表示</span>
                </label>
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
