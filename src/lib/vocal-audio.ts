/**
 * ボイストレーニング用オーディオエンジン
 * - 英語音声：事前生成したネイティブMP3（HTML5 Audio + playbackRate）を優先再生し、
 *   フォールバックとして Web Speech API（Chrome/Safari バグ対策済み）を使用
 * - ピアノ音階・メトロノーム・効果音：Web Audio API シンセサイザー
 */

let sharedCtx: AudioContext | null = null;
let activeAudioEl: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!sharedCtx) {
      const AudioContextClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioContextClass) return null;
      sharedCtx = new AudioContextClass();
    }
    if (sharedCtx.state === "suspended") {
      void sharedCtx.resume();
    }
    return sharedCtx;
  } catch {
    return null;
  }
}

export function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

/** やわらかいエレクトリックピアノ風の単音 */
export function playPianoNote(
  midi: number,
  durationSec = 0.42,
  volume = 0.24
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const scheduleNote = () => {
    const now = ctx.currentTime;
    const freq = midiToFreq(midi);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const gain2 = ctx.createGain();

    osc1.type = "triangle";
    osc1.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    gain2.gain.setValueAtTime(0.001, now);
    gain2.gain.linearRampToValueAtTime(volume * 0.28, now + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 0.6);

    osc1.connect(gain);
    osc2.connect(gain2);
    gain.connect(ctx.destination);
    gain2.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + durationSec + 0.02);
    osc2.stop(now + durationSec + 0.02);
  };

  if (ctx.state === "suspended") {
    ctx.resume().then(scheduleNote).catch(() => {});
  } else {
    scheduleNote();
  }
}

/** メトロノーム用クリック音 */
export function playMetronomeTick(accent = false): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "sine";
  const startFreq = accent ? 1150 : 820;
  osc.frequency.setValueAtTime(startFreq, now);
  osc.frequency.exponentialRampToValueAtTime(startFreq * 0.5, now + 0.045);

  gain.gain.setValueAtTime(accent ? 0.25 : 0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.055);
}

/** 達成・クリック時の軽い効果音 */
export function playChime(kind: "click" | "done" | "allDone"): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  if (kind === "click") {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.045);
    gain.gain.setValueAtTime(0.11, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.055);
    return;
  }

  const freqs =
    kind === "allDone"
      ? [523.25, 659.25, 783.99, 1046.5]
      : [659.25, 830.61, 987.77];

  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    const start = now + idx * 0.075;
    const dur = idx === freqs.length - 1 ? 0.45 : 0.24;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.22, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + dur + 0.02);
  });
}

function pickBestEnglishVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const enUSLocal = voices.find(
    (v) => v.lang.toLowerCase().startsWith("en-us") && v.localService
  );
  if (enUSLocal) return enUSLocal;

  const enLocal = voices.find(
    (v) => v.lang.toLowerCase().startsWith("en") && v.localService
  );
  if (enLocal) return enLocal;

  return (
    voices.find((v) => v.lang.toLowerCase().startsWith("en-us")) ||
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
    null
  );
}

/** フォールバック用 Web Speech API（Chrome/Safari バグ対策済み） */
function speakViaWebSpeech(
  text: string,
  rate = 0.9,
  onEnd?: () => void
): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onEnd?.();
    return;
  }
  const synth = window.speechSynthesis;
  const startSpeak = () => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = Math.max(0.5, Math.min(2.0, rate));
    const voice = pickBestEnglishVoice();
    if (voice) utter.voice = voice;

    // GC による途中停止を防ぐためモジュール変数で保持
    activeUtterance = utter;
    utter.onend = () => {
      if (activeUtterance === utter) activeUtterance = null;
      onEnd?.();
    };
    utter.onerror = () => {
      if (activeUtterance === utter) activeUtterance = null;
      onEnd?.();
    };

    if (synth.paused) synth.resume();
    synth.speak(utter);
  };

  if (synth.speaking || synth.pending) {
    synth.cancel();
    window.setTimeout(startSpeak, 60);
  } else {
    startSpeak();
  }
}

export function stopSpeaking(): void {
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
  activeUtterance = null;
}

/**
 * 事前生成した MP3 音声を HTML5 Audio で確実再生する（速度調整対応）。
 * 万一ロードできない場合のみ Web Speech API にフォールバック。
 */
export function playVocalClip(
  clipName: string,
  fallbackText: string,
  options?: {
    rate?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): void {
  const rate = options?.rate ?? 1.0;
  stopSpeaking();

  if (typeof window === "undefined") {
    options?.onEnd?.();
    return;
  }

  const audio = new Audio(`/audio/vocal/${clipName}.mp3`);
  audio.playbackRate = Math.max(0.5, Math.min(2.0, rate));
  // ピッチを保ったまま速度調整する（対応ブラウザ）
  const audioWithPitch = audio as HTMLAudioElement & {
    preservesPitch?: boolean;
    webkitPreservesPitch?: boolean;
  };
  audioWithPitch.preservesPitch = true;
  audioWithPitch.webkitPreservesPitch = true;

  activeAudioEl = audio;
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    if (activeAudioEl === audio) activeAudioEl = null;
    options?.onEnd?.();
  };

  audio.onended = finish;
  audio.onerror = () => {
    if (activeAudioEl === audio) activeAudioEl = null;
    speakViaWebSpeech(fallbackText, rate, options?.onEnd);
  };

  options?.onStart?.();
  const playPromise = audio.play();
  if (playPromise) {
    playPromise.catch(() => {
      if (activeAudioEl === audio) activeAudioEl = null;
      speakViaWebSpeech(fallbackText, rate, options?.onEnd);
    });
  }
}
