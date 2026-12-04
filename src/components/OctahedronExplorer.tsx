"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Eye, Moon, RotateCcw, Sun } from "lucide-react";
import styles from "./OctahedronExplorer.module.css";

type StudyTab = "vertex" | "parallelFaces" | "parallelEdges" | "skewEdges";
type EdgeSubMode = "single" | "all" | "squares";
type FaceSubMode = "single" | "all";
type PresetView = "top" | "front" | "side" | "reset";
type GuideStep = 1 | 2 | 3;

interface VertexData {
  id: string;
  idx: number;
  label: string;
  pos: THREE.Vector3;
  focusCamera: { theta: number; phi: number };
}

interface SquareFrame {
  id: number;
  name: string;
  shortName: string;
  color: string;
  vertices: [number, number, number, number];
}

interface ParallelPair {
  id: number;
  label: string;
  edges: [[number, number], [number, number]];
  edgeNames: [string, string];
  colorHex: string;
  colorInt: number;
  squareId: number;
}

interface FaceData {
  idx: number;
  name: string;
  vertices: [number, number, number];
  pairId: number;
}

interface ParallelFacePair {
  id: number;
  label: string;
  faceIndices: [number, number];
  faceNames: [string, string];
  colorHex: string;
  colorInt: number;
  edgeOnCamera: { theta: number; phi: number };
}

interface EdgeInfo {
  id: number;
  v: [number, number];
  name: string;
  pairId: number;
  parallelEdgeId: number;
  intersectingEdgeIds: number[];
  skewEdgeIds: number[];
}

const R = 2.2;

const VERTICES_DATA: VertexData[] = [
  {
    id: "A",
    idx: 0,
    label: "頂点A（上）",
    pos: new THREE.Vector3(0, R, 0),
    focusCamera: { theta: 0.55, phi: 0.24 },
  },
  {
    id: "B",
    idx: 1,
    label: "頂点B（手前）",
    pos: new THREE.Vector3(0, 0, R),
    focusCamera: { theta: 0.22, phi: Math.PI / 2 - 0.28 },
  },
  {
    id: "C",
    idx: 2,
    label: "頂点C（右）",
    pos: new THREE.Vector3(R, 0, 0),
    focusCamera: { theta: Math.PI / 2 + 0.22, phi: Math.PI / 2 - 0.28 },
  },
  {
    id: "D",
    idx: 3,
    label: "頂点D（奥）",
    pos: new THREE.Vector3(0, 0, -R),
    focusCamera: { theta: Math.PI + 0.22, phi: Math.PI / 2 - 0.28 },
  },
  {
    id: "E",
    idx: 4,
    label: "頂点E（左）",
    pos: new THREE.Vector3(-R, 0, 0),
    focusCamera: { theta: -Math.PI / 2 + 0.22, phi: Math.PI / 2 - 0.28 },
  },
  {
    id: "F",
    idx: 5,
    label: "頂点F（下）",
    pos: new THREE.Vector3(0, -R, 0),
    focusCamera: { theta: 0.55, phi: Math.PI - 0.24 },
  },
];

const SQUARE_FRAMES: SquareFrame[] = [
  {
    id: 0,
    name: "正方形①（横のベルト：B-C-D-E）",
    shortName: "横の正方形",
    color: "#ef4444",
    vertices: [1, 2, 3, 4],
  },
  {
    id: 1,
    name: "正方形②（たて断面1：A-B-F-D）",
    shortName: "たて正方形1",
    color: "#10b981",
    vertices: [0, 1, 5, 3],
  },
  {
    id: 2,
    name: "正方形③（たて断面2：A-C-F-E）",
    shortName: "たて正方形2",
    color: "#3b82f6",
    vertices: [0, 2, 5, 4],
  },
];

const PARALLEL_PAIRS: ParallelPair[] = [
  {
    id: 0,
    label: "ペア 1",
    edges: [
      [1, 2],
      [4, 3],
    ],
    edgeNames: ["辺BC", "辺DE"],
    colorHex: "#ef4444",
    colorInt: 0xef4444,
    squareId: 0,
  },
  {
    id: 1,
    label: "ペア 2",
    edges: [
      [2, 3],
      [1, 4],
    ],
    edgeNames: ["辺CD", "辺BE"],
    colorHex: "#f97316",
    colorInt: 0xf97316,
    squareId: 0,
  },
  {
    id: 2,
    label: "ペア 3",
    edges: [
      [0, 1],
      [3, 5],
    ],
    edgeNames: ["辺AB", "辺DF"],
    colorHex: "#10b981",
    colorInt: 0x10b981,
    squareId: 1,
  },
  {
    id: 3,
    label: "ペア 4",
    edges: [
      [1, 5],
      [0, 3],
    ],
    edgeNames: ["辺BF", "辺AD"],
    colorHex: "#06b6d4",
    colorInt: 0x06b6d4,
    squareId: 1,
  },
  {
    id: 4,
    label: "ペア 5",
    edges: [
      [0, 2],
      [4, 5],
    ],
    edgeNames: ["辺AC", "辺EF"],
    colorHex: "#3b82f6",
    colorInt: 0x3b82f6,
    squareId: 2,
  },
  {
    id: 5,
    label: "ペア 6",
    edges: [
      [2, 5],
      [0, 4],
    ],
    edgeNames: ["辺CF", "辺AE"],
    colorHex: "#a855f7",
    colorInt: 0xa855f7,
    squareId: 2,
  },
];

// 8 triangular faces grouped into 4 opposite parallel pairs
const FACES_DATA: FaceData[] = [
  { idx: 0, name: "面ABC", vertices: [0, 1, 2], pairId: 0 },
  { idx: 1, name: "面ACD", vertices: [0, 2, 3], pairId: 1 },
  { idx: 2, name: "面ADE", vertices: [0, 3, 4], pairId: 2 },
  { idx: 3, name: "面ABE", vertices: [0, 4, 1], pairId: 3 },
  { idx: 4, name: "面BCF", vertices: [5, 2, 1], pairId: 2 },
  { idx: 5, name: "面CDF", vertices: [5, 3, 2], pairId: 3 },
  { idx: 6, name: "面DEF", vertices: [5, 4, 3], pairId: 0 },
  { idx: 7, name: "面BEF", vertices: [5, 1, 4], pairId: 1 },
];

const PARALLEL_FACE_PAIRS: ParallelFacePair[] = [
  {
    id: 0,
    label: "組 1",
    faceIndices: [0, 6],
    faceNames: ["面ABC", "面DEF"],
    colorHex: "#ef4444",
    colorInt: 0xef4444,
    edgeOnCamera: { theta: (3 * Math.PI) / 4, phi: Math.PI / 2 },
  },
  {
    id: 1,
    label: "組 2",
    faceIndices: [1, 7],
    faceNames: ["面ACD", "面BEF"],
    colorHex: "#10b981",
    colorInt: 0x10b981,
    edgeOnCamera: { theta: Math.PI / 4, phi: Math.PI / 2 },
  },
  {
    id: 2,
    label: "組 3",
    faceIndices: [2, 4],
    faceNames: ["面ADE", "面BCF"],
    colorHex: "#3b82f6",
    colorInt: 0x3b82f6,
    edgeOnCamera: { theta: (3 * Math.PI) / 4, phi: Math.PI / 2 },
  },
  {
    id: 3,
    label: "組 4",
    faceIndices: [3, 5],
    faceNames: ["面ABE", "面CDF"],
    colorHex: "#a855f7",
    colorInt: 0xa855f7,
    edgeOnCamera: { theta: Math.PI / 4, phi: Math.PI / 2 },
  },
];

// Build canonical 12-edge table with exact intersecting / parallel / skew relationships
const RAW_EDGES: Array<{ v: [number, number]; name: string; pairId: number }> = [
  { v: [0, 1], name: "辺AB", pairId: 2 },
  { v: [0, 2], name: "辺AC", pairId: 4 },
  { v: [0, 3], name: "辺AD", pairId: 3 },
  { v: [0, 4], name: "辺AE", pairId: 5 },
  { v: [1, 2], name: "辺BC", pairId: 0 },
  { v: [2, 3], name: "辺CD", pairId: 1 },
  { v: [3, 4], name: "辺DE", pairId: 0 },
  { v: [1, 4], name: "辺BE", pairId: 1 },
  { v: [1, 5], name: "辺BF", pairId: 3 },
  { v: [2, 5], name: "辺CF", pairId: 5 },
  { v: [3, 5], name: "辺DF", pairId: 2 },
  { v: [4, 5], name: "辺EF", pairId: 4 },
];

