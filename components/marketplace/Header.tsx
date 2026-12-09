"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeaderProps {
  onSelectIndividualTests?: () => void;
}

export function Header({ onSelectIndividualTests }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleIndividualTestsClick = () => {
    onSelectIndividualTests?.();
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E8E8] bg-[#FDFDFD]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2.5 rounded-lg pr-2 text-[#171717] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
        >
          <Image
            src="/images/TLS_-_Logo.png"
            alt="The Life Savers logo"
            width={32}
            height={32}
            priority
            className="h-8 w-8 object-contain"
          />
          <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#171717]">
            The Life Savers
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          <Link
            href="/"
            className="inline-flex min-h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[#737373] transition-colors hover:bg-[#F7F7F7] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            Home
          </Link>
          <a
            href="#discover-packages"
            className="inline-flex min-h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[#171717] transition-colors hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            Health Packages
          </a>
          <a
            href="#discover-packages"
            onClick={handleIndividualTestsClick}
            className="inline-flex min-h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[#737373] transition-colors hover:bg-[#F7F7F7] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            Individual Tests
          </a>
          <a
            href="#how-it-works"
            className="inline-flex min-h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[#737373] transition-colors hover:bg-[#F7F7F7] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            How It Works
          </a>
          <a
            href="#faqs"
            className="inline-flex min-h-10 items-center rounded-lg px-3 text-[14px] font-medium text-[#737373] transition-colors hover:bg-[#F7F7F7] hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            FAQs
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#discover-packages"
            className="hidden min-h-10 items-center gap-1.5 rounded-lg bg-[#171717] px-4 text-[13.5px] font-medium text-[#FDFDFD] transition-all hover:bg-[#DE2825] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] sm:inline-flex"
          >
            Explore Packages
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="tls-mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] text-[#171717] transition-colors hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="tls-mobile-menu"
          aria-label="Mobile navigation"
          className="border-t border-[#E8E8E8] bg-[#FDFDFD] px-4 pb-5 pt-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-[#737373] hover:bg-[#F7F7F7] hover:text-[#171717]"
            >
              Home
            </Link>
            <a
              href="#discover-packages"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-[#171717] hover:bg-[#F7F7F7]"
            >
              Health Packages
            </a>
            <a
              href="#discover-packages"
              onClick={handleIndividualTestsClick}
              className="flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-[#737373] hover:bg-[#F7F7F7] hover:text-[#171717]"
            >
              Individual Tests
            </a>
            <a
              href="#how-it-works"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-[#737373] hover:bg-[#F7F7F7] hover:text-[#171717]"
            >
              How It Works
            </a>
            <a
              href="#faqs"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-[15px] font-medium text-[#737373] hover:bg-[#F7F7F7] hover:text-[#171717]"
            >
              FAQs
            </a>
          </div>

          <a
            href="#discover-packages"
            onClick={() => setMobileOpen(false)}
            className="mt-3 flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg bg-[#DE2825] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#C41E1B]"
          >
            Explore Packages
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      )}
    </header>
  );
}
