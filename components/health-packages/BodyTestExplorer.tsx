"use client";

import {
  Activity,
  ArrowRight,
  Check,
  HeartPulse,
  LayoutGrid,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BODY_ORGAN_TESTS,
  BODY_STAGE_DIMS,
  BODY_TEST_CATEGORIES,
  type BodyOrganTest,
  type BodyTestCategory,
  type OrganId,
} from "@/data/bodyTests";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";
import { HumanBodySvg } from "./HumanBodySvg";

interface PathSegment {
  id: OrganId;
  pts: [number, number][];
  p0: number;
  p1: number;
}

interface ResampledPath extends PathSegment {
  xs: number[];
  ys: number[];
  len: number;
}

interface BodyTestExplorerProps {
  onExplorePackages?: (searchQuery: string) => void;
  exploreTargetId?: string;
  variant?: PackagesThemeVariant;
}

const clamp = (val: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, val));

const smoothstep = (e0: number, e1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

function roundPathCorners(pts: [number, number][], radius: number) {
  const out: [number, number][] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const [x2, y2] = pts[i + 1];
    const d1 = Math.hypot(x1 - x0, y1 - y0) || 1;
    const d2 = Math.hypot(x2 - x1, y2 - y1) || 1;
    const m = Math.min(radius, d1 / 2, d2 / 2);

    const ax = x1 - ((x1 - x0) / d1) * m;
    const ay = y1 - ((y1 - y0) / d1) * m;
    const bx = x1 + ((x2 - x1) / d2) * m;
    const by = y1 + ((y2 - y1) / d2) * m;

    for (let s = 0; s <= 14; s++) {
      const t = s / 14;
      const u = 1 - t;
      out.push([
        u * u * ax + 2 * u * t * x1 + t * t * bx,
        u * u * ay + 2 * u * t * y1 + t * t * by,
      ]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function resamplePath(pts: [number, number][], step: number) {
  const xs: number[] = [pts[0][0]];
  const ys: number[] = [pts[0][1]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const segLen = Math.hypot(x1 - x0, y1 - y0);
    let dist = step - carry;
    while (dist <= segLen) {
      xs.push(x0 + ((x1 - x0) * dist) / segLen);
      ys.push(y0 + ((y1 - y0) * dist) / segLen);
      dist += step;
    }
    carry = segLen - (dist - step);
  }
  return { xs, ys, len: (xs.length - 1) * step };
}

function buildOrganPaths(): PathSegment[] {
  const {
    bodyLeft,
    bodyTop,
    leftCardX,
    rightCardX,
    cardWidth,
    cardHeight,
  } = BODY_STAGE_DIMS;

  return BODY_ORGAN_TESTS.map((item, idx) => {
    const startX = bodyLeft + item.svgAnchor[0];
    const startY = bodyTop + item.svgAnchor[1];
    const endX =
      item.side === "left" ? leftCardX + cardWidth : rightCardX;
    const endY = item.cardTop + cardHeight / 2;
    const p0 = 0.02 + idx * 0.025;
    const p1 = p0 + 0.16;

    return {
      id: item.id,
      pts: [
        [startX, startY],
        [item.elbowX, startY],
        [item.elbowX, endY],
        [endX, endY],
      ],
      p0,
      p1,
    };
  });
}

function CategoryIcon({ category }: { category: BodyTestCategory }) {
  switch (category) {
    case "All Tests":
      return <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />;
    case "Hormones":
      return <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />;
    case "Organ Function":
      return <Activity className="h-3.5 w-3.5" aria-hidden="true" />;
    case "Health Screening":
      return <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />;
    case "Wellness":
      return <HeartPulse className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

export function BodyTestExplorer({
  onExplorePackages,
  exploreTargetId = "packages-showcase",
  variant = "coframe",
}: BodyTestExplorerProps) {
  const themeCfg = getPackagesTheme(variant);
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressThumbRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const [isMobile, setIsMobile] = useState(false);
  const [selectedCategory, setSelectedCategory] =
    useState<BodyTestCategory>("All Tests");
  const [selectedId, setSelectedId] = useState<OrganId>("thyroid");
  const [hoveredId, setHoveredId] = useState<OrganId | null>(null);

  const activeOrganId = hoveredId ?? selectedId;

  const matchingOrganIds = useMemo(() => {
    if (selectedCategory === "All Tests") {
      return new Set<OrganId>(BODY_ORGAN_TESTS.map((t) => t.id));
    }
    return new Set<OrganId>(
      BODY_ORGAN_TESTS.filter((t) =>
        t.categories.includes(selectedCategory)
      ).map((t) => t.id)
    );
  }, [selectedCategory]);

  const selectedOrgan: BodyOrganTest = useMemo(
    () =>
      BODY_ORGAN_TESTS.find((t) => t.id === activeOrganId) ??
      BODY_ORGAN_TESTS[6],
    [activeOrganId]
  );

  // Keep refs synced for the canvas loop without re-building geometry on hover/filter
  const interactiveStateRef = useRef({
    activeOrganId,
    matchingOrganIds,
  });
  useEffect(() => {
    interactiveStateRef.current = {
      activeOrganId,
      matchingOrganIds,
    };
  }, [activeOrganId, matchingOrganIds]);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 820);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const handleSelectCategory = (cat: BodyTestCategory) => {
    setSelectedCategory(cat);
    if (cat === "All Tests") return;
    const current = BODY_ORGAN_TESTS.find((t) => t.id === selectedId);
    if (current && current.categories.includes(cat)) return;
    const firstMatch = BODY_ORGAN_TESTS.find((t) => t.categories.includes(cat));
    if (firstMatch) setSelectedId(firstMatch.id);
  };

  const handleExploreClick = (query: string) => {
    onExplorePackages?.(query);
    document
      .getElementById(exploreTargetId)
      ?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isMobile) return;

    const outer = outerRef.current;
    const sticky = stickyRef.current;
    const bgCanvas = bgCanvasRef.current;
    const fxCanvas = fxCanvasRef.current;
    const stage = stageRef.current;
    if (!outer || !sticky || !bgCanvas || !fxCanvas || !stage) return;

    const bgCtx = bgCanvas.getContext("2d");
    const fxCtx = fxCanvas.getContext("2d");
    if (!bgCtx || !fxCtx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const { DW, H: fitH } = BODY_STAGE_DIMS;
    const stageTotalH = 1210;
    const glowCfg = { x: 500, y: stageTotalH, rx: 470, ry: 255 };
    const cell = 4.4;
    const glowCell = 5.51;
    const sampleStep = 1;
    const fadeWindow = 0.014;
    const cornerRadius = 22;

    let width = 0;
    let height = 0;
    let availableH = 0;
    let scale = 1;
    let offsetX = 0;
    let offsetY = 0;
    let gridCols = 0;
    let gridRows = 0;
    let scaledStageH = 0;
    let alive = true;
    let rafId = 0;

    // Ambient swirl particle state for bottom glow below the human body
    let pointerX = -1e4;
    let pointerY = -1e4;
    let pointerActive = false;
    let prevPointerX: number | null = null;
    let prevPointerY: number | null = null;
    let velX = 0;
    let velY = 0;
    const clickImpulses: { x: number; y: number }[] = [];
    let impulses: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      t0: number;
      spin: number;
    }[] = [];
    let particles: { x: number; y: number }[] = [];
    let glowGrid = new Float32Array(0);
    let glowLeft = 0;
    let glowTop = 0;
    let glowW = 0;
    let glowH = 0;
    let glowCol0 = 0;
    let glowRow0 = 0;
    let glowCols = 0;
    let glowRows = 0;
    let simTime = 0;
    let lastImpulseTime = 0;
    let lastFrameTime = 0;

    const pseudoNoise = (x: number, y: number, seed: number) =>
      0.5 + 0.5 * Math.sin(x * 3.1 + y * 2.3 + seed);

    interface OrganGrid {
      id: OrganId;
      p0: number;
      p1: number;
      path: ResampledPath;
      intensityGrid: Float32Array;
      timeGrid: Float32Array;
      activeCells: number[];
    }

    let organGrids: OrganGrid[] = [];

    const drawAmbientBgGrid = () => {
      bgCanvas.width = Math.round(width * dpr);
      bgCanvas.height = Math.round(height * dpr);
      bgCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      bgCtx.clearRect(0, 0, width, height);

      const step = 16;
      bgCtx.fillStyle = `rgba(${themeCfg.funnelPixelRgb}, 0.045)`;
      for (let y = 8; y < height; y += step) {
        for (let x = 8; x < width; x += step) {
          bgCtx.fillRect(x, y, 1.2, 1.2);
        }
      }
    };

    const stepParticles = (dt: number, camY: number) => {
      simTime += dt;
      if (pointerActive) {
        const px = pointerX;
        const py = pointerY + camY;
        if (prevPointerX !== null && prevPointerY !== null) {
          velX = velX * 0.7 + (0.3 * (px - prevPointerX)) / dt;
          velY = velY * 0.7 + (0.3 * (py - prevPointerY)) / dt;
        }
        prevPointerX = px;
        prevPointerY = py;
      } else {
        velX *= 0.7;
        velY *= 0.7;
        prevPointerX = null;
        prevPointerY = null;
      }

      let vx = velX;
      let vy = velY;
      const speed = Math.hypot(vx, vy);
      if (speed > 900) {
        vx *= 900 / speed;
        vy *= 900 / speed;
      }

      if (pointerActive && speed > 40 && simTime - lastImpulseTime > 0.03) {
        impulses.push({
          x: prevPointerX ?? pointerX,
          y: prevPointerY ?? pointerY + camY,
          vx,
          vy,
          t0: simTime,
          spin: 0,
        });
        lastImpulseTime = simTime;
      }

      for (const clickPt of clickImpulses.splice(0)) {
        impulses.push({
          x: clickPt.x,
          y: clickPt.y + camY,
          vx: 0,
          vy: 0,
          t0: simTime,
          spin: Math.random() < 0.5 ? 1 : -1,
        });
      }

      impulses = impulses.filter(
        (imp) => simTime - imp.t0 < (imp.spin ? 3 : 1.4)
      );
      while (impulses.length > 50) impulses.shift();

      const radiusSq = 5625;
      for (const pt of particles) {
        const angle =
          pseudoNoise(pt.x / 240, pt.y / 240 + simTime * 0.04, 21) *
            Math.PI *
            2 *
            1.4 +
          simTime * 0.02;
        let dx = Math.cos(angle) * 30 + 14;
        let dy = Math.sin(angle) * 30;

        for (const imp of impulses) {
          const rx = pt.x - imp.x;
          const ry = pt.y - imp.y;
          const d2 = rx * rx + ry * ry;
          const age = simTime - imp.t0;
          if (imp.spin) {
            if (d2 > radiusSq * 12) continue;
            const force =
              Math.exp(-d2 / (radiusSq * 2.2)) * Math.exp(-age * 0.9);
            const dist = Math.sqrt(d2) + 1;
            dx += (-ry / dist) * 240 * force * imp.spin;
            dy += (rx / dist) * 240 * force * imp.spin;
          } else {
            if (d2 > radiusSq * 6) continue;
            const force = Math.exp(-d2 / radiusSq) * Math.exp(-age * 2.2);
            dx += imp.vx * 0.9 * force;
            dy += imp.vy * 0.9 * force;
          }
        }

        pt.x += dx * dt;
        pt.y += dy * dt;
        if (pt.x < glowLeft) pt.x += glowW;
        else if (pt.x >= glowLeft + glowW) pt.x -= glowW;
        if (pt.y < glowTop) pt.y += glowH;
        else if (pt.y >= glowTop + glowH) pt.y -= glowH;

        if (Math.random() < 0.004) {
          pt.x = glowLeft + Math.random() * glowW;
          pt.y = glowTop + Math.random() * glowH;
        }
      }

      const decay = Math.exp(-dt * 3);
      for (let i = 0; i < glowGrid.length; i++) glowGrid[i] *= decay;
      for (const pt of particles) {
        const c = Math.floor(pt.x / glowCell) - glowCol0;
        const r = Math.floor(pt.y / glowCell) - glowRow0;
        if (c >= 0 && c < glowCols && r >= 0 && r < glowRows) {
          glowGrid[r * glowCols + c] += 0.32;
        }
      }
    };

    const rebuildLayout = () => {
      width = sticky.clientWidth;
      height = sticky.clientHeight;
      if (!width || !height) return false;

      const topSafe = 68;
      const bottomSafe = 12;
      availableH = Math.max(1, height - topSafe - bottomSafe);
      scale = Math.min(1.16, width / DW, availableH / fitH);
      offsetX = (width - DW * scale) / 2;
      scaledStageH = stageTotalH * scale;
      offsetY =
        topSafe + Math.max(0, (availableH - fitH * scale) / 2);

      stage.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale})`;

      fxCanvas.width = Math.round(width * dpr);
      fxCanvas.height = Math.round(height * dpr);
      drawAmbientBgGrid();

      gridCols = Math.ceil(width / cell) + 1;
      gridRows = Math.ceil((offsetY + scaledStageH) / cell) + 2;

      const innerR = 0.45 * cell;
      const outerR = 1.15 * cell;
      const rawPaths = buildOrganPaths();

      organGrids = rawPaths.map((seg) => {
        const resampled = {
          ...seg,
          ...resamplePath(roundPathCorners(seg.pts, cornerRadius), sampleStep),
        };
        const intensityGrid = new Float32Array(gridCols * gridRows);
        const timeGrid = new Float32Array(gridCols * gridRows).fill(9);
        const activeCellSet = new Set<number>();

        const count = resampled.xs.length;
        for (let i = 0; i < count; i++) {
          const px = offsetX + resampled.xs[i] * scale;
          const py = offsetY + resampled.ys[i] * scale;
          const c0 = Math.floor(px / cell);
          const r0 = Math.floor(py / cell);
          const arrival =
            seg.p0 + ((seg.p1 - seg.p0) * i) / Math.max(1, count - 1);

          for (let dr = -1; dr <= 1; dr++) {
            const rr = r0 + dr;
            if (rr < 0 || rr >= gridRows) continue;
            for (let dc = -1; dc <= 1; dc++) {
              const cc = c0 + dc;
              if (cc < 0 || cc >= gridCols) continue;
              const dist = Math.hypot(
                (cc + 0.5) * cell - px,
                (rr + 0.5) * cell - py
              );
              if (dist >= outerR) continue;
              const strength =
                dist <= innerR ? 1 : 1 - smoothstep(innerR, outerR, dist);
              const idx = rr * gridCols + cc;
              if (
                strength > intensityGrid[idx] + 1e-4 ||
                (Math.abs(strength - intensityGrid[idx]) <= 1e-4 &&
                  arrival < timeGrid[idx])
              ) {
                intensityGrid[idx] = strength;
                timeGrid[idx] = arrival;
                activeCellSet.add(idx);
              }
            }
          }
        }

        return {
          id: seg.id,
          p0: seg.p0,
          p1: seg.p1,
          path: resampled,
          intensityGrid,
          timeGrid,
          activeCells: Array.from(activeCellSet),
        };
      });

      glowLeft = offsetX + (glowCfg.x - glowCfg.rx) * scale;
      glowTop = offsetY + (glowCfg.y - glowCfg.ry) * scale;
      glowW = 2 * glowCfg.rx * scale;
      glowH = glowCfg.ry * scale;
      glowCol0 = Math.floor(glowLeft / glowCell);
      glowRow0 = Math.floor(glowTop / glowCell);
      glowCols = Math.ceil((glowLeft + glowW) / glowCell) - glowCol0 + 1;
      glowRows = Math.ceil((glowTop + glowH) / glowCell) - glowRow0 + 1;
      glowGrid = new Float32Array(glowCols * glowRows);

      const particleCount = Math.round(
        clamp((650 * glowW * glowH) / (600 * 400), 250, 1400)
      );
      particles = Array.from({ length: particleCount }, () => ({
        x: glowLeft + Math.random() * glowW,
        y: glowTop + Math.random() * glowH,
      }));

      impulses = [];
      simTime = 0;
      lastImpulseTime = 0;
      for (let i = 0; i < 90; i++) stepParticles(1 / 30, 0);

      return true;
    };

    const drawFrame = (progress: number, timeSec: number) => {
      const { activeOrganId: focusId, matchingOrganIds: matchedSet } =
        interactiveStateRef.current;

      const maxPan = Math.max(0, scaledStageH - (height - offsetY));
      const camY = clamp(smoothstep(0.5, 0.97, progress) * maxPan, 0, maxPan);
      stage.style.transform = `translate3d(${offsetX}px, ${offsetY - camY}px, 0) scale(${scale})`;

      // Update card data-on attribute based on scroll arrival + category filter
      for (const og of organGrids) {
        const cardEl = cardRefs.current[og.id];
        if (!cardEl) continue;
        const arrived = progress >= og.p1 * 0.92;
        const isMatched = matchedSet.has(og.id);
        const on = arrived && isMatched ? "1" : "0";
        if (cardEl.getAttribute("data-on") !== on) {
          cardEl.setAttribute("data-on", on);
        }
      }

      if (progressThumbRef.current) {
        progressThumbRef.current.style.transform = `translateY(${
          progress * 102
        }px)`;
      }

      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxCtx.clearRect(0, 0, width, height);

      const dt = lastFrameTime ? Math.min(0.1, timeSec - lastFrameTime) : 1 / 30;
      lastFrameTime = timeSec;

      const glowStrength = smoothstep(0.42, 0.72, progress);
      if (glowStrength > 0 && glowGrid.length > 0) {
        if (!prefersReduced || pointerActive) {
          stepParticles(dt, camY);
        }
        const gx = offsetX + glowCfg.x * scale;
        const gy = offsetY + glowCfg.y * scale;
        const rx = glowCfg.rx * scale;
        const ry = glowCfg.ry * scale;
        fxCtx.fillStyle = themeCfg.funnelPixelFocus;
        fxCtx.globalAlpha = 0.85;

        const minGlowRow = Math.max(
          glowRow0,
          Math.floor(camY / glowCell)
        );
        const maxGlowRow = Math.min(
          glowRow0 + glowRows - 1,
          Math.ceil((camY + height) / glowCell)
        );

        for (let r = minGlowRow; r <= maxGlowRow; r++) {
          const ny = ((r + 0.5) * glowCell - gy) / ry;
          for (let c = 0; c < glowCols; c++) {
            const absC = glowCol0 + c;
            const nx = ((absC + 0.5) * glowCell - gx) / rx;
            const radial = 1 - Math.sqrt(nx * nx + ny * ny);
            if (radial <= 0) continue;
            const val =
              Math.min(1, glowGrid[(r - glowRow0) * glowCols + c]) *
              Math.min(1, radial * 2.5) *
              glowStrength;
            if (val < 0.05) continue;
            const sz = Math.max(
              0.5,
              Math.min(glowCell * 0.56, Math.sqrt(val) * glowCell * 0.62)
            );
            fxCtx.fillRect(
              (absC + 0.5) * glowCell - sz / 2,
              (r + 0.5) * glowCell - camY - sz / 2,
              sz,
              sz
            );
          }
        }
        fxCtx.globalAlpha = 1;
      } else {
        lastFrameTime = 0;
      }

      // Draw pixel-grid paths matching HowItWorks.tsx
      for (const og of organGrids) {
        const isFocused = og.id === focusId;
        const isMatched = matchedSet.has(og.id);
        const dimFactor = isFocused ? 1 : isMatched ? 0.68 : 0.16;

        fxCtx.fillStyle = isFocused
          ? themeCfg.funnelPixelFocus
          : themeCfg.funnelPixelDefault;
        for (const idx of og.activeCells) {
          const strength = og.intensityGrid[idx];
          const deltaT = progress - og.timeGrid[idx];
          if (deltaT < 0) continue;

          const reveal = deltaT >= fadeWindow ? 1 : deltaT / fadeWindow;
          const pulse = prefersReduced
            ? 1
            : 0.86 + 0.14 * Math.sin(og.timeGrid[idx] * 260 - timeSec * 5);
          const sz = Math.max(
            0.55,
            cell *
              (isFocused ? 0.78 : 0.62) *
              Math.sqrt(strength) *
              (0.45 + 0.55 * reveal) *
              pulse
          );
          const c = idx % gridCols;
          const r = Math.floor(idx / gridCols);
          const screenY = (r + 0.5) * cell - camY;
          if (screenY < -cell || screenY > height + cell) continue;
          fxCtx.globalAlpha =
            (0.32 + 0.68 * strength) * (0.4 + 0.6 * reveal) * dimFactor;
          fxCtx.fillRect(
            (c + 0.5) * cell - sz / 2,
            screenY - sz / 2,
            sz,
            sz
          );
        }

        // Scroll-driven bright beam head
        if (progress > og.p0 && progress < og.p1) {
          const seg = og.path;
          const ptIdx = Math.min(
            seg.xs.length - 1,
            Math.floor(
              ((progress - og.p0) / (og.p1 - og.p0)) * (seg.xs.length - 1)
            )
          );
          const px = offsetX + seg.xs[ptIdx] * scale;
          const py = offsetY + seg.ys[ptIdx] * scale;
          const snappedX = (Math.floor(px / cell) + 0.5) * cell;
          const snappedY = (Math.floor(py / cell) + 0.5) * cell - camY;
          const headSz = cell * 1.15;
          fxCtx.globalAlpha = isMatched ? 1 : 0.25;
          fxCtx.fillStyle = "#FFFFFF";
          fxCtx.fillRect(
            snappedX - headSz / 2,
            snappedY - headSz / 2,
            headSz,
            headSz
          );
        }

        // Subtle continuous signal pulse along the currently focused organ path
        if (isFocused && progress >= og.p1 && !prefersReduced) {
          const seg = og.path;
          const loopT = (timeSec * 0.55) % 1;
          const ptIdx = Math.min(
            seg.xs.length - 1,
            Math.floor(loopT * (seg.xs.length - 1))
          );
          const px = offsetX + seg.xs[ptIdx] * scale;
          const py = offsetY + seg.ys[ptIdx] * scale;
          const snappedX = (Math.floor(px / cell) + 0.5) * cell;
          const snappedY = (Math.floor(py / cell) + 0.5) * cell - camY;
          const headSz = cell * 1.1;
          fxCtx.globalAlpha = 0.95;
          fxCtx.fillStyle = "#FFFFFF";
          fxCtx.fillRect(
            snappedX - headSz / 2,
            snappedY - headSz / 2,
            headSz,
            headSz
          );
        }
      }

      fxCtx.globalAlpha = 1;
    };

    const tick = (nowMs: number) => {
      rafId = 0;
      if (!alive || !width) return;
      const rect = outer.getBoundingClientRect();
      const winH = window.innerHeight;
      if (rect.bottom <= 0 || rect.top >= winH) return;

      const entryBoost = clamp((winH * 0.55 - rect.top) / (winH * 0.55)) * 0.22;
      const stickyProgress = clamp(-rect.top / Math.max(1, rect.height - winH));
      const progress = clamp(entryBoost + stickyProgress * 0.78);

      drawFrame(progress, nowMs / 1000);
      if (!prefersReduced) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      if (rebuildLayout()) scheduleTick();
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = sticky.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
      scheduleTick();
    };

    const handlePointerLeave = () => {
      pointerActive = false;
      scheduleTick();
    };

    const handlePointerDown = (e: PointerEvent) => {
      const rect = sticky.getBoundingClientRect();
      pointerX = e.clientX - rect.left;
      pointerY = e.clientY - rect.top;
      pointerActive = true;
      clickImpulses.push({ x: pointerX, y: pointerY });
      scheduleTick();
    };

    sticky.addEventListener("pointermove", handlePointerMove, { passive: true });
    sticky.addEventListener("pointerleave", handlePointerLeave);
    sticky.addEventListener("pointerdown", handlePointerDown);

    if (rebuildLayout()) scheduleTick();

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", handleResize);

    const resizeObserver = window.ResizeObserver
      ? new ResizeObserver(handleResize)
      : null;
    resizeObserver?.observe(sticky);

    return () => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", handleResize);
      sticky.removeEventListener("pointermove", handlePointerMove);
      sticky.removeEventListener("pointerleave", handlePointerLeave);
      sticky.removeEventListener("pointerdown", handlePointerDown);
      resizeObserver?.disconnect();
    };
  }, [
    isMobile,
    themeCfg.funnelPixelDefault,
    themeCfg.funnelPixelFocus,
    themeCfg.funnelPixelRgb,
  ]);

  const leftOrgans = BODY_ORGAN_TESTS.filter((t) => t.side === "left");
  const rightOrgans = BODY_ORGAN_TESTS.filter((t) => t.side === "right");

  if (isMobile) {
    return (
      <section
        id="body-tests-explorer"
        aria-labelledby="body-tests-heading-mobile"
        data-nav-theme="dark"
        data-theme-variant={variant}
        className="relative z-[17] overflow-hidden px-4 py-16 text-[#ECEFEA]"
        style={{ background: themeCfg.funnelBg }}
      >
        <div className="mx-auto max-w-md">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-1.5 w-1.5"
              style={{ background: "#E6F4EA" }}
              aria-hidden="true"
            />
            <span
              className="text-[10px] uppercase tracking-[0.12em]"
              style={{
                fontFamily: "var(--font-geist-mono), monospace",
                color: "rgba(230, 244, 234, 0.75)",
              }}
            >
              Your Health Matters
            </span>
          </div>

          <h2
            id="body-tests-heading-mobile"
            className="mt-2.5 text-[30px] font-normal leading-[1.08] tracking-[-0.035em] text-[#ECEFEA]"
          >
            Know Your Body,{" "}
            <span data-on="1" className="hw-tf-hl">
              Take Charge
            </span>
          </h2>
          <p
            className="mt-2.5 text-xs leading-relaxed"
            style={{ color: "rgba(230, 233, 228, 0.62)" }}
          >
            From routine checks to advanced screenings, explore the tests that
            help you stay healthy, inside and out.
          </p>

          {/* Category Filter Rail */}
          <div className="no-scrollbar mt-5 flex gap-2 overflow-x-auto pb-1">
            {BODY_TEST_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleSelectCategory(cat)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border px-3 py-1.5 text-[11px] font-medium transition"
                  style={{
                    background: active
                      ? `rgba(${themeCfg.funnelPixelRgb}, 0.14)`
                      : themeCfg.isDoctors
                      ? "rgba(34, 15, 19, 0.94)"
                      : "rgba(37, 42, 45, 0.94)",
                    borderColor: active
                      ? themeCfg.funnelAccent
                      : "rgba(255, 255, 255, 0.1)",
                    color: active
                      ? "#FFFFFF"
                      : `rgba(${themeCfg.funnelPixelRgb}, 0.72)`,
                  }}
                >
                  <CategoryIcon category={cat} />
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Centered Anatomical Body */}
          <div className="mt-6 flex justify-center">
            <div className="w-[240px]">
              <HumanBodySvg
                selectedId={selectedId}
                hoveredId={hoveredId}
                matchingIds={matchingOrganIds}
                onSelect={setSelectedId}
                onHover={setHoveredId}
                className="h-auto w-full"
              />
            </div>
          </div>

          {/* Active Organ Detail Card */}
          <div
            data-on="1"
            className="hw-tf-card mt-5 rounded-[9px] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span
                  className="inline-block h-1.5 w-1.5"
                  style={{ background: selectedOrgan.accentColor }}
                />
                <span
                  className="text-[10px] uppercase tracking-[0.08em]"
                  style={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    color: "rgba(230, 244, 234, 0.75)",
                  }}
                >
                  {selectedOrgan.step} · {selectedOrgan.organ}
                </span>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleExploreClick(selectedOrgan.packageSearchQuery)
                }
                className="inline-flex items-center gap-1 text-[11px] font-medium"
                style={{ color: themeCfg.funnelAccent }}
              >
                Explore
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </button>
            </div>

            <h3 className="mt-2 text-lg font-light tracking-[-0.03em] text-[#ECEFEA]">
              {selectedOrgan.testTitle}
            </h3>
            <p
              className="mt-1.5 text-xs leading-relaxed"
              style={{ color: "rgba(230, 233, 228, 0.62)" }}
            >
              {selectedOrgan.description}
            </p>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {selectedOrgan.biomarkers.map((marker) => (
                <span
                  key={marker}
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 text-[10px]"
                  style={{ color: themeCfg.funnelAccent }}
                >
                  <Check
                    className="h-2.5 w-2.5"
                    style={{ color: themeCfg.funnelSecondaryAccent }}
                    aria-hidden="true"
                  />
                  {marker}
                </span>
              ))}
            </div>
          </div>

          {/* Compact 2-Column Organ Grid */}
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {BODY_ORGAN_TESTS.map((item) => {
              const isSelected = selectedId === item.id;
              const isMatched = matchingOrganIds.has(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  data-on={isMatched ? "1" : "0"}
                  onClick={() => setSelectedId(item.id)}
                  className="hw-tf-card rounded-[9px] p-3 text-left"
                  style={{
                    opacity: isMatched ? 1 : 0.42,
                    borderColor: isSelected ? themeCfg.funnelAccent : undefined,
                  }}
                >
                  <div className="hw-tf-txt">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="inline-block h-1.5 w-1.5"
                        style={{ background: item.accentColor }}
                      />
                      <span
                        className="text-[9px] uppercase tracking-[0.08em]"
                        style={{
                          fontFamily: "var(--font-geist-mono), monospace",
                          color: "rgba(230, 244, 234, 0.72)",
                        }}
                      >
                        {item.organ}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-light text-[#ECEFEA]">
                      {item.testTitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => handleExploreClick(selectedOrgan.packageSearchQuery)}
            className="mt-5 flex w-full items-center justify-between rounded-[9px] border border-[#E6F4EA]/35 bg-white/[0.04] px-4 py-3 text-left text-xs font-medium text-[#ECEFEA]"
          >
            <span>Early detection leads to better health</span>
            <ArrowRight className="h-4 w-4 text-[#E6F4EA]" aria-hidden="true" />
          </button>

          <p
            className="mt-7 text-center text-[9px] uppercase tracking-[0.18em]"
            style={{
              fontFamily: "var(--font-geist-mono), monospace",
              color: "rgba(230, 233, 228, 0.45)",
            }}
          >
            Regular Tests • Better Insights • A Healthier You
          </p>
        </div>
      </section>
    );
  }

  return (
      <section
        id="body-tests-explorer"
        aria-labelledby="body-tests-heading"
        data-nav-theme="dark"
        data-theme-variant={variant}
        className="relative z-[17]"
        style={{ background: themeCfg.funnelBg }}
      >
        <div
          ref={outerRef}
          className="relative"
          style={{
            height: "230vh",
            background: themeCfg.funnelBg,
          }}
        >
          <div
            ref={stickyRef}
            className="sticky top-0 h-screen w-full overflow-hidden"
            style={{ background: themeCfg.funnelBg }}
          >
          {/* Ambient dot grid matching HowItWorks.tsx */}
          <div
            className="pointer-events-none absolute inset-0 select-none"
            aria-hidden="true"
          >
            <canvas ref={bgCanvasRef} className="block h-full w-full" />
          </div>

          {/* Scroll-driven pixel-grid leader lines canvas */}
          <canvas
            ref={fxCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Scaled virtual 1000x1210 stage */}
          <div
            ref={stageRef}
            className="absolute left-0 top-0"
            style={{
              width: BODY_STAGE_DIMS.DW,
              height: 1210,
              transformOrigin: "0 0",
            }}
          >
            {/* Top-left editorial heading */}
            <header
              className="absolute"
              style={{ left: 34, top: 20, width: 520 }}
            >
              <div className="flex items-center" style={{ gap: 7 }}>
                <span
                  style={{
                    width: 5,
                    height: 5,
                    background: "#E6F4EA",
                    display: "inline-block",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-geist-mono), monospace",
                    fontSize: 10,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "rgba(230, 244, 234, 0.72)",
                  }}
                >
                  Your Health Matters
                </span>
              </div>

              <h2
                id="body-tests-heading"
                className="m-0"
                style={{
                  marginTop: 10,
                  fontSize: 38,
                  lineHeight: 1.08,
                  fontWeight: 400,
                  letterSpacing: "-0.035em",
                  color: "#ECEFEA",
                }}
              >
                Know Your Body,{" "}
                <span data-on="1" className="hw-tf-hl">
                  Take Charge
                </span>
              </h2>

              <p
                style={{
                  marginTop: 10,
                  fontSize: 12.5,
                  lineHeight: 1.45,
                  color: "rgba(230, 233, 228, 0.6)",
                  letterSpacing: "-0.01em",
                  maxWidth: 410,
                }}
              >
                From routine checks to advanced screenings, explore the tests
                that help you stay healthy, inside and out.
              </p>
            </header>

            {/* Top-right expanded Active Organ Inspector Card (matches Thyroid card in reference) */}
            <aside
              aria-live="polite"
              data-on="1"
              className="hw-tf-card absolute"
              style={{
                left: 654,
                top: 18,
                width: 312,
                borderRadius: 10,
                padding: "11px 14px",
              }}
            >
              <div className="hw-tf-txt">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center" style={{ gap: 7 }}>
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        background: selectedOrgan.accentColor,
                        display: "inline-block",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-geist-mono), monospace",
                        fontSize: 10,
                        letterSpacing: "0.08em",
                        color: "rgba(230, 244, 234, 0.78)",
                      }}
                    >
                      {selectedOrgan.step} · {selectedOrgan.organ.toUpperCase()}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      handleExploreClick(selectedOrgan.packageSearchQuery)
                    }
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-medium transition hover:bg-white/[0.12]"
                    style={{ color: themeCfg.funnelAccent }}
                  >
                    Packages
                    <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-2">
                  <h3
                    style={{
                      fontSize: 16,
                      lineHeight: 1.15,
                      fontWeight: 400,
                      letterSpacing: "-0.03em",
                      color: "#ECEFEA",
                    }}
                  >
                    {selectedOrgan.testTitle}
                  </h3>
                </div>

                <p
                  className="line-clamp-2"
                  style={{
                    marginTop: 4,
                    fontSize: 10,
                    lineHeight: 1.38,
                    color: "rgba(230, 233, 228, 0.64)",
                  }}
                >
                  {selectedOrgan.description}
                </p>

                <div className="mt-2 flex flex-wrap gap-1">
                  {selectedOrgan.biomarkers.map((marker) => (
                    <span
                      key={marker}
                      className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.05] px-2 py-0.5 text-[9px]"
                      style={{ color: themeCfg.funnelAccent }}
                    >
                      <Check
                        className="h-2.5 w-2.5"
                        style={{ color: themeCfg.funnelSecondaryAccent }}
                        aria-hidden="true"
                      />
                      {marker}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

            {/* Center Human Body Anatomy */}
            <div
              className="absolute"
              style={{
                left: BODY_STAGE_DIMS.bodyLeft,
                top: BODY_STAGE_DIMS.bodyTop,
                width: BODY_STAGE_DIMS.bodyWidth,
                height: BODY_STAGE_DIMS.bodyHeight,
              }}
            >
              <HumanBodySvg
                selectedId={selectedId}
                hoveredId={hoveredId}
                matchingIds={matchingOrganIds}
                onSelect={setSelectedId}
                onHover={setHoveredId}
                className="h-full w-full"
              />
            </div>

            {/* Left & Right Organ Test Cards */}
            <ul className="m-0 list-none p-0">
              {[...leftOrgans, ...rightOrgans].map((item) => {
                const isSelected = activeOrganId === item.id;
                const isMatched = matchingOrganIds.has(item.id);
                const left =
                  item.side === "left"
                    ? BODY_STAGE_DIMS.leftCardX
                    : BODY_STAGE_DIMS.rightCardX;

                return (
                  <li
                    key={item.id}
                    className="absolute"
                    style={{
                      left,
                      top: item.cardTop,
                      width: BODY_STAGE_DIMS.cardWidth,
                      height: BODY_STAGE_DIMS.cardHeight,
                    }}
                  >
                    <button
                      ref={(el) => {
                        cardRefs.current[item.id] = el;
                      }}
                      type="button"
                      data-on="0"
                      aria-pressed={selectedId === item.id}
                      onClick={() => setSelectedId(item.id)}
                      onMouseEnter={() => setHoveredId(item.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      className="hw-tf-card h-full w-full cursor-pointer text-left outline-none"
                      style={{
                        borderRadius: 9,
                        padding: "10px 12px",
                        opacity: isMatched ? 1 : 0.32,
                        borderColor: isSelected
                          ? themeCfg.isDoctors
                            ? "#FFFFFF"
                            : "#E6F4EA"
                          : undefined,
                        boxShadow: isSelected
                          ? themeCfg.isDoctors
                            ? "0 0 26px rgba(220, 38, 38, 0.72), inset 0 0 0 1px rgba(255, 255, 255, 0.92)"
                            : "0 0 26px rgba(230, 244, 234, 0.92), inset 0 0 0 1px #E6F4EA"
                          : undefined,
                      }}
                    >
                      <div className="hw-tf-txt flex h-full flex-col justify-between">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center" style={{ gap: 6 }}>
                            <span
                              style={{
                                width: 5,
                                height: 5,
                                background: item.accentColor,
                                display: "inline-block",
                              }}
                            />
                            <span
                              style={{
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: 9.5,
                                letterSpacing: "0.08em",
                                color: "rgba(230, 244, 234, 0.72)",
                                textTransform: "uppercase",
                              }}
                            >
                              {item.step} · {item.organ}
                            </span>
                          </div>
                          {isSelected && (
                            <span
                              style={{
                                fontFamily: "var(--font-geist-mono), monospace",
                                fontSize: 8.5,
                                letterSpacing: "0.08em",
                                color: themeCfg.funnelSecondaryAccent,
                              }}
                            >
                              ACTIVE
                            </span>
                          )}
                        </div>

                        <div>
                          <h3
                            style={{
                              fontSize: 14,
                              lineHeight: 1.15,
                              fontWeight: 300,
                              letterSpacing: "-0.025em",
                              color: "#ECEFEA",
                            }}
                          >
                            {item.testTitle}
                          </h3>
                          <p
                            className="truncate"
                            style={{
                              marginTop: 3,
                              fontSize: 9.5,
                              lineHeight: 1.25,
                              color: "rgba(230, 233, 228, 0.56)",
                            }}
                          >
                            {item.biomarkers.slice(0, 3).join(" · ")}
                          </p>
                        </div>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            {/* Bottom-Left Category Filter Menu (matching attached image) */}
            <nav
              aria-label="Filter body tests by health category"
              className="absolute flex flex-col"
              style={{ left: 34, top: 726, width: 228, gap: 5 }}
            >
              {BODY_TEST_CATEGORIES.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleSelectCategory(cat)}
                    className="flex items-center justify-between rounded-[8px] border px-3 py-1.5 text-left transition"
                    style={{
                      background: active
                        ? `rgba(${themeCfg.funnelPixelRgb}, 0.14)`
                        : themeCfg.isDoctors
                        ? "rgba(34, 15, 19, 0.72)"
                        : "rgba(37, 42, 45, 0.72)",
                      borderColor: active
                        ? themeCfg.isDoctors
                          ? "#FFFFFF"
                          : "#E6F4EA"
                        : "rgba(255, 255, 255, 0.08)",
                      color: active
                        ? "#FFFFFF"
                        : `rgba(${themeCfg.funnelPixelRgb}, 0.68)`,
                      boxShadow: active
                        ? themeCfg.isDoctors
                          ? "0 0 14px rgba(220, 38, 38, 0.36)"
                          : "0 0 14px rgba(230, 244, 234, 0.25)"
                        : "none",
                    }}
                  >
                    <span className="inline-flex items-center gap-2 text-[11px] font-medium">
                      <CategoryIcon category={cat} />
                      {cat}
                    </span>
                    {active && (
                      <span
                        style={{
                          width: 4,
                          height: 4,
                          background: themeCfg.funnelSecondaryAccent,
                          display: "inline-block",
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Bottom-Right CTA Pill */}
            <button
              type="button"
              onClick={() =>
                handleExploreClick(selectedOrgan.packageSearchQuery)
              }
              data-on="1"
              className="hw-tf-card group absolute flex items-center justify-between text-left transition hover:-translate-y-0.5"
              style={{
                left: 696,
                top: 786,
                width: 270,
                borderRadius: 10,
                padding: "14px 16px",
              }}
            >
              <div className="hw-tf-txt flex w-full items-center justify-between gap-3">
                <div>
                  <span
                    style={{
                      fontFamily: "var(--font-geist-mono), monospace",
                      fontSize: 9,
                      letterSpacing: "0.09em",
                      textTransform: "uppercase",
                      color: themeCfg.funnelSecondaryAccent,
                    }}
                  >
                    Preventive Screening
                  </span>
                  <p
                    style={{
                      marginTop: 3,
                      fontSize: 12.5,
                      lineHeight: 1.3,
                      fontWeight: 400,
                      color: "#ECEFEA",
                    }}
                  >
                    Early detection leads to better health
                  </p>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                  style={{ color: themeCfg.funnelAccent }}
                  aria-hidden="true"
                />
              </div>
            </button>

            {/* Bottom Tagline Strip */}
            <div
              className="absolute left-0 right-0 flex items-center justify-center gap-4"
              style={{ top: 928 }}
            >
              <span
                style={{
                  width: 48,
                  height: 1,
                  background: "rgba(230, 244, 234, 0.18)",
                }}
              />
              <p
                className="m-0 text-center uppercase"
                style={{
                  fontFamily: "var(--font-geist-mono), monospace",
                  fontSize: 9.5,
                  letterSpacing: "0.2em",
                  color: "rgba(230, 233, 228, 0.5)",
                }}
              >
                Regular Tests • Better Insights • A Healthier You
              </p>
              <span
                style={{
                  width: 48,
                  height: 1,
                  background: "rgba(230, 244, 234, 0.18)",
                }}
              />
            </div>
          </div>

          {/* Left-edge vertical scroll progress track matching HowItWorks.tsx */}
          <div
            aria-hidden="true"
            className="absolute hidden md:block"
            style={{
              left: 27,
              bottom: 112,
              width: 1,
              height: 126,
              background: "rgba(255, 255, 255, 0.14)",
            }}
          >
            <div
              ref={progressThumbRef}
              style={{
                position: "absolute",
                left: -0.5,
                top: 0,
                width: 2,
                height: 24,
                background: themeCfg.funnelAccent,
                transform: "translateY(0px)",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
