"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";

const NAV_ITEMS = [
  { label: "Packages", href: "#packages-showcase" },
  { label: "Walkthrough", href: "#packages-walkthrough" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Compare", href: "#compare-packages" },
  { label: "FAQ", href: "#faq" },
];

export function PackagesNavbar({
  onQuickBook,
  variant = "coframe",
  brandTitle = "Packages Page Design",
  logoSrc,
}: {
  onQuickBook: () => void;
  variant?: PackagesThemeVariant;
  brandTitle?: string;
  logoSrc?: string;
}) {
  const t = getPackagesTheme(variant);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [scrollY, setScrollY] = useState(0);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const updateNavState = () => {
      const sy = window.scrollY || 0;
      setScrollY(sy);

      const probeY = 56;
      const themedSections = document.querySelectorAll<HTMLElement>(
        "[data-nav-theme]"
      );
      let detected: "dark" | "light" = "dark";
      themedSections.forEach((sec) => {
        const r = sec.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) {
          const val = sec.getAttribute("data-nav-theme");
          if (val === "light" || val === "dark") detected = val;
        }
      });
      setTheme(detected);
    };

    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
    window.addEventListener("resize", updateNavState);
    return () => {
      window.removeEventListener("scroll", updateNavState);
      window.removeEventListener("resize", updateNavState);
    };
  }, []);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;

    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      return () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }
  }, []);

  const isDark = theme === "dark";
  const bannerOffset = Math.max(0, 44 - scrollY);
  const compactPill = scrollY > 120;

  return (
    <>
      {/* Top Announcement Strip */}
      <div
        data-nav-theme="dark"
        className="relative z-30 flex h-[44px] w-full items-center justify-center gap-2 overflow-hidden px-4 text-center text-white sm:px-5"
        style={{ background: t.bannerBg }}
      >
        <span className="truncate text-[12px] sm:text-[14px]">
          Preventive Health Checkups • Compare Tests &amp; Check Pincode
          Availability
        </span>
        <a
          href="#packages-showcase"
          className="shrink-0 text-[12px] underline decoration-white/60 underline-offset-[3px] hover:decoration-white sm:text-[14px]"
        >
          Explore Now
        </a>
      </div>

      {/* Adaptive Glass Pill Header */}
      <header
        data-theme={theme}
        className="pointer-events-none fixed inset-x-0 z-50 h-0 transition-[top] duration-150"
        style={{ top: `${bannerOffset}px` }}
      >
        {/* Desktop Header */}
        <div className="hidden md:block">
          <Link
            href="/"
            className="pointer-events-auto absolute top-[30px] flex h-8 items-center gap-2.5 rounded-[8px] px-1 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{
              left: "max(32px, calc((100vw - 1280px) / 2))",
              transform: `translate3d(0, -${Math.min(scrollY, 44)}px, 0)`,
              opacity: compactPill ? 0 : 1,
              pointerEvents: compactPill ? "none" : "auto",
              color: isDark ? "#FFFFFF" : "#1B2324",
            }}
          >
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt={brandTitle}
                width={28}
                height={28}
                className="h-7 w-7 rounded-[6px] bg-white/95 object-contain p-0.5"
              />
            ) : (
              <span
                className="grid h-6 w-6 place-items-center rounded-[6px] text-xs font-bold"
                style={{
                  background: t.isDoctors
                    ? "#DC2626"
                    : isDark
                    ? "#FFFFFF"
                    : "#1F212F",
                  color: t.isDoctors
                    ? "#FFFFFF"
                    : isDark
                    ? "#1F212F"
                    : "#FFFFFF",
                }}
              >
                {t.isDoctors ? "+" : "P"}
              </span>
            )}
            <span className="text-[15px] font-medium tracking-[-0.02em]">
              {brandTitle}
            </span>
          </Link>

          {/* Centered Floating Glass Pill */}
          <nav
            aria-label="Primary"
            className="pointer-events-auto absolute left-1/2 top-5 flex -translate-x-1/2 items-center rounded-full p-[3px] transition-all duration-200"
            style={{
              backgroundColor: isDark
                ? "rgba(0,0,0,0.35)"
                : "rgba(255,255,255,0.78)",
              border: isDark
                ? "1px solid rgba(255,255,255,0.18)"
                : "1px solid rgba(27,35,36,0.12)",
              backdropFilter: "blur(14px) saturate(140%)",
              WebkitBackdropFilter: "blur(14px) saturate(140%)",
              color: isDark ? "#FFFFFF" : "#1B2324",
              boxShadow: isDark
                ? "0 8px 24px rgba(0,0,0,0.2)"
                : "0 8px 24px rgba(15,23,42,0.08)",
            }}
          >
            <div className="flex items-center gap-0.5">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`inline-flex items-center rounded-full px-3.5 py-2 text-[14px] font-medium leading-none tracking-[-0.2px] transition-colors ${
                    isDark
                      ? "text-white/85 hover:bg-white/10 hover:text-white"
                      : "text-[#192324]/80 hover:bg-black/5 hover:text-[#192324]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            {compactPill && (
              <button
                type="button"
                onClick={onQuickBook}
                className={`ml-1 inline-flex h-[34px] shrink-0 items-center justify-center rounded-full px-3.5 text-[13px] font-medium text-white transition ${
                  t.isDoctors
                    ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] hover:brightness-110"
                    : "bg-[#1F212F] hover:bg-[#31354a]"
                }`}
              >
                Book a test
              </button>
            )}
          </nav>

          {/* Outer Right CTA */}
          <div
            className="pointer-events-auto absolute top-[24px] flex items-center gap-3 transition-all duration-200"
            style={{
              right: "max(32px, calc((100vw - 1280px) / 2))",
              transform: `translate3d(0, -${Math.min(scrollY, 44)}px, 0)`,
              opacity: compactPill ? 0 : 1,
              pointerEvents: compactPill ? "none" : "auto",
            }}
          >
            <button
              type="button"
              onClick={onQuickBook}
              className={`inline-flex h-10 items-center justify-center rounded-[8px] px-4 text-[14px] font-medium transition-colors ${
                t.isDoctors
                  ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] text-white shadow-sm hover:brightness-110"
                  : ""
              }`}
              style={
                t.isDoctors
                  ? undefined
                  : {
                      background: isDark ? "#FFFFFF" : "#1F212F",
                      color: isDark ? "#1B2324" : "#FFFFFF",
                    }
              }
            >
              Book a test
            </button>
          </div>
        </div>

        {/* Mobile Floating Glass Pill */}
        <div
          className="pointer-events-auto fixed left-3 right-3 top-3 z-50 flex h-14 items-center justify-between rounded-full px-2.5 md:hidden"
          style={{
            top: `${Math.max(12, bannerOffset + 12)}px`,
            backgroundColor: isDark
              ? "rgba(18,20,22,0.75)"
              : "rgba(255,255,255,0.86)",
            border: isDark
              ? "1px solid rgba(255,255,255,0.18)"
              : "1px solid rgba(27,35,36,0.12)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            color: isDark ? "#FFFFFF" : "#1B2324",
          }}
        >
          <Link href="/" className="flex items-center gap-2 pl-1.5">
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt={brandTitle}
                width={32}
                height={32}
                className="h-8 w-8 rounded-full bg-white/95 object-contain p-0.5"
              />
            ) : (
              <span
                className="grid h-8 w-8 place-items-center rounded-full text-xs font-bold"
                style={{
                  background: t.isDoctors
                    ? "#DC2626"
                    : isDark
                    ? "#FFFFFF"
                    : "#1F212F",
                  color: t.isDoctors
                    ? "#FFFFFF"
                    : isDark
                    ? "#1F212F"
                    : "#FFFFFF",
                }}
              >
                {t.isDoctors ? "+" : "P"}
              </span>
            )}
            <span className="text-sm font-medium">{brandTitle}</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onQuickBook}
              className={`h-9 rounded-full px-3.5 text-xs font-medium ${
                t.isDoctors
                  ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] text-white"
                  : ""
              }`}
              style={
                t.isDoctors
                  ? undefined
                  : {
                      background: isDark ? "#FFFFFF" : "#1F212F",
                      color: isDark ? "#1B2324" : "#FFFFFF",
                    }
              }
            >
              Book
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => mobileDialogRef.current?.showModal()}
              className="grid h-10 w-10 place-items-center rounded-full"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Dark Menu Dialog */}
      <dialog
        ref={mobileDialogRef}
        aria-labelledby="cf-mobile-nav-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-0 h-full max-h-none w-full max-w-none p-6 text-white"
        style={{ background: t.isDoctors ? "#14090B" : "#1B2324" }}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <h2 id="cf-mobile-nav-title" className="text-base font-medium">
            {brandTitle}
          </h2>
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => mobileDialogRef.current?.close()}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-4 flex flex-col">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => mobileDialogRef.current?.close()}
              className="flex items-center justify-between border-b border-white/10 py-4 text-xl font-medium text-white"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4 text-white/60" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <div className="mt-8">
          <button
            type="button"
            onClick={() => {
              mobileDialogRef.current?.close();
              onQuickBook();
            }}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-white text-[15px] font-medium text-[#1B2324]"
          >
            Book a Lab Test
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}

