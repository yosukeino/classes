"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import styles from "./StarAnglesExplorer.module.css";

interface Pt {
  x: number;
  y: number;
}

type HeptKey = "A" | "B" | "C" | "D" | "E" | "F" | "G";
const HEPT_KEYS: HeptKey[] = ["A", "B", "C", "D", "E", "F", "G"];

const HEPT_COLORS: Record<HeptKey, string> = {
  A: "#ef4444", // Red
  B: "#2563eb", // Blue
  C: "#10b981", // Emerald
  D: "#f59e0b", // Amber
  E: "#8b5cf6", // Violet
  F: "#06b6d4", // Cyan
  G: "#ec4899", // Pink
};

function deg(radVal: number): number {
  return (radVal * 180) / Math.PI;
}

function rad(degVal: number): number {
  return (degVal * Math.PI) / 180;
}

function intersectLines(p1: Pt, p2: Pt, p3: Pt, p4: Pt): Pt {
  const a1 = p2.y - p1.y;
  const b1 = p1.x - p2.x;
  const c1 = a1 * p1.x + b1 * p1.y;

  const a2 = p4.y - p3.y;
  const b2 = p3.x - p4.x;
  const c2 = a2 * p3.x + b2 * p3.y;

  const det = a1 * b2 - a2 * b1;
  if (Math.abs(det) < 1e-6) {
    return { x: (p1.x + p3.x) / 2, y: (p1.y + p3.y) / 2 };
  }
  return {
    x: (b2 * c1 - b1 * c2) / det,
    y: (a1 * c2 - a2 * c1) / det,
  };
}

function rayAngle(from: Pt, to: Pt): number {
  return Math.atan2(to.y - from.y, to.x - from.x);
}

function interiorArc(vertex: Pt, p1: Pt, p2: Pt): { start: number; sweep: number } {
  const a1 = rayAngle(vertex, p1);
  const a2 = rayAngle(vertex, p2);
  let diff = a2 - a1;
  while (diff <= -Math.PI) diff += Math.PI * 2;
  while (diff > Math.PI) diff -= Math.PI * 2;
  if (diff >= 0) {
    return { start: a1, sweep: diff };
  }
  return { start: a2, sweep: -diff };
}

