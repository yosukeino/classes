"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Eye, Pause, Play, Sparkles } from "lucide-react";
import styles from "./MirrorSimulator.module.css";

type MirrorType = "concave" | "plane" | "convex";
type ViewMode = "both" | "side" | "top";
type SubjectType = "char" | "a" | "F";

interface PresetItem {
  label: string;
  dist: number;
}

const CONCAVE_PRESETS: PresetItem[] = [
  { label: "遠い（小さく反転）", dist: 250 },
  { label: "2倍の焦点（等倍反転）", dist: 200 },
  { label: "焦点の少し外（拡大反転）", dist: 145 },
  { label: "ちょうど焦点（ぼやける）", dist: 100 },
  { label: "焦点の内側（拡大・正立）", dist: 55 },
];

const SIMPLE_PRESETS: PresetItem[] = [
  { label: "鏡から遠い", dist: 250 },
  { label: "中くらいの距離", dist: 145 },
  { label: "鏡に近い", dist: 55 },
];

const FOCAL_LENGTH = 100;
const MIN_DIST = 35;
const MAX_DIST = 280;

const COLORS = {
  fg: "#0f172a",
  muted: "#64748b",
  axis: "rgba(100, 116, 139, 0.42)",
  concave: "#1d4ed8",
  plane: "#334155",
  convex: "#0d9488",
  mirrorBack: "#94a3b8",
  focal: "#d97706",
  red: "#dc2626",
  blue: "#2563eb",
  green: "#059669",
  orange: "#ea580c",
  divider: "#e2e8f0",
};

