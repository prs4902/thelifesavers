import {
  Building2,
  ChevronDown,
  FileText,
  Home,
  ReceiptIndianRupee,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  HEALTH_PACKAGES_FAQ,
  PLATFORM_DISCLAIMER,
  WHY_CHOOSE_ITEMS,
} from "@/data/healthPackages";
import type { PackagesThemeVariant } from "@/data/packagesTheme";
import { PixelEyebrow, TextBurstSpan } from "./CoframePrimitives";

const ICON_MAP = {
  calendarCheck: ShieldCheck,
  building2: Building2,
  receiptIndianRupee: ReceiptIndianRupee,
  home: Home,
  fileText: FileText,
  shieldCheck: ShieldCheck,
} as const;

export function PackagesTrustAndFAQ({
  variant = "coframe",
}: {
  variant?: PackagesThemeVariant;
} = {}) {
  const isDoctors = variant === "doctors";
  return (
    <div
      data-nav-theme="light"
      className={`relative z-[15] ${
        isDoctors ? "bg-[#FFFFFF]" : "bg-[#FDFCFC]"
      }`}
    >
      {/* Coframe "Scalable and secure" Split Grid */}
      <section
        aria-labelledby="cf-trust-heading"
        className="px-5 py-20 md:px-12 md:py-[112px] lg:px-20"
      >
        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-12 lg:grid-cols-[440px_minmax(0,1fr)] lg:gap-16">
          {/* Left Sticky Intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <PixelEyebrow label="Trust & Clarity" />
            <h2
              id="cf-trust-heading"
              className={`mt-4 text-[clamp(32px,4vw,48px)] font-normal leading-[1.05] tracking-[-0.04em] ${
                isDoctors ? "text-[#111827]" : "text-[#192324]"
              }`}
            >
              Clear and transparent.
              <br />
              <TextBurstSpan text="Built for informed care." variant={variant} />
            </h2>
            <p className="mt-4 max-w-[420px] text-[17px] leading-[24px] tracking-[-0.34px] text-[#192324]/65">
              {PLATFORM_DISCLAIMER.primary}
            </p>
            <div
              className={`mt-6 rounded-[10px] border p-4 text-xs leading-relaxed text-[#192324]/75 ${
                isDoctors
                  ? "border-[#FECACA] bg-[#FEF2F2]"
                  : "border-[#192324]/10 bg-[#F7F8F6]"
              }`}
            >
              <p className="flex items-center gap-2 font-semibold text-[#192324]">
                <ShieldAlert
                  className={`h-4 w-4 ${
                    isDoctors ? "text-[#DC2626]" : "text-[#45827E]"
                  }`}
                  aria-hidden="true"
                />
                {PLATFORM_DISCLAIMER.heading}
              </p>
              <p className="mt-1.5">{PLATFORM_DISCLAIMER.secondary}</p>
            </div>
          </div>

          {/* Right 2x3 Halftone-Inspired Pillars */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <div key={item.title} className="group flex flex-col gap-4">
                  <div
                    className={`relative grid h-20 w-20 place-items-center rounded-[12px] border transition-transform duration-300 group-hover:-translate-y-1 ${
                      isDoctors
                        ? "border-[#FECACA] bg-[#FEF2F2]"
                        : "border-[#192324]/10 bg-[#F3F5F2]"
                    }`}
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-2 opacity-35"
                      style={{
                        backgroundImage: isDoctors
                          ? "radial-gradient(#DC2626 1px, transparent 1px)"
                          : "radial-gradient(#192324 1px, transparent 1px)",
                        backgroundSize: "6px 6px",
                      }}
                    />
                    <div
                      className={`relative grid h-11 w-11 place-items-center rounded-[10px] bg-white shadow-xs ${
                        isDoctors ? "text-[#DC2626]" : "text-[#192324]"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>
                  <h3 className="text-[20px] font-medium tracking-[-0.4px] text-[#192324]">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-[22px] text-[#192324]/65">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section
        id="faq"
        aria-labelledby="cf-faq-heading"
        className={`border-t px-5 py-16 md:px-12 md:py-24 lg:px-20 ${
          isDoctors ? "border-[#FECACA]" : "border-[#192324]/10"
        }`}
      >
        <div className="mx-auto max-w-[860px]">
          <div className="text-center">
            <PixelEyebrow label="FAQ" />
            <h2
              id="cf-faq-heading"
              className="mt-4 text-[clamp(30px,3.8vw,44px)] font-normal leading-[1.08] tracking-[-0.04em] text-[#192324]"
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div
            className={`mt-10 divide-y border-y ${
              isDoctors
                ? "divide-[#FECACA] border-[#FECACA]"
                : "divide-[#192324]/10 border-[#192324]/10"
            }`}
          >
            {HEALTH_PACKAGES_FAQ.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="brand-disclosure group"
              >
                <summary
                  className={`flex cursor-pointer items-center justify-between gap-4 py-5 text-left text-[16px] font-medium text-[#192324] select-none sm:text-[18px] ${
                    isDoctors
                      ? "hover:text-[#DC2626]"
                      : "hover:text-[#45827E]"
                  }`}
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[#192324]/60 transition-transform duration-200 -rotate-90 group-open:rotate-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="pb-5 pr-8 text-[15px] leading-[23px] text-[#192324]/70">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

