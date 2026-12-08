"use client";

import { useEffect, useRef } from "react";
import type { PackagesThemeVariant } from "@/data/packagesTheme";

const PIXELS = [
  { x: 0, y: 0, o: 1, d: "0s" },
  { x: 4, y: 0, o: 0.45, d: "0.16s" },
  { x: 8, y: 0, o: 0.2, d: "0.32s" },
  { x: 0, y: 4, o: 0.45, d: "0.16s" },
  { x: 4, y: 4, o: 1, d: "0.32s" },
  { x: 8, y: 4, o: 0.45, d: "0.48s" },
  { x: 0, y: 8, o: 0.2, d: "0.32s" },
  { x: 4, y: 8, o: 0.45, d: "0.48s" },
  { x: 8, y: 8, o: 1, d: "0.64s" },
];

export function PixelEyebrow({
  label,
  dark = false,
}: {
  label: string;
  dark?: boolean;
}) {
  const fill = dark ? "#FFFFFF" : "#192324";
  return (
    <div className="inline-flex items-center gap-2.5">
      <span className="inline-flex shrink-0" aria-hidden="true">
        <svg
          width="10"
          height="10"
          viewBox="0 0 10 10"
          shapeRendering="crispEdges"
          className="block"
        >
          {PIXELS.map((p, idx) => (
            <rect
              key={idx}
              className="cf-eyebrow-px"
              x={p.x}
              y={p.y}
              width="2"
              height="2"
              fill={fill}
              style={{ opacity: p.o, animationDelay: p.d }}
            />
          ))}
        </svg>
      </span>
      <span
        data-dark={dark ? "true" : undefined}
        className="cf-eyebrow-shine text-xs uppercase tracking-[0.06em] sm:text-[13px]"
        style={{
          fontFamily: "var(--font-fragment-mono), ui-monospace, monospace",
          color: dark ? "rgba(255,255,255,0.72)" : "rgba(25,35,36,0.7)",
        }}
      >
        {label}
      </span>
    </div>
  );
}

/**
 * Scroll-driven gradient sweep text reveal matching Coframe's [data-text-burst].
 */
export function TextBurstSpan({
  text,
  variant = "coframe",
}: {
  text: string;
  variant?: PackagesThemeVariant;
}) {
  const spanRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      el.style.backgroundPosition = "0% 0px, 0px 0px";
      return;
    }

    let rafId = 0;
    const update = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const winH = window.innerHeight || 800;
      // Progress 0 when entering bottom (0.88 * H), 1 by mid-top (0.38 * H)
      const raw = (winH * 0.88 - rect.top) / (winH * 0.5);
      const progress = Math.max(0, Math.min(1, raw));
      const pos = 100 - progress * 100;
      el.style.backgroundPosition = `${pos}% 0px, 0px 0px`;
    };

    const schedule = () => {
      if (!rafId) rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span
        ref={spanRef}
        aria-hidden="true"
        style={{
          backgroundImage:
            variant === "doctors"
              ? "linear-gradient(90deg, rgb(185,28,28) 0%, rgb(239,68,68) 48%, rgba(239,68,68,0) 70%, rgba(239,68,68,0) 100%), linear-gradient(rgba(17,24,39,0.22), rgba(17,24,39,0.22))"
              : "linear-gradient(90deg, rgb(116,129,64) 0%, rgb(69,130,126) 45%, rgba(69,130,126,0) 68%, rgba(69,130,126,0) 100%), linear-gradient(rgba(25,35,36,0.22), rgba(25,35,36,0.22))",
          backgroundSize: "250% 100%, 100% 100%",
          backgroundPosition: "100% 0px, 0px 0px",
          backgroundRepeat: "no-repeat",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          WebkitTextFillColor: "transparent",
          padding: "0.08em 0.1em 0.16em",
          margin: "-0.08em -0.1em -0.16em",
        }}
      >
        {text}
      </span>
    </span>
  );
}

