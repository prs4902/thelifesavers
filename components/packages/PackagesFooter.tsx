"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";
import { PixelEyebrow } from "./CoframePrimitives";

export function PackagesFooter({
  onBookLabTest,
  variant = "coframe",
  brandTitle = "Packages Page Design",
  logoSrc,
}: {
  onBookLabTest: () => void;
  variant?: PackagesThemeVariant;
  brandTitle?: string;
  logoSrc?: string;
}) {
  const t = getPackagesTheme(variant);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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

      const step = 18;
      const timeSec = tMs / 1000;
      for (let y = 8; y < h; y += step) {
        const yFade = (y / h) * 0.14;
        for (let x = 8; x < w; x += step) {
          const wave = prefersReduced
            ? 0.5
            : 0.5 + 0.5 * Math.sin(x * 0.02 + y * 0.03 - timeSec);
          ctx.fillStyle = `rgba(${t.footerDotRgb}, ${(yFade * wave).toFixed(3)})`;
          ctx.fillRect(x, y, 1.5, 1.5);
        }
      }

      if (!prefersReduced) rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      alive = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [t.footerDotRgb]);

  return (
    <div
      data-nav-theme="dark"
      className="relative z-[14] pt-6"
      style={{ background: t.lightPageBg }}
    >
      {/* Final Dark CTA Section */}
      <section
        aria-labelledby="cf-cta-title"
        className="mx-auto max-w-[1280px] px-5 pb-14 md:px-12 lg:px-20"
      >
        <div
          className="relative overflow-hidden rounded-[14px] px-7 py-14 text-white md:px-14 md:py-20"
          style={{ background: t.ctaCardBg }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: t.ctaRadial,
            }}
          />

          <div className="relative max-w-[620px]">
            <PixelEyebrow label="Get Started" dark />
            <h2
              id="cf-cta-title"
              className="mt-4 text-[clamp(32px,4vw,48px)] font-normal leading-[1.1] tracking-[-0.04em] text-white"
            >
              Your health matters. Start with the right checkup.
            </h2>
            <p className="mt-4 max-w-[540px] text-[17px] leading-[24px] tracking-[-0.34px] text-white/80">
              Explore available health packages, compare test inclusions, and
              take your next step towards informed preventive healthcare.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onBookLabTest}
                className={`inline-flex h-10 items-center rounded-[6px] px-4 text-[16px] tracking-[-0.3px] transition ${
                  t.isDoctors
                    ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] text-white hover:brightness-110"
                    : "bg-[#FDFCFC] text-[#1F212F] hover:bg-white"
                }`}
              >
                Book a lab test
              </button>
              <a
                href="#packages-showcase"
                className="inline-flex h-10 items-center rounded-[6px] border border-white/40 bg-white/[0.06] px-4 text-[16px] tracking-[-0.3px] text-[#FDFCFC] transition-colors hover:border-white/70"
              >
                Explore packages
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Dark Ambient Canvas Footer */}
      <footer
        className="relative overflow-hidden text-white"
        style={{ background: t.footerBg }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 select-none"
        >
          <canvas ref={canvasRef} className="block h-full w-full" />
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 py-14 md:px-12 lg:px-20">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5">
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt={brandTitle}
                    width={32}
                    height={32}
                    className="h-8 w-8 rounded-[6px] bg-white/95 object-contain p-0.5"
                  />
                ) : (
                  <span
                    className={`grid h-7 w-7 place-items-center rounded-[6px] text-xs font-bold ${
                      t.isDoctors
                        ? "bg-[#DC2626] text-white"
                        : "bg-white text-[#1E2024]"
                    }`}
                  >
                    {t.isDoctors ? "+" : "P"}
                  </span>
                )}
                <span className="text-base font-medium">
                  {brandTitle}
                </span>
              </div>
              <p className="mt-3 max-w-xs text-sm text-white/60">
                Preventive health checkup packages, transparent comparisons, and
                online diagnostic booking.
              </p>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.12em] text-white/50">
                Packages
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li>
                  <a href="#packages-showcase" className="hover:text-white">
                    Browse all bundles
                  </a>
                </li>
                <li>
                  <a href="#compare-packages" className="hover:text-white">
                    Compare packages
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.12em] text-white/50">
                Process
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li>
                  <a href="#packages-walkthrough" className="hover:text-white">
                    Interactive walkthrough
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white">
                    How booking works
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white">
                    Common questions
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.12em] text-white/50">
                Clarity
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-white/80">
                <li>
                  <a href="#cf-trust-heading" className="hover:text-white">
                    Medical disclaimer
                  </a>
                </li>
                <li>
                  <Link href="/" className="hover:text-white">
                    Home
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/50">
            © 2026 {brandTitle}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

