"use client";

import { ArrowRight, CheckCircle2, MapPin, Search } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";

interface PackagesHeroProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  pincode: string;
  onPincodeSubmit: (pin: string) => void;
  pincodeStatus: { valid: boolean; message: string } | null;
  variant?: PackagesThemeVariant;
}

const PANEL_MARQUEE = [
  "Complete Blood Count (CBC)",
  "Lipid Profile",
  "Thyroid Profile (T3, T4, TSH)",
  "HbA1c Diabetes Screen",
  "Liver Function Test (LFT)",
  "Kidney Function Test (KFT)",
  "Vitamin D & B12",
  "Iron & Ferritin Studies",
];

export function PackagesHero({
  searchQuery,
  onSearchChange,
  pincode,
  onPincodeSubmit,
  pincodeStatus,
  variant = "coframe",
}: PackagesHeroProps) {
  const t = getPackagesTheme(variant);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pinInput, setPinInput] = useState(pincode);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let rafId = 0;
    let alive = true;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const resize = () => {
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = (tMs: number) => {
      if (!alive) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const step = 22;
      const timeSec = tMs / 1000;
      for (let y = 12; y < h; y += step) {
        for (let x = 12; x < w; x += step) {
          const wave = prefersReduced
            ? 0.5
            : 0.5 + 0.5 * Math.sin(x * 0.015 + y * 0.012 - timeSec * 0.9);
          const alpha = 0.03 + wave * 0.065;
          ctx.fillStyle = `rgba(${t.heroDotRgb}, ${alpha.toFixed(3)})`;
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [t.heroDotRgb]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim()) {
      onPincodeSubmit(pinInput.trim());
    }
    document
      .getElementById("packages-showcase")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div data-nav-theme="dark" className="relative z-20">
      <section
        id="hero"
        aria-labelledby="packages-hero-h1"
        className="relative flex min-h-[calc(100svh-44px)] flex-col items-center justify-between overflow-hidden px-5 pb-10 pt-[104px] text-white md:px-16 md:pb-12 md:pt-[144px]"
        style={{ background: t.heroBg }}
      >
        {/* Atmospheric Multi-Layer Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: t.heroRadial,
          }}
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        />

        <div className="my-auto flex w-full max-w-[920px] flex-col items-center text-center relative z-10">
          <h1
            id="packages-hero-h1"
            className="mx-auto max-w-[900px] text-[clamp(34px,5.4vw,64px)] font-normal leading-[1.08] tracking-[-0.03em] text-white"
          >
            Take charge of your health,{" "}
            <span
              className={`bg-gradient-to-r ${t.heroGradientText} bg-clip-text text-transparent`}
            >
              one test at a time
            </span>
            .
          </h1>

          <p className="mx-auto mt-5 max-w-[600px] text-center text-[16px] leading-[1.45] text-white/70">
            Explore thoughtfully grouped health checkup packages, compare test
            inclusions, check pincode availability, and book diagnostic services
            online.
          </p>

          {/* Coframe Frosted Glass Dual Search & Pincode Bar */}
          <div className="mx-auto mt-8 flex w-full max-w-[540px] flex-col items-center">
            <form
              onSubmit={handleSubmit}
              aria-label="Search packages and check pincode"
              className="relative flex h-auto w-full flex-col gap-2 rounded-[14px] border border-white/80 p-2 shadow-[0_2px_2px_rgba(0,0,0,0.04),0_0_0_1px_rgba(0,0,0,0.075),inset_0_0_0_1px_rgba(250,250,250,0.25)] sm:h-[58px] sm:flex-row sm:items-center sm:gap-1 sm:py-[6px] sm:pl-3.5 sm:pr-[6px]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(255,255,255,0.92), rgba(255,255,255,0.74))",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
              }}
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 px-1.5 py-1 sm:py-0">
                <Search
                  className="h-4 w-4 shrink-0 text-[#1F212F]/60"
                  aria-hidden="true"
                />
                <label htmlFor="cf-hero-search" className="sr-only">
                  Search health packages or tests
                </label>
                <input
                  id="cf-hero-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search CBC, Thyroid, Full Body..."
                  className="min-w-0 flex-1 bg-transparent text-[15px] text-[#1F212F] placeholder-[#1F212F]/65 outline-none"
                />
              </div>

              <span
                aria-hidden="true"
                className="hidden h-6 w-px bg-[#1F212F]/15 sm:block"
              />

              <div className="flex items-center gap-1.5 border-t border-[#1F212F]/10 px-1.5 pt-2 sm:w-[148px] sm:border-t-0 sm:pt-0">
                <MapPin
                  className="h-4 w-4 shrink-0"
                  style={{ color: t.heroPinColor }}
                  aria-hidden="true"
                />
                <label htmlFor="cf-hero-pin" className="sr-only">
                  Enter 6-digit Indian pincode
                </label>
                <input
                  id="cf-hero-pin"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinInput}
                  onChange={(e) =>
                    setPinInput(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Pincode"
                  className="w-full min-w-0 bg-transparent text-[15px] text-[#1F212F] placeholder-[#1F212F]/65 outline-none"
                />
              </div>

              <button
                type="submit"
                aria-label="Explore matching health packages"
                className={`flex h-[44px] w-full shrink-0 items-center justify-center gap-2 rounded-[8px] px-3.5 text-sm font-medium text-white transition sm:w-[44px] sm:px-0 ${t.heroSubmitBg}`}
              >
                <span className="sm:hidden">Explore Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>

            {/* Pincode Status & Secondary CTA */}
            <div className="mt-4 flex flex-col items-center gap-4">
              <div aria-live="polite" className="min-h-[20px] text-[13px]">
                {pincodeStatus ? (
                  <p
                    className={`flex items-center gap-1.5 ${
                      pincodeStatus.valid ? t.heroValidText : "text-rose-300"
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{pincodeStatus.message}</span>
                  </p>
                ) : (
                  <span className="text-white/75">
                    Transparent pricing. Home sample collection where available.
                  </span>
                )}
              </div>

              <a
                href="#packages-walkthrough"
                className="inline-flex h-[44px] items-center justify-center gap-2 rounded-[8px] border border-white/25 bg-white/[0.06] px-5 text-[15px] font-medium text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-[#1F212F]"
              >
                How Booking Works
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Diagnostic Panels Marquee */}
        <div className="relative z-10 mt-12 w-full max-w-[1200px]">
          <p className="text-center text-[14px] font-medium text-white/55 sm:text-[15px]">
            Thoughtfully grouped{" "}
            <span className="text-white">preventive diagnostic panels</span>{" "}
            across <span className="text-white">partner laboratories</span>
          </p>

          <div
            className="mt-5 overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent)",
            }}
          >
            <div className="cf-marquee-track flex w-max items-center">
              {[...PANEL_MARQUEE, ...PANEL_MARQUEE].map((label, idx) => (
                <div
                  key={`${label}-${idx}`}
                  aria-hidden={idx >= PANEL_MARQUEE.length}
                  className="flex h-9 shrink-0 items-center px-6 md:px-10"
                >
                  <span
                    className="whitespace-nowrap text-xs uppercase tracking-[0.12em] text-white/75"
                    style={{
                      fontFamily:
                        "var(--font-fragment-mono), ui-monospace, monospace",
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

