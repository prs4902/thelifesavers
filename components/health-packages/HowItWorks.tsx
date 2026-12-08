"use client";

import { useEffect, useRef, useState } from "react";
import { HOW_IT_WORKS_STEPS } from "@/data/healthPackages";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";

interface PathSegment {
  pts: [number, number][];
  p0: number;
  p1: number;
}

interface ResampledPath extends PathSegment {
  xs: number[];
  ys: number[];
  len: number;
}

interface FunnelLayoutConfig {
  DW: number;
  H: number;
  maxK: number;
  fitH?: number;
  title: { y: number; size: number; lines: boolean };
  gap: number;
  r: number;
  cards: { x: number; y: number; w: number; h: number }[];
  revenue: { y: number; size: number };
  cam: [number, number][];
  cardOn: number[];
  rev: [number, number];
  paths: (startX: number, startY: number) => PathSegment[];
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

function cameraOffsetAt(keyframes: [number, number][], progress: number) {
  for (let i = 1; i < keyframes.length; i++) {
    if (progress <= keyframes[i][0]) {
      const [p0, v0] = keyframes[i - 1];
      const [p1, v1] = keyframes[i];
      return v0 + (v1 - v0) * smoothstep(p0, p1, progress);
    }
  }
  return keyframes[keyframes.length - 1][1];
}

const DESKTOP_CONFIG: FunnelLayoutConfig = (() => {
  const cardXs = [110, 310.5, 511, 711.5];
  const cardW = 179;
  const cardY = 390;
  const cardH = 142;
  const midY = cardY + cardH / 2;
  const cardCenters = cardXs.map((x) => x + cardW / 2);
  const targetXs = [471.5, 490.5, 509.5, 528.5];
  const bendYs = [735, 695, 695, 735];
  const convergeY = 805;
  const pStart = 0.02;
  const pCard0 = 0.44;
  const pCardStep = 0.035;
  const pDropStart = 0.58;
  const pDropEnd = 0.92;

  return {
    DW: 1000,
    H: 910,
    maxK: 1.45,
    fitH: 720,
    title: { y: 108, size: 42, lines: false },
    gap: 10,
    r: 31,
    cards: cardXs.map((x) => ({ x, y: cardY, w: cardW, h: cardH })),
    revenue: { y: 830, size: 42 },
    cam: [
      [0, 0],
      [0.08, 0],
      [0.44, 175],
      [0.58, 175],
      [0.95, 290],
      [1, 290],
    ],
    cardOn: cardXs.map((_, idx) => pCard0 + idx * pCardStep),
    rev: [0.86, 0.96],
    paths: (startX, startY) => {
      const segs: PathSegment[] = [
        {
          pts: [
            [startX, startY],
            [907, startY],
            [907, 235],
            [75, 235],
            [75, midY],
            [cardXs[0], midY],
          ],
          p0: pStart,
          p1: pCard0,
        },
      ];
      for (let i = 0; i < cardXs.length - 1; i++) {
        segs.push({
          pts: [
            [cardXs[i] + cardW, midY],
            [cardXs[i + 1], midY],
          ],
          p0: pCard0 + i * pCardStep,
          p1: pCard0 + (i + 1) * pCardStep,
        });
      }
      for (let i = 0; i < cardXs.length; i++) {
        segs.push({
          pts: [
            [cardCenters[i], cardY + cardH],
            [cardCenters[i], bendYs[i]],
            [targetXs[i], bendYs[i]],
            [targetXs[i], convergeY],
          ],
          p0: pDropStart,
          p1: pDropEnd,
        });
      }
      return segs;
    },
  };
})();

const MOBILE_CONFIG: FunnelLayoutConfig = (() => {
  const cardYs = [240, 382, 524, 666];
  const pStart = 0.02;
  const pCard0 = 0.4;
  const pCardStep = 0.08;
  const pDropStart = pCard0 + 3 * pCardStep;
  const pDropEnd = 0.92;

  return {
    DW: 390,
    H: 945,
    maxK: 1.6,
    title: { y: 104, size: 32, lines: true },
    gap: 8,
    r: 22,
    cards: cardYs.map((y) => ({ x: 36, y, w: 318, h: 98 })),
    revenue: { y: 885, size: 34 },
    cam: [
      [0, 0],
      [0.14, 0],
      [0.48, 250],
      [0.64, 250],
      [0.95, 9999],
      [1, 9999],
    ],
    cardOn: cardYs.map((_, idx) => pCard0 + idx * pCardStep),
    rev: [0.86, 0.96],
    paths: (startX, startY) => {
      const segs: PathSegment[] = [
        {
          pts: [
            [startX, startY],
            [372, startY],
            [372, startY + 70],
            [12, startY + 70],
            [12, cardYs[0] + 49],
            [36, cardYs[0] + 49],
          ],
          p0: pStart,
          p1: pCard0,
        },
      ];
      for (let i = 0; i < cardYs.length - 1; i++) {
        segs.push({
          pts: [
            [195, cardYs[i] + 98],
            [195, cardYs[i + 1]],
          ],
          p0: pCard0 + i * pCardStep,
          p1: pCard0 + (i + 1) * pCardStep,
        });
      }
      segs.push({
        pts: [
          [195, cardYs[cardYs.length - 1] + 98],
          [195, 852],
        ],
        p0: pDropStart,
        p1: pDropEnd,
      });
      return segs;
    },
  };
})();

export function HowItWorks({
  variant = "coframe",
}: {
  variant?: PackagesThemeVariant;
} = {}) {
  const themeCfg = getPackagesTheme(variant);
  const outerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const ellipsisRef = useRef<HTMLSpanElement>(null);
  const topHighlightRef = useRef<HTMLSpanElement>(null);
  const bottomOutcomeRef = useRef<HTMLDivElement>(null);
  const progressThumbRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkWidth = () => setIsMobile(window.innerWidth < 820);
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  const cfg = isMobile ? MOBILE_CONFIG : DESKTOP_CONFIG;

  useEffect(() => {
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

    const cell = 5.51;
    const sampleStep = 1;
    const fadeWindow = 0.012;

    let width = 0;
    let height = 0;
    let scale = 1;
    let offsetX = 0;
    let gridCols = 0;
    let gridRows = 0;
    let intensityGrid = new Float32Array(0);
    let timeGrid = new Float32Array(0);
    let paths: ResampledPath[] = [];
    let scaledStageH = 0;
    let alive = true;
    let rafId = 0;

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

    const rebuildLayout = () => {
      width = sticky.clientWidth;
      height = sticky.clientHeight;
      if (!width || !height) return false;

      scale = Math.min(
        cfg.maxK,
        width / cfg.DW,
        cfg.fitH ? height / cfg.fitH : Infinity
      );
      offsetX = (width - cfg.DW * scale) / 2;
      stage.style.transform = `translate3d(${offsetX}px, 0px, 0) scale(${scale})`;

      fxCanvas.width = Math.round(width * dpr);
      fxCanvas.height = Math.round(height * dpr);
      drawAmbientBgGrid();

      const stageRect = stage.getBoundingClientRect();
      const ellRect = ellipsisRef.current
        ? ellipsisRef.current.getBoundingClientRect()
        : null;
      const startX = ellRect
        ? (ellRect.right - stageRect.left) / scale + cfg.gap
        : cfg.DW * 0.76;
      const startY = ellRect
        ? (ellRect.top + ellRect.height * 0.64 - stageRect.top) / scale
        : cfg.title.y + 6;

      paths = cfg.paths(startX, startY).map((seg) => ({
        ...seg,
        ...resamplePath(roundPathCorners(seg.pts, cfg.r), sampleStep),
      }));

      scaledStageH = cfg.H * scale;
      gridCols = Math.ceil(width / cell) + 1;
      gridRows = Math.ceil(scaledStageH / cell) + 2;
      intensityGrid = new Float32Array(gridCols * gridRows);
      timeGrid = new Float32Array(gridCols * gridRows).fill(9);

      const innerR = 0.75 * cell;
      const outerR = 1.9 * cell;
      for (const seg of paths) {
        const count = seg.xs.length;
        for (let i = 0; i < count; i++) {
          const px = offsetX + seg.xs[i] * scale;
          const py = seg.ys[i] * scale;
          const c0 = Math.floor(px / cell);
          const r0 = Math.floor(py / cell);
          const arrival =
            seg.p0 + ((seg.p1 - seg.p0) * i) / Math.max(1, count - 1);

          for (let dr = -3; dr <= 3; dr++) {
            const rr = r0 + dr;
            if (rr < 0 || rr >= gridRows) continue;
            for (let dc = -3; dc <= 3; dc++) {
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
              }
            }
          }
        }
      }

      return true;
    };

    const drawFrame = (progress: number, timeSec: number) => {
      const maxPan = scaledStageH - height;
      const camY =
        maxPan < 0
          ? maxPan / 2
          : clamp(cameraOffsetAt(cfg.cam, progress) * scale, 0, maxPan);

      stage.style.transform = `translate3d(${offsetX}px, ${-camY}px, 0) scale(${scale})`;

      cfg.cardOn.forEach((threshold, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;
        const on = progress >= threshold ? "1" : "0";
        if (cardEl.getAttribute("data-on") !== on) {
          cardEl.setAttribute("data-on", on);
        }
      });

      const topOn = progress >= 0.02 ? "1" : "0";
      if (
        topHighlightRef.current &&
        topHighlightRef.current.getAttribute("data-on") !== topOn
      ) {
        topHighlightRef.current.setAttribute("data-on", topOn);
      }

      const revOn =
        progress >= (cfg.rev[0] + cfg.rev[1]) / 2 ? "1" : "0";
      if (
        bottomOutcomeRef.current &&
        bottomOutcomeRef.current.getAttribute("data-on") !== revOn
      ) {
        bottomOutcomeRef.current.setAttribute("data-on", revOn);
      }

      if (progressThumbRef.current) {
        progressThumbRef.current.style.transform = `translateY(${progress * 102
          }px)`;
      }

      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fxCtx.clearRect(0, 0, width, height);

      const minRow = Math.max(0, Math.floor(camY / cell));
      const maxRow = Math.min(gridRows - 1, Math.ceil((camY + height) / cell));

      // Draw revealed pixel-grid paths
      fxCtx.fillStyle = themeCfg.funnelPixelDefault;
      for (let r = minRow; r <= maxRow; r++) {
        const rowOffset = r * gridCols;
        const py = (r + 0.5) * cell - camY;
        for (let c = 0; c < gridCols; c++) {
          const idx = rowOffset + c;
          const strength = intensityGrid[idx];
          if (!strength) continue;
          const deltaT = progress - timeGrid[idx];
          if (deltaT < 0) continue;

          const reveal = deltaT >= fadeWindow ? 1 : deltaT / fadeWindow;
          const pulse = prefersReduced
            ? 1
            : 0.86 + 0.14 * Math.sin(timeGrid[idx] * 260 - timeSec * 5);
          const sz = Math.max(
            0.6,
            cell * 0.8 * Math.sqrt(strength) * (0.45 + 0.55 * reveal) * pulse
          );
          fxCtx.globalAlpha = (0.35 + 0.65 * strength) * (0.4 + 0.6 * reveal);
          fxCtx.fillRect((c + 0.5) * cell - sz / 2, py - sz / 2, sz, sz);
        }
      }

      // Draw leading bright beam heads along active paths
      fxCtx.globalAlpha = 1;
      fxCtx.fillStyle = "#FFFFFF";
      for (const seg of paths) {
        if (progress <= seg.p0 || progress >= seg.p1) continue;
        const ptIdx = Math.min(
          seg.xs.length - 1,
          Math.floor(
            ((progress - seg.p0) / (seg.p1 - seg.p0)) * (seg.xs.length - 1)
          )
        );
        const px = offsetX + seg.xs[ptIdx] * scale;
        const py = seg.ys[ptIdx] * scale;
        const snappedX = (Math.floor(px / cell) + 0.5) * cell;
        const snappedY = (Math.floor(py / cell) + 0.5) * cell - camY;
        const headSz = cell * 1.3;
        fxCtx.fillRect(
          snappedX - headSz / 2,
          snappedY - headSz / 2,
          headSz,
          headSz
        );
      }
      fxCtx.globalAlpha = 1;
    };

    const tick = (nowMs: number) => {
      rafId = 0;
      if (!alive || !width) return;
      const rect = outer.getBoundingClientRect();
      const winH = window.innerHeight;
      if (rect.bottom <= 0 || rect.top >= winH) return;

      const progress = clamp(-rect.top / Math.max(1, rect.height - winH));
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

    if (rebuildLayout()) scheduleTick();

    window.addEventListener("scroll", scheduleTick, { passive: true });
    window.addEventListener("resize", handleResize);

    const resizeObserver = window.ResizeObserver
      ? new ResizeObserver(handleResize)
      : null;
    resizeObserver?.observe(sticky);

    document.fonts?.ready.then(() => {
      if (alive) handleResize();
    });

    return () => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleTick);
      window.removeEventListener("resize", handleResize);
      resizeObserver?.disconnect();
    };
  }, [cfg, themeCfg.funnelPixelDefault, themeCfg.funnelPixelRgb]);

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      data-theme-variant={variant}
      className="relative"
      style={{ background: themeCfg.funnelBg }}
    >
      <div
        ref={outerRef}
        className="relative"
        style={{
          height: isMobile ? "240vh" : "220vh",
          background: themeCfg.funnelBg,
        }}
      >
        <div
          ref={stickyRef}
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ background: themeCfg.funnelBg }}
        >
          {/* Ambient dot grid */}
          <div
            className="pointer-events-none absolute inset-0 select-none"
            aria-hidden="true"
          >
            <canvas ref={bgCanvasRef} className="block h-full w-full" />
          </div>

          {/* Scroll-driven pixel path & bottom glow canvas */}
          <canvas
            ref={fxCanvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          />

          {/* Scaled virtual 1000x1130 (desktop) / 390x1070 (mobile) stage */}
          <div
            ref={stageRef}
            className="absolute left-0 top-0"
            style={{
              width: cfg.DW,
              height: cfg.H,
              transformOrigin: "0 0",
            }}
          >
            <h2
              id="how-it-works-heading"
              className="absolute left-0 right-0 m-0 text-center"
              style={{
                top: cfg.title.y,
                transform: "translateY(-50%)",
                fontSize: `${cfg.title.size}px`,
                lineHeight: 1.1,
                whiteSpace: "nowrap",
                fontWeight: 400,
                letterSpacing: "-0.035em",
                color: "#ECEFEA",
              }}
            >
              {cfg.title.lines ? (
                <>
                  How booking turns
                  <br />
                  your{" "}
                </>
              ) : (
                "How booking turns your "
              )}
              <span ref={topHighlightRef} data-on="0" className="hw-tf-hl">
                search
              </span>
              <span ref={ellipsisRef}>...</span>
              <span className="sr-only"> into verified digital reports.</span>
            </h2>

            {/* 4 Step Cards */}
            <ol className="m-0 list-none p-0">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const pos = cfg.cards[idx];
                return (
                  <li
                    key={item.step}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    data-on="0"
                    className="hw-tf-card absolute"
                    style={{
                      left: pos.x,
                      top: pos.y,
                      width: pos.w,
                      height: pos.h,
                      borderRadius: 9,
                      padding: isMobile ? "12px 14px" : "13px 13px",
                    }}
                  >
                    <div className="hw-tf-txt">
                      <div
                        className="flex items-center justify-between"
                        style={{ gap: 7 }}
                      >
                        <div className="flex items-center" style={{ gap: 7 }}>
                          <span
                            style={{
                              width: 5,
                              height: 5,
                              background: themeCfg.funnelAccent,
                              display: "inline-block",
                            }}
                          />
                          <span
                            style={{
                              fontFamily: "var(--font-geist-mono), monospace",
                              fontSize: 10,
                              letterSpacing: "0.08em",
                              color: `rgba(${themeCfg.funnelPixelRgb}, 0.72)`,
                            }}
                          >
                            {item.step}
                          </span>
                        </div>
                      </div>
                      <h3
                        style={{
                          fontSize: isMobile ? 18 : 16,
                          lineHeight: 1.15,
                          marginTop: isMobile ? 8 : 9,
                          fontWeight: 300,
                          letterSpacing: "-0.035em",
                          color: "#ECEFEA",
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          fontSize: 10,
                          lineHeight: 1.35,
                          marginTop: isMobile ? 6 : 8,
                          color: "rgba(230, 233, 228, 0.58)",
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Converged bottom outcome phrase */}
            <div
              ref={bottomOutcomeRef}
              aria-hidden="true"
              data-on="0"
              className="hw-tf-rev absolute left-0 right-0 text-center"
              style={{
                top: cfg.revenue.y,
                transform: "translateY(-50%)",
                fontSize: `${cfg.revenue.size}px`,
                lineHeight: 1.1,
                fontWeight: 300,
                letterSpacing: "-0.035em",
                color: "#ECEFEA",
              }}
            >
              into <span className="hw-tf-hl">reports</span>.
            </div>
          </div>

          {/* Left-edge vertical scroll progress track */}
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
