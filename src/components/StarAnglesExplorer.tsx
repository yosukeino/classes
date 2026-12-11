"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
} from "lucide-react";
import styles from "./StarAnglesExplorer.module.css";
import { HeptagramPanel } from "./HeptagramPanel";

type ExplorerTab = "star" | "heptagram" | "boomerang";

interface Pt {
  x: number;
  y: number;
}

// ==========================================
// Geometry utilities (2D Euclidean)
// ==========================================
function deg(rad: number): number {
  return (rad * 180) / Math.PI;
}

function rad(d: number): number {
  return (d * Math.PI) / 180;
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

/**
 * Returns { start, sweep } in radians with sweep > 0 (going clockwise in SVG coords)
 * representing the smaller interior angle (< PI) between ray(vertex -> p1) and ray(vertex -> p2).
 */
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

// Colors for the 5 star angles (high contrast, colorblind-aware)
const ANGLE_COLORS = {
  A: "#ef4444", // Red
  B: "#2563eb", // Blue
  C: "#10b981", // Emerald
  D: "#f59e0b", // Amber/Orange
  E: "#8b5cf6", // Violet
};

// Default textbook-like regular 5-pointed star (center 280, 210, R=160)
function makeRegularStar(): Record<"A" | "B" | "C" | "D" | "E", Pt> {
  const cx = 280;
  const cy = 205;
  const r = 158;
  // Matching the textbook image labels:
  // A: top (-90°), E: right (-18°), D: bottom-right (54°), C: bottom-left (126°), B: left (198°)
  const at = (degVal: number): Pt => ({
    x: cx + r * Math.cos(rad(degVal)),
    y: cy + r * Math.sin(rad(degVal)),
  });
  return {
    A: at(-90),
    B: at(198),
    C: at(126),
    D: at(54),
    E: at(-18),
  };
}

// Lopsided star presets to prove the sum is STILL 180°!
const LOPSIDED_PRESETS: Array<Record<"A" | "B" | "C" | "D" | "E", Pt>> = [
  {
    A: { x: 255, y: 38 },
    B: { x: 92, y: 165 },
    C: { x: 165, y: 348 },
    D: { x: 405, y: 332 },
    E: { x: 472, y: 142 },
  },
  {
    A: { x: 318, y: 44 },
    B: { x: 112, y: 145 },
    C: { x: 142, y: 340 },
    D: { x: 365, y: 356 },
    E: { x: 468, y: 192 },
  },
  {
    A: { x: 268, y: 55 },
    B: { x: 96, y: 196 },
    C: { x: 200, y: 354 },
    D: { x: 422, y: 318 },
    E: { x: 454, y: 126 },
  },
];

// ==========================================
// Star Pentagon Step Metadata
// ==========================================
const STAR_STEPS = [
  {
    step: 0,
    badge: "STEP 0｜問題",
    title: "星型の5つの先端の角の和は？",
    desc: "∠A＋∠B＋∠C＋∠D＋∠E を求めたい！バラバラな5つの角を、三角形の「外角の定理」で1つの三角形 △AFG に集めます。",
  },
  {
    step: 1,
    badge: "STEP 1｜△BDF に注目",
    title: "∠B と ∠D を頂点 F（∠AFG）へ移す",
    desc: "三角形の外角は、隣り合わない2つの内角の和に等しい！△BDF に注目すると、∠B＋∠D がそのまま外角 ∠AFG にピタッと合体します。",
  },
  {
    step: 2,
    badge: "STEP 2｜△CEG に注目",
    title: "∠C と ∠E を頂点 G（∠AGF）へ移す",
    desc: "同じように △CEG に注目すると、∠C＋∠E がそのまま外角 ∠AGF にピタッと合体します。",
  },
  {
    step: 3,
    badge: "STEP 3｜△AFG に全員集合！",
    title: "5つの角すべてが △AFG の内角に集結！",
    desc: "頂点Aに ∠A、頂点Fに ∠B＋∠D、頂点Gに ∠C＋∠E がそろいました！三角形の内角の和は 180° なので、合計は必ず 180° になります。",
  },
  {
    step: 4,
    badge: "STEP 4｜180°直線で納得！",
    title: "5つの角を並べて「一直線＝180°」を確認",
    desc: "集まった5つの角を1列に並べると、ちょうど一直線（180°）に！頂点 A〜E をドラッグして星型をゆがめても、必ず 180° になることを確かめてみよう。",
  },
];

const BOOMERANG_STEPS = [
  {
    step: 0,
    badge: "STEP 0｜問題",
    title: "くぼみの角 ∠x の大きさを求めよう",
    desc: "ブーメラン型（やじり型）の図形で、くぼみの角 ∠x を求めます。そのままでは三角形になっていないので、補助線を1本引きます。",
  },
  {
    step: 1,
    badge: "STEP 1｜補助線を引く",
    title: "辺 BD を延長して2つの三角形に分ける",
    desc: "辺 BD をまっすぐ延長して辺 AC との交点を E とします。すると △ABE と △EDC の2つの三角形が生まれます！",
  },
  {
    step: 2,
    badge: "STEP 2｜△ABE で外角の定理",
    title: "∠A と ∠B を交点 E（∠a）へ移す",
    desc: "△ABE に注目！外角 ∠a は、隣り合わない2つの内角 ∠A と ∠B の和になります（∠a ＝ ∠A ＋ ∠B）。",
  },
  {
    step: 3,
    badge: "STEP 3｜△EDC で外角の定理",
    title: "∠a と ∠C をくぼみ ∠x へ移して完成！",
    desc: "今度は △EDC に注目！外角 ∠x ＝ ∠a ＋ ∠C ＝ ∠A ＋ ∠B ＋ ∠C。つまり「先端の3つの角をぜんぶ足す」だけで一発で求まります！",
  },
];

export function StarAnglesExplorer() {
  const [activeTab, setActiveTab] = useState<ExplorerTab>("star");

  // ---------- Star Pentagon State ----------
  const [starPts, setStarPts] = useState(makeRegularStar);
  const [lopsidedIdx, setLopsidedIdx] = useState(0);
  const [starStep, setStarStep] = useState(0);
  const [starAnimT, setStarAnimT] = useState(1); // 0..1 transition progress for current step
  const [starPlaying, setStarPlaying] = useState(false);
  const [showDegrees, setShowDegrees] = useState(true);
  const [draggingKey, setDraggingKey] = useState<keyof typeof starPts | null>(null);
  const starSvgRef = useRef<SVGSVGElement | null>(null);

  // ---------- Boomerang State ----------
  const [boomA, setBoomA] = useState(70);
  const [boomB, setBoomB] = useState(40);
  const [boomC, setBoomC] = useState(30);
  const [boomStep, setBoomStep] = useState(0);
  const [boomAnimT, setBoomAnimT] = useState(1);
  const [boomPlaying, setBoomPlaying] = useState(false);

  // Animate starAnimT smoothly whenever starStep changes
  const prevStarStepRef = useRef(starStep);
  useEffect(() => {
    const prev = prevStarStepRef.current;
    prevStarStepRef.current = starStep;

    if (starStep === 0 || starStep < prev) {
      setStarAnimT(1);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();
    setStarAnimT(0);

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      setStarAnimT(easeInOutCubic(p));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [starStep]);

  // Auto-play progression for Star
  useEffect(() => {
    if (!starPlaying || activeTab !== "star") return;
    if (starStep >= 4) {
      const doneTimer = setTimeout(() => setStarPlaying(false), 1800);
      return () => clearTimeout(doneTimer);
    }
    const delay = starStep === 0 ? 1100 : 2100;
    const timer = setTimeout(() => {
      setStarStep((s) => Math.min(4, s + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [starPlaying, starStep, activeTab]);

  // Animate boomAnimT smoothly whenever boomStep changes
  const prevBoomStepRef = useRef(boomStep);
  useEffect(() => {
    const prev = prevBoomStepRef.current;
    prevBoomStepRef.current = boomStep;

    if (boomStep === 0 || boomStep < prev) {
      setBoomAnimT(1);
      return;
    }

    let rafId = 0;
    const duration = 850;
    const startTime = performance.now();
    setBoomAnimT(0);

    const tick = (now: number) => {
      const p = Math.min(1, (now - startTime) / duration);
      setBoomAnimT(easeInOutCubic(p));
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [boomStep]);

  // Auto-play progression for Boomerang
  useEffect(() => {
    if (!boomPlaying || activeTab !== "boomerang") return;
    if (boomStep >= 3) {
      const doneTimer = setTimeout(() => setBoomPlaying(false), 1800);
      return () => clearTimeout(doneTimer);
    }
    const delay = boomStep === 0 ? 1000 : 1900;
    const timer = setTimeout(() => {
      setBoomStep((s) => Math.min(3, s + 1));
    }, delay);
    return () => clearTimeout(timer);
  }, [boomPlaying, boomStep, activeTab]);

  // ==========================================
  // Compute Star Geometry (exact intersections & angles)
  // ==========================================
  const starGeo = useMemo(() => {
    const { A, B, C, D, E } = starPts;
    const G = intersectLines(A, C, B, E);
    const F = intersectLines(A, D, B, E);

    const arcA = interiorArc(A, C, D);
    const arcB = interiorArc(B, E, D);
    const arcC = interiorArc(C, A, E);
    const arcD = interiorArc(D, A, B);
    const arcE = interiorArc(E, B, C);

    const arcAFG = interiorArc(F, A, G);
    const arcAGF = interiorArc(G, A, F);

    // Split arcAFG cleanly into B-slice + D-slice
    const bTargetStart = arcAFG.start;
    const dTargetStart = arcAFG.start + arcB.sweep;

    // Split arcAGF cleanly into C-slice + E-slice
    const cTargetStart = arcAGF.start;
    const eTargetStart = arcAGF.start + arcC.sweep;

    const degA = deg(arcA.sweep);
    const degB = deg(arcB.sweep);
    const degC = deg(arcC.sweep);
    const degD = deg(arcD.sweep);
    const degE = deg(arcE.sweep);

    // Rounded display degrees guaranteed to sum cleanly to 180
    const rA = Math.round(degA);
    const rB = Math.round(degB);
    const rC = Math.round(degC);
    const rD = Math.round(degD);
    const rE = 180 - rA - rB - rC - rD;

    return {
      A,
      B,
      C,
      D,
      E,
      F,
      G,
      arcA,
      arcB,
      arcC,
      arcD,
      arcE,
      arcAFG,
      arcAGF,
      bTargetStart,
      dTargetStart,
      cTargetStart,
      eTargetStart,
      degDisplay: { A: rA, B: rB, C: rC, D: rD, E: rE },
    };
  }, [starPts]);

  // Dragging star vertices safely within SVG bounds
  const handleStarPointerMove = useCallback(
    (e: React.PointerEvent<SVGSVGElement>) => {
      if (!draggingKey || !starSvgRef.current) return;
      const svg = starSvgRef.current;
      const rect = svg.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 560;
      const y = ((e.clientY - rect.top) / rect.height) * 440;

      // Safe zone per vertex so star topology never flips inside-out
      const bounds: Record<
        keyof typeof starPts,
        { minX: number; maxX: number; minY: number; maxY: number }
      > = {
        A: { minX: 195, maxX: 365, minY: 28, maxY: 118 },
        B: { minX: 48, maxX: 165, minY: 120, maxY: 225 },
        C: { minX: 85, maxX: 235, minY: 270, maxY: 360 },
        D: { minX: 325, maxX: 475, minY: 270, maxY: 360 },
        E: { minX: 395, maxX: 512, minY: 120, maxY: 225 },
      };

      const b = bounds[draggingKey];
      const clampedX = Math.max(b.minX, Math.min(b.maxX, x));
      const clampedY = Math.max(b.minY, Math.min(b.maxY, y));

      setStarPts((prev) => ({
        ...prev,
        [draggingKey]: { x: clampedX, y: clampedY },
      }));
    },
    [draggingKey]
  );

  // ==========================================
  // Compute Boomerang Geometry (exact angles A, B, C)
  // ==========================================
  const boomGeo = useMemo(() => {
    const A: Pt = { x: 278, y: 58 };
    const halfA = boomA / 2;
    const angAB = rad(90 + halfA);
    const angAC = rad(90 - halfA);

    const lenAB = 228;
    const B: Pt = {
      x: A.x + lenAB * Math.cos(angAB),
      y: A.y + lenAB * Math.sin(angAB),
    };

    // Ray B->A is angAB - PI. Rotate clockwise by boomB to get ray B->E
    const angBE = angAB - Math.PI + rad(boomB);
    const pBE: Pt = { x: B.x + 400 * Math.cos(angBE), y: B.y + 400 * Math.sin(angBE) };
    const pAC: Pt = { x: A.x + 400 * Math.cos(angAC), y: A.y + 400 * Math.sin(angAC) };
    const E = intersectLines(B, pBE, A, pAC);

    // D sits along segment BE
    const D: Pt = {
      x: B.x + 0.56 * (E.x - B.x),
      y: B.y + 0.56 * (E.y - B.y),
    };

    // In △EDC: ∠DEC = boomA + boomB, ∠DCE = boomC -> ∠EDC = 180 - (boomA + boomB + boomC)
    const angDC = angBE + rad(180 - (boomA + boomB + boomC));
    const pDC: Pt = { x: D.x + 400 * Math.cos(angDC), y: D.y + 400 * Math.sin(angDC) };
    const rawC = intersectLines(D, pDC, A, pAC);

    // Uniformly fit all points inside safe viewport (preserves all angles exactly)
    const rawPts = [A, B, rawC, D, E];
    const minX = Math.min(...rawPts.map((p) => p.x));
    const maxX = Math.max(...rawPts.map((p) => p.x));
    const minY = Math.min(...rawPts.map((p) => p.y));
    const maxY = Math.max(...rawPts.map((p) => p.y));
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const scale = Math.min(1, 390 / spanX, 275 / spanY);
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    const fit = (p: Pt): Pt => ({
      x: 280 + (p.x - cx) * scale,
      y: 192 + (p.y - cy) * scale,
    });

    const fA = fit(A);
    const fB = fit(B);
    const fC = fit(rawC);
    const fD = fit(D);
    const fE = fit(E);

    const arcA = interiorArc(fA, fB, fC);
    const arcB = interiorArc(fB, fA, fE);
    const arcC = interiorArc(fC, fA, fD);
    const arcAngleA = interiorArc(fE, fD, fC); // exterior ∠a = ∠A + ∠B
    const arcX = interiorArc(fD, fB, fC); // exterior ∠x = ∠a + ∠C

    const valA = boomA;
    const valB = boomB;
    const valC = boomC;
    const valAngleA = valA + valB;
    const valX = valAngleA + valC;

    return {
      A: fA,
      B: fB,
      C: fC,
      D: fD,
      E: fE,
      arcA,
      arcB,
      arcC,
      arcAngleA,
      arcX,
      valA,
      valB,
      valC,
      valAngleA,
      valX,
    };
  }, [boomA, boomB, boomC]);

  // Helper: Start/toggle playback for Star
  const handleToggleStarPlay = () => {
    if (starPlaying) {
      setStarPlaying(false);
    } else {
      if (starStep >= 4) {
        setStarStep(0);
      }
      setStarPlaying(true);
    }
  };

  // Helper: Start/toggle playback for Boomerang
  const handleToggleBoomPlay = () => {
    if (boomPlaying) {
      setBoomPlaying(false);
    } else {
      if (boomStep >= 3) {
        setBoomStep(0);
      }
      setBoomPlaying(true);
    }
  };

  // Flying wedge interpolations for Star
  const tStep1 = starStep > 1 ? 1 : starStep === 1 ? starAnimT : 0;
  const tStep2 = starStep > 2 ? 1 : starStep === 2 ? starAnimT : 0;
  const tStep4 = starStep === 4 ? starAnimT : 0;

  const wedgeR = 34;

  // Star vertex label outer offsets
  const starCenter = { x: 280, y: 205 };
  const labelPos = (p: Pt, dist = 22): Pt => {
    const a = rayAngle(starCenter, p);
    return { x: p.x + dist * Math.cos(a), y: p.y + dist * Math.sin(a) };
  };

  // Boomerang transition progress
  const tBoomLine = boomStep > 1 ? 1 : boomStep === 1 ? boomAnimT : 0;
  const tBoomMove1 = boomStep > 2 ? 1 : boomStep === 2 ? boomAnimT : 0;
  const tBoomMove2 = boomStep === 3 ? boomAnimT : 0;

  return (
    <div className={styles.shell}>
      {/* Top 3-Mode Switcher (Pentagram, Heptagram, Boomerang) */}
      <div className={styles.modeTabs} role="tablist" aria-label="図形パターン切替">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "star"}
          onClick={() => {
            setActiveTab("star");
            setBoomPlaying(false);
          }}
          className={`${styles.modeTab} ${
            activeTab === "star" ? styles.modeTabActive : ""
          }`}
        >
          <span className={styles.modeTabIcon} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </span>
          <div>
            <div className={styles.modeTabBadge}>ポイント3｜五芒星</div>
            <div className={styles.modeTabTitle}>星型（5つの角）＝ 180°</div>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "heptagram"}
          onClick={() => {
            setActiveTab("heptagram");
            setStarPlaying(false);
            setBoomPlaying(false);
          }}
          className={`${styles.modeTab} ${
            activeTab === "heptagram" ? styles.modeTabActiveViolet : ""
          }`}
        >
          <span className={styles.modeTabIcon} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="12 2 14.2 8.2 20.6 6.2 16.5 11.6 20.6 17.4 14.2 15.6 12 22 9.8 15.6 3.4 17.4 7.5 11.6 3.4 6.2 9.8 8.2 12 2" />
            </svg>
          </span>
          <div>
            <div className={styles.modeTabBadge}>応用｜七芒星 {"{7/3}"}</div>
            <div className={styles.modeTabTitle}>七芒星（7つの角）＝ 180°</div>
          </div>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "boomerang"}
          onClick={() => {
            setActiveTab("boomerang");
            setStarPlaying(false);
          }}
          className={`${styles.modeTab} ${
            activeTab === "boomerang" ? styles.modeTabActiveTeal : ""
          }`}
        >
          <span className={styles.modeTabIcon} aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <polygon points="12 3 21 20 12 14 3 20 12 3" />
            </svg>
          </span>
          <div>
            <div className={styles.modeTabBadge}>ポイント2｜セットで攻略</div>
            <div className={styles.modeTabTitle}>ブーメラン型のくぼみの角 x</div>
          </div>
        </button>
      </div>

      {/* ================= TAB 1: STAR PENTAGON (180°) ================= */}
      {activeTab === "star" && (
        <div className={styles.workspace}>
          {/* Left: Interactive Animated SVG Stage */}
          <section className={styles.stageCard}>
            <div className={styles.stageTopBar}>
              <span className={styles.stageHint}>
                <Sparkles size={14} color="#2563eb" />
                頂点 A〜E はドラッグで自由に動かせます！
              </span>
              <div className={styles.stageTools}>
                <button
                  type="button"
                  className={styles.toolChip}
                  onClick={() => {
                    const nextIdx = (lopsidedIdx + 1) % LOPSIDED_PRESETS.length;
                    setLopsidedIdx(nextIdx);
                    setStarPts(LOPSIDED_PRESETS[nextIdx]);
                  }}
                >
                  <Shuffle size={13} />
                  いびつな星にする
                </button>
                <button
                  type="button"
                  className={styles.toolChip}
                  onClick={() => setStarPts(makeRegularStar())}
                >
                  <RotateCcw size={13} />
                  きれいな星に戻す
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
                ref={starSvgRef}
                viewBox="0 0 560 440"
                className={styles.svgCanvas}
                onPointerMove={handleStarPointerMove}
                onPointerUp={() => setDraggingKey(null)}
                onPointerLeave={() => setDraggingKey(null)}
                role="img"
                aria-label="星型五角形の5つの角の和が180度になることを示すアニメーション図解"
              >
                {/* Step 1: Highlight △BDF */}
                {starStep === 1 && (
                  <polygon
                    points={`${starGeo.B.x},${starGeo.B.y} ${starGeo.D.x},${starGeo.D.y} ${starGeo.F.x},${starGeo.F.y}`}
                    fill="rgba(37, 99, 235, 0.12)"
                    stroke="#2563eb"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                )}

                {/* Step 2: Highlight △CEG */}
                {starStep === 2 && (
                  <polygon
                    points={`${starGeo.C.x},${starGeo.C.y} ${starGeo.E.x},${starGeo.E.y} ${starGeo.G.x},${starGeo.G.y}`}
                    fill="rgba(16, 185, 129, 0.13)"
                    stroke="#059669"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                )}

                {/* Step 3 & 4: Highlight △AFG */}
                {starStep >= 3 && (
                  <polygon
                    points={`${starGeo.A.x},${starGeo.A.y} ${starGeo.F.x},${starGeo.F.y} ${starGeo.G.x},${starGeo.G.y}`}
                    fill="rgba(250, 204, 21, 0.24)"
                    stroke="#d97706"
                    strokeWidth="3.2"
                    strokeLinejoin="round"
                  />
                )}

                {/* Base 5 star lines (dim non-focus lines subtly in steps 1–3) */}
                {(
                  [
                    [starGeo.A, starGeo.C],
                    [starGeo.A, starGeo.D],
                    [starGeo.B, starGeo.E],
                    [starGeo.B, starGeo.D],
                    [starGeo.C, starGeo.E],
                  ] as Array<[Pt, Pt]>
                ).map(([p1, p2], idx) => (
                  <line
                    key={idx}
                    x1={p1.x}
                    y1={p1.y}
                    x2={p2.x}
                    y2={p2.y}
                    stroke="#1e293b"
                    strokeWidth={starStep === 0 ? 2.4 : 1.9}
                    strokeOpacity={starStep === 0 ? 0.92 : 0.45}
                    strokeLinecap="round"
                  />
                ))}

                {/* Original 5 tip angle wedges (ghosted gently after moving so origin stays visible) */}
                <path
                  d={wedgePath(
                    starGeo.A.x,
                    starGeo.A.y,
                    wedgeR,
                    starGeo.arcA.start,
                    starGeo.arcA.sweep
                  )}
                  fill={ANGLE_COLORS.A}
                  fillOpacity={0.78}
                  stroke="#ffffff"
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    starGeo.B.x,
                    starGeo.B.y,
                    wedgeR,
                    starGeo.arcB.start,
                    starGeo.arcB.sweep
                  )}
                  fill={ANGLE_COLORS.B}
                  fillOpacity={starStep >= 1 ? 0.28 : 0.78}
                  stroke={ANGLE_COLORS.B}
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    starGeo.C.x,
                    starGeo.C.y,
                    wedgeR,
                    starGeo.arcC.start,
                    starGeo.arcC.sweep
                  )}
                  fill={ANGLE_COLORS.C}
                  fillOpacity={starStep >= 2 ? 0.28 : 0.78}
                  stroke={ANGLE_COLORS.C}
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    starGeo.D.x,
                    starGeo.D.y,
                    wedgeR,
                    starGeo.arcD.start,
                    starGeo.arcD.sweep
                  )}
                  fill={ANGLE_COLORS.D}
                  fillOpacity={starStep >= 1 ? 0.28 : 0.78}
                  stroke={ANGLE_COLORS.D}
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    starGeo.E.x,
                    starGeo.E.y,
                    wedgeR,
                    starGeo.arcE.start,
                    starGeo.arcE.sweep
                  )}
                  fill={ANGLE_COLORS.E}
                  fillOpacity={starStep >= 2 ? 0.28 : 0.78}
                  stroke={ANGLE_COLORS.E}
                  strokeWidth="1.2"
                />

                {/* Animated Flying Wedges: Step 1 (B & D -> F) */}
                {starStep >= 1 && (
                  <>
                    <path
                      d={wedgePath(
                        lerp(starGeo.B.x, starGeo.F.x, tStep1),
                        lerp(starGeo.B.y, starGeo.F.y, tStep1),
                        wedgeR * 0.92,
                        lerpAngle(starGeo.arcB.start, starGeo.bTargetStart, tStep1),
                        starGeo.arcB.sweep
                      )}
                      fill={ANGLE_COLORS.B}
                      fillOpacity={0.85}
                      stroke="#ffffff"
                      strokeWidth="1.4"
                    />
                    <path
                      d={wedgePath(
                        lerp(starGeo.D.x, starGeo.F.x, tStep1),
                        lerp(starGeo.D.y, starGeo.F.y, tStep1),
                        wedgeR * 0.92,
                        lerpAngle(starGeo.arcD.start, starGeo.dTargetStart, tStep1),
                        starGeo.arcD.sweep
                      )}
                      fill={ANGLE_COLORS.D}
                      fillOpacity={0.85}
                      stroke="#ffffff"
                      strokeWidth="1.4"
                    />
                  </>
                )}

                {/* Animated Flying Wedges: Step 2 (C & E -> G) */}
                {starStep >= 2 && (
                  <>
                    <path
                      d={wedgePath(
                        lerp(starGeo.C.x, starGeo.G.x, tStep2),
                        lerp(starGeo.C.y, starGeo.G.y, tStep2),
                        wedgeR * 0.92,
                        lerpAngle(starGeo.arcC.start, starGeo.cTargetStart, tStep2),
                        starGeo.arcC.sweep
                      )}
                      fill={ANGLE_COLORS.C}
                      fillOpacity={0.85}
                      stroke="#ffffff"
                      strokeWidth="1.4"
                    />
                    <path
                      d={wedgePath(
                        lerp(starGeo.E.x, starGeo.G.x, tStep2),
                        lerp(starGeo.E.y, starGeo.G.y, tStep2),
                        wedgeR * 0.92,
                        lerpAngle(starGeo.arcE.start, starGeo.eTargetStart, tStep2),
                        starGeo.arcE.sweep
                      )}
                      fill={ANGLE_COLORS.E}
                      fillOpacity={0.85}
                      stroke="#ffffff"
                      strokeWidth="1.4"
                    />
                  </>
                )}

                {/* Intersection points G & F */}
                {(
                  [
                    { id: "G", pt: starGeo.G, dx: -15, dy: -11 },
                    { id: "F", pt: starGeo.F, dx: 15, dy: -11 },
                  ] as const
                ).map(({ id, pt, dx, dy }) => (
                  <g key={id}>
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={starStep >= 1 ? 5 : 3.5}
                      fill={starStep >= 3 ? "#d97706" : "#0f172a"}
                      stroke="#ffffff"
                      strokeWidth="1.5"
                    />
                    <text
                      x={pt.x + dx}
                      y={pt.y + dy}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="900"
                      fill="#0f172a"
                    >
                      {id}
                    </text>
                  </g>
                ))}

                {/* Optional Degree Labels inside each tip */}
                {showDegrees &&
                  (
                    [
                      { k: "A", pt: starGeo.A, arc: starGeo.arcA },
                      { k: "B", pt: starGeo.B, arc: starGeo.arcB },
                      { k: "C", pt: starGeo.C, arc: starGeo.arcC },
                      { k: "D", pt: starGeo.D, arc: starGeo.arcD },
                      { k: "E", pt: starGeo.E, arc: starGeo.arcE },
                    ] as const
                  ).map(({ k, pt, arc }) => {
                    const pos = pointOnArcBisector(
                      pt.x,
                      pt.y,
                      wedgeR + 16,
                      arc.start,
                      arc.sweep
                    );
                    return (
                      <text
                        key={k}
                        x={pos.x}
                        y={pos.y + 4}
                        textAnchor="middle"
                        fontSize="12"
                        fontWeight="800"
                        fill={ANGLE_COLORS[k]}
                      >
                        {starGeo.degDisplay[k]}°
                      </text>
                    );
                  })}

                {/* Draggable Outer Vertices A–E */}
                {(["A", "B", "C", "D", "E"] as const).map((k) => {
                  const pt = starGeo[k];
                  const lp = labelPos(pt, 22);
                  return (
                    <g
                      key={k}
                      className={styles.dragHandle}
                      onPointerDown={(e) => {
                        e.currentTarget.setPointerCapture(e.pointerId);
                        setDraggingKey(k);
                        setStarPlaying(false);
                      }}
                    >
                      <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={draggingKey === k ? 8.5 : 6.5}
                        fill={ANGLE_COLORS[k]}
                        stroke="#ffffff"
                        strokeWidth="2.2"
                      />
                      <text
                        x={lp.x}
                        y={lp.y + 5}
                        textAnchor="middle"
                        fontSize="16"
                        fontWeight="900"
                        fill="#0f172a"
                      >
                        {k}
                      </text>
                    </g>
                  );
                })}

                {/* Step 4: Bottom 180° Straight-Line Protractor Proof */}
                {starStep === 4 && (() => {
                  const px = 280;
                  const py = 422;
                  const pr = 56;
                  // Stack all 5 angles from -PI (left) to 0 (right)
                  const order: Array<{
                    key: keyof typeof ANGLE_COLORS;
                    sweep: number;
                  }> = [
                    { key: "A", sweep: starGeo.arcA.sweep },
                    { key: "B", sweep: starGeo.arcB.sweep },
                    { key: "D", sweep: starGeo.arcD.sweep },
                    { key: "C", sweep: starGeo.arcC.sweep },
                    { key: "E", sweep: starGeo.arcE.sweep },
                  ];
                  let cursor = -Math.PI;
                  return (
                    <g opacity={Math.min(1, tStep4 * 1.4)}>
                      <line
                        x1={px - pr - 24}
                        y1={py}
                        x2={px + pr + 24}
                        y2={py}
                        stroke="#0f172a"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      {order.map(({ key, sweep }) => {
                        const start = cursor;
                        cursor += sweep;
                        const animatedSweep = sweep * tStep4;
                        const midPt = pointOnArcBisector(
                          px,
                          py,
                          pr * 0.64,
                          start,
                          animatedSweep
                        );
                        return (
                          <g key={key}>
                            <path
                              d={wedgePath(px, py, pr, start, animatedSweep)}
                              fill={ANGLE_COLORS[key]}
                              fillOpacity="0.88"
                              stroke="#ffffff"
                              strokeWidth="1.5"
                            />
                            {tStep4 > 0.7 && (
                              <text
                                x={midPt.x}
                                y={midPt.y + 4}
                                textAnchor="middle"
                                fontSize="11.5"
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
                        x={px + pr + 32}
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

            {/* Playback & Step Controls */}
            <div className={styles.playbackBar}>
              <div className={styles.playBtns}>
                <button
                  type="button"
                  className={styles.playPrimary}
                  onClick={handleToggleStarPlay}
                >
                  {starPlaying ? <Pause size={15} /> : <Play size={15} />}
                  <span>
                    {starPlaying
                      ? "一時停止"
                      : starStep >= 4
                        ? "最初から再生"
                        : "アニメ再生"}
                  </span>
                </button>
                <button
                  type="button"
                  className={styles.stepNavBtn}
                  disabled={starStep === 0}
                  onClick={() => {
                    setStarPlaying(false);
                    setStarStep((s) => Math.max(0, s - 1));
                  }}
                >
                  <ChevronLeft size={15} />
                  前へ
                </button>
                <button
                  type="button"
                  className={styles.stepNavBtn}
                  disabled={starStep === 4}
                  onClick={() => {
                    setStarPlaying(false);
                    setStarStep((s) => Math.min(4, s + 1));
                  }}
                >
                  次へ
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className={styles.stepDots} aria-label="ステップ移動">
                {[0, 1, 2, 3, 4].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setStarPlaying(false);
                      setStarStep(s);
                    }}
                    className={`${styles.stepDotBtn} ${
                      starStep === s ? styles.stepDotBtnActive : ""
                    }`}
                  >
                    {s === 0 ? "問題" : `STEP ${s}`}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Right: Live Calculation & Step-by-step Proof */}
          <section className={styles.sideCol}>
            {/* Live Sum Card */}
            <div className={styles.liveSumCard}>
              <div className={styles.liveSumLabel}>
                <span>リアルタイム角度チェック（頂点を動かしても…）</span>
                <span>合計つねに 180°</span>
              </div>
              <div className={styles.angleBadges}>
                {(["A", "B", "C", "D", "E"] as const).map((k, idx) => (
                  <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    {idx > 0 && <span style={{ color: "#64748b" }}>+</span>}
                    <span
                      className={styles.anglePill}
                      style={{ backgroundColor: ANGLE_COLORS[k] }}
                    >
                      ∠{k} {showDegrees ? `${starGeo.degDisplay[k]}°` : ""}
                    </span>
                  </span>
                ))}
                <span className={styles.sumResult}>＝ 180°</span>
              </div>
            </div>

            {/* Proof Steps */}
            <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
              <div className={styles.panelHeading}>
                <h2 className={styles.panelTitle}>解き方の流れ（タップで移動）</h2>
              </div>

              <div className={styles.stepList}>
                {STAR_STEPS.map((item) => {
                  const isActive = starStep === item.step;
                  const isDone = starStep > item.step;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => {
                        setStarPlaying(false);
                        setStarStep(item.step);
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
                <div style={{ opacity: starStep >= 1 ? 1 : 0.4 }}>
                  ① △BDF より：∠B ＋ ∠D ＝ ∠AFG
                </div>
                <div style={{ opacity: starStep >= 2 ? 1 : 0.4 }}>
                  ② △CEG より：∠C ＋ ∠E ＝ ∠AGF
                </div>
                <div style={{ opacity: starStep >= 3 ? 1 : 0.4 }}>
                  ③ △AFG より：∠A ＋ ∠AFG ＋ ∠AGF ＝ 180°
                </div>
                <div
                  className={styles.eqHighlight}
                  style={{ opacity: starStep >= 3 ? 1 : 0.35 }}
                >
                  ∴ ∠A ＋ ∠B ＋ ∠C ＋ ∠D ＋ ∠E ＝ 180°
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ================= TAB 2: HEPTAGRAM (7-POINTED STAR 180°) ================= */}
      {activeTab === "heptagram" && <HeptagramPanel />}

      {/* ================= TAB 3: BOOMERANG SHAPE (POINT 2) ================= */}
      {activeTab === "boomerang" && (
        <div className={styles.workspace}>
          {/* Left: Boomerang Animated SVG */}
          <section className={styles.stageCard}>
            <div className={styles.stageTopBar}>
              <span className={styles.stageHint}>
                <Sparkles size={14} color="#0d9488" />
                右のスライダーで ∠A・∠B・∠C の角度を自由に変えられます
              </span>
              <div className={styles.stageTools}>
                <button
                  type="button"
                  className={styles.toolChip}
                  onClick={() => {
                    setBoomA(70);
                    setBoomB(40);
                    setBoomC(30);
                  }}
                >
                  <RotateCcw size={13} />
                  例題（70°・40°・30°）に戻す
                </button>
              </div>
            </div>

            <div className={styles.svgWrap}>
              <svg
                viewBox="0 0 560 400"
                className={styles.svgCanvas}
                role="img"
                aria-label="ブーメラン型のくぼみの角が先端3つの角の和になるアニメーション図解"
              >
                {/* Step 2: Highlight △ABE */}
                {boomStep === 2 && (
                  <polygon
                    points={`${boomGeo.A.x},${boomGeo.A.y} ${boomGeo.B.x},${boomGeo.B.y} ${boomGeo.E.x},${boomGeo.E.y}`}
                    fill="rgba(37, 99, 235, 0.12)"
                    stroke="#2563eb"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                )}

                {/* Step 3: Highlight △EDC */}
                {boomStep === 3 && (
                  <polygon
                    points={`${boomGeo.E.x},${boomGeo.E.y} ${boomGeo.D.x},${boomGeo.D.y} ${boomGeo.C.x},${boomGeo.C.y}`}
                    fill="rgba(13, 148, 136, 0.14)"
                    stroke="#0d9488"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                )}

                {/* Boomerang Polygon Outline */}
                <polygon
                  points={`${boomGeo.A.x},${boomGeo.A.y} ${boomGeo.B.x},${boomGeo.B.y} ${boomGeo.D.x},${boomGeo.D.y} ${boomGeo.C.x},${boomGeo.C.y}`}
                  fill="rgba(241, 245, 249, 0.55)"
                  stroke="#0f172a"
                  strokeWidth="2.6"
                  strokeLinejoin="round"
                />

                {/* Step 1+: Animated Extension Line D -> E */}
                {boomStep >= 1 && (
                  <g>
                    <line
                      x1={boomGeo.D.x}
                      y1={boomGeo.D.y}
                      x2={lerp(boomGeo.D.x, boomGeo.E.x, tBoomLine)}
                      y2={lerp(boomGeo.D.y, boomGeo.E.y, tBoomLine)}
                      stroke="#d97706"
                      strokeWidth="2.8"
                      strokeDasharray="7 5"
                      strokeLinecap="round"
                    />
                    {tBoomLine > 0.85 && (
                      <>
                        <circle
                          cx={boomGeo.E.x}
                          cy={boomGeo.E.y}
                          r="5.5"
                          fill="#d97706"
                          stroke="#ffffff"
                          strokeWidth="1.5"
                        />
                        <text
                          x={boomGeo.E.x + 16}
                          y={boomGeo.E.y - 6}
                          fontSize="16"
                          fontWeight="900"
                          fill="#b45309"
                        >
                          E
                        </text>
                      </>
                    )}
                  </g>
                )}

                {/* Base Wedges at A, B, C */}
                <path
                  d={wedgePath(
                    boomGeo.A.x,
                    boomGeo.A.y,
                    36,
                    boomGeo.arcA.start,
                    boomGeo.arcA.sweep
                  )}
                  fill={ANGLE_COLORS.A}
                  fillOpacity={boomStep >= 2 ? 0.3 : 0.8}
                  stroke={ANGLE_COLORS.A}
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    boomGeo.B.x,
                    boomGeo.B.y,
                    38,
                    boomGeo.arcB.start,
                    boomGeo.arcB.sweep
                  )}
                  fill={ANGLE_COLORS.B}
                  fillOpacity={boomStep >= 2 ? 0.3 : 0.8}
                  stroke={ANGLE_COLORS.B}
                  strokeWidth="1.2"
                />
                <path
                  d={wedgePath(
                    boomGeo.C.x,
                    boomGeo.C.y,
                    38,
                    boomGeo.arcC.start,
                    boomGeo.arcC.sweep
                  )}
                  fill={ANGLE_COLORS.C}
                  fillOpacity={boomStep >= 3 ? 0.3 : 0.8}
                  stroke={ANGLE_COLORS.C}
                  strokeWidth="1.2"
                />

                {/* Step 0–2: Target ∠x arc outline */}
                {boomStep < 3 && (
                  <path
                    d={wedgePath(
                      boomGeo.D.x,
                      boomGeo.D.y,
                      34,
                      boomGeo.arcX.start,
                      boomGeo.arcX.sweep
                    )}
                    fill="rgba(15, 23, 42, 0.08)"
                    stroke="#0f172a"
                    strokeWidth="1.8"
                    strokeDasharray="4 3"
                  />
                )}

                {/* Step 2: Fly A & B into ∠a at E */}
                {boomStep >= 2 && (
                  <>
                    <path
                      d={wedgePath(
                        lerp(boomGeo.A.x, boomGeo.E.x, tBoomMove1),
                        lerp(boomGeo.A.y, boomGeo.E.y, tBoomMove1),
                        34,
                        lerpAngle(boomGeo.arcA.start, boomGeo.arcAngleA.start, tBoomMove1),
                        boomGeo.arcA.sweep
                      )}
                      fill={ANGLE_COLORS.A}
                      fillOpacity={boomStep === 3 ? 0.25 : 0.86}
                      stroke="#ffffff"
                      strokeWidth="1.3"
                    />
                    <path
                      d={wedgePath(
                        lerp(boomGeo.B.x, boomGeo.E.x, tBoomMove1),
                        lerp(boomGeo.B.y, boomGeo.E.y, tBoomMove1),
                        34,
                        lerpAngle(
                          boomGeo.arcB.start,
                          boomGeo.arcAngleA.start + boomGeo.arcA.sweep,
                          tBoomMove1
                        ),
                        boomGeo.arcB.sweep
                      )}
                      fill={ANGLE_COLORS.B}
                      fillOpacity={boomStep === 3 ? 0.25 : 0.86}
                      stroke="#ffffff"
                      strokeWidth="1.3"
                    />
                    {tBoomMove1 > 0.8 && (
                      <text
                        x={
                          pointOnArcBisector(
                            boomGeo.E.x,
                            boomGeo.E.y,
                            43,
                            boomGeo.arcAngleA.start,
                            boomGeo.arcAngleA.sweep
                          ).x + 8
                        }
                        y={
                          pointOnArcBisector(
                            boomGeo.E.x,
                            boomGeo.E.y,
                            43,
                            boomGeo.arcAngleA.start,
                            boomGeo.arcAngleA.sweep
                          ).y + 2
                        }
                        textAnchor="middle"
                        fontSize="13"
                        fontWeight="900"
                        fill="#1d4ed8"
                        stroke="#ffffff"
                        strokeWidth="4"
                        paintOrder="stroke"
                      >
                        a = {boomGeo.valAngleA}°
                      </text>
                    )}
                  </>
                )}

                {/* Step 3: Fly ∠a (A+B) and ∠C into ∠x at D */}
                {boomStep === 3 && (
                  <>
                    <path
                      d={wedgePath(
                        lerp(boomGeo.E.x, boomGeo.D.x, tBoomMove2),
                        lerp(boomGeo.E.y, boomGeo.D.y, tBoomMove2),
                        36,
                        lerpAngle(boomGeo.arcAngleA.start, boomGeo.arcX.start, tBoomMove2),
                        boomGeo.arcA.sweep
                      )}
                      fill={ANGLE_COLORS.A}
                      fillOpacity={0.88}
                      stroke="#ffffff"
                      strokeWidth="1.3"
                    />
                    <path
                      d={wedgePath(
                        lerp(boomGeo.E.x, boomGeo.D.x, tBoomMove2),
                        lerp(boomGeo.E.y, boomGeo.D.y, tBoomMove2),
                        36,
                        lerpAngle(
                          boomGeo.arcAngleA.start + boomGeo.arcA.sweep,
                          boomGeo.arcX.start + boomGeo.arcA.sweep,
                          tBoomMove2
                        ),
                        boomGeo.arcB.sweep
                      )}
                      fill={ANGLE_COLORS.B}
                      fillOpacity={0.88}
                      stroke="#ffffff"
                      strokeWidth="1.3"
                    />
                    <path
                      d={wedgePath(
                        lerp(boomGeo.C.x, boomGeo.D.x, tBoomMove2),
                        lerp(boomGeo.C.y, boomGeo.D.y, tBoomMove2),
                        36,
                        lerpAngle(
                          boomGeo.arcC.start,
                          boomGeo.arcX.start + boomGeo.arcA.sweep + boomGeo.arcB.sweep,
                          tBoomMove2
                        ),
                        boomGeo.arcC.sweep
                      )}
                      fill={ANGLE_COLORS.C}
                      fillOpacity={0.88}
                      stroke="#ffffff"
                      strokeWidth="1.3"
                    />
                  </>
                )}

                {/* Degree & Vertex Labels */}
                <text
                  x={boomGeo.A.x}
                  y={boomGeo.A.y - 16}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  A
                </text>
                <text
                  x={boomGeo.B.x - 18}
                  y={boomGeo.B.y + 16}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  B
                </text>
                <text
                  x={boomGeo.C.x + 18}
                  y={boomGeo.C.y + 16}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  C
                </text>
                <text
                  x={boomGeo.D.x - 12}
                  y={boomGeo.D.y - 12}
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  D
                </text>

                {/* Angle values */}
                <text
                  x={
                    pointOnArcBisector(
                      boomGeo.A.x,
                      boomGeo.A.y,
                      56,
                      boomGeo.arcA.start,
                      boomGeo.arcA.sweep
                    ).x
                  }
                  y={
                    pointOnArcBisector(
                      boomGeo.A.x,
                      boomGeo.A.y,
                      56,
                      boomGeo.arcA.start,
                      boomGeo.arcA.sweep
                    ).y + 4
                  }
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="900"
                  fill={ANGLE_COLORS.A}
                >
                  {boomGeo.valA}°
                </text>
                <text
                  x={
                    pointOnArcBisector(
                      boomGeo.B.x,
                      boomGeo.B.y,
                      58,
                      boomGeo.arcB.start,
                      boomGeo.arcB.sweep
                    ).x
                  }
                  y={
                    pointOnArcBisector(
                      boomGeo.B.x,
                      boomGeo.B.y,
                      58,
                      boomGeo.arcB.start,
                      boomGeo.arcB.sweep
                    ).y + 4
                  }
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="900"
                  fill={ANGLE_COLORS.B}
                >
                  {boomGeo.valB}°
                </text>
                <text
                  x={
                    pointOnArcBisector(
                      boomGeo.C.x,
                      boomGeo.C.y,
                      60,
                      boomGeo.arcC.start,
                      boomGeo.arcC.sweep
                    ).x
                  }
                  y={
                    pointOnArcBisector(
                      boomGeo.C.x,
                      boomGeo.C.y,
                      60,
                      boomGeo.arcC.start,
                      boomGeo.arcC.sweep
                    ).y + 4
                  }
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="900"
                  fill={ANGLE_COLORS.C}
                >
                  {boomGeo.valC}°
                </text>
                <text
                  x={
                    pointOnArcBisector(
                      boomGeo.D.x,
                      boomGeo.D.y,
                      54,
                      boomGeo.arcX.start,
                      boomGeo.arcX.sweep
                    ).x
                  }
                  y={
                    pointOnArcBisector(
                      boomGeo.D.x,
                      boomGeo.D.y,
                      54,
                      boomGeo.arcX.start,
                      boomGeo.arcX.sweep
                    ).y + 6
                  }
                  textAnchor="middle"
                  fontSize="16"
                  fontWeight="900"
                  fill="#0f172a"
                >
                  {boomStep === 3 ? `x = ${boomGeo.valX}°` : "x"}
                </text>
              </svg>
            </div>

            <div className={styles.playbackBar}>
              <div className={styles.playBtns}>
                <button
                  type="button"
                  className={styles.playPrimary}
                  onClick={handleToggleBoomPlay}
                >
                  {boomPlaying ? <Pause size={15} /> : <Play size={15} />}
                  <span>
                    {boomPlaying
                      ? "一時停止"
                      : boomStep >= 3
                        ? "最初から再生"
                        : "アニメ再生"}
                  </span>
                </button>
                <button
                  type="button"
                  className={styles.stepNavBtn}
                  disabled={boomStep === 0}
                  onClick={() => {
                    setBoomPlaying(false);
                    setBoomStep((s) => Math.max(0, s - 1));
                  }}
                >
                  <ChevronLeft size={15} />
                  前へ
                </button>
                <button
                  type="button"
                  className={styles.stepNavBtn}
                  disabled={boomStep === 3}
                  onClick={() => {
                    setBoomPlaying(false);
                    setBoomStep((s) => Math.min(3, s + 1));
                  }}
                >
                  次へ
                  <ChevronRight size={15} />
                </button>
              </div>

              <div className={styles.stepDots}>
                {[0, 1, 2, 3].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => {
                      setBoomPlaying(false);
                      setBoomStep(s);
                    }}
                    className={`${styles.stepDotBtn} ${
                      boomStep === s ? styles.stepDotBtnActive : ""
                    }`}
                  >
                    {s === 0 ? "問題" : `STEP ${s}`}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Right: Boomerang Controls & Steps */}
          <section className={styles.sideCol}>
            <div className={styles.panelCard}>
              <div className={styles.panelHeading}>
                <h2 className={styles.panelTitle}>角度を変えて試してみよう</h2>
              </div>

              <div className={styles.sliderStack}>
                <div className={styles.sliderRow}>
                  <div className={styles.sliderHead}>
                    <span style={{ color: ANGLE_COLORS.A }}>∠A（上の角）</span>
                    <span>{boomA}°</span>
                  </div>
                  <input
                    type="range"
                    min={40}
                    max={85}
                    value={boomA}
                    onChange={(e) => setBoomA(parseInt(e.target.value, 10))}
                    className={styles.sliderInput}
                  />
                </div>
                <div className={styles.sliderRow}>
                  <div className={styles.sliderHead}>
                    <span style={{ color: ANGLE_COLORS.B }}>∠B（左下の角）</span>
                    <span>{boomB}°</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={50}
                    value={boomB}
                    onChange={(e) => setBoomB(parseInt(e.target.value, 10))}
                    className={styles.sliderInput}
                  />
                </div>
                <div className={styles.sliderRow}>
                  <div className={styles.sliderHead}>
                    <span style={{ color: ANGLE_COLORS.C }}>∠C（右下の角）</span>
                    <span>{boomC}°</span>
                  </div>
                  <input
                    type="range"
                    min={20}
                    max={40}
                    value={boomC}
                    onChange={(e) => setBoomC(parseInt(e.target.value, 10))}
                    className={styles.sliderInput}
                  />
                </div>
              </div>
            </div>

            <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
              <div className={styles.panelHeading}>
                <h2 className={styles.panelTitle}>解き方の流れ（タップで移動）</h2>
              </div>

              <div className={styles.stepList}>
                {BOOMERANG_STEPS.map((item) => {
                  const isActive = boomStep === item.step;
                  const isDone = boomStep > item.step;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      onClick={() => {
                        setBoomPlaying(false);
                        setBoomStep(item.step);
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
                <div style={{ opacity: boomStep >= 2 ? 1 : 0.4 }}>
                  ① △ABE より：∠a ＝ {boomGeo.valA}° ＋ {boomGeo.valB}° ＝ {boomGeo.valAngleA}°
                </div>
                <div
                  className={styles.eqHighlight}
                  style={{ opacity: boomStep >= 3 ? 1 : 0.4 }}
                >
                  ② △EDC より：∠x ＝ {boomGeo.valAngleA}° ＋ {boomGeo.valC}° ＝ {boomGeo.valX}°
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