function MirrorIcon({ type }: { type: MirrorType }) {
  if (type === "concave") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M13 3C17.5 7 17.5 17 13 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M4 7H14.5M4 17H14.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        <circle cx="9.5" cy="12" r="2" fill="currentColor" />
      </svg>
    );
  }
  if (type === "plane") {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <line x1="15" y1="3" x2="15" y2="21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M15 6L19 4M15 11L19 9M15 16L19 14M15 20L19 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
        <path d="M5 8H12M5 16H12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
      </svg>
    );
  }
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M16 3C11.5 7 11.5 17 16 21" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M4 8L12.5 8M12.5 8L6 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      <path d="M4 16L12.5 16M12.5 16L6 19.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function drawLightParticle(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  t: number,
  color: string
) {
  const x = x1 + (x2 - x1) * t;
  const y = y1 + (y2 - y1) * t;
  ctx.save();
  ctx.fillStyle = color;
  ctx.globalAlpha = 0.24;
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.arc(x, y, 3.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(x - 1, y - 1, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawSmallArrowHead(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  ratio: number,
  color: string
) {
  const x = x1 + (x2 - x1) * ratio;
  const y = y1 + (y2 - y1) * ratio;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const len = 7;
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x - len * Math.cos(ang - 0.45), y - len * Math.sin(ang - 0.45));
  ctx.lineTo(x - len * Math.cos(ang + 0.45), y - len * Math.sin(ang + 0.45));
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPillLabel(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  color: string,
  align: CanvasTextAlign = "center",
  bg = "rgba(255, 255, 255, 0.88)"
) {
  ctx.save();
  ctx.font = '700 11px "Hiragino Sans", "Yu Gothic", sans-serif';
  const metrics = ctx.measureText(text);
  const padX = 5;
  const boxW = metrics.width + padX * 2;
  const boxH = 16;
  let rx = x - boxW / 2;
  if (align === "left") rx = x - padX;
  else if (align === "right") rx = x - boxW + padX;
  const ry = y - 12;

  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.roundRect(rx, ry, boxW, boxH, 4);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function MirrorSimulator() {
  const [mirrorType, setMirrorType] = useState<MirrorType>("concave");
  const [viewMode, setViewMode] = useState<ViewMode>("both");
  const [subject, setSubject] = useState<SubjectType>("char");
  const [distance, setDistance] = useState<number>(250);
  const [playing, setPlaying] = useState<boolean>(true);
  const [showSecondaryRay, setShowSecondaryRay] = useState<boolean>(true);

  const rayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const mirrorCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef<boolean>(false);
  const animPhaseRef = useRef<number>(0);

  // Latest state ref for smooth 60fps animation loop without restarting rAF
  const stateRef = useRef({
    mirrorType,
    viewMode,
    subject,
    distance,
    playing,
    showSecondaryRay,
  });
  stateRef.current = {
    mirrorType,
    viewMode,
    subject,
    distance,
    playing,
    showSecondaryRay,
  };

  const getScale = (w: number) => Math.min(w / 465, 1.45);

  const drawSubjectGraphic = useCallback(
    (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      scaleX: number,
      scaleY: number,
      waveAngle: number,
      subj: SubjectType
    ) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(scaleX, scaleY);

      if (subj === "F") {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        const grad = ctx.createLinearGradient(0, -38, 0, 38);
        grad.addColorStop(0, COLORS.red);
        grad.addColorStop(1, COLORS.blue);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(-20, -36);
        ctx.lineTo(-20, 36);
        ctx.stroke();

        ctx.strokeStyle = COLORS.green;
        ctx.lineWidth = 11;
        ctx.beginPath();
        ctx.moveTo(-20, -36);
        ctx.lineTo(26, -36);
        ctx.stroke();

        ctx.strokeStyle = COLORS.orange;
        ctx.lineWidth = 9.5;
        ctx.beginPath();
        ctx.moveTo(-20, -2);
        ctx.lineTo(15, -2);
        ctx.stroke();

        ctx.fillStyle = COLORS.red;
        ctx.beginPath();
        ctx.arc(-20, -36, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.green;
        ctx.beginPath();
        ctx.arc(26, -36, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.blue;
        ctx.beginPath();
        ctx.arc(-20, 36, 7, 0, Math.PI * 2);
        ctx.fill();
      } else if (subj === "a") {
        ctx.fillStyle = "#0f172a";
        ctx.font = '800 68px "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif';
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("あ", 0, 2);

        ctx.fillStyle = COLORS.red;
        ctx.beginPath();
        ctx.arc(0, -39, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.blue;
        ctx.beginPath();
        ctx.arc(0, 39, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.green;
        ctx.beginPath();
        ctx.arc(38, 0, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = COLORS.orange;
        ctx.beginPath();
        ctx.arc(-38, 0, 6.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Color-coded character: Red hat(top), Blue shoes(bottom), Green flag(right), Orange ball(left)
        ctx.fillStyle = "#e2e8f0";
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-14, -4, 28, 28, 7);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fde68a";
        ctx.beginPath();
        ctx.arc(0, -19, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#0f172a";
        ctx.beginPath();
        ctx.arc(-5, -20, 2, 0, Math.PI * 2);
        ctx.arc(5, -20, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#0f172a";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, -17, 5, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        // Red Hat (TOP)
        ctx.fillStyle = COLORS.red;
        ctx.beginPath();
        ctx.moveTo(-15, -27);
        ctx.lineTo(0, -47);
        ctx.lineTo(15, -27);
        ctx.closePath();
        ctx.fill();
        ctx.fillRect(-17, -29, 34, 4.5);

        // Blue Shoes (BOTTOM)
        ctx.fillStyle = COLORS.blue;
        ctx.beginPath();
        ctx.roundRect(-14, 24, 12, 11, 3);
        ctx.roundRect(2, 24, 12, 11, 3);
        ctx.fill();

        // Right arm (+x) holding GREEN flag
        const waveY = Math.sin(waveAngle) * 3.5;
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 3.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(14, 4);
        ctx.lineTo(28, -4 + waveY);
        ctx.stroke();

        const fx = 28;
        const fy = -4 + waveY;
        ctx.strokeStyle = COLORS.green;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(fx, fy + 6);
        ctx.lineTo(fx, fy - 22);
        ctx.stroke();
        ctx.fillStyle = COLORS.green;
        ctx.beginPath();
        ctx.moveTo(fx, fy - 22);
        ctx.lineTo(fx + 20, fy - 15);
        ctx.lineTo(fx, fy - 7);
        ctx.closePath();
        ctx.fill();

        // Left arm (-x) holding ORANGE ball
        ctx.strokeStyle = "#1e293b";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-14, 4);
        ctx.lineTo(-28, 9);
        ctx.stroke();
        ctx.fillStyle = COLORS.orange;
        ctx.beginPath();
        ctx.arc(-33, 9, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      ctx.restore();
    },
    []
  );

  const drawAll = useCallback(() => {
    const rayCanvas = rayCanvasRef.current;
    const mirrorCanvas = mirrorCanvasRef.current;
    if (!rayCanvas || !mirrorCanvas) return;

    const rayCtx = rayCanvas.getContext("2d");
    const mirrorCtx = mirrorCanvas.getContext("2d");
    if (!rayCtx || !mirrorCtx) return;

    const {
      mirrorType: mType,
      viewMode: vMode,
      subject: subj,
      distance: d,
      showSecondaryRay: showSec,
    } = stateRef.current;
    const phase = animPhaseRef.current;
    const dpr = window.devicePixelRatio || 1;

    // ===== 1. Draw Ray Diagram =====
    const rw = rayCanvas.width / dpr;
    const rh = rayCanvas.height / dpr;
    rayCtx.save();
    rayCtx.scale(dpr, dpr);
    rayCtx.clearRect(0, 0, rw, rh);

    const drawRayPanel = (
      x0: number,
      y0: number,
      w: number,
      h: number,
      mode: "side" | "top"
    ) => {
      rayCtx.save();
      rayCtx.beginPath();
      rayCtx.rect(x0, y0, w, h);
      rayCtx.clip();

      const s = getScale(w);
      // Give slightly more room behind mirror when convex/plane so virtual focus & image fit cleanly
      const mx = x0 + w * (mType === "concave" ? 0.72 : 0.66);
      const cy = y0 + h * 0.54;
      const mirrorHalfH = Math.min(h * 0.4, 92);
      const objHalfH = Math.min(mirrorHalfH * 0.48, 36);

      const topColor = mode === "side" ? COLORS.red : COLORS.green;
      const botColor = mode === "side" ? COLORS.blue : COLORS.orange;
      const topLabel = mode === "side" ? "上（赤い帽子）" : "右（緑の旗）";
      const botLabel = mode === "side" ? "下（青い靴）" : "左（橙の球）";
      const panelTitle =
        mode === "side"
          ? "横から見た断面図（上下）"
          : "真上から見た断面図（左右）";

      // Optical axis
      rayCtx.strokeStyle = COLORS.axis;
      rayCtx.lineWidth = 1.2;
      rayCtx.setLineDash([5, 4]);
      rayCtx.beginPath();
      rayCtx.moveTo(x0 + 10, cy);
      rayCtx.lineTo(x0 + w - 10, cy);
      rayCtx.stroke();
      rayCtx.setLineDash([]);

      // Mirror surface curve function
      const fPx = FOCAL_LENGTH * s;
      const curveAt = (dy: number) => {
        if (mType === "plane") return mx;
        const delta = (dy * dy) / (4 * fPx * 1.18);
        return mType === "concave" ? mx - delta : mx + delta;
      };

      const mirrorColor =
        mType === "concave"
          ? COLORS.concave
          : mType === "convex"
          ? COLORS.convex
          : COLORS.plane;

      // Mirror glow
      rayCtx.strokeStyle =
        mType === "concave"
          ? "rgba(29, 78, 216, 0.14)"
          : mType === "convex"
          ? "rgba(13, 148, 136, 0.16)"
          : "rgba(51, 65, 85, 0.12)";
      rayCtx.lineWidth = 9;
      rayCtx.lineCap = "round";
      rayCtx.beginPath();
      for (let i = -28; i <= 28; i++) {
        const dy = (i / 28) * mirrorHalfH;
        const px = curveAt(dy);
        if (i === -28) rayCtx.moveTo(px, cy + dy);
        else rayCtx.lineTo(px, cy + dy);
      }
      rayCtx.stroke();

      // Mirror reflective surface
      rayCtx.strokeStyle = mirrorColor;
      rayCtx.lineWidth = 3.5;
      rayCtx.beginPath();
      for (let i = -28; i <= 28; i++) {
        const dy = (i / 28) * mirrorHalfH;
        const px = curveAt(dy);
        if (i === -28) rayCtx.moveTo(px, cy + dy);
        else rayCtx.lineTo(px, cy + dy);
      }
      rayCtx.stroke();

      // Back-side hatching (always on right side of mirror)
      rayCtx.strokeStyle = COLORS.mirrorBack;
      rayCtx.lineWidth = 1.1;
      for (let i = -24; i <= 24; i += 4) {
        const dy = (i / 28) * mirrorHalfH;
        const px = curveAt(dy);
        rayCtx.beginPath();
        rayCtx.moveTo(px + 2.5, cy + dy);
        rayCtx.lineTo(px + 9, cy + dy - 5);
        rayCtx.stroke();
      }

      // Focal markers
      if (mType === "concave") {
        const fx = mx - fPx;
        const c2x = mx - 2 * fPx;
        if (c2x > x0 + 18) {
          rayCtx.fillStyle = "#94a3b8";
          rayCtx.beginPath();
          rayCtx.arc(c2x, cy, 3.2, 0, Math.PI * 2);
          rayCtx.fill();
          drawPillLabel(rayCtx, "2F(中心)", c2x, cy + 19, "#64748b", "center");
        }
        rayCtx.fillStyle = COLORS.focal;
        rayCtx.beginPath();
        rayCtx.arc(fx, cy, 4.5, 0, Math.PI * 2);
        rayCtx.fill();
        drawPillLabel(rayCtx, "焦点 F", fx, cy + 19, COLORS.focal, "center");
      } else if (mType === "convex") {
        const fx = mx + fPx;
        if (fx < x0 + w - 12) {
          rayCtx.fillStyle = COLORS.focal;
          rayCtx.beginPath();
          rayCtx.arc(fx, cy, 4.5, 0, Math.PI * 2);
          rayCtx.fill();
          drawPillLabel(rayCtx, "虚焦点 F", fx, cy + 19, COLORS.focal, "center");
        }
      }

      // Object & image geometry
      const ox = mx - d * s;
      const topY = cy - objHalfH;
      const botY = cy + objHalfH;

      let hasImage = true;
      let isVirtual = false;
      let ix = mx;
      let imgTopY = topY;
      let imgBotY = botY;

      if (mType === "plane") {
        isVirtual = true;
        ix = mx + d * s;
        imgTopY = cy - objHalfH;
        imgBotY = cy + objHalfH;
      } else if (mType === "convex") {
        isVirtual = true;
        const dPrime = -(d * FOCAL_LENGTH) / (d + FOCAL_LENGTH); // negative (behind mirror)
        const m = -dPrime / d; // positive, 0 < m < 1
        ix = mx - dPrime * s; // > mx
        imgTopY = cy - objHalfH * m;
        imgBotY = cy + objHalfH * m;
      } else {
        if (Math.abs(d - FOCAL_LENGTH) < 3) {
          hasImage = false;
        } else {
          const dPrime = (d * FOCAL_LENGTH) / (d - FOCAL_LENGTH);
          const m = -dPrime / d;
          isVirtual = dPrime < 0;
          ix = mx - dPrime * s;
          imgTopY = cy - objHalfH * m;
          imgBotY = cy + objHalfH * m;
        }
      }

      // Draw Rays for both endpoints
      const drawPointRays = (py: number, iPy: number, color: string) => {
        const hitX = curveAt(py - cy);
        const hitY = py;

        rayCtx.save();
        // Incident Ray 1: parallel to optical axis
        rayCtx.strokeStyle = color;
        rayCtx.lineWidth = 2;
        rayCtx.globalAlpha = 0.88;
        rayCtx.beginPath();
        rayCtx.moveTo(ox, py);
        rayCtx.lineTo(hitX, hitY);
        rayCtx.stroke();
        drawSmallArrowHead(rayCtx, ox, py, hitX, hitY, 0.55, color);

        // Reflected Ray 1
        let rxEnd = x0 + 8;
        let ryEnd = hitY;

        if (mType === "plane") {
          rxEnd = x0 + 8;
          ryEnd = hitY;
          rayCtx.beginPath();
          rayCtx.moveTo(hitX, hitY);
          rayCtx.lineTo(rxEnd, ryEnd);
          rayCtx.stroke();

          // Virtual extension behind mirror
          rayCtx.setLineDash([4, 4]);
          rayCtx.globalAlpha = 0.48;
          rayCtx.beginPath();
          rayCtx.moveTo(hitX, hitY);
          rayCtx.lineTo(ix, iPy);
          rayCtx.stroke();
          rayCtx.setLineDash([]);
        } else if (mType === "convex") {
          // Diverges as if coming from virtual focal point (mx + fPx, cy)
          const vfx = mx + fPx;
          const dx = hitX - vfx; // negative (leftward)
          const dy = hitY - cy; // outward!
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          rxEnd = hitX + ux * w * 1.1;
          ryEnd = hitY + uy * w * 1.1;

          rayCtx.beginPath();
          rayCtx.moveTo(hitX, hitY);
          rayCtx.lineTo(rxEnd, ryEnd);
          rayCtx.stroke();
          drawSmallArrowHead(
            rayCtx,
            hitX,
            hitY,
            hitX + ux * 110,
            hitY + uy * 110,
            0.55,
            color
          );

          // Dashed virtual extension behind mirror toward virtual focus F
          rayCtx.setLineDash([4, 4]);
          rayCtx.globalAlpha = 0.52;
          rayCtx.beginPath();
          rayCtx.moveTo(hitX, hitY);
          rayCtx.lineTo(vfx, cy);
          rayCtx.stroke();
          rayCtx.setLineDash([]);
        } else {
          // Concave: reflects through real focal point (mx - fPx, cy)
          const dx = mx - fPx - hitX;
          const dy = cy - hitY;
          const len = Math.hypot(dx, dy) || 1;
          const ux = dx / len;
          const uy = dy / len;
          rxEnd = hitX + ux * w * 1.15;
          ryEnd = hitY + uy * w * 1.15;

          rayCtx.beginPath();
          rayCtx.moveTo(hitX, hitY);
          rayCtx.lineTo(rxEnd, ryEnd);
          rayCtx.stroke();

          if (isVirtual && hasImage) {
            rayCtx.setLineDash([4, 4]);
            rayCtx.globalAlpha = 0.5;
            rayCtx.beginPath();
            rayCtx.moveTo(hitX, hitY);
            rayCtx.lineTo(ix, iPy);
            rayCtx.stroke();
            rayCtx.setLineDash([]);
          }
        }

        // Secondary Ray: hits mirror vertex (mx, cy) and reflects symmetrically
        if (showSec) {
          rayCtx.globalAlpha = 0.42;
          rayCtx.lineWidth = 1.5;
          rayCtx.beginPath();
          rayCtx.moveTo(ox, py);
          rayCtx.lineTo(mx, cy);
          rayCtx.stroke();

          const vdx = ox - mx;
          const vdy = -(py - cy);
          const vlen = Math.hypot(vdx, vdy) || 1;
          const vux = vdx / vlen;
          const vuy = vdy / vlen;
          rayCtx.beginPath();
          rayCtx.moveTo(mx, cy);
          rayCtx.lineTo(mx + vux * w * 1.15, cy + vuy * w * 1.15);
          rayCtx.stroke();

          if (isVirtual && hasImage) {
            rayCtx.setLineDash([4, 4]);
            rayCtx.globalAlpha = 0.38;
            rayCtx.beginPath();
            rayCtx.moveTo(mx, cy);
            rayCtx.lineTo(ix, iPy);
            rayCtx.stroke();
            rayCtx.setLineDash([]);
          }
        }

        // Animated light pulse along primary ray
        rayCtx.globalAlpha = 1;
        if (phase < 0.42) {
          drawLightParticle(rayCtx, ox, py, hitX, hitY, phase / 0.42, color);
        } else {
          const t2 = (phase - 0.42) / 0.58;
          let targetX: number;
          let targetY: number;
          if (mType === "concave" && hasImage && !isVirtual) {
            targetX = ix;
            targetY = iPy;
          } else {
            targetX = hitX + (rxEnd - hitX) * 0.4;
            targetY = hitY + (ryEnd - hitY) * 0.4;
          }
          drawLightParticle(rayCtx, hitX, hitY, targetX, targetY, t2, color);
        }

        rayCtx.restore();
      };

      drawPointRays(topY, imgTopY, topColor);
      drawPointRays(botY, imgBotY, botColor);

      // Draw Object bar
      rayCtx.save();
      rayCtx.strokeStyle = COLORS.fg;
      rayCtx.lineWidth = 4;
      rayCtx.lineCap = "round";
      rayCtx.beginPath();
      rayCtx.moveTo(ox, topY);
      rayCtx.lineTo(ox, botY);
      rayCtx.stroke();

      rayCtx.fillStyle = topColor;
      rayCtx.beginPath();
      rayCtx.arc(ox, topY, 6.5, 0, Math.PI * 2);
      rayCtx.fill();
      rayCtx.strokeStyle = "#ffffff";
      rayCtx.lineWidth = 1.6;
      rayCtx.stroke();

      rayCtx.fillStyle = botColor;
      rayCtx.beginPath();
      rayCtx.arc(ox, botY, 6.5, 0, Math.PI * 2);
      rayCtx.fill();
      rayCtx.strokeStyle = "#ffffff";
      rayCtx.lineWidth = 1.6;
      rayCtx.stroke();
      rayCtx.restore();

      const nearImage = hasImage && Math.abs(ox - ix) < 76;
      const objAlign: CanvasTextAlign = nearImage ? (ox <= ix ? "right" : "left") : "center";
      const objLabelX = nearImage ? (ox <= ix ? ox - 10 : ox + 10) : ox;
      drawPillLabel(rayCtx, topLabel, objLabelX, topY - 12, topColor, objAlign);
      drawPillLabel(rayCtx, botLabel, objLabelX, botY + 21, botColor, objAlign);

      // Draw Image bar
      if (hasImage && ix > x0 - 70 && ix < x0 + w + 70) {
        const cTop = Math.max(y0 + 12, Math.min(y0 + h - 12, imgTopY));
        const cBot = Math.max(y0 + 12, Math.min(y0 + h - 12, imgBotY));
        rayCtx.save();
        rayCtx.globalAlpha = isVirtual ? 0.72 : 0.94;
        rayCtx.strokeStyle = COLORS.fg;
        rayCtx.lineWidth = 3.2;
        if (isVirtual) rayCtx.setLineDash([5, 4]);
        rayCtx.beginPath();
        rayCtx.moveTo(ix, cTop);
        rayCtx.lineTo(ix, cBot);
        rayCtx.stroke();
        rayCtx.setLineDash([]);

        rayCtx.fillStyle = topColor;
        rayCtx.beginPath();
        rayCtx.arc(ix, cTop, 5.2, 0, Math.PI * 2);
        rayCtx.fill();
        rayCtx.fillStyle = botColor;
        rayCtx.beginPath();
        rayCtx.arc(ix, cBot, 5.2, 0, Math.PI * 2);
        rayCtx.fill();
        rayCtx.restore();

        const imgTag =
          mType === "convex"
            ? "虚像（小さく正立）"
            : isVirtual
            ? "虚像（そのまま）"
            : mode === "side"
            ? "実像（上下逆！）"
            : "実像（左右逆！）";
        const imgColor =
          mType === "convex"
            ? COLORS.convex
            : isVirtual
            ? COLORS.green
            : COLORS.red;
        const imgAlign: CanvasTextAlign = nearImage
          ? ix >= ox
            ? "left"
            : "right"
          : ix > x0 + w - 70
          ? "right"
          : "center";
        const imgLabelX = nearImage ? (ix >= ox ? ix + 10 : ix - 10) : ix;
        const labelY =
          Math.min(cTop, cBot) > y0 + 38
            ? Math.min(cTop, cBot) - 11
            : Math.max(cTop, cBot) + 20;
        drawPillLabel(rayCtx, imgTag, imgLabelX, labelY, imgColor, imgAlign);
      }

      // Callout badge for key physical feature
      if (mType === "concave" && d > FOCAL_LENGTH + 3) {
        const fx = mx - fPx;
        rayCtx.save();
        rayCtx.fillStyle = "rgba(254, 243, 199, 0.96)";
        rayCtx.strokeStyle = COLORS.focal;
        rayCtx.lineWidth = 1.2;
        rayCtx.beginPath();
        rayCtx.roundRect(fx - 48, cy - 34, 96, 21, 6);
        rayCtx.fill();
        rayCtx.stroke();
        rayCtx.fillStyle = "#92400e";
        rayCtx.font = '700 10.5px "Hiragino Sans", sans-serif';
        rayCtx.textAlign = "center";
        rayCtx.fillText("ここで×に交差！", fx, cy - 20);
        rayCtx.restore();
      } else if (mType === "convex") {
        rayCtx.save();
        rayCtx.fillStyle = "rgba(240, 253, 250, 0.96)";
        rayCtx.strokeStyle = COLORS.convex;
        rayCtx.lineWidth = 1.2;
        rayCtx.beginPath();
        rayCtx.roundRect(mx - 114, cy - 11, 102, 22, 6);
        rayCtx.fill();
        rayCtx.stroke();
        rayCtx.fillStyle = "#0f766e";
        rayCtx.font = '700 10.5px "Hiragino Sans", sans-serif';
        rayCtx.textAlign = "center";
        rayCtx.fillText("外へ広がる反射！", mx - 63, cy + 4);
        rayCtx.restore();
      }

      // Draw Panel Title ON TOP of rays so rays never obscure text
      rayCtx.save();
      rayCtx.font = '800 12px "Hiragino Sans", "Yu Gothic", sans-serif';
      const tw = rayCtx.measureText(panelTitle).width;
      rayCtx.fillStyle = "rgba(255, 255, 255, 0.94)";
      rayCtx.strokeStyle = "#e2e8f0";
      rayCtx.lineWidth = 1;
      rayCtx.beginPath();
      rayCtx.roundRect(x0 + 10, y0 + 8, tw + 16, 22, 6);
      rayCtx.fill();
      rayCtx.stroke();
      rayCtx.fillStyle = "#0f172a";
      rayCtx.fillText(panelTitle, x0 + 18, y0 + 23);
      rayCtx.restore();

      rayCtx.restore();
    };

    if (vMode === "both") {
      const halfH = rh / 2;
      drawRayPanel(0, 0, rw, halfH, "side");
      rayCtx.strokeStyle = COLORS.divider;
      rayCtx.lineWidth = 1.5;
      rayCtx.beginPath();
      rayCtx.moveTo(0, halfH);
      rayCtx.lineTo(rw, halfH);
      rayCtx.stroke();
      drawRayPanel(0, halfH, rw, halfH, "top");
    } else {
      drawRayPanel(0, 0, rw, rh, vMode);
    }
    rayCtx.restore();

    // ===== 2. Draw Mirror Front View =====
    const mw = mirrorCanvas.width / dpr;
    const mh = mirrorCanvas.height / dpr;
    mirrorCtx.save();
    mirrorCtx.scale(dpr, dpr);
    mirrorCtx.clearRect(0, 0, mw, mh);

    let m = 1;
    let blurred = false;
    if (mType === "concave") {
      const diff = d - FOCAL_LENGTH;
      if (Math.abs(diff) < 6) {
        blurred = true;
        m = diff >= 0 ? -4 : 4;
      } else {
        m = -FOCAL_LENGTH / diff;
      }
    } else if (mType === "convex") {
      m = FOCAL_LENGTH / (d + FOCAL_LENGTH); // 0 < m < 1
    }

    const boxH = 66;
    const boxY = mh - boxH - 12;
    const availH = boxY - 6;
    const cx = mw * 0.5;
    const cy = availH * 0.5;
    const radius = Math.min(mw * 0.36, availH * 0.38);

    mirrorCtx.save();
    mirrorCtx.beginPath();
    mirrorCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    const grad = mirrorCtx.createRadialGradient(
      cx - radius * 0.28,
      cy - radius * 0.28,
      6,
      cx,
      cy,
      radius
    );
    if (mType === "convex") {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.65, "#f0fdfa");
      grad.addColorStop(1, "#ccfbf1");
    } else {
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.65, "#eff6ff");
      grad.addColorStop(1, "#dbeafe");
    }
    mirrorCtx.fillStyle = grad;
    mirrorCtx.fill();
    mirrorCtx.clip();

    // Subtle wide-angle background rings for convex mirror to emphasize wide field of view
    if (mType === "convex") {
      mirrorCtx.strokeStyle = "rgba(13, 148, 136, 0.14)";
      mirrorCtx.lineWidth = 1;
      for (const rFrac of [0.38, 0.65, 0.88]) {
        mirrorCtx.beginPath();
        mirrorCtx.arc(cx, cy, radius * rFrac, 0, Math.PI * 2);
        mirrorCtx.stroke();
      }
    }

    // Crosshair guides
    mirrorCtx.strokeStyle = "rgba(148, 163, 184, 0.28)";
    mirrorCtx.lineWidth = 1;
    mirrorCtx.setLineDash([3, 3]);
    mirrorCtx.beginPath();
    mirrorCtx.moveTo(cx - radius, cy);
    mirrorCtx.lineTo(cx + radius, cy);
    mirrorCtx.moveTo(cx, cy - radius);
    mirrorCtx.lineTo(cx, cy + radius);
    mirrorCtx.stroke();
    mirrorCtx.setLineDash([]);

    const wave = phase * Math.PI * 2;
    const displayScale = Math.max(-2.4, Math.min(2.4, m)) * (radius / 72);
    if (blurred) mirrorCtx.filter = "blur(9px)";
    drawSubjectGraphic(mirrorCtx, cx, cy, displayScale, displayScale, wave, subj);
    mirrorCtx.filter = "none";
    mirrorCtx.restore();

    // Outer bezel
    const bezelColor =
      mType === "concave"
        ? COLORS.concave
        : mType === "convex"
        ? COLORS.convex
        : COLORS.plane;
    mirrorCtx.strokeStyle = bezelColor;
    mirrorCtx.lineWidth = 4;
    mirrorCtx.beginPath();
    mirrorCtx.arc(cx, cy, radius, 0, Math.PI * 2);
    mirrorCtx.stroke();

    mirrorCtx.strokeStyle = "#cbd5e1";
    mirrorCtx.lineWidth = 1.5;
    mirrorCtx.beginPath();
    mirrorCtx.arc(cx, cy, radius + 4.5, 0, Math.PI * 2);
    mirrorCtx.stroke();

    // Direction labels around mirror
    mirrorCtx.fillStyle = COLORS.muted;
    mirrorCtx.font = '700 11px "Hiragino Sans", sans-serif';
    mirrorCtx.textAlign = "center";
    mirrorCtx.fillText("上", cx, cy - radius - 10);
    mirrorCtx.fillText("下", cx, cy + radius + 17);
    mirrorCtx.textAlign = "right";
    mirrorCtx.fillText("左", cx - radius - 10, cy + 4);
    mirrorCtx.textAlign = "left";
    mirrorCtx.fillText("右", cx + radius + 10, cy + 4);

    // Reference Card at bottom: Actual orientation
    mirrorCtx.fillStyle = "#f8fafc";
    mirrorCtx.strokeStyle = "#cbd5e1";
    mirrorCtx.lineWidth = 1.2;
    mirrorCtx.beginPath();
    mirrorCtx.roundRect(14, boxY, mw - 28, boxH, 10);
    mirrorCtx.fill();
    mirrorCtx.stroke();

    mirrorCtx.fillStyle = COLORS.fg;
    mirrorCtx.font = '800 11.5px "Hiragino Sans", sans-serif';
    mirrorCtx.textAlign = "left";
    mirrorCtx.fillText("実物（鏡の前に置いた向き）", 24, boxY + 24);
    mirrorCtx.fillStyle = COLORS.muted;
    mirrorCtx.font = '600 11px "Hiragino Sans", sans-serif';
    mirrorCtx.fillText("鏡の中の像と見くらべよう", 24, boxY + 44);

    drawSubjectGraphic(mirrorCtx, mw - 60, boxY + 35, 0.44, 0.44, wave, subj);
    mirrorCtx.restore();
  }, [drawSubjectGraphic]);

  // Optional query param (?mirror=convex|plane|concave) for direct lesson links
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("mirror");
    if (param === "concave" || param === "plane" || param === "convex") {
      setMirrorType(param);
    }
  }, []);

  // Resize observer + rAF loop
  useEffect(() => {
    const syncSizes = () => {
      const dpr = window.devicePixelRatio || 1;
      for (const c of [rayCanvasRef.current, mirrorCanvasRef.current]) {
        if (!c) continue;
        const rect = c.getBoundingClientRect();
        c.width = Math.max(1, Math.round(rect.width * dpr));
        c.height = Math.max(1, Math.round(rect.height * dpr));
      }
      drawAll();
    };

    syncSizes();
    const ro = new ResizeObserver(syncSizes);
    if (rayCanvasRef.current) ro.observe(rayCanvasRef.current);
    if (mirrorCanvasRef.current) ro.observe(mirrorCanvasRef.current);

    let rafId = 0;
    let lastTs = 0;
    const tick = (ts: number) => {
      if (!lastTs) lastTs = ts;
      const dt = (ts - lastTs) / 1000;
      lastTs = ts;
      if (stateRef.current.playing) {
        animPhaseRef.current = (animPhaseRef.current + dt * 0.36) % 1;
      }
      drawAll();
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [drawAll]);

  // Pointer drag on rayCanvas
  const pointerToDist = (clientX: number) => {
    const canvas = rayCanvasRef.current;
    if (!canvas) return distance;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const mx = rect.width * (mirrorType === "concave" ? 0.72 : 0.66);
    const s = getScale(rect.width);
    return Math.max(MIN_DIST, Math.min(MAX_DIST, Math.round((mx - x) / s)));
  };

  // Compute display badges and explanations
  const isFocalZone = mirrorType === "concave" && Math.abs(distance - FOCAL_LENGTH) < 6;
  const magnification =
    mirrorType === "plane"
      ? 1
      : mirrorType === "convex"
      ? FOCAL_LENGTH / (distance + FOCAL_LENGTH)
      : isFocalZone
      ? 0
      : -FOCAL_LENGTH / (distance - FOCAL_LENGTH);

  let crossingText = "光が途中で×に交差！";
  let crossingClass = styles.pillInvert;
  let magText = `上下左右反転 ×${Math.abs(magnification).toFixed(2)}`;
  let magClass = styles.pillInvert;
  let explainClass = styles.explainBannerInvert;
  let explainTitle = "";
  let explainBody = "";

  if (mirrorType === "plane") {
    crossingText = "光は交差しない（そのまま）";
    crossingClass = styles.pillUpright;
    magText = "等倍・正立（×1.00）";
    magClass = styles.pillUpright;
    explainClass = styles.explainBannerUpright;
    explainTitle = "平面鏡（ふつうの鏡）：光が交差しないので反転しない";
    explainBody =
      "鏡面が平らなため、上（赤）の光は上へ、右（緑）の光は右へそのまま反射します。光が交差しないため、鏡の中でも上（赤）は上、右（緑）は右のまま同じ大きさで映ります。";
  } else if (mirrorType === "convex") {
    crossingText = "外へ広がる反射（交差しない）";
    crossingClass = styles.pillTeal;
    magText = `小さく正立 ×${magnification.toFixed(2)}`;
    magClass = styles.pillTeal;
    explainClass = styles.explainBannerConvex;
    explainTitle = "凸面鏡（カーブミラー・スプーンの裏側）：いつでも小さく正立で広く映る";
    explainBody =
      "鏡が手前に膨らんでいるため、反射した光は外側に広がります。光が交差しないので上下も左右も反転せず、どの距離でも実物より小さく映ります。小さく映るぶん広い範囲を見渡せるため、道路のカーブミラーや車のサイドミラーに使われます。";
  } else if (isFocalZone) {
    crossingText = "反射光がすべて平行！";
    crossingClass = styles.pillWarn;
    magText = "焦点（ぼやける）";
    magClass = styles.pillWarn;
    explainClass = styles.explainBannerWarn;
    explainTitle = "ちょうど焦点の位置：反転と拡大が切り替わる境目";
    explainBody =
      "物体がちょうど焦点の上にあると、凹面鏡で反射した光がすべて平行に進むため1点に集まらず、像が全体にくずれてぼやけます。ここを境に「上下左右反転」と「拡大正立」が切り替わります。";
  } else if (distance > FOCAL_LENGTH) {
    const absM = Math.abs(magnification);
    const sizeDesc =
      absM < 0.95 ? "小さく" : absM > 1.05 ? "大きく" : "同じ大きさで";
    crossingText = "焦点で光が×に交差！";
    crossingClass = styles.pillInvert;
    magText = `上下左右反転 ×${absM.toFixed(2)}`;
    magClass = styles.pillInvert;
    explainClass = styles.explainBannerInvert;
    explainTitle = `凹面鏡・焦点より遠い：上下も左右も反転（${sizeDesc}180°回転）`;
    explainBody =
      "凹面鏡はお椀のように縦にも横にも同じカーブでへこんでいるため、上（赤）の光は下へ、右（緑）の光は左へと途中で×（バッテン）に交差します。その結果、上下だけでなく左右も同時に入れ替わります。";
  } else {
    crossingText = "交差する前に目へ届く";
    crossingClass = styles.pillUpright;
    magText = `正立拡大 ×${magnification.toFixed(2)}`;
    magClass = styles.pillUpright;
    explainClass = styles.explainBannerUpright;
    explainTitle = "凹面鏡・焦点より近い：反転が解けて大きく映る（化粧鏡・拡大鏡）";
    explainBody =
      "物体が焦点の内側に入ると、光が交差する前に広がる向きで反射するため反転せず、鏡の奥に大きな虚像が見えます。スプーンの内側を目に近づけると、逆さまだった顔が急に元の向きに戻る現象と同じです。";
  }

  const activePresets =
    mirrorType === "concave" ? CONCAVE_PRESETS : SIMPLE_PRESETS;
  const sliderValue = MIN_DIST + MAX_DIST - distance; // left = far, right = near (matches canvas)

  return (
    <div className={styles.shell}>
      {/* 1. Primary Mirror Type Selector */}
      <div className={styles.mirrorTabs} role="tablist" aria-label="鏡の種類を選ぶ">
        <button
          type="button"
          role="tab"
          aria-selected={mirrorType === "concave"}
          onClick={() => setMirrorType("concave")}
          className={`${styles.mirrorTab} ${
            mirrorType === "concave" ? styles.mirrorTabActiveConcave : ""
          }`}
        >
          <span className={styles.mirrorTabIcon}>
            <MirrorIcon type="concave" />
          </span>
          <span className={styles.mirrorTabText}>
            <span className={styles.mirrorTabTitle}>凹面鏡</span>
            <span className={styles.mirrorTabSub}>スプーン内側・化粧鏡</span>
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mirrorType === "plane"}
          onClick={() => setMirrorType("plane")}
          className={`${styles.mirrorTab} ${
            mirrorType === "plane" ? styles.mirrorTabActivePlane : ""
          }`}
        >
          <span className={styles.mirrorTabIcon}>
            <MirrorIcon type="plane" />
          </span>
          <span className={styles.mirrorTabText}>
            <span className={styles.mirrorTabTitle}>平面鏡</span>
            <span className={styles.mirrorTabSub}>ふつうの鏡（比較用）</span>
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mirrorType === "convex"}
          onClick={() => setMirrorType("convex")}
          className={`${styles.mirrorTab} ${
            mirrorType === "convex" ? styles.mirrorTabActiveConvex : ""
          }`}
        >
          <span className={styles.mirrorTabIcon}>
            <MirrorIcon type="convex" />
          </span>
          <span className={styles.mirrorTabText}>
            <span className={styles.mirrorTabTitle}>凸面鏡</span>
            <span className={styles.mirrorTabSub}>カーブミラー・スプーン裏</span>
          </span>
        </button>
      </div>

      {/* 2. Secondary Controls Bar (Viewpoint & Subject) */}
      <div className={styles.subToolbar}>
        <div className={styles.controlGroup}>
          <span className={styles.groupLabel}>断面図の視点</span>
          <div className={styles.segmented} role="group" aria-label="断面図の視点">
            <button
              type="button"
              onClick={() => setViewMode("both")}
              className={`${styles.segBtn} ${viewMode === "both" ? styles.segBtnActive : ""}`}
            >
              上下＋左右
            </button>
            <button
              type="button"
              onClick={() => setViewMode("side")}
              className={`${styles.segBtn} ${viewMode === "side" ? styles.segBtnActive : ""}`}
            >
              横（上下）
            </button>
            <button
              type="button"
              onClick={() => setViewMode("top")}
              className={`${styles.segBtn} ${viewMode === "top" ? styles.segBtnActive : ""}`}
            >
              真上（左右）
            </button>
          </div>
        </div>

        <div className={styles.controlGroup}>
          <span className={styles.groupLabel}>映すもの</span>
          <div className={styles.segmented} role="group" aria-label="映すもの">
            <button
              type="button"
              onClick={() => setSubject("char")}
              className={`${styles.segBtn} ${subject === "char" ? styles.segBtnActive : ""}`}
            >
              色分け人形
            </button>
            <button
              type="button"
              onClick={() => setSubject("a")}
              className={`${styles.segBtn} ${subject === "a" ? styles.segBtnActive : ""}`}
            >
              文字「あ」
            </button>
            <button
              type="button"
              onClick={() => setSubject("F")}
              className={`${styles.segBtn} ${subject === "F" ? styles.segBtnActive : ""}`}
            >
              文字「F」
            </button>
          </div>
        </div>
      </div>

      {/* 3. Main Interactive Workspace */}
      <div className={styles.workspace}>
        {/* Left: Ray Diagram */}
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>光の進み方（断面図）</span>
            <span className={`${styles.statusPill} ${crossingClass}`}>
              {crossingText}
            </span>
          </div>
          <div className={styles.rayCanvasWrap}>
            <canvas
              ref={rayCanvasRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                setDistance(pointerToDist(e.clientX));
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                setDistance(pointerToDist(e.clientX));
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
            />
            <div className={styles.dragHint}>
              物体を左右にドラッグして鏡に近づけたり遠ざけたりできます
            </div>
          </div>
        </section>

        {/* Right: Mirror Front Reflection */}
        <section className={styles.panel}>
          <div className={styles.panelHeader}>
            <span className={styles.panelTitle}>鏡を正面から見た像</span>
            <span className={`${styles.statusPill} ${magClass}`}>
              {magText}
            </span>
          </div>
          <div className={styles.mirrorCanvasWrap}>
            <canvas ref={mirrorCanvasRef} />
            <div className={styles.legendBar}>
              <div className={styles.legendItem}>
                <span className={styles.dot} style={{ background: COLORS.red }} />
                赤 ＝ 上（帽子）
              </div>
              <div className={styles.legendItem}>
                <span className={styles.dot} style={{ background: COLORS.green }} />
                緑 ＝ 右（旗）
              </div>
              <div className={styles.legendItem}>
                <span className={styles.dot} style={{ background: COLORS.blue }} />
                青 ＝ 下（靴）
              </div>
              <div className={styles.legendItem}>
                <span className={styles.dot} style={{ background: COLORS.orange }} />
                橙 ＝ 左（ボール）
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* 4. Distance Slider, Presets & Utility Buttons */}
      <section className={styles.controlsCard}>
        <div className={styles.sliderRow}>
          <label htmlFor="mirror-distance-slider" className={styles.sliderLabel}>
            鏡までの距離
          </label>
          <div className={styles.sliderTrackWrap}>
            <span className={styles.sliderEnd}>鏡から遠い</span>
            <input
              id="mirror-distance-slider"
              type="range"
              min={MIN_DIST}
              max={MAX_DIST}
              value={sliderValue}
              onChange={(e) =>
                setDistance(MIN_DIST + MAX_DIST - Number(e.target.value))
              }
              className={styles.rangeInput}
            />
            <span className={styles.sliderEnd}>鏡に近い</span>
            <span className={styles.readout}>
              {(distance / FOCAL_LENGTH).toFixed(2)} × 焦点
            </span>
          </div>
        </div>

        <div className={styles.actionsRow}>
          <div className={styles.presetGroup} aria-label="距離プリセット">
            {activePresets.map((p) => {
              const isNear = Math.abs(distance - p.dist) <= 5;
              return (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setDistance(p.dist)}
                  className={`${styles.presetBtn} ${
                    isNear ? styles.presetBtnActive : ""
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className={styles.utilityGroup}>
            <button
              type="button"
              onClick={() => setPlaying((prev) => !prev)}
              className={`${styles.utilBtn} ${
                playing ? styles.utilBtnActive : ""
              }`}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
              {playing ? "光の粒：再生中" : "光の粒：停止中"}
            </button>
            <button
              type="button"
              onClick={() => setShowSecondaryRay((prev) => !prev)}
              className={`${styles.utilBtn} ${
                showSecondaryRay ? styles.utilBtnActive : ""
              }`}
            >
              {showSecondaryRay ? <Eye size={15} /> : <Sparkles size={15} />}
              補助光線：{showSecondaryRay ? "表示" : "非表示"}
            </button>
          </div>
        </div>
      </section>

      {/* 5. Live Explanation Banner */}
      <section className={`${styles.explainBanner} ${explainClass}`} aria-live="polite">
        <h2 className={styles.explainHeading}>{explainTitle}</h2>
        <p className={styles.explainBody}>{explainBody}</p>
      </section>
    </div>
  );
}