const EDGES_DATA: EdgeInfo[] = RAW_EDGES.map((edge, idx) => {
  const [a, b] = edge.v;
  const intersectingEdgeIds: number[] = [];
  const skewEdgeIds: number[] = [];
  let parallelEdgeId = -1;

  RAW_EDGES.forEach((other, otherIdx) => {
    if (otherIdx === idx) return;
    const [c, d] = other.v;
    if (a === c || a === d || b === c || b === d) {
      intersectingEdgeIds.push(otherIdx);
    } else if (other.pairId === edge.pairId) {
      parallelEdgeId = otherIdx;
    } else {
      skewEdgeIds.push(otherIdx);
    }
  });

  return {
    id: idx,
    v: edge.v,
    name: edge.name,
    pairId: edge.pairId,
    parallelEdgeId,
    intersectingEdgeIds,
    skewEdgeIds,
  };
});

const STUDY_TABS: Array<{
  id: StudyTab;
  qNum: string;
  label: string;
  answerHint: string;
}> = [
  {
    id: "vertex",
    qNum: "問(1)",
    label: "頂点に集まる辺と面",
    answerHint: "4本・4つ",
  },
  {
    id: "parallelFaces",
    qNum: "問(2)",
    label: "平行な面",
    answerHint: "全4組",
  },
  {
    id: "parallelEdges",
    qNum: "問(3)",
    label: "平行な辺",
    answerHint: "全6組",
  },
  {
    id: "skewEdges",
    qNum: "問(4)",
    label: "ねじれの位置",
    answerHint: "各辺4本",
  },
];

const DEFAULT_SPHERICAL = {
  radius: 8.2,
  theta: 0.55,
  phi: 1.15,
};

function nearestTargetAngle(current: number, desired: number): number {
  const twoPi = Math.PI * 2;
  const diff = ((((desired - current) % twoPi) + Math.PI * 3) % twoPi) - Math.PI;
  return current + diff;
}