function wedgePath(
  cx: number,
  cy: number,
  radius: number,
  startRad: number,
  sweepRad: number
): string {
  const safeSweep = Math.max(0.01, Math.min(Math.PI * 1.99, sweepRad));
  const x1 = cx + radius * Math.cos(startRad);
  const y1 = cy + radius * Math.sin(startRad);
  const x2 = cx + radius * Math.cos(startRad + safeSweep);
  const y2 = cy + radius * Math.sin(startRad + safeSweep);
  const largeArc = safeSweep > Math.PI ? 1 : 0;
  return `M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpAngle(a: number, b: number, t: number): number {
  let diff = b - a;
  while (diff <= -Math.PI) diff += Math.PI * 2;
  while (diff > Math.PI) diff -= Math.PI * 2;
  return a + diff * t;
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function pointOnArcBisector(
  cx: number,
  cy: number,
  radius: number,
  startRad: number,
  sweepRad: number
): Pt {
  const mid = startRad + sweepRad / 2;
  return {
    x: cx + radius * Math.cos(mid),
    y: cy + radius * Math.sin(mid),
  };
}

const CENTER: Pt = { x: 280, y: 192 };
const BASE_R = 148;

function makeRegularHeptagram(): Record<HeptKey, Pt> {
  const pts = {} as Record<HeptKey, Pt>;
  HEPT_KEYS.forEach((k, i) => {
    const th = rad(-90 + (i * 360) / 7);
    pts[k] = {
      x: CENTER.x + BASE_R * Math.cos(th),
      y: CENTER.y + BASE_R * Math.sin(th),
    };
  });
  return pts;
}

const BASE_HEPT = makeRegularHeptagram();

const LOPSIDED_HEPT_PRESETS: Array<Record<HeptKey, Pt>> = [
  {
    A: { x: BASE_HEPT.A.x - 18, y: BASE_HEPT.A.y - 8 },
    B: { x: BASE_HEPT.B.x + 18, y: BASE_HEPT.B.y - 12 },
    C: { x: BASE_HEPT.C.x + 22, y: BASE_HEPT.C.y + 18 },
    D: { x: BASE_HEPT.D.x + 14, y: BASE_HEPT.D.y + 16 },
    E: { x: BASE_HEPT.E.x - 18, y: BASE_HEPT.E.y + 10 },
    F: { x: BASE_HEPT.F.x - 20, y: BASE_HEPT.F.y - 16 },
    G: { x: BASE_HEPT.G.x - 10, y: BASE_HEPT.G.y - 14 },
  },
  {
    A: { x: BASE_HEPT.A.x + 22, y: BASE_HEPT.A.y - 4 },
    B: { x: BASE_HEPT.B.x + 10, y: BASE_HEPT.B.y + 14 },
    C: { x: BASE_HEPT.C.x + 18, y: BASE_HEPT.C.y - 18 },
    D: { x: BASE_HEPT.D.x - 10, y: BASE_HEPT.D.y + 18 },
    E: { x: BASE_HEPT.E.x - 24, y: BASE_HEPT.E.y - 6 },
    F: { x: BASE_HEPT.F.x - 12, y: BASE_HEPT.F.y + 20 },
    G: { x: BASE_HEPT.G.x - 22, y: BASE_HEPT.G.y - 4 },
  },
];

const HEPT_STEPS = [
  {
    step: 0,
    badge: "STEP 0｜問題",
    title: "七芒星（2つ飛ばし）の7つの角の和は？",
    desc: "頂点を2つ飛ばしで結ぶ鋭い七芒星 {7/3} です。五芒星と同じように、外角の定理のリレーで7つすべてを上の三角形 △APQ に集めます！",
  },
  {
    step: 1,
    badge: "STEP 1｜右ルート① △HDG",
    title: "∠D と ∠G を交点 H（∠DHC）へ移す",
    desc: "まず △HDG に注目！外角の定理より、∠D（橙）＋∠G（ピンク）が交点 H の外角 ∠DHC にピタッと合体します。",
  },
  {
    step: 2,
    badge: "STEP 2｜右ルート② △HQC",
    title: "さらに ∠C を合流させて頂点 Q（∠AQP）へ！",
    desc: "次に △HQC に注目！H に集まった (∠D＋∠G) と ∠C（緑）が外角の定理で頂点 Q（∠AQP）へ移動し、3つの角が合体します！",
  },
  {
    step: 3,
    badge: "STEP 3｜左ルート① △IEB",
    title: "左側の △IEB で ∠B と ∠E を交点 I（∠EIF）へ",
    desc: "左側もまったく同じ！△IEB で ∠B（青）＋∠E（紫）が交点 I の外角 ∠EIF に合体します。",
  },
  {
    step: 4,
    badge: "STEP 4｜左ルート② △IPF",
    title: "さらに ∠F を合流させて頂点 P（∠APQ）へ！",
    desc: "△IPF で I の (∠B＋∠E) と ∠F（水色）が頂点 P（∠APQ）へ合体！これで右側3つ・左側3つの準備が整いました。",
  },
  {
    step: 5,
    badge: "STEP 5｜△APQ に7つ全員集合＝180°！",
    title: "7つの角すべてが △APQ の内角に集結！",
    desc: "頂点Aに1つ、Qに3つ、Pに3つ＝合計7つが1つの三角形 △APQ に勢ぞろい！下の半円でも一直線＝180°になることを確認しよう。",
  },
];

const STROKE_SEQUENCE: Array<{
  from: HeptKey;
  to: HeptKey;
  fromNum: number;
  toNum: number;
  note: string;
}> = [
  { from: "A", to: "D", fromNum: 1, toNum: 4, note: "1(A) → 4(D)：ほぼ真下に近い急角度！" },
  { from: "D", to: "G", fromNum: 4, toNum: 7, note: "4(D) → 7(G)：鋭く折り返して左上へ" },
  { from: "G", to: "C", fromNum: 7, toNum: 3, note: "7(G) → 3(C)：中心をかすめて右へ" },
  { from: "C", to: "F", fromNum: 3, toNum: 6, note: "3(C) → 6(F)：ここは真横の水平線！" },
  { from: "F", to: "B", fromNum: 6, toNum: 2, note: "6(F) → 2(B)：鋭く折り返して右上へ" },
  { from: "B", to: "E", fromNum: 2, toNum: 5, note: "2(B) → 5(E)：中心をかすめて左下へ" },
  { from: "E", to: "A", fromNum: 5, toNum: 1, note: "5(E) → 1(A)：元のAに戻って完成！" },
];

export function HeptagramPanel() {
  const [pts, setPts] = useState<Record<HeptKey, Pt>>(makeRegularHeptagram);
  const [lopsidedIdx, setLopsidedIdx] = useState(0);
  const [step, setStep] = useState(0);
  const [animT, setAnimT] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [showDegrees, setShowDegrees] = useState(true);
  const [draggingKey, setDraggingKey] = useState<HeptKey | null>(null);
  const [drawActive, setDrawActive] = useState(false);
  const [drawProgress, setDrawProgress] = useState(0); // 0..7 strokes
  const [drawTrigger, setDrawTrigger] = useState(0);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const prevStepRef = useRef(step);
  useEffect(() => {
    const prev = prevStepRef.current;
    prevStepRef.current = step;
    if (step === 0 || step < prev) {
      setAnimT(1);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();
    setAnimT(0);

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      setAnimT(easeInOutCubic(p));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step]);

  useEffect(() => {
    if (!playing) return;
    if (step >= 5) {
      const doneTimer = setTimeout(() => setPlaying(false), 1900);
      return () => clearTimeout(doneTimer);
    }
    const delay = step === 0 ? 1000 : 1950;
    const timer = setTimeout(() => setStep((s) => Math.min(5, s + 1)), delay);
    return () => clearTimeout(timer);
  }, [playing, step]);

  // One-stroke drawing animation (0 -> 7 strokes smoothly)
  useEffect(() => {
    if (!drawActive) return;
    let rafId = 0;
    const totalMs = 5200;
    const startTime = performance.now();
    setDrawProgress(0);

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const p = Math.min(7, (elapsed / totalMs) * 7);
      setDrawProgress(p);
      if (p < 7) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [drawActive, drawTrigger]);

  const geo = useMemo(() => {
    const { A, B, C, D, E, F, G } = pts;
    const H = intersectLines(A, D, G, C);
    const Q = intersectLines(A, D, F, C);
    const I = intersectLines(A, E, B, F);
    const P = intersectLines(A, E, F, C);

    const arcA = interiorArc(A, D, E);
    const arcB = interiorArc(B, E, F);
    const arcC = interiorArc(C, F, G);
    const arcD = interiorArc(D, G, A);
    const arcE = interiorArc(E, A, B);
    const arcF = interiorArc(F, B, C);
    const arcG = interiorArc(G, C, D);

    const arcDHC = interiorArc(H, D, C); // ∠D + ∠G
    const arcAQP = interiorArc(Q, A, P); // ∠D + ∠G + ∠C
    const arcEIF = interiorArc(I, E, F); // ∠B + ∠E
    const arcAPQ = interiorArc(P, A, Q); // ∠B + ∠E + ∠F

    const rawDegs: Record<HeptKey, number> = {
      A: deg(arcA.sweep),
      B: deg(arcB.sweep),
      C: deg(arcC.sweep),
      D: deg(arcD.sweep),
      E: deg(arcE.sweep),
      F: deg(arcF.sweep),
      G: deg(arcG.sweep),
    };

    // Display tenths (e.g. 25.7°) summing cleanly to 180.0°
    const tenths: Record<HeptKey, number> = {
      A: Math.round(rawDegs.A * 10),
      B: Math.round(rawDegs.B * 10),
      C: Math.round(rawDegs.C * 10),
      D: Math.round(rawDegs.D * 10),
      E: Math.round(rawDegs.E * 10),
      F: Math.round(rawDegs.F * 10),
      G: Math.round(rawDegs.G * 10),
    };
    const sumTenths =
      tenths.A + tenths.B + tenths.C + tenths.D + tenths.E + tenths.F + tenths.G;
    tenths.G += 1800 - sumTenths;

    const degDisplay: Record<HeptKey, string> = {
      A: (tenths.A / 10).toFixed(1),
      B: (tenths.B / 10).toFixed(1),
      C: (tenths.C / 10).toFixed(1),
      D: (tenths.D / 10).toFixed(1),
      E: (tenths.E / 10).toFixed(1),
      F: (tenths.F / 10).toFixed(1),
      G: (tenths.G / 10).toFixed(1),
    };

    return {
      A,
      B,
      C,
      D,
      E,
      F,
      G,
      H,
      Q,
      I,
      P,
      arcA,
      arcB,
      arcC,
      arcD,
      arcE,
      arcF,
      arcG,
      arcDHC,
      arcAQP,
      arcEIF,
      arcAPQ,
      degDisplay,
    };
  }, [pts]);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!draggingKey || !svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 560;
      const y = ((e.clientY - rect.top) / rect.height) * 456;

      // Clamp to a safe 32px radius around each base vertex so {7/3} topology stays intact
      const base = BASE_HEPT[draggingKey];
      const dx = x - base.x;
      const dy = y - base.y;
      const d = Math.hypot(dx, dy);
      const maxDist = 32;
      const nx = d > maxDist ? base.x + (dx / d) * maxDist : x;
      const ny = d > maxDist ? base.y + (dy / d) * maxDist : y;

      setPts((prev) => ({
        ...prev,
        [draggingKey]: { x: nx, y: ny },
      }));
    },
    [draggingKey]
  );

  const handleTogglePlay = () => {
    setDrawActive(false);
    if (playing) {
      setPlaying(false);
    } else {
      if (step >= 5) setStep(0);
      setPlaying(true);
    }
  };

  const handleStartDrawDemo = () => {
    setPlaying(false);
    setStep(0);
    setDrawActive(true);
    setDrawTrigger((n) => n + 1);
  };

  const currentStrokeIdx = Math.min(6, Math.floor(drawProgress));
  const currentStrokeFrac = Math.min(1, Math.max(0, drawProgress - currentStrokeIdx));
  const currentStrokeInfo = STROKE_SEQUENCE[currentStrokeIdx];
  const drawFinished = drawActive && drawProgress >= 7;

  const t1 = step > 1 ? 1 : step === 1 ? animT : 0; // D, G -> H
  const t2 = step > 2 ? 1 : step === 2 ? animT : 0; // (D+G at H), C -> Q
  const t3 = step > 3 ? 1 : step === 3 ? animT : 0; // B, E -> I
  const t4 = step > 4 ? 1 : step === 4 ? animT : 0; // (B+E at I), F -> P
  const t5 = step === 5 ? animT : 0; // 180° semicircle

  const wedgeR = 28;
  const labelPos = (p: Pt, dist = 21): Pt => {
    const a = rayAngle(CENTER, p);
    return { x: p.x + dist * Math.cos(a), y: p.y + dist * Math.sin(a) };
  };

  return (
    <div className={styles.workspace}>
      {/* Left: Animated Heptagram Stage */}
      <section className={styles.stageCard}>
        <div className={styles.stageTopBar}>
          <span className={styles.stageHint}>
            <Sparkles size={14} color="#7c3aed" />
            頂点 A〜G はドラッグで動かせます（鋭い七芒星 {"{7/3}"}）
          </span>
          <div className={styles.stageTools}>
            <button
              type="button"
              className={`${styles.toolChip} ${
                drawActive ? styles.toolChipActive : ""
              }`}
              onClick={
                drawActive && !drawFinished
                  ? () => setDrawActive(false)
                  : handleStartDrawDemo
              }
            >
              <PenTool size={13} />
              {drawActive
                ? drawFinished
                  ? "もう一度描く"
                  : "描き順を止める"
                : "一筆書きのお手本"}
            </button>
            <button
              type="button"
              className={styles.toolChip}
              onClick={() => {
                setDrawActive(false);
                const nextIdx = (lopsidedIdx + 1) % LOPSIDED_HEPT_PRESETS.length;
                setLopsidedIdx(nextIdx);
                setPts(LOPSIDED_HEPT_PRESETS[nextIdx]);
              }}
            >
              <Shuffle size={13} />
              いびつな七芒星にする
            </button>
            <button
              type="button"
              className={styles.toolChip}
              onClick={() => {
                setDrawActive(false);
                setPts(makeRegularHeptagram());
              }}
            >
              <RotateCcw size={13} />
              きれいに戻す
            </button>
            <button
              type="button"
              className={`${styles.toolChip} ${
                showDegrees ? styles.toolChipActive : ""
              }`}
              onClick={() => setShowDegrees((v) => !v)}
            >
              <Eye size={13} />
              角度(°)表示
            </button>
          </div>
        </div>

        <div className={styles.svgWrap}>
          <svg
            ref={svgRef}
            viewBox="0 0 560 456"
            className={styles.svgCanvas}
            onPointerMove={handlePointerMove}
            onPointerUp={() => setDraggingKey(null)}
            onPointerLeave={() => setDraggingKey(null)}
            role="img"
            aria-label="七芒星（7つの先端の角の和が180度になる）アニメーション図解"
          >
            {/* Guide Circle & One-Stroke Drawing Overlay */}
            {drawActive && (
              <g>
                <circle
                  cx={CENTER.x}
                  cy={CENTER.y}
                  r={BASE_R}
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="1.5"
                  strokeDasharray="5 5"
                  opacity="0.65"
                />
                <circle cx={CENTER.x} cy={CENTER.y} r="3" fill="#94a3b8" opacity="0.65" />

                {/* Faint blueprint of all 7 edges */}
                {STROKE_SEQUENCE.map((st, idx) => (
                  <line
                    key={`bp-${idx}`}
                    x1={geo[st.from].x}
                    y1={geo[st.from].y}
                    x2={geo[st.to].x}
                    y2={geo[st.to].y}
                    stroke="#cbd5e1"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                ))}

                {/* Animated strokes drawn sequentially */}
                {STROKE_SEQUENCE.map((st, idx) => {
                  const localT = Math.min(1, Math.max(0, drawProgress - idx));
                  if (localT <= 0) return null;
                  const p1 = geo[st.from];
                  const p2 = geo[st.to];
                  const curX = lerp(p1.x, p2.x, localT);
                  const curY = lerp(p1.y, p2.y, localT);
                  const isCurrent = idx === currentStrokeIdx && !drawFinished;
                  return (
                    <g key={`draw-${idx}`}>
                      <line
                        x1={p1.x}
                        y1={p1.y}
                        x2={curX}
                        y2={curY}
                        stroke={isCurrent ? "#7c3aed" : "#1e293b"}
                        strokeWidth={isCurrent ? 3.8 : 2.6}
                        strokeLinecap="round"
                      />
                      {isCurrent && (
                        <circle
                          cx={curX}
                          cy={curY}
                          r="7"
                          fill="#7c3aed"
                          stroke="#ffffff"
                          strokeWidth="2.2"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Bottom live stroke guide caption */}
                <g>
                  <rect
                    x="48"
                    y="386"
                    width="464"
                    height="56"
                    rx="12"
                    fill="#f5f3ff"
                    stroke="#c4b5fd"
                    strokeWidth="1.5"
                  />
                  <text
                    x="280"
                    y="409"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="900"
                    fill="#5b21b6"
                  >
                    {drawFinished
                      ? "完成！ 2つ飛ばし（＋3ずつ）：1→4→7→3→6→2→5→1"
                      : `描き順 (${currentStrokeIdx + 1}/7)：${currentStrokeInfo.note}`}
                  </text>
                  <text
                    x="280"
                    y="429"
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="#475569"
                  >
                    コツ：円周に7点（上1・右3・左3）を打ち、毎回「中心のすぐ脇」をかすめて反対側へ！
                  </text>
                </g>
              </g>
            )}

            {/* Active Triangle Highlights per Step */}
            {!drawActive && step === 1 && (
              <polygon
                points={`${geo.H.x},${geo.H.y} ${geo.D.x},${geo.D.y} ${geo.G.x},${geo.G.y}`}
                fill="rgba(245, 158, 11, 0.14)"
                stroke="#d97706"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            )}
            {!drawActive && step === 2 && (
              <polygon
                points={`${geo.H.x},${geo.H.y} ${geo.Q.x},${geo.Q.y} ${geo.C.x},${geo.C.y}`}
                fill="rgba(16, 185, 129, 0.15)"
                stroke="#059669"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            )}
            {!drawActive && step === 3 && (
              <polygon
                points={`${geo.I.x},${geo.I.y} ${geo.E.x},${geo.E.y} ${geo.B.x},${geo.B.y}`}
                fill="rgba(37, 99, 235, 0.14)"
                stroke="#2563eb"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            )}
            {!drawActive && step === 4 && (
              <polygon
                points={`${geo.I.x},${geo.I.y} ${geo.P.x},${geo.P.y} ${geo.F.x},${geo.F.y}`}
                fill="rgba(6, 182, 212, 0.15)"
                stroke="#0891b2"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
            )}
            {!drawActive && step === 5 && (
              <polygon
                points={`${geo.A.x},${geo.A.y} ${geo.P.x},${geo.P.y} ${geo.Q.x},${geo.Q.y}`}
                fill="rgba(250, 204, 21, 0.28)"
                stroke="#d97706"
                strokeWidth="3.2"
                strokeLinejoin="round"
              />
            )}

            {/* 7 Edges of {7/3} Heptagram */}
            {!drawActive &&
              (
                [
                  [geo.A, geo.D],
                  [geo.D, geo.G],
                  [geo.G, geo.C],
                  [geo.C, geo.F],
                  [geo.F, geo.B],
                  [geo.B, geo.E],
                  [geo.E, geo.A],
                ] as Array<[Pt, Pt]>
              ).map(([p1, p2], idx) => (
                <line
                  key={idx}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke="#1e293b"
                  strokeWidth={step === 0 ? 2.2 : 1.7}
                  strokeOpacity={step === 0 ? 0.92 : 0.42}
                  strokeLinecap="round"
                />
              ))}

            {/* Original 7 Tip Wedges */}
            {!drawActive &&
              (
                [
                  { k: "A", pt: geo.A, arc: geo.arcA, movedAt: 99 },
                  { k: "B", pt: geo.B, arc: geo.arcB, movedAt: 3 },
                  { k: "C", pt: geo.C, arc: geo.arcC, movedAt: 2 },
                  { k: "D", pt: geo.D, arc: geo.arcD, movedAt: 1 },
                  { k: "E", pt: geo.E, arc: geo.arcE, movedAt: 3 },
                  { k: "F", pt: geo.F, arc: geo.arcF, movedAt: 4 },
                  { k: "G", pt: geo.G, arc: geo.arcG, movedAt: 1 },
                ] as const
              ).map(({ k, pt, arc, movedAt }) => (
                <path
                  key={k}
                  d={wedgePath(pt.x, pt.y, wedgeR, arc.start, arc.sweep)}
                  fill={HEPT_COLORS[k]}
                  fillOpacity={step >= movedAt ? 0.25 : 0.82}
                  stroke={HEPT_COLORS[k]}
                  strokeWidth="1.1"
                />
              ))}

            {/* Right Chain Step 1: D & G fly to H (∠DHC) */}
            {!drawActive && step === 1 && (
              <>
                <path
                  d={wedgePath(
                    lerp(geo.D.x, geo.H.x, t1),
                    lerp(geo.D.y, geo.H.y, t1),
                    wedgeR * 0.9,
                    lerpAngle(geo.arcD.start, geo.arcDHC.start, t1),
                    geo.arcD.sweep
                  )}
                  fill={HEPT_COLORS.D}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.G.x, geo.H.x, t1),
                    lerp(geo.G.y, geo.H.y, t1),
                    wedgeR * 0.9,
                    lerpAngle(geo.arcG.start, geo.arcDHC.start + geo.arcD.sweep, t1),
                    geo.arcG.sweep
                  )}
                  fill={HEPT_COLORS.G}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
              </>
            )}

            {/* Right Chain Step 2+: (D+G at H) & C fly to Q (∠AQP) */}
            {step >= 2 && (
              <>
                {/* Ghost at H so relay stays visible */}
                <path
                  d={wedgePath(
                    geo.H.x,
                    geo.H.y,
                    wedgeR * 0.82,
                    geo.arcDHC.start,
                    geo.arcDHC.sweep
                  )}
                  fill="#f59e0b"
                  fillOpacity={step === 2 ? 0.2 : 0.1}
                  stroke="#d97706"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.H.x, geo.Q.x, t2),
                    lerp(geo.H.y, geo.Q.y, t2),
                    wedgeR * 0.9,
                    lerpAngle(geo.arcDHC.start, geo.arcAQP.start, t2),
                    geo.arcD.sweep
                  )}
                  fill={HEPT_COLORS.D}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.H.x, geo.Q.x, t2),
                    lerp(geo.H.y, geo.Q.y, t2),
                    wedgeR * 0.9,
                    lerpAngle(
                      geo.arcDHC.start + geo.arcD.sweep,
                      geo.arcAQP.start + geo.arcD.sweep,
                      t2
                    ),
                    geo.arcG.sweep
                  )}
                  fill={HEPT_COLORS.G}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.C.x, geo.Q.x, t2),
                    lerp(geo.C.y, geo.Q.y, t2),
                    wedgeR * 0.9,
                    lerpAngle(
                      geo.arcC.start,
                      geo.arcAQP.start + geo.arcD.sweep + geo.arcG.sweep,
                      t2
                    ),
                    geo.arcC.sweep
                  )}
                  fill={HEPT_COLORS.C}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
              </>
            )}

            {/* Left Chain Step 3: B & E fly to I (∠EIF) */}
            {step === 3 && (
              <>
                <path
                  d={wedgePath(
                    lerp(geo.B.x, geo.I.x, t3),
                    lerp(geo.B.y, geo.I.y, t3),
                    wedgeR * 0.9,
                    lerpAngle(geo.arcB.start, geo.arcEIF.start, t3),
                    geo.arcB.sweep
                  )}
                  fill={HEPT_COLORS.B}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.E.x, geo.I.x, t3),
                    lerp(geo.E.y, geo.I.y, t3),
                    wedgeR * 0.9,
                    lerpAngle(geo.arcE.start, geo.arcEIF.start + geo.arcB.sweep, t3),
                    geo.arcE.sweep
                  )}
                  fill={HEPT_COLORS.E}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
              </>
            )}

            {/* Left Chain Step 4+: (B+E at I) & F fly to P (∠APQ) */}
            {step >= 4 && (
              <>
                <path
                  d={wedgePath(
                    geo.I.x,
                    geo.I.y,
                    wedgeR * 0.82,
                    geo.arcEIF.start,
                    geo.arcEIF.sweep
                  )}
                  fill="#2563eb"
                  fillOpacity={step === 4 ? 0.2 : 0.1}
                  stroke="#2563eb"
                  strokeWidth="1"
                  strokeDasharray="3 2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.I.x, geo.P.x, t4),
                    lerp(geo.I.y, geo.P.y, t4),
                    wedgeR * 0.9,
                    lerpAngle(geo.arcEIF.start, geo.arcAPQ.start, t4),
                    geo.arcB.sweep
                  )}
                  fill={HEPT_COLORS.B}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.I.x, geo.P.x, t4),
                    lerp(geo.I.y, geo.P.y, t4),
                    wedgeR * 0.9,
                    lerpAngle(
                      geo.arcEIF.start + geo.arcB.sweep,
                      geo.arcAPQ.start + geo.arcB.sweep,
                      t4
                    ),
                    geo.arcE.sweep
                  )}
                  fill={HEPT_COLORS.E}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    lerp(geo.F.x, geo.P.x, t4),
                    lerp(geo.F.y, geo.P.y, t4),
                    wedgeR * 0.9,
                    lerpAngle(
                      geo.arcF.start,
                      geo.arcAPQ.start + geo.arcB.sweep + geo.arcE.sweep,
                      t4
                    ),
                    geo.arcF.sweep
                  )}
                  fill={HEPT_COLORS.F}
                  fillOpacity={0.88}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
              </>
            )}

            {/* Key Interior Intersection Points H, Q, I, P */}
            {!drawActive &&
              (
                [
                  { id: "H", pt: geo.H, dx: 14, dy: -8, active: step === 1 || step === 2 },
                  { id: "Q", pt: geo.Q, dx: 15, dy: 14, active: step >= 2 },
                  { id: "I", pt: geo.I, dx: -14, dy: -8, active: step === 3 || step === 4 },
                  { id: "P", pt: geo.P, dx: -15, dy: 14, active: step >= 4 },
                ] as const
              ).map(({ id, pt, dx, dy, active }) => (
                <g key={id} opacity={active || step === 5 ? 1 : 0.45}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={active ? 4.8 : 3.2}
                    fill={step === 5 && (id === "P" || id === "Q") ? "#d97706" : "#0f172a"}
                    stroke="#ffffff"
                    strokeWidth="1.4"
                  />
                  <text
                    x={pt.x + dx}
                    y={pt.y + dy}
                    textAnchor="middle"
                    fontSize="13"
                    fontWeight="900"
                    fill="#0f172a"
                    stroke="#ffffff"
                    strokeWidth="3.5"
                    paintOrder="stroke"
                  >
                    {id}
                  </text>
                </g>
              ))}

            {/* Optional Degree Labels at outer tips */}
            {!drawActive &&
              showDegrees &&
              HEPT_KEYS.map((k) => {
                const pt = geo[k];
                const arc = geo[`arc${k}` as const];
                const pos = pointOnArcBisector(
                  pt.x,
                  pt.y,
                  wedgeR + 17,
                  arc.start,
                  arc.sweep
                );
                return (
                  <text
                    key={k}
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fontSize="10.5"
                    fontWeight="800"
                    fill={HEPT_COLORS[k]}
                    stroke="#ffffff"
                    strokeWidth="3"
                    paintOrder="stroke"
                  >
                    {geo.degDisplay[k]}°
                  </text>
                );
              })}

            {/* Draggable Outer Vertices A–G */}
            {HEPT_KEYS.map((k, idx) => {
              const pt = geo[k];
              const lp = labelPos(pt, drawActive ? 25 : 21);
              return (
                <g
                  key={k}
                  className={styles.dragHandle}
                  onPointerDown={(e) => {
                    e.currentTarget.setPointerCapture(e.pointerId);
                    setDraggingKey(k);
                    setPlaying(false);
                    setDrawActive(false);
                  }}
                >
                  <circle cx={pt.x} cy={pt.y} r="17" fill="transparent" />
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={draggingKey === k ? 8 : 6}
                    fill={HEPT_COLORS[k]}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <text
                    x={lp.x}
                    y={lp.y + 5}
                    textAnchor="middle"
                    fontSize={drawActive ? "13.5" : "15"}
                    fontWeight="900"
                    fill="#0f172a"
                  >
                    {drawActive ? `${idx + 1}(${k})` : k}
                  </text>
                </g>
              );
            })}

            {/* Step 5: Bottom 180° Straight-Line Protractor Proof (all 7 wedges) */}
            {step === 5 &&
              (() => {
                const px = 280;
                const py = 436;
                const pr = 56;
                const order: Array<{ key: HeptKey; sweep: number }> = [
                  { key: "A", sweep: geo.arcA.sweep },
                  { key: "D", sweep: geo.arcD.sweep },
                  { key: "G", sweep: geo.arcG.sweep },
                  { key: "C", sweep: geo.arcC.sweep },
                  { key: "B", sweep: geo.arcB.sweep },
                  { key: "E", sweep: geo.arcE.sweep },
                  { key: "F", sweep: geo.arcF.sweep },
                ];
                let cursor = -Math.PI;
                return (
                  <g opacity={Math.min(1, t5 * 1.4)}>
                    <line
                      x1={px - pr - 26}
                      y1={py}
                      x2={px + pr + 26}
                      y2={py}
                      stroke="#0f172a"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    {order.map(({ key, sweep }) => {
                      const start = cursor;
                      cursor += sweep;
                      const animatedSweep = sweep * t5;
                      const midPt = pointOnArcBisector(
                        px,
                        py,
                        pr * 0.68,
                        start,
                        animatedSweep
                      );
                      return (
                        <g key={key}>
                          <path
                            d={wedgePath(px, py, pr, start, animatedSweep)}
                            fill={HEPT_COLORS[key]}
                            fillOpacity="0.9"
                            stroke="#ffffff"
                            strokeWidth="1.4"
                          />
                          {t5 > 0.7 && (
                            <text
                              x={midPt.x}
                              y={midPt.y + 4}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="900"
                              fill="#ffffff"
                            >
                              {key}
                            </text>
                          )}
                        </g>
                      );
                    })}
                    <text
                      x={px + pr + 34}
                      y={py + 4}
                      fontSize="13.5"
                      fontWeight="900"
                      fill="#0f172a"
                    >
                      ＝ 180°！
                    </text>
                  </g>
                );
              })()}
          </svg>
        </div>

        {/* Playback Controls */}
        <div className={styles.playbackBar}>
          <div className={styles.playBtns}>
            <button
              type="button"
              className={styles.playPrimary}
              onClick={handleTogglePlay}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
              <span>
                {playing ? "一時停止" : step >= 5 ? "最初から再生" : "アニメ再生"}
              </span>
            </button>
            <button
              type="button"
              className={styles.stepNavBtn}
              disabled={step === 0 && !drawActive}
              onClick={() => {
                setDrawActive(false);
                setPlaying(false);
                setStep((s) => Math.max(0, s - 1));
              }}
            >
              <ChevronLeft size={15} />
              前へ
            </button>
            <button
              type="button"
              className={styles.stepNavBtn}
              disabled={step === 5 && !drawActive}
              onClick={() => {
                setDrawActive(false);
                setPlaying(false);
                setStep((s) => Math.min(5, s + 1));
              }}
            >
              次へ
              <ChevronRight size={15} />
            </button>
          </div>

          <div className={styles.stepDots} aria-label="七芒星ステップ移動">
            {[0, 1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setDrawActive(false);
                  setPlaying(false);
                  setStep(s);
                }}
                className={`${styles.stepDotBtn} ${
                  !drawActive && step === s ? styles.stepDotBtnActive : ""
                }`}
              >
                {s === 0 ? "問題" : `S${s}`}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Right: Live Sum & Step-by-Step Proof */}
      <section className={styles.sideCol}>
        <div className={styles.liveSumCard}>
          <div className={styles.liveSumLabel}>
            <span>リアルタイム7角チェック（ゆがめても…）</span>
            <span>合計つねに 180.0°</span>
          </div>
          <div className={styles.angleBadges}>
            {HEPT_KEYS.map((k, idx) => (
              <span
                key={k}
                style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}
              >
                {idx > 0 && <span style={{ color: "#64748b" }}>+</span>}
                <span
                  className={styles.anglePill}
                  style={{ backgroundColor: HEPT_COLORS[k] }}
                >
                  ∠{k} {showDegrees ? `${geo.degDisplay[k]}°` : ""}
                </span>
              </span>
            ))}
            <span className={styles.sumResult}>＝ 180°</span>
          </div>
        </div>

        <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
          <div className={styles.panelHeading}>
            <h2 className={styles.panelTitle}>解き方の流れ（外角リレー×4回）</h2>
          </div>

          <div className={styles.stepList}>
            {HEPT_STEPS.map((item) => {
              const isActive = step === item.step;
              const isDone = step > item.step;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => {
                    setDrawActive(false);
                    setPlaying(false);
                    setStep(item.step);
                  }}
                  className={`${styles.stepItem} ${
                    isActive
                      ? styles.stepItemActive
                      : isDone
                        ? styles.stepItemDone
                        : ""
                  }`}
                >
                  <div className={styles.stepItemHead}>
                    <span className={styles.stepItemLabel}>{item.badge}</span>
                  </div>
                  <div className={styles.stepItemTitle}>{item.title}</div>
                  {isActive && (
                    <div className={styles.stepItemDesc}>{item.desc}</div>
                  )}
                </button>
              );
            })}
          </div>

          <div className={styles.equationBox}>
            <div style={{ opacity: step >= 1 ? 1 : 0.4 }}>
              ① △HDG より：∠D＋∠G ＝ ∠DHC
            </div>
            <div style={{ opacity: step >= 2 ? 1 : 0.4 }}>
              ② △HQC より：∠C＋∠D＋∠G ＝ ∠AQP
            </div>
            <div style={{ opacity: step >= 3 ? 1 : 0.4 }}>
              ③ △IEB より：∠B＋∠E ＝ ∠EIF
            </div>
            <div style={{ opacity: step >= 4 ? 1 : 0.4 }}>
              ④ △IPF より：∠B＋∠E＋∠F ＝ ∠APQ
            </div>
            <div
              className={styles.eqHighlight}
              style={{ opacity: step >= 5 ? 1 : 0.35 }}
            >
              ⑤ △APQ：∠A＋∠AQP＋∠APQ ＝ 180°（全7角の和！）
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
