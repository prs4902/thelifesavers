"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { CheckCircle2, MapPin, ShieldCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PackagesThemeVariant } from "@/data/packagesTheme";
import { PixelEyebrow, TextBurstSpan } from "./CoframePrimitives";

const WALKTHROUGH_STEPS = [
  {
    num: "01",
    title: "Discover & filter bundles",
    desc: "Browse preventive health checkups by category, budget, or individual biomarkers like HbA1c, Thyroid, and Vitamin D.",
  },
  {
    num: "02",
    title: "Check pincode availability",
    desc: "Validate your 6-digit pincode to review available partner laboratories and home sample collection options.",
  },
  {
    num: "03",
    title: "Compare test inclusions",
    desc: "Select up to three checkup bundles side by side to inspect organ panels, fasting needs, and indicative prices.",
  },
  {
    num: "04",
    title: "Confirm & track reports",
    desc: "Book your preferred slot online and access digital reports once issued by the processing laboratory.",
  },
];

export function PackagesWalkthrough({
  variant = "coframe",
}: {
  variant?: PackagesThemeVariant;
}) {
  const isDoctors = variant === "doctors";
  const runwayRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const rawProgress = useMotionValue(0.25);
  const smoothProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.35,
  });

  useEffect(() => {
    let rafId = 0;

    const updateFromScroll = () => {
      rafId = 0;
      const el = runwayRef.current;
      const stickyEl = stickyRef.current;
      if (!el || window.innerWidth < 1024) return;

      const rect = el.getBoundingClientRect();
      const stickyTop = 96; // matches lg:top-24
      const stickyH = stickyEl
        ? stickyEl.offsetHeight
        : (window.innerHeight || 800) * 0.65;
      const scrollable = Math.max(1, rect.height - stickyH - stickyTop);
      const progress = Math.max(
        0,
        Math.min(1, (stickyTop - rect.top) / scrollable)
      );

      rawProgress.set(Math.max(0.06, progress));

      const idx = Math.min(
        WALKTHROUGH_STEPS.length - 1,
        Math.floor(progress * WALKTHROUGH_STEPS.length)
      );
      setActiveIdx((prev) => (prev === idx ? prev : idx));
    };

    const scheduleUpdate = () => {
      if (!rafId) rafId = requestAnimationFrame(updateFromScroll);
    };

    updateFromScroll();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [rawProgress]);

  const handleSelectStep = (idx: number) => {
    setActiveIdx(idx);
    const el = runwayRef.current;
    const stickyEl = stickyRef.current;
    if (el && window.innerWidth >= 1024) {
      const rect = el.getBoundingClientRect();
      const stickyTop = 96;
      const stickyH = stickyEl
        ? stickyEl.offsetHeight
        : (window.innerHeight || 800) * 0.65;
      const scrollable = Math.max(1, rect.height - stickyH - stickyTop);
      const runwayDocTop = rect.top + window.scrollY;
      const stepTargetProgress = (idx + 0.35) / WALKTHROUGH_STEPS.length;
      const targetY =
        runwayDocTop - stickyTop + stepTargetProgress * scrollable;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    rawProgress.set((idx + 1) / WALKTHROUGH_STEPS.length);
  };

  return (
    <div data-nav-theme="light" className="relative z-[19]">
      <section
        id="packages-walkthrough"
        aria-labelledby="walkthrough-heading"
        className={`px-5 pb-16 pt-20 md:px-12 md:pb-20 md:pt-[112px] lg:px-20 ${
          isDoctors ? "bg-[#FFFFFF]" : "bg-[#FDFCFC]"
        }`}
      >
        <div className="mx-auto max-w-[1280px]">
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="flex flex-col items-center gap-4">
              <PixelEyebrow label="Walkthrough" />
              <h2
                id="walkthrough-heading"
                className={`max-w-[760px] text-center text-[clamp(32px,4vw,48px)] font-normal leading-[1.05] tracking-[-0.04em] ${
                  isDoctors ? "text-[#111827]" : "text-[#192324]"
                }`}
              >
                You own your health clarity.{" "}
                <TextBurstSpan
                  text="Take control of every checkup."
                  variant={variant}
                />
              </h2>
              <p className="max-w-[600px] text-center text-[17px] leading-[24px] tracking-[-0.34px] text-[#192324]/65">
                Explore curated diagnostic bundles, verify pincode coverage, and
                review exact test inclusions before you book—without hidden
                surprises.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              <a
                href="#packages-showcase"
                className={`inline-flex h-10 items-center rounded-[6px] px-3.5 text-[16px] tracking-[-0.3px] text-white transition ${
                  isDoctors
                    ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] hover:brightness-110"
                    : "bg-[#1F212F] hover:bg-[#303347]"
                }`}
              >
                Browse packages
              </a>
              <a
                href="#compare-packages"
                className={`inline-flex h-10 items-center rounded-[6px] px-3.5 text-[16px] tracking-[-0.3px] transition-colors ${
                  isDoctors
                    ? "border border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2]"
                    : "bg-[#f3f1ef] text-[#28323B] hover:bg-[#e7e4e1]"
                }`}
              >
                Compare bundles
              </a>
            </div>
          </div>

          {/* Sticky Scroll Tab Walkthrough */}
          <div
            ref={runwayRef}
            className="relative mt-12 md:mt-14 lg:h-[220vh]"
          >
            <div ref={stickyRef} className="lg:sticky lg:top-24">
              <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[367px_minmax(0,1fr)] lg:gap-16">
                {/* Vertical Step Tabs */}
                <div
                  role="tablist"
                  aria-label="Booking walkthrough steps"
                  aria-orientation="vertical"
                  className="relative flex flex-col justify-start"
                >
                  {/* Continuous smooth scroll-progress indicator on left rail */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-0 left-0 top-0 w-px bg-[#192324]/15"
                  />
                  <motion.span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-0 left-0 top-0 hidden w-[2px] origin-top lg:block ${
                      isDoctors
                        ? "bg-gradient-to-b from-[#B91C1C] to-[#EF4444]"
                        : "bg-[#88964F]"
                    }`}
                    style={{ scaleY: smoothProgress }}
                  />

                  {WALKTHROUGH_STEPS.map((step, idx) => {
                    const isActive = activeIdx === idx;
                    return (
                      <button
                        key={step.num}
                        type="button"
                        role="tab"
                        id={`cf-walk-tab-${idx}`}
                        aria-selected={isActive}
                        aria-controls="cf-walk-panel"
                        onClick={() => handleSelectStep(idx)}
                        className="group relative py-5 pl-8 text-left transition-colors"
                      >
                        {isActive && (
                          <motion.span
                            layoutId={`walk-active-bar-${variant}`}
                            aria-hidden="true"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 32,
                            }}
                            className={`absolute bottom-0 left-0 top-0 z-[1] w-[2px] ${
                              isDoctors ? "bg-[#DC2626]" : "bg-[#88964F]"
                            }`}
                          />
                        )}

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.span
                              initial={{ opacity: 0, y: -4 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -4 }}
                              transition={{ duration: 0.22 }}
                              className="mb-2 flex items-center gap-2"
                            >
                              <span
                                style={{
                                  fontFamily:
                                    "var(--font-fragment-mono), ui-monospace, monospace",
                                  fontSize: 12,
                                  color: isDoctors
                                    ? "#DC2626"
                                    : "rgb(136, 150, 79)",
                                  letterSpacing: "0.04em",
                                }}
                              >
                                {step.num}
                              </span>
                            </motion.span>
                          )}
                        </AnimatePresence>

                        <span
                          className={`block text-[21px] font-medium leading-[28px] tracking-[-0.75px] transition-colors duration-200 ${
                            isActive
                              ? "text-[#192324]"
                              : "text-[#5c6566] group-hover:text-[#192324]"
                          }`}
                        >
                          {step.title}
                        </span>

                        <AnimatePresence initial={false}>
                          {isActive && (
                            <motion.span
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{
                                opacity: 1,
                                height: "auto",
                                marginTop: 10,
                              }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              transition={{
                                duration: 0.28,
                                ease: [0.22, 1, 0.36, 1],
                              }}
                              className="block overflow-hidden text-[16px] leading-[23px] tracking-[-0.3px] text-[#192324]/65"
                            >
                              {step.desc}
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    );
                  })}
                </div>

                {/* Right Live Interactive Preview Stage */}
                <div
                  role="tabpanel"
                  id="cf-walk-panel"
                  aria-labelledby={`cf-walk-tab-${activeIdx}`}
                  className={`relative aspect-[3/2] w-full overflow-hidden rounded-[12px] border p-5 sm:p-8 ${
                    isDoctors
                      ? "border-[#FECACA] bg-[#FEF2F2]"
                      : "border-[#192324]/[0.08] bg-[#E8EAE5]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: isDoctors
                        ? "radial-gradient(circle at 75% 20%, rgba(220,38,38,0.14), transparent 55%), radial-gradient(circle at 20% 80%, rgba(185,28,28,0.10), transparent 55%)"
                        : "radial-gradient(circle at 75% 20%, rgba(136,150,79,0.22), transparent 55%), radial-gradient(circle at 20% 80%, rgba(69,130,126,0.18), transparent 55%)",
                    }}
                  />

                  <div className="relative flex h-full w-full flex-col justify-between rounded-[14px] border border-white/80 bg-white/95 p-5 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.12)] backdrop-blur-md">
                    <div className="flex items-center justify-between border-b border-[#192324]/10 pb-3.5">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={`inline-block h-2.5 w-2.5 rounded-full ${
                            isDoctors ? "bg-[#DC2626]" : "bg-[#88964F]"
                          }`}
                        />
                        <span className="text-sm font-medium text-[#192324]">
                          {WALKTHROUGH_STEPS[activeIdx].title}
                        </span>
                      </div>
                      <span
                        className={`rounded-[5px] px-2.5 py-1 text-[11px] uppercase tracking-[0.06em] ${
                          isDoctors
                            ? "bg-[#FEE2E2] text-[#B91C1C]"
                            : "bg-[#EEF0E2] text-[#4F5A1F]"
                        }`}
                        style={{
                          fontFamily:
                            "var(--font-fragment-mono), ui-monospace, monospace",
                        }}
                      >
                        STEP {WALKTHROUGH_STEPS[activeIdx].num}
                      </span>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeIdx}
                        initial={{ opacity: 0, y: 12, scale: 0.988 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.988 }}
                        transition={{
                          duration: 0.26,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="my-auto"
                      >
                        {activeIdx === 0 && (
                          <div className="space-y-2.5">
                            {[
                              { name: "Advanced Health Package", tests: "9 Tests • 68 Params", w: "92%", price: "₹1,699" },
                              { name: "Complete Body Wellness", tests: "11 Tests • 86 Params", w: "86%", price: "₹2,999" },
                              { name: "Essential Health Package", tests: "6 Tests • 42 Params", w: "68%", price: "₹799" },
                            ].map((row, idx) => (
                              <div
                                key={row.name}
                                className={`flex items-center justify-between gap-3 rounded-[8px] px-3.5 py-2.5 ${
                                  idx === 0
                                    ? isDoctors
                                      ? "bg-[#FEE2E2]"
                                      : "bg-[#EEF0E2]"
                                    : isDoctors
                                    ? "bg-[#FEF2F2]"
                                    : "bg-[#F7F8F6]"
                                }`}
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-xs font-medium text-[#192324] sm:text-sm">
                                    {row.name}
                                  </p>
                                  <p className="text-[11px] text-[#192324]/60">
                                    {row.tests}
                                  </p>
                                </div>
                                <div className="flex items-center gap-3">
                                  <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[#192324]/10 sm:block">
                                    <div
                                      className={`h-full rounded-full ${
                                        isDoctors
                                          ? "bg-gradient-to-r from-[#B91C1C] to-[#EF4444]"
                                          : "bg-[#88964F]"
                                      }`}
                                      style={{ width: row.w }}
                                    />
                                  </div>
                                  <span className="text-xs font-semibold text-[#192324] sm:text-sm">
                                    {row.price}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {activeIdx === 1 && (
                          <div className="space-y-3">
                            <div
                              className={`flex items-center justify-between rounded-[10px] border px-4 py-3 ${
                                isDoctors
                                  ? "border-[#FECACA] bg-[#FEF2F2]"
                                  : "border-[#192324]/10 bg-[#F7F8F6]"
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <MapPin
                                  className={`h-4 w-4 ${
                                    isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                                  }`}
                                />
                                <span className="text-sm font-medium text-[#192324]">
                                  Pincode 110001
                                </span>
                              </div>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  isDoctors
                                    ? "bg-[#FEE2E2] text-[#B91C1C]"
                                    : "bg-[#EEF0E2] text-[#4F5A1F]"
                                }`}
                              >
                                Validated
                              </span>
                            </div>
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div
                                className={`rounded-[10px] p-3.5 ${
                                  isDoctors ? "bg-[#FEF2F2]" : "bg-[#F7F8F6]"
                                }`}
                              >
                                <p className="font-medium text-[#192324]">
                                  Home Sample Collection
                                </p>
                                <p className="mt-1 text-[#192324]/60">
                                  Available in select pincodes via partner labs
                                </p>
                              </div>
                              <div
                                className={`rounded-[10px] p-3.5 ${
                                  isDoctors ? "bg-[#FEF2F2]" : "bg-[#F7F8F6]"
                                }`}
                              >
                                <p className="font-medium text-[#192324]">
                                  Lab Visit Option
                                </p>
                                <p className="mt-1 text-[#192324]/60">
                                  Compare slots &amp; charges transparently
                                </p>
                              </div>
                            </div>
                          </div>
                        )}

                        {activeIdx === 2 && (
                          <div className="grid grid-cols-2 gap-3">
                            <div
                              className={`rounded-[10px] border p-4 ${
                                isDoctors
                                  ? "border-[#FECACA] bg-[#FEF2F2]"
                                  : "border-[#192324]/10 bg-[#F7F8F6]"
                              }`}
                            >
                              <p className="text-xs font-medium text-[#192324]/60">
                                Essential Package
                              </p>
                              <p className="mt-1 text-xl font-medium text-[#192324]">
                                ₹799
                              </p>
                              <p className="mt-2 text-xs text-[#192324]/70">
                                CBC, FBS, LFT, KFT, Lipid, Thyroid
                              </p>
                            </div>
                            <div
                              className={`rounded-[10px] border p-4 ${
                                isDoctors
                                  ? "border-[#DC2626]/35 bg-[#FEE2E2]/80"
                                  : "border-[#88964F]/40 bg-[#EEF0E2]/70"
                              }`}
                            >
                              <p
                                className={`text-xs font-medium ${
                                  isDoctors ? "text-[#B91C1C]" : "text-[#4F5A1F]"
                                }`}
                              >
                                Advanced Package
                              </p>
                              <p className="mt-1 text-xl font-medium text-[#192324]">
                                ₹1,699
                              </p>
                              <p className="mt-2 text-xs text-[#192324]/80">
                                + HbA1c, Iron Studies, Vitamin D &amp; B12
                              </p>
                            </div>
                          </div>
                        )}

                        {activeIdx === 3 && (
                          <div className="space-y-3 text-xs sm:text-sm">
                            <div
                              className={`flex items-center gap-3 rounded-[10px] p-3.5 text-[#192324] ${
                                isDoctors ? "bg-[#FEE2E2]/85" : "bg-[#EEF0E2]"
                              }`}
                            >
                              <CheckCircle2
                                className={`h-5 w-5 shrink-0 ${
                                  isDoctors ? "text-[#DC2626]" : "text-[#4F5A1F]"
                                }`}
                              />
                              <div>
                                <p className="font-medium">
                                  Booking confirmed with partner lab
                                </p>
                                <p className="text-xs text-[#192324]/65">
                                  Fasting prep instructions &amp; digital report tracking
                                  ready
                                </p>
                              </div>
                            </div>
                            <div
                              className={`flex items-center gap-3 rounded-[10px] p-3.5 text-[#192324]/75 ${
                                isDoctors ? "bg-[#FEF2F2]" : "bg-[#F7F8F6]"
                              }`}
                            >
                              <ShieldCheck
                                className={`h-5 w-5 shrink-0 ${
                                  isDoctors ? "text-[#B91C1C]" : "text-[#45827E]"
                                }`}
                              />
                              <p className="text-xs">
                                Reports are issued directly by the processing
                                laboratory—consult your doctor for interpretation.
                              </p>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    <div className="flex items-center justify-between text-[11px] text-[#192324]/55">
                      <span>Interactive Booking Preview</span>
                      <span>Click steps on left or scroll</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