export function OctahedronExplorer() {
  const [activeTab, setActiveTab] = useState<StudyTab>("parallelEdges");

  // Mode (1): Vertex
  const [selectedVertexIdx, setSelectedVertexIdx] = useState<number>(0);

  // Mode (2): Parallel Faces
  const [faceSubMode, setFaceSubMode] = useState<FaceSubMode>("single");
  const [selectedFacePairId, setSelectedFacePairId] = useState<number | null>(0);

  // Mode (3): Parallel Edges
  const [edgeSubMode, setEdgeSubMode] = useState<EdgeSubMode>("single");
  const [selectedPairId, setSelectedPairId] = useState<number | null>(null);
  const [guideStep, setGuideStep] = useState<GuideStep>(1);

  // Mode (4): Skew Edges
  const [selectedRefEdgeId, setSelectedRefEdgeId] = useState<number>(0);
  const [showSkewElimination, setShowSkewElimination] = useState<boolean>(true);

  // Shared 3D viewer settings
  const [faceOpacityPct, setFaceOpacityPct] = useState<number>(35);
  const [showLabels, setShowLabels] = useState<boolean>(true);
  const [showSquarePlane, setShowSquarePlane] = useState<boolean>(true);
  const [isDark, setIsDark] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const labelElsRef = useRef<Array<HTMLDivElement | null>>([]);

  const targetSphericalRef = useRef({ ...DEFAULT_SPHERICAL });
  const sphericalRef = useRef({ ...DEFAULT_SPHERICAL });
  const hoveredEdgeIdRef = useRef<number | null>(null);
  const hoveredFaceIdxRef = useRef<number | null>(null);
  const hoveredVertexIdxRef = useRef<number | null>(null);

  const sceneObjsRef = useRef<{
    vertexMeshes: THREE.Mesh[];
    edgeVisualMeshes: THREE.Mesh[];
    faceMeshes: THREE.Mesh[];
    squarePlaneMeshes: THREE.Mesh[];
  } | null>(null);

  const stateRef = useRef({
    activeTab,
    selectedVertexIdx,
    faceSubMode,
    selectedFacePairId,
    edgeSubMode,
    selectedPairId,
    selectedRefEdgeId,
    showSkewElimination,
    faceOpacityPct,
    showLabels,
    showSquarePlane,
    isDark,
  });

  stateRef.current = {
    activeTab,
    selectedVertexIdx,
    faceSubMode,
    selectedFacePairId,
    edgeSubMode,
    selectedPairId,
    selectedRefEdgeId,
    showSkewElimination,
    faceOpacityPct,
    showLabels,
    showSquarePlane,
    isDark,
  };

  const applyVisualState = useCallback(() => {
    const objs = sceneObjsRef.current;
    if (!objs) return;

    const s = stateRef.current;
    const baseEdgeColor = s.isDark ? 0x94a3b8 : 0x475569;
    const dimEdgeColor = s.isDark ? 0x334155 : 0xcbd5e1;
    const baseVertexColor = s.isDark ? 0xcbd5e1 : 0x334155;
    const baseFaceOpacity = s.faceOpacityPct / 100;

    // 1. Reset square planes
    objs.squarePlaneMeshes.forEach((m, idx) => {
      const mat = m.material as THREE.MeshBasicMaterial;
      m.visible = false;
      mat.color.set(SQUARE_FRAMES[idx].color);
      mat.opacity = 0.25;
    });

    // 2. Reset vertices
    objs.vertexMeshes.forEach((mesh, vIdx) => {
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const isSelectedVertex =
        s.activeTab === "vertex" && s.selectedVertexIdx === vIdx;
      const isHoveredVertex =
        s.activeTab === "vertex" && hoveredVertexIdxRef.current === vIdx;

      if (isSelectedVertex) {
        mat.color.setHex(0xf59e0b);
        mat.emissive.setHex(0xf59e0b);
        mat.emissiveIntensity = 0.55;
        mesh.scale.set(2.05, 2.05, 2.05);
      } else if (isHoveredVertex) {
        mat.color.setHex(0x3b82f6);
        mat.emissive.setHex(0x3b82f6);
        mat.emissiveIntensity = 0.35;
        mesh.scale.set(1.55, 1.55, 1.55);
      } else {
        mat.color.setHex(baseVertexColor);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mesh.scale.set(1, 1, 1);
      }
    });

    // 3. Style 8 individual triangular faces
    objs.faceMeshes.forEach((mesh, fIdx) => {
      const mat = mesh.material as THREE.MeshPhongMaterial;
      const fData = FACES_DATA[fIdx];

      if (s.activeTab === "vertex") {
        const touchesVertex = fData.vertices.includes(s.selectedVertexIdx);
        if (touchesVertex) {
          mat.color.setHex(0x14b8a6);
          mat.emissive.setHex(0x0d9488);
          mat.emissiveIntensity = 0.22;
          mat.opacity = Math.max(baseFaceOpacity, 0.48);
          mesh.visible = true;
        } else {
          mat.color.setHex(0x94a3b8);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mat.opacity = Math.min(baseFaceOpacity, 0.1);
          mesh.visible = mat.opacity > 0.01;
        }
      } else if (s.activeTab === "parallelFaces") {
        const pairData = PARALLEL_FACE_PAIRS[fData.pairId];
        if (s.faceSubMode === "all") {
          mat.color.setHex(pairData.colorInt);
          mat.emissive.setHex(pairData.colorInt);
          mat.emissiveIntensity = 0.16;
          mat.opacity = Math.max(baseFaceOpacity, 0.52);
          mesh.visible = true;
        } else if (s.selectedFacePairId !== null) {
          if (fData.pairId === s.selectedFacePairId) {
            mat.color.setHex(pairData.colorInt);
            mat.emissive.setHex(pairData.colorInt);
            mat.emissiveIntensity = 0.26;
            mat.opacity = 0.72;
            mesh.visible = true;
          } else {
            mat.color.setHex(0x94a3b8);
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
            mat.opacity = 0.07;
            mesh.visible = true;
          }
        } else if (hoveredFaceIdxRef.current === fIdx) {
          mat.color.setHex(pairData.colorInt);
          mat.emissive.setHex(pairData.colorInt);
          mat.emissiveIntensity = 0.2;
          mat.opacity = 0.55;
          mesh.visible = true;
        } else {
          mat.color.setHex(0x38bdf8);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mat.opacity = Math.max(baseFaceOpacity, 0.28);
          mesh.visible = true;
        }
      } else if (s.activeTab === "skewEdges") {
        mat.color.setHex(0x38bdf8);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mat.opacity = Math.min(baseFaceOpacity, 0.16);
        mesh.visible = mat.opacity > 0.01;
      } else {
        // parallelEdges mode
        mat.color.setHex(0x38bdf8);
        mat.emissive.setHex(0x000000);
        mat.emissiveIntensity = 0;
        mat.opacity = baseFaceOpacity;
        mesh.visible = baseFaceOpacity > 0.01;
      }
    });

    // 4. Style 12 individual edges
    const refEdge = EDGES_DATA[s.selectedRefEdgeId];

    objs.edgeVisualMeshes.forEach((mesh) => {
      const edgeId = mesh.userData.edgeId as number;
      const edgeData = EDGES_DATA[edgeId];
      const pairData = PARALLEL_PAIRS[edgeData.pairId];
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const isHovered = hoveredEdgeIdRef.current === edgeId;

      if (s.activeTab === "vertex") {
        const touchesVertex = edgeData.v.includes(s.selectedVertexIdx);
        if (touchesVertex) {
          mat.color.setHex(0x2563eb);
          mat.emissive.setHex(0x2563eb);
          mat.emissiveIntensity = 0.35;
          mesh.scale.set(1.8, 1, 1.8);
        } else {
          mat.color.setHex(dimEdgeColor);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mesh.scale.set(0.85, 1, 0.85);
        }
      } else if (s.activeTab === "parallelFaces") {
        if (s.faceSubMode === "single" && s.selectedFacePairId !== null) {
          const pair = PARALLEL_FACE_PAIRS[s.selectedFacePairId];
          const [fA, fB] = pair.faceIndices;
          const vertsA = FACES_DATA[fA].vertices;
          const vertsB = FACES_DATA[fB].vertices;
          const inA =
            vertsA.includes(edgeData.v[0]) && vertsA.includes(edgeData.v[1]);
          const inB =
            vertsB.includes(edgeData.v[0]) && vertsB.includes(edgeData.v[1]);
          if (inA || inB) {
            mat.color.setHex(pair.colorInt);
            mat.emissive.setHex(pair.colorInt);
            mat.emissiveIntensity = 0.3;
            mesh.scale.set(1.55, 1, 1.55);
          } else {
            mat.color.setHex(dimEdgeColor);
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
            mesh.scale.set(0.8, 1, 0.8);
          }
        } else {
          mat.color.setHex(baseEdgeColor);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mesh.scale.set(1, 1, 1);
        }
      } else if (s.activeTab === "skewEdges") {
        if (edgeId === refEdge.id) {
          // Reference edge (1)
          mat.color.setHex(0x2563eb);
          mat.emissive.setHex(0x2563eb);
          mat.emissiveIntensity = 0.45;
          mesh.scale.set(2.05, 1, 2.05);
        } else if (refEdge.skewEdgeIds.includes(edgeId)) {
          // Skew edges (4)
          mat.color.setHex(0xec4899);
          mat.emissive.setHex(0xec4899);
          mat.emissiveIntensity = 0.38;
          mesh.scale.set(1.8, 1, 1.8);
        } else if (s.showSkewElimination && edgeId === refEdge.parallelEdgeId) {
          // Parallel edge (1)
          mat.color.setHex(0x10b981);
          mat.emissive.setHex(0x10b981);
          mat.emissiveIntensity = 0.25;
          mesh.scale.set(1.25, 1, 1.25);
        } else if (
          s.showSkewElimination &&
          refEdge.intersectingEdgeIds.includes(edgeId)
        ) {
          // Intersecting edges (6)
          mat.color.setHex(0xf59e0b);
          mat.emissive.setHex(0xf59e0b);
          mat.emissiveIntensity = 0.18;
          mesh.scale.set(1.15, 1, 1.15);
        } else if (isHovered) {
          mat.color.setHex(0x60a5fa);
          mat.emissive.setHex(0x60a5fa);
          mat.emissiveIntensity = 0.2;
          mesh.scale.set(1.25, 1, 1.25);
        } else {
          mat.color.setHex(dimEdgeColor);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mesh.scale.set(0.75, 1, 0.75);
        }
      } else {
        // parallelEdges mode
        if (s.edgeSubMode === "all") {
          mat.color.setHex(pairData.colorInt);
          mat.emissive.setHex(pairData.colorInt);
          mat.emissiveIntensity = 0.25;
          mesh.scale.set(1.45, 1, 1.45);
        } else if (s.edgeSubMode === "squares") {
          const sq = SQUARE_FRAMES[pairData.squareId];
          mat.color.set(sq.color);
          mat.emissive.set(sq.color);
          mat.emissiveIntensity = 0.2;
          mesh.scale.set(1.35, 1, 1.35);
          objs.squarePlaneMeshes.forEach((m, idx) => {
            const sqMat = m.material as THREE.MeshBasicMaterial;
            sqMat.color.set(SQUARE_FRAMES[idx].color);
            sqMat.opacity = 0.18;
            m.visible = true;
          });
        } else if (s.selectedPairId !== null) {
          if (edgeData.pairId === s.selectedPairId) {
            mat.color.setHex(pairData.colorInt);
            mat.emissive.setHex(pairData.colorInt);
            mat.emissiveIntensity = 0.35;
            mesh.scale.set(1.85, 1, 1.85);

            if (s.showSquarePlane) {
              const sqMesh = objs.squarePlaneMeshes[pairData.squareId];
              const sqMat = sqMesh.material as THREE.MeshBasicMaterial;
              sqMesh.visible = true;
              sqMat.color.setHex(pairData.colorInt);
              sqMat.opacity = 0.22;
            }
          } else {
            mat.color.setHex(dimEdgeColor);
            mat.emissive.setHex(0x000000);
            mat.emissiveIntensity = 0;
            mesh.scale.set(0.85, 1, 0.85);
          }
        } else if (isHovered) {
          mat.color.setHex(pairData.colorInt);
          mat.emissive.setHex(pairData.colorInt);
          mat.emissiveIntensity = 0.25;
          mesh.scale.set(1.45, 1, 1.45);
        } else {
          mat.color.setHex(baseEdgeColor);
          mat.emissive.setHex(0x000000);
          mat.emissiveIntensity = 0;
          mesh.scale.set(1, 1, 1);
        }
      }
    });
  }, []);

  useEffect(() => {
    applyVisualState();
  }, [
    activeTab,
    selectedVertexIdx,
    faceSubMode,
    selectedFacePairId,
    edgeSubMode,
    selectedPairId,
    selectedRefEdgeId,
    showSkewElimination,
    faceOpacityPct,
    showLabels,
    showSquarePlane,
    isDark,
    applyVisualState,
  ]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const initialW = Math.max(container.clientWidth, 300);
    const initialH = Math.max(container.clientHeight, 340);
    const camera = new THREE.PerspectiveCamera(42, initialW / initialH, 0.1, 100);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(initialW, initialH);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.prepend(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.78);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.65);
    dirLight1.position.set(5, 10, 7);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xe0f2fe, 0.45);
    dirLight2.position.set(-6, -5, -6);
    scene.add(dirLight2);

    const octahedronGroup = new THREE.Group();
    scene.add(octahedronGroup);

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];

    // 1. 8 Individual triangular faces (clickable for Mode 2 & individually highlightable for Modes 1 & 2)
    const faceMeshes: THREE.Mesh[] = [];
    FACES_DATA.forEach((fData) => {
      const geo = new THREE.BufferGeometry();
      const positions: number[] = [];
      fData.vertices.forEach((vIdx) => {
        const v = VERTICES_DATA[vIdx].pos;
        positions.push(v.x, v.y, v.z);
      });
      geo.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(positions, 3)
      );
      geo.computeVertexNormals();
      geometriesToDispose.push(geo);

      const mat = new THREE.MeshPhongMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: stateRef.current.faceOpacityPct / 100,
        side: THREE.DoubleSide,
        depthWrite: false,
        shininess: 40,
      });
      materialsToDispose.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData = {
        faceIdx: fData.idx,
        pairId: fData.pairId,
      };
      octahedronGroup.add(mesh);
      faceMeshes.push(mesh);
    });

    // 2. 6 Vertices (individual material + generous hit sphere for Mode 1)
    const vertexGeo = new THREE.SphereGeometry(0.115, 20, 20);
    const vertexHitGeo = new THREE.SphereGeometry(0.36, 12, 12);
    const vertexHitMat = new THREE.MeshBasicMaterial({ visible: false });
    geometriesToDispose.push(vertexGeo, vertexHitGeo);
    materialsToDispose.push(vertexHitMat);

    const vertexMeshes: THREE.Mesh[] = [];
    const vertexHitMeshes: THREE.Mesh[] = [];

    VERTICES_DATA.forEach((vData) => {
      const mat = new THREE.MeshStandardMaterial({
        color: 0x334155,
        roughness: 0.3,
        metalness: 0.1,
      });
      materialsToDispose.push(mat);

      const mesh = new THREE.Mesh(vertexGeo, mat);
      mesh.position.copy(vData.pos);
      mesh.userData = { vertexIdx: vData.idx };
      octahedronGroup.add(mesh);
      vertexMeshes.push(mesh);

      const hitMesh = new THREE.Mesh(vertexHitGeo, vertexHitMat);
      hitMesh.position.copy(vData.pos);
      hitMesh.userData = { vertexIdx: vData.idx };
      octahedronGroup.add(hitMesh);
      vertexHitMeshes.push(hitMesh);
    });

    // 3. 12 Individual edges (visual + wide transparent hit cylinders)
    const edgeVisualMeshes: THREE.Mesh[] = [];
    const edgeHitMeshes: THREE.Mesh[] = [];
    const upVec = new THREE.Vector3(0, 1, 0);

    EDGES_DATA.forEach((edgeData) => {
      const v1 = VERTICES_DATA[edgeData.v[0]].pos;
      const v2 = VERTICES_DATA[edgeData.v[1]].pos;
      const distance = v1.distanceTo(v2);
      const midPoint = new THREE.Vector3()
        .addVectors(v1, v2)
        .multiplyScalar(0.5);
      const direction = new THREE.Vector3().subVectors(v2, v1).normalize();
      const quaternion = new THREE.Quaternion().setFromUnitVectors(
        upVec,
        direction
      );

      const visGeo = new THREE.CylinderGeometry(0.055, 0.055, distance, 16);
      const visMat = new THREE.MeshStandardMaterial({
        color: 0x475569,
        roughness: 0.35,
        metalness: 0.1,
      });
      geometriesToDispose.push(visGeo);
      materialsToDispose.push(visMat);

      const visMesh = new THREE.Mesh(visGeo, visMat);
      visMesh.position.copy(midPoint);
      visMesh.quaternion.copy(quaternion);
      visMesh.userData = {
        edgeId: edgeData.id,
        pairId: edgeData.pairId,
      };
      octahedronGroup.add(visMesh);
      edgeVisualMeshes.push(visMesh);

      const hitGeo = new THREE.CylinderGeometry(
        0.24,
        0.24,
        distance * 0.9,
        8
      );
      const hitMat = new THREE.MeshBasicMaterial({ visible: false });
      geometriesToDispose.push(hitGeo);
      materialsToDispose.push(hitMat);

      const hitMesh = new THREE.Mesh(hitGeo, hitMat);
      hitMesh.position.copy(midPoint);
      hitMesh.quaternion.copy(quaternion);
      hitMesh.userData = {
        edgeId: edgeData.id,
        pairId: edgeData.pairId,
      };
      octahedronGroup.add(hitMesh);
      edgeHitMeshes.push(hitMesh);
    });

    // 4. 3 Orthogonal square cross-section plates (for Mode 3)
    const squarePlaneMeshes: THREE.Mesh[] = [];
    SQUARE_FRAMES.forEach((sq) => {
      const p0 = VERTICES_DATA[sq.vertices[0]].pos;
      const p1 = VERTICES_DATA[sq.vertices[1]].pos;
      const p2 = VERTICES_DATA[sq.vertices[2]].pos;
      const p3 = VERTICES_DATA[sq.vertices[3]].pos;

      const geo = new THREE.BufferGeometry();
      const verts = new Float32Array([
        p0.x,
        p0.y,
        p0.z,
        p1.x,
        p1.y,
        p1.z,
        p2.x,
        p2.y,
        p2.z,
        p0.x,
        p0.y,
        p0.z,
        p2.x,
        p2.y,
        p2.z,
        p3.x,
        p3.y,
        p3.z,
      ]);
      geo.setAttribute("position", new THREE.BufferAttribute(verts, 3));
      geo.computeVertexNormals();
      geometriesToDispose.push(geo);

      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(sq.color),
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      materialsToDispose.push(mat);

      const mesh = new THREE.Mesh(geo, mat);
      mesh.visible = false;
      octahedronGroup.add(mesh);
      squarePlaneMeshes.push(mesh);
    });

    sceneObjsRef.current = {
      vertexMeshes,
      edgeVisualMeshes,
      faceMeshes,
      squarePlaneMeshes,
    };

    applyVisualState();

    // Camera sync
    const updateCameraFromSpherical = () => {
      const sp = sphericalRef.current;
      sp.phi = Math.max(0.08, Math.min(Math.PI - 0.08, sp.phi));
      sp.radius = Math.max(4.5, Math.min(15, sp.radius));

      camera.position.x = sp.radius * Math.sin(sp.phi) * Math.sin(sp.theta);
      camera.position.y = sp.radius * Math.cos(sp.phi);
      camera.position.z = sp.radius * Math.sin(sp.phi) * Math.cos(sp.theta);
      camera.lookAt(0, 0, 0);
    };
    updateCameraFromSpherical();

    // Pointer / touch controls
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let isDragging = false;
    let pointerDownPos = { x: 0, y: 0 };
    let prevPointerPos = { x: 0, y: 0 };
    let initialPinchDist: number | null = null;

    const getPointerNDC = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const handleCanvasClick = (clientX: number, clientY: number) => {
      getPointerNDC(clientX, clientY);
      raycaster.setFromCamera(pointer, camera);
      const tab = stateRef.current.activeTab;

      if (tab === "vertex") {
        const hits = raycaster.intersectObjects(vertexHitMeshes, false);
        if (hits.length > 0) {
          const vIdx = hits[0].object.userData.vertexIdx as number;
          setSelectedVertexIdx(vIdx);
        }
        return;
      }

      if (tab === "parallelFaces") {
        const hits = raycaster.intersectObjects(faceMeshes, false);
        if (hits.length > 0) {
          const clickedFacePairId = hits[0].object.userData.pairId as number;
          setFaceSubMode("single");
          setSelectedFacePairId((prev) =>
            prev === clickedFacePairId ? null : clickedFacePairId
          );
        }
        return;
      }

      if (tab === "skewEdges") {
        const hits = raycaster.intersectObjects(edgeHitMeshes, false);
        if (hits.length > 0) {
          const clickedEdgeId = hits[0].object.userData.edgeId as number;
          setSelectedRefEdgeId(clickedEdgeId);
        }
        return;
      }

      // parallelEdges
      const hits = raycaster.intersectObjects(edgeHitMeshes, false);
      if (hits.length > 0) {
        const clickedPairId = hits[0].object.userData.pairId as number;
        setEdgeSubMode("single");
        setSelectedPairId((prev) =>
          prev === clickedPairId ? null : clickedPairId
        );
      }
    };

    const clearHover = () => {
      let changed = false;
      if (hoveredEdgeIdRef.current !== null) {
        hoveredEdgeIdRef.current = null;
        changed = true;
      }
      if (hoveredFaceIdxRef.current !== null) {
        hoveredFaceIdxRef.current = null;
        changed = true;
      }
      if (hoveredVertexIdxRef.current !== null) {
        hoveredVertexIdxRef.current = null;
        changed = true;
      }
      if (changed) {
        renderer.domElement.style.cursor = "grab";
        applyVisualState();
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      prevPointerPos = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevPointerPos.x;
        const dy = e.clientY - prevPointerPos.y;
        const target = targetSphericalRef.current;
        target.theta -= dx * 0.008;
        target.phi = Math.max(
          0.08,
          Math.min(Math.PI - 0.08, target.phi - dy * 0.008)
        );
        prevPointerPos = { x: e.clientX, y: e.clientY };
      } else {
        const rect = renderer.domElement.getBoundingClientRect();
        if (
          e.clientX >= rect.left &&
          e.clientX <= rect.right &&
          e.clientY >= rect.top &&
          e.clientY <= rect.bottom
        ) {
          getPointerNDC(e.clientX, e.clientY);
          raycaster.setFromCamera(pointer, camera);
          const tab = stateRef.current.activeTab;

          if (tab === "vertex") {
            const hits = raycaster.intersectObjects(vertexHitMeshes, false);
            const nextV =
              hits.length > 0
                ? (hits[0].object.userData.vertexIdx as number)
                : null;
            if (hoveredVertexIdxRef.current !== nextV) {
              hoveredVertexIdxRef.current = nextV;
              hoveredEdgeIdRef.current = null;
              hoveredFaceIdxRef.current = null;
              renderer.domElement.style.cursor =
                nextV !== null ? "pointer" : "grab";
              applyVisualState();
            }
          } else if (tab === "parallelFaces") {
            const hits = raycaster.intersectObjects(faceMeshes, false);
            const nextF =
              hits.length > 0
                ? (hits[0].object.userData.faceIdx as number)
                : null;
            if (hoveredFaceIdxRef.current !== nextF) {
              hoveredFaceIdxRef.current = nextF;
              hoveredEdgeIdRef.current = null;
              hoveredVertexIdxRef.current = null;
              renderer.domElement.style.cursor =
                nextF !== null ? "pointer" : "grab";
              applyVisualState();
            }
          } else {
            const hits = raycaster.intersectObjects(edgeHitMeshes, false);
            const nextE =
              hits.length > 0
                ? (hits[0].object.userData.edgeId as number)
                : null;
            if (hoveredEdgeIdRef.current !== nextE) {
              hoveredEdgeIdRef.current = nextE;
              hoveredFaceIdxRef.current = null;
              hoveredVertexIdxRef.current = null;
              renderer.domElement.style.cursor =
                nextE !== null ? "pointer" : "grab";
              applyVisualState();
            }
          }
        } else {
          clearHover();
        }
      }
    };

    const onMouseUp = (e: MouseEvent) => {
      if (!isDragging) return;
      isDragging = false;
      const dist = Math.hypot(
        e.clientX - pointerDownPos.x,
        e.clientY - pointerDownPos.y
      );
      if (dist < 6) {
        handleCanvasClick(e.clientX, e.clientY);
      }
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const target = targetSphericalRef.current;
      target.radius = Math.max(
        4.5,
        Math.min(15, target.radius + e.deltaY * 0.005)
      );
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        pointerDownPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        prevPointerPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2) {
        isDragging = false;
        initialPinchDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 1 && isDragging) {
        const dx = e.touches[0].clientX - prevPointerPos.x;
        const dy = e.touches[0].clientY - prevPointerPos.y;
        const target = targetSphericalRef.current;
        target.theta -= dx * 0.009;
        target.phi = Math.max(
          0.08,
          Math.min(Math.PI - 0.08, target.phi - dy * 0.009)
        );
        prevPointerPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      } else if (e.touches.length === 2 && initialPinchDist !== null) {
        const currentDist = Math.hypot(
          e.touches[0].clientX - e.touches[1].clientX,
          e.touches[0].clientY - e.touches[1].clientY
        );
        const delta = initialPinchDist - currentDist;
        const target = targetSphericalRef.current;
        target.radius = Math.max(
          4.5,
          Math.min(15, target.radius + delta * 0.02)
        );
        initialPinchDist = currentDist;
      }
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (isDragging && e.changedTouches.length === 1) {
        const touch = e.changedTouches[0];
        const dist = Math.hypot(
          touch.clientX - pointerDownPos.x,
          touch.clientY - pointerDownPos.y
        );
        if (dist < 10) {
          handleCanvasClick(touch.clientX, touch.clientY);
        }
      }
      isDragging = false;
      initialPinchDist = null;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    domEl.addEventListener("wheel", onWheel, { passive: false });
    domEl.addEventListener("touchstart", onTouchStart, { passive: false });
    domEl.addEventListener("touchmove", onTouchMove, { passive: false });
    domEl.addEventListener("touchend", onTouchEnd);

    const handleResize = () => {
      if (!container) return;
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 300);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let animId = 0;
    const tempVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const sp = sphericalRef.current;
      const target = targetSphericalRef.current;
      sp.theta += (target.theta - sp.theta) * 0.14;
      sp.phi += (target.phi - sp.phi) * 0.14;
      sp.radius += (target.radius - sp.radius) * 0.14;
      updateCameraFromSpherical();

      if (stateRef.current.showLabels) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        VERTICES_DATA.forEach((vData, idx) => {
          const el = labelElsRef.current[idx];
          if (!el) return;
          tempVec.copy(vData.pos).multiplyScalar(1.14).project(camera);
          const x = (tempVec.x * 0.5 + 0.5) * width;
          const y = (-tempVec.y * 0.5 + 0.5) * height;
          el.style.left = `${x}px`;
          el.style.top = `${y}px`;
        });
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      domEl.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      domEl.removeEventListener("wheel", onWheel);
      domEl.removeEventListener("touchstart", onTouchStart);
      domEl.removeEventListener("touchmove", onTouchMove);
      domEl.removeEventListener("touchend", onTouchEnd);

      geometriesToDispose.forEach((g) => g.dispose());
      materialsToDispose.forEach((m) => m.dispose());
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
      sceneObjsRef.current = null;
    };
  }, [applyVisualState]);

  const moveCameraTo = (theta: number, phi: number, radius = DEFAULT_SPHERICAL.radius) => {
    const target = targetSphericalRef.current;
    const curTheta = sphericalRef.current.theta;
    target.radius = radius;
    target.theta = nearestTargetAngle(curTheta, theta);
    target.phi = phi;
  };

  const setPresetView = (view: PresetView) => {
    if (view === "reset") {
      moveCameraTo(DEFAULT_SPHERICAL.theta, DEFAULT_SPHERICAL.phi);
    } else if (view === "top") {
      moveCameraTo(0, 0.08);
    } else if (view === "front") {
      moveCameraTo(0, Math.PI / 2);
    } else if (view === "side") {
      moveCameraTo(Math.PI / 2, Math.PI / 2);
    }
  };

  const handleTabChange = (tab: StudyTab) => {
    hoveredEdgeIdRef.current = null;
    hoveredFaceIdxRef.current = null;
    hoveredVertexIdxRef.current = null;
    setActiveTab(tab);

    if (tab === "parallelFaces") {
      setFaceSubMode("single");
      if (selectedFacePairId === null) setSelectedFacePairId(0);
    } else if (tab === "skewEdges") {
      // Lower face opacity slightly so skew edges inside the frame are crystal clear
      setFaceOpacityPct((prev) => (prev > 20 ? 15 : prev));
    }
  };

  // Mode (1) helpers
  const activeVertex = VERTICES_DATA[selectedVertexIdx];
  const vertexEdges = EDGES_DATA.filter((e) => e.v.includes(selectedVertexIdx));
  const vertexFaces = FACES_DATA.filter((f) =>
    f.vertices.includes(selectedVertexIdx)
  );

  // Mode (2) helpers
  const activeFacePair =
    faceSubMode === "single" && selectedFacePairId !== null
      ? PARALLEL_FACE_PAIRS[selectedFacePairId]
      : null;

  // Mode (3) helpers
  const selectedPair =
    edgeSubMode === "single" && selectedPairId !== null
      ? PARALLEL_PAIRS[selectedPairId]
      : null;

  const handleTogglePair = (pairId: number) => {
    setEdgeSubMode("single");
    setSelectedPairId((prev) => (prev === pairId ? null : pairId));
  };

  const handleToggleAllEdges = () => {
    setEdgeSubMode((prev) => {
      const next = prev === "all" ? "single" : "all";
      if (next === "all") setSelectedPairId(null);
      return next;
    });
  };

  const handleToggleSquares = () => {
    setEdgeSubMode((prev) => {
      const next = prev === "squares" ? "single" : "squares";
      if (next === "squares") {
        setSelectedPairId(null);
        setFaceOpacityPct((op) => (op > 25 ? 15 : op));
      }
      return next;
    });
  };

  const handleSelectGuideStep = (step: GuideStep) => {
    setGuideStep(step);
    if (step === 2) {
      setEdgeSubMode("squares");
      setSelectedPairId(null);
      setFaceOpacityPct((op) => (op > 25 ? 15 : op));
    } else if (step === 3) {
      setEdgeSubMode("all");
      setSelectedPairId(null);
    }
  };

  // Mode (4) helpers
  const activeRefEdge = EDGES_DATA[selectedRefEdgeId];
  const activeSkewEdges = activeRefEdge.skewEdgeIds.map((id) => EDGES_DATA[id]);
  const activeParallelEdge = EDGES_DATA[activeRefEdge.parallelEdgeId];
  const activeIntersectingEdges = activeRefEdge.intersectingEdgeIds.map(
    (id) => EDGES_DATA[id]
  );

  const handleToggleWireframe = () => {
    setFaceOpacityPct((prev) => (prev > 5 ? 0 : 35));
  };

  return (
    <div className={`${styles.shell} ${isDark ? styles.dark : ""}`}>
      {/* Primary 4-question Study Mode Tabs */}
      <div className={styles.modeTabs} role="tablist" aria-label="学習モード切替">
        {STUDY_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleTabChange(tab.id)}
              className={`${styles.modeTab} ${
                isActive ? styles.modeTabActive : ""
              }`}
            >
              <div className={styles.modeTabTop}>
                <span className={styles.modeTabNum}>{tab.qNum}</span>
                <span className={styles.modeTabHint}>{tab.answerHint}</span>
              </div>
              <div className={styles.modeTabLabel}>{tab.label}</div>
            </button>
          );
        })}
      </div>

      {/* Explorer utility toolbar */}
      <div className={styles.topBar}>
        <div className={styles.topBarTitle}>
          <span className={styles.topBarIcon} aria-hidden="true">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polygon points="12 2 21 12 12 22 3 12 12 2" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="12" y1="2" x2="12" y2="22" strokeDasharray="2 2" />
            </svg>
          </span>
          <div>
            <div className={styles.topBarHeading}>
              3D 正八面体インタラクティブ・ビューア
            </div>
            <div className={styles.topBarSub}>
              {activeTab === "vertex" &&
                "頂点（A〜F）をクリックして、集まる4本の辺と4つの面を立体的に確かめよう"}
              {activeTab === "parallelFaces" &&
                "面をクリックして、向かい合って平行になる面のペア（全4組）を見つけよう"}
              {activeTab === "parallelEdges" &&
                "12本の辺の中から、平行な辺のペア（全6組）と隠れた3つの正方形を探ろう"}
              {activeTab === "skewEdges" &&
                "基準となる辺を1本選んで、ねじれの位置にある4本の辺を立体的に確認しよう"}
            </div>
          </div>
        </div>

        <div className={styles.topBarActions}>
          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setPresetView("reset")}
            title="視点を初期位置に戻す"
          >
            <RotateCcw size={15} />
            <span>正面に戻す</span>
          </button>
          <button
            type="button"
            className={styles.toolBtn}
            onClick={() => setIsDark((prev) => !prev)}
            title="ライト／ダーク表示切替"
            aria-label="表示テーマ切替"
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
            <span>{isDark ? "ライト" : "ダーク"}</span>
          </button>
        </div>
      </div>

      {/* Main 2-column interactive grid */}
      <div className={styles.grid}>
        {/* Left: 3D Viewer */}
        <section className={styles.leftCol}>
          <div className={styles.viewerCard}>
            {/* Top overlay: Dynamic Status Banner + Quick Preset Views */}
            <div className={styles.overlayTop}>
              <div className={styles.statusBanner}>
                {activeTab === "vertex" && (
                  <>
                    <div className={styles.statusTitle}>
                      問(1) 選択中：{activeVertex.label}
                    </div>
                    <div className={styles.statusMessage}>
                      集まる辺は
                      <span style={{ color: isDark ? "#60a5fa" : "#2563eb" }}>
                        {" "}
                        4本（青）
                      </span>
                      、集まる面は
                      <span style={{ color: isDark ? "#2dd4bf" : "#0d9488" }}>
                        {" "}
                        4つ（緑）
                      </span>
                      です！
                    </div>
                  </>
                )}

                {activeTab === "parallelFaces" &&
                  (faceSubMode === "all" ? (
                    <>
                      <div className={styles.statusTitle}>
                        問(2) 全4組の平行な面を色分け表示中！
                      </div>
                      <div className={styles.statusMessage}>
                        同じ色の2つの正三角形が向かい合って平行です（8面 ÷ 2 ＝
                        全4組）。
                      </div>
                    </>
                  ) : activeFacePair ? (
                    <>
                      <div className={styles.statusTitle}>
                        問(2) 選択中：平行な面 {activeFacePair.label}
                      </div>
                      <div className={styles.statusMessage}>
                        <span
                          style={{
                            color: activeFacePair.colorHex,
                            fontWeight: 900,
                          }}
                        >
                          {activeFacePair.faceNames[0]}
                        </span>{" "}
                        と{" "}
                        <span
                          style={{
                            color: activeFacePair.colorHex,
                            fontWeight: 900,
                          }}
                        >
                          {activeFacePair.faceNames[1]}
                        </span>{" "}
                        は平行です！
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.statusTitle}>操作ヒント</div>
                      <div className={styles.statusMessage}>
                        図形の「面」をクリックすると、向かい合う平行な面が光ります！
                      </div>
                    </>
                  ))}

                {activeTab === "parallelEdges" &&
                  (edgeSubMode === "all" ? (
                    <>
                      <div className={styles.statusTitle}>
                        問(3) 全6組を色分け表示中！
                      </div>
                      <div className={styles.statusMessage}>
                        同じ色の2本が
                        <span style={{ color: isDark ? "#818cf8" : "#4f46e5" }}>
                          平行なペア
                        </span>
                        です（6組×2本＝12本）。
                      </div>
                    </>
                  ) : edgeSubMode === "squares" ? (
                    <>
                      <div className={styles.statusTitle}>
                        問(3) 3つの正方形フレームを表示中！
                      </div>
                      <div className={styles.statusMessage}>
                        正八面体は
                        <span style={{ color: isDark ? "#fbbf24" : "#d97706" }}>
                          赤・緑・青の3つの正方形
                        </span>
                        からできています！
                      </div>
                    </>
                  ) : selectedPair ? (
                    <>
                      <div className={styles.statusTitle}>
                        問(3) 選択中：{selectedPair.label}（
                        {SQUARE_FRAMES[selectedPair.squareId].shortName}）
                      </div>
                      <div className={styles.statusMessage}>
                        <span
                          style={{
                            color: selectedPair.colorHex,
                            fontWeight: 900,
                          }}
                        >
                          {selectedPair.edgeNames[0]}
                        </span>{" "}
                        と{" "}
                        <span
                          style={{
                            color: selectedPair.colorHex,
                            fontWeight: 900,
                          }}
                        >
                          {selectedPair.edgeNames[1]}
                        </span>{" "}
                        は平行です！
                      </div>
                    </>
                  ) : (
                    <>
                      <div className={styles.statusTitle}>操作ヒント</div>
                      <div className={styles.statusMessage}>
                        図形の
                        <span
                          style={{
                            color: isDark ? "#60a5fa" : "#2563eb",
                            textDecoration: "underline",
                            textDecorationThickness: "2px",
                          }}
                        >
                          「辺」をクリック
                        </span>
                        すると、平行なペアが光ります！
                      </div>
                    </>
                  ))}

                {activeTab === "skewEdges" && (
                  <>
                    <div className={styles.statusTitle}>
                      問(4) 基準の辺：{activeRefEdge.name}（青）
                    </div>
                    <div className={styles.statusMessage}>
                      <span style={{ color: "#ec4899", fontWeight: 900 }}>
                        ねじれの位置（ピンク）は 4本
                      </span>
                      あります！（交わらず・平行でもない辺）
                    </div>
                  </>
                )}
              </div>

              <div className={styles.presetGroup}>
                <button
                  type="button"
                  className={styles.presetBtn}
                  onClick={() => setPresetView("top")}
                >
                  真上から
                </button>
                <button
                  type="button"
                  className={styles.presetBtn}
                  onClick={() => setPresetView("front")}
                >
                  正面から
                </button>
                <button
                  type="button"
                  className={styles.presetBtn}
                  onClick={() => setPresetView("side")}
                >
                  真横から
                </button>
              </div>
            </div>

            {/* 3D Canvas Container */}
            <div ref={containerRef} className={styles.canvasWrap}>
              <div className={styles.labelsLayer}>
                {VERTICES_DATA.map((v, idx) => (
                  <div
                    key={v.id}
                    ref={(el) => {
                      labelElsRef.current[idx] = el;
                    }}
                    className={`${styles.vertexLabel} ${
                      activeTab === "vertex" && selectedVertexIdx === idx
                        ? styles.vertexLabelActive
                        : ""
                    }`}
                    style={{ display: showLabels ? "block" : "none" }}
                  >
                    {v.id}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom overlay controls */}
            <div className={styles.bottomBar}>
              <div className={styles.opacityGroup}>
                <label
                  htmlFor="octahedron-opacity-slider"
                  className={styles.opacityLabel}
                >
                  <span>面の濃さ:</span>
                  <span className={styles.opacityVal}>{faceOpacityPct}%</span>
                </label>
                <input
                  id="octahedron-opacity-slider"
                  type="range"
                  min={0}
                  max={85}
                  value={faceOpacityPct}
                  onChange={(e) =>
                    setFaceOpacityPct(parseInt(e.target.value, 10))
                  }
                  className={styles.rangeInput}
                />
                <button
                  type="button"
                  className={styles.smallToggleBtn}
                  onClick={handleToggleWireframe}
                >
                  {faceOpacityPct > 5 ? "透明にする" : "面を表示"}
                </button>
              </div>

              <div className={styles.checkGroup}>
                <label className={styles.checkLabel}>
                  <input
                    type="checkbox"
                    checked={showLabels}
                    onChange={(e) => setShowLabels(e.target.checked)}
                  />
                  <span>頂点名(A〜F)</span>
                </label>
                {activeTab === "parallelEdges" && (
                  <label className={styles.checkLabel}>
                    <input
                      type="checkbox"
                      checked={showSquarePlane}
                      onChange={(e) => setShowSquarePlane(e.target.checked)}
                    />
                    <span>ペアを含む正方形</span>
                  </label>
                )}
              </div>
            </div>
          </div>

          <div className={styles.miniGuide}>
            <span>
              <strong>ドラッグ / スワイプ：</strong>360度自由に回転
            </span>
            <span>
              <strong>ホイール / ピンチ：</strong>拡大・縮小
            </span>
            <span>
              <strong>
                {activeTab === "vertex"
                  ? "頂点をタップ："
                  : activeTab === "parallelFaces"
                    ? "面をタップ："
                    : "辺をタップ："}
              </strong>
              {activeTab === "vertex"
                ? "集まる辺・面を表示"
                : activeTab === "parallelFaces"
                  ? "平行な面の組を表示"
                  : activeTab === "skewEdges"
                    ? "基準の辺を切り替え"
                    : "平行なペアを表示"}
            </span>
          </div>
        </section>

        {/* Right: Mode-specific Interactive Controls & Explanations */}
        <section className={styles.rightCol}>
          {/* ================= MODE (1): VERTEX ================= */}
          {activeTab === "vertex" && (
            <>
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <h2 className={styles.panelTitle}>
                    <span className={styles.stepBadgeBlue}>1</span>
                    <span>調べる頂点（A〜F）を選ぼう</span>
                  </h2>
                </div>

                <div className={styles.vertexGrid}>
                  {VERTICES_DATA.map((v) => {
                    const isSelected = selectedVertexIdx === v.idx;
                    return (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setSelectedVertexIdx(v.idx)}
                        className={`${styles.vertexBtn} ${
                          isSelected ? styles.vertexBtnActive : ""
                        }`}
                      >
                        <span className={styles.vertexBtnLetter}>{v.id}</span>
                        <span className={styles.vertexBtnSub}>
                          {v.label.replace(`頂点${v.id}`, "") || "頂点"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className={styles.singleActionRow}>
                  <button
                    type="button"
                    className={styles.modeBtnAll}
                    onClick={() =>
                      moveCameraTo(
                        activeVertex.focusCamera.theta,
                        activeVertex.focusCamera.phi
                      )
                    }
                  >
                    <Eye size={15} />
                    <span>{activeVertex.label}を正面から見る</span>
                  </button>
                </div>
              </div>

              <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
                <div>
                  <div className={styles.panelHead}>
                    <h2 className={styles.panelTitle}>
                      <span className={styles.stepBadgeGreen}>2</span>
                      <span>{activeVertex.label} に集まっているもの</span>
                    </h2>
                  </div>

                  <div className={styles.guideBox}>
                    <div className={styles.legendRow}>
                      <span className={styles.legendChipBlue}>
                        集まる辺：{vertexEdges.length}本
                      </span>
                      <span className={styles.legendList}>
                        {vertexEdges.map((e) => e.name).join("・")}
                      </span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendChipTeal}>
                        集まる面：{vertexFaces.length}つ
                      </span>
                      <span className={styles.legendList}>
                        {vertexFaces.map((f) => f.name).join("・")}
                      </span>
                    </div>

                    <div className={styles.guideFormula}>
                      答え：辺の数 4本 ／ 面の数 4つ
                    </div>

                    <div className={styles.guideCallout}>
                      <strong>ポイント：</strong>
                      正八面体は正多面体なので、A〜Fの<strong>どの頂点を選んでも必ず同じ数</strong>（辺4本・正三角形4つ）が集まっています。四角すいを上下に2つ貼り合わせた形をイメージすると覚えやすいよ！
                    </div>
                  </div>
                </div>

                <div className={styles.statsRow}>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>面の数（正三角形）</div>
                    <div className={styles.statNum}>
                      8<span className={styles.statUnit}>つ</span>
                    </div>
                  </div>
                  <div className={`${styles.statCard} ${styles.statCardAccent}`}>
                    <div className={styles.statLabel}>1頂点に集まる数</div>
                    <div className={styles.statNum}>
                      4<span className={styles.statUnit}>本 / 4面</span>
                    </div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>頂点の数</div>
                    <div className={styles.statNum}>
                      6<span className={styles.statUnit}>個</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================= MODE (2): PARALLEL FACES ================= */}
          {activeTab === "parallelFaces" && (
            <>
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <h2 className={styles.panelTitle}>
                    <span className={styles.stepBadgeBlue}>1</span>
                    <span>平行な面の組（全4組）を調べる</span>
                  </h2>
                  <button
                    type="button"
                    className={styles.clearBtn}
                    onClick={() => {
                      setFaceSubMode("single");
                      setSelectedFacePairId(null);
                    }}
                  >
                    選択解除
                  </button>
                </div>

                <div className={styles.facePairsGrid}>
                  {PARALLEL_FACE_PAIRS.map((pair) => {
                    const isSelected =
                      faceSubMode === "single" &&
                      selectedFacePairId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => {
                          setFaceSubMode("single");
                          setSelectedFacePairId((prev) =>
                            prev === pair.id ? null : pair.id
                          );
                        }}
                        className={`${styles.pairBtn} ${
                          isSelected ? styles.pairBtnActive : ""
                        }`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: pair.colorHex,
                                borderColor: pair.colorHex,
                                color: "#ffffff",
                              }
                            : undefined
                        }
                      >
                        <div className={styles.pairBtnTop}>
                          <span
                            className={styles.colorDot}
                            style={{
                              backgroundColor: isSelected
                                ? "#ffffff"
                                : pair.colorHex,
                            }}
                          />
                          <span className={styles.pairLabel}>{pair.label}</span>
                        </div>
                        <div className={styles.pairEdges}>
                          {pair.faceNames[0]} // {pair.faceNames[1]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className={styles.modeActions}>
                  <button
                    type="button"
                    onClick={() => {
                      setFaceSubMode((prev) => {
                        const next = prev === "all" ? "single" : "all";
                        if (next === "all") setSelectedFacePairId(null);
                        return next;
                      });
                    }}
                    className={`${styles.modeBtnAll} ${
                      faceSubMode === "all" ? styles.modeBtnAllActive : ""
                    }`}
                  >
                    <span>全4組を4色で色分け</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const targetPair =
                        activeFacePair ?? PARALLEL_FACE_PAIRS[0];
                      if (!activeFacePair) {
                        setFaceSubMode("single");
                        setSelectedFacePairId(targetPair.id);
                      }
                      moveCameraTo(
                        targetPair.edgeOnCamera.theta,
                        targetPair.edgeOnCamera.phi
                      );
                    }}
                    className={styles.modeBtnSquares}
                  >
                    <Eye size={14} />
                    <span>平行を真横から確認</span>
                  </button>
                </div>
              </div>

              <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
                <div>
                  <div className={styles.panelHead}>
                    <h2 className={styles.panelTitle}>
                      <span className={styles.stepBadgeGreen}>2</span>
                      <span>なぜ「4組」になるの？</span>
                    </h2>
                  </div>

                  <div className={styles.guideBox}>
                    <p className={styles.guideHeading}>
                      向かい合う正三角形どうしが、ちょうど上下さかさまで平行！
                    </p>
                    <p>
                      正八面体の <strong>8つの面</strong>{" "}
                      には、それぞれ反対側に<strong>1つだけ平行な面</strong>
                      があります（例：上・手前右の <strong>面ABC</strong>{" "}
                      と、下・奥左の <strong>面DEF</strong>）。
                    </p>
                    <div className={styles.guideFormula}>
                      8つの面 ÷ 2つで1組 ＝ 合計 4組！
                    </div>
                    <div className={styles.guideCallout}>
                      <strong>コツ：</strong>「平行を真横から確認」ボタンを押してみよう！選んだ2つの面が、ぴったり平行な2本の線に重なって見えるよ。
                    </div>
                  </div>
                </div>

                <div className={styles.statsRow}>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>面の合計</div>
                    <div className={styles.statNum}>
                      8<span className={styles.statUnit}>つ</span>
                    </div>
                  </div>
                  <div className={`${styles.statCard} ${styles.statCardAccent}`}>
                    <div className={styles.statLabel}>平行な面の組</div>
                    <div className={styles.statNum}>
                      4<span className={styles.statUnit}>組</span>
                    </div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>各組の頂点</div>
                    <div className={styles.statNum}>
                      3+3<span className={styles.statUnit}>個</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================= MODE (3): PARALLEL EDGES ================= */}
          {activeTab === "parallelEdges" && (
            <>
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <h2 className={styles.panelTitle}>
                    <span className={styles.stepBadgeBlue}>1</span>
                    <span>平行な辺のペア（全6組）を調べる</span>
                  </h2>
                  <button
                    type="button"
                    className={styles.clearBtn}
                    onClick={() => {
                      setEdgeSubMode("single");
                      setSelectedPairId(null);
                    }}
                  >
                    選択解除
                  </button>
                </div>

                <div className={styles.pairsGrid}>
                  {PARALLEL_PAIRS.map((pair) => {
                    const isSelected =
                      edgeSubMode === "single" && selectedPairId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        onClick={() => handleTogglePair(pair.id)}
                        className={`${styles.pairBtn} ${
                          isSelected ? styles.pairBtnActive : ""
                        }`}
                        style={
                          isSelected
                            ? {
                                backgroundColor: pair.colorHex,
                                borderColor: pair.colorHex,
                                color: "#ffffff",
                              }
                            : undefined
                        }
                      >
                        <div className={styles.pairBtnTop}>
                          <span
                            className={styles.colorDot}
                            style={{
                              backgroundColor: isSelected
                                ? "#ffffff"
                                : pair.colorHex,
                            }}
                          />
                          <span className={styles.pairLabel}>{pair.label}</span>
                        </div>
                        <div className={styles.pairEdges}>
                          {pair.edgeNames[0]} // {pair.edgeNames[1]}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className={styles.modeActions}>
                  <button
                    type="button"
                    onClick={handleToggleAllEdges}
                    className={`${styles.modeBtnAll} ${
                      edgeSubMode === "all" ? styles.modeBtnAllActive : ""
                    }`}
                  >
                    <span>全6組を6色で色分け</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleToggleSquares}
                    className={`${styles.modeBtnSquares} ${
                      edgeSubMode === "squares"
                        ? styles.modeBtnSquaresActive
                        : ""
                    }`}
                  >
                    <span>3つの正方形を強調</span>
                  </button>
                </div>
              </div>

              <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
                <div>
                  <div className={styles.panelHead}>
                    <h2 className={styles.panelTitle}>
                      <span className={styles.stepBadgeGreen}>2</span>
                      <span>なぜ「6組」になるの？ひみつを解き明かそう！</span>
                    </h2>
                  </div>

                  <div className={styles.stepTabs} role="tablist">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={guideStep === 1}
                      onClick={() => handleSelectGuideStep(1)}
                      className={`${styles.stepTab} ${
                        guideStep === 1 ? styles.stepTabActive : ""
                      }`}
                    >
                      ステップ1：辺の数
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={guideStep === 2}
                      onClick={() => handleSelectGuideStep(2)}
                      className={`${styles.stepTab} ${
                        guideStep === 2 ? styles.stepTabActive : ""
                      }`}
                    >
                      ステップ2：隠れた正方形
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={guideStep === 3}
                      onClick={() => handleSelectGuideStep(3)}
                      className={`${styles.stepTab} ${
                        guideStep === 3 ? styles.stepTabActive : ""
                      }`}
                    >
                      ステップ3：計算で納得！
                    </button>
                  </div>

                  <div className={styles.guideBox}>
                    {guideStep === 1 && (
                      <>
                        <p className={styles.guideHeading}>
                          ① まずは正八面体の「辺の数」を確認しよう！
                        </p>
                        <p>
                          正八面体は、正三角形が8つ集まってできた立体です。頂点は{" "}
                          <strong>6個</strong>、辺は全部で{" "}
                          <strong>12本</strong> あります。
                        </p>
                        <div className={styles.guideCallout}>
                          <strong>やってみよう：</strong>
                          3Dの図形を回しながら、いろいろな辺をクリックしてみよう！どの辺を選んでも、必ず反対側に
                          <strong>「平行な相棒」が1本だけ</strong>見つかるよ。
                        </div>
                      </>
                    )}

                    {guideStep === 2 && (
                      <>
                        <p className={styles.guideHeading}>
                          ② 正八面体の中に「3つの正方形」が隠れている！
                        </p>
                        <p>
                          真上・正面・真横から正八面体を見てみると、実は{" "}
                          <strong>3つの同じ大きさの正方形</strong>{" "}
                          が直角に組み合わさっていることがわかります。
                        </p>
                        <button
                          type="button"
                          className={styles.inlineActionBtn}
                          onClick={() => {
                            setEdgeSubMode("squares");
                            setSelectedPairId(null);
                            setFaceOpacityPct((op) => (op > 25 ? 15 : op));
                          }}
                        >
                          「3つの正方形を強調」して確かめる
                        </button>
                      </>
                    )}

                    {guideStep === 3 && (
                      <>
                        <p className={styles.guideHeading}>
                          ③ だから 2組 × 3つ ＝ 6組 になる！
                        </p>
                        <p>
                          1つの正方形の中には、向かい合う平行な辺のペアが{" "}
                          <strong>2組</strong> ありますよね。
                        </p>
                        <p>
                          正八面体はその正方形が <strong>3つ</strong>{" "}
                          集まってできているので、平行な辺の組み合わせは…
                        </p>
                        <div className={styles.guideFormula}>
                          2組 × 3つの正方形 ＝ 合計 6組！
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className={styles.statsRow}>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>面の数（正三角形）</div>
                    <div className={styles.statNum}>
                      8<span className={styles.statUnit}>つ</span>
                    </div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>頂点の数</div>
                    <div className={styles.statNum}>
                      6<span className={styles.statUnit}>個</span>
                    </div>
                  </div>
                  <div className={`${styles.statCard} ${styles.statCardAccent}`}>
                    <div className={styles.statLabel}>辺の数（2本×6組）</div>
                    <div className={styles.statNum}>
                      12<span className={styles.statUnit}>本</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ================= MODE (4): SKEW EDGES ================= */}
          {activeTab === "skewEdges" && (
            <>
              <div className={styles.panelCard}>
                <div className={styles.panelHead}>
                  <h2 className={styles.panelTitle}>
                    <span className={styles.stepBadgeBlue}>1</span>
                    <span>基準となる辺を1本選ぼう（全12本）</span>
                  </h2>
                </div>

                <div className={styles.edgeSelectGrid}>
                  {EDGES_DATA.map((edge) => {
                    const isRef = selectedRefEdgeId === edge.id;
                    const isSkew = activeRefEdge.skewEdgeIds.includes(edge.id);
                    return (
                      <button
                        key={edge.id}
                        type="button"
                        onClick={() => setSelectedRefEdgeId(edge.id)}
                        className={`${styles.edgeChipBtn} ${
                          isRef
                            ? styles.edgeChipBtnRef
                            : isSkew
                              ? styles.edgeChipBtnSkew
                              : ""
                        }`}
                      >
                        {edge.name}
                      </button>
                    );
                  })}
                </div>

                <label className={styles.skewToggleRow}>
                  <input
                    type="checkbox"
                    checked={showSkewElimination}
                    onChange={(e) => setShowSkewElimination(e.target.checked)}
                  />
                  <span>
                    「交わる辺（橙）」と「平行な辺（緑）」も色分けして消去法で見る
                  </span>
                </label>
              </div>

              <div className={`${styles.panelCard} ${styles.panelCardGrow}`}>
                <div>
                  <div className={styles.panelHead}>
                    <h2 className={styles.panelTitle}>
                      <span className={styles.stepBadgeGreen}>2</span>
                      <span>
                        {activeRefEdge.name} に対する全12本の内訳（消去法）
                      </span>
                    </h2>
                  </div>

                  <div className={styles.guideBox}>
                    <div className={styles.legendRow}>
                      <span className={styles.legendChipBlue}>基準 1本</span>
                      <span className={styles.legendList}>
                        {activeRefEdge.name}
                      </span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendChipAmber}>
                        交わる {activeIntersectingEdges.length}本
                      </span>
                      <span className={styles.legendList}>
                        {activeIntersectingEdges.map((e) => e.name).join("・")}
                      </span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendChipTeal}>平行 1本</span>
                      <span className={styles.legendList}>
                        {activeParallelEdge.name}
                      </span>
                    </div>
                    <div className={styles.legendRow}>
                      <span className={styles.legendChipPink}>
                        ねじれ {activeSkewEdges.length}本
                      </span>
                      <span className={styles.legendListBold}>
                        {activeSkewEdges.map((e) => e.name).join("・")}
                      </span>
                    </div>

                    <div className={styles.guideFormula}>
                      12本 − 1（自分）− 6（交わる）− 1（平行）＝ 4本！
                    </div>

                    <div className={styles.guideCallout}>
                      <strong>ポイント：</strong>
                      基準の辺の両端（2つの頂点）から3本ずつ＝<strong>6本</strong>が交わり、向かい合う<strong>1本</strong>が平行。残った<strong>4本</strong>がすべてねじれの位置になります！
                    </div>
                  </div>
                </div>

                <div className={styles.statsRow}>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>交わる辺</div>
                    <div className={styles.statNum}>
                      6<span className={styles.statUnit}>本</span>
                    </div>
                  </div>
                  <div className={styles.statCard}>
                    <div className={styles.statLabel}>平行な辺</div>
                    <div className={styles.statNum}>
                      1<span className={styles.statUnit}>本</span>
                    </div>
                  </div>
                  <div className={`${styles.statCard} ${styles.statCardPink}`}>
                    <div className={styles.statLabel}>ねじれの位置</div>
                    <div className={styles.statNum}>
                      4<span className={styles.statUnit}>本</span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
