"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  GitCompareArrows,
  Home as HomeIcon,
  MapPin,
  Search,
} from "lucide-react";
import Link from "next/link";
import type { MarketplacePackage } from "@/data/healthPackagesMarketplace";

interface HeroProps {
  previewPackages: MarketplacePackage[];
  onInspectPackage: (pkg: MarketplacePackage) => void;
  onJumpToCompare: () => void;
  onJumpToPincode: () => void;
  onFilterHomeCollection: () => void;
}

export function Hero({
  previewPackages,
  onInspectPackage,
  onJumpToCompare,
  onJumpToPincode,
  onFilterHomeCollection,
}: HeroProps) {
  return (
    <section
      aria-labelledby="health-packages-hero-heading"
      className="relative overflow-hidden border-b border-[#E8E8E8] bg-[#FDFDFD] pb-16 pt-8 sm:pb-24 sm:pt-12"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center justify-center gap-1.5 text-[13px] text-[#737373]"
        >
          <Link
            href="/"
            className="transition-colors hover:text-[#171717] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
          >
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#737373]/70" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-[#171717]">
            Health Packages
          </span>
        </nav>

        {/* Centered Editorial Composition */}
        <motion.div
          initial={{ opacity: 0.01, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-[820px] text-center"
        >
          <h1
            id="health-packages-hero-heading"
            className="font-semibold tracking-[-0.035em] text-[#171717]"
            style={{
              fontSize: "clamp(2.25rem, 4.8vw, 4.25rem)",
              lineHeight: 1.06,
            }}
          >
            Your health checkup.
            <br />
            <span className="text-[#DE2825]">Made simpler.</span>
          </h1>

          <p
            className="mx-auto mt-5 max-w-[620px] text-[#737373]"
            style={{
              fontSize: "clamp(0.9375rem, 1.15vw, 1.0625rem)",
              lineHeight: 1.6,
            }}
          >
            Discover diagnostic health packages, explore included tests, compare
            prices, and find available booking options with The Life Savers.
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#discover-packages"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#DE2825] px-6 text-[15px] font-medium text-white shadow-xs transition-all hover:bg-[#C41E1B] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] sm:w-auto"
            >
              Explore Packages
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex min-h-12 w-full items-center justify-center rounded-lg border border-[#E8E8E8] bg-[#FDFDFD] px-6 text-[15px] font-medium text-[#171717] transition-colors hover:border-[#171717]/25 hover:bg-[#F7F7F7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] sm:w-auto"
            >
              How It Works
            </a>
          </div>

          {/* Three Interactive Information Chips */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={onJumpToCompare}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E8E8E8] bg-[#F7F7F7] px-4 py-1.5 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#171717]/25 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
            >
              <GitCompareArrows
                className="h-3.5 w-3.5 text-[#DE2825]"
                aria-hidden="true"
              />
              Compare health packages
            </button>
            <button
              type="button"
              onClick={onJumpToPincode}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E8E8E8] bg-[#F7F7F7] px-4 py-1.5 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#171717]/25 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
            >
              <MapPin
                className="h-3.5 w-3.5 text-[#DE2825]"
                aria-hidden="true"
              />
              Check availability by pincode
            </button>
            <button
              type="button"
              onClick={onFilterHomeCollection}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#E8E8E8] bg-[#F7F7F7] px-4 py-1.5 text-[13px] font-medium text-[#171717] transition-colors hover:border-[#171717]/25 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825]"
            >
              <HomeIcon
                className="h-3.5 w-3.5 text-[#DE2825]"
                aria-hidden="true"
              />
              Home sample collection where available
            </button>
          </div>
        </motion.div>

        {/* Clean Peec-inspired Marketplace Console Preview */}
        <motion.div
          initial={{ opacity: 0.01, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 max-w-[1060px] rounded-2xl border border-[#E8E8E8] bg-[#F7F7F7] p-3 sm:mt-14 sm:p-5"
        >
          <div className="rounded-xl border border-[#E8E8E8] bg-[#FDFDFD] p-4 sm:p-6">
            {/* Console Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8E8E8] pb-4">
              <div className="flex items-center gap-2.5 text-[13px] text-[#737373]">
                <Search className="h-4 w-4 text-[#171717]" aria-hidden="true" />
                <span className="font-medium text-[#171717]">
                  Package Discovery Console
                </span>
                <span className="hidden text-[#737373] sm:inline">
                  • Demonstration diagnostic bundles
                </span>
              </div>
              <a
                href="#discover-packages"
                className="inline-flex items-center gap-1 text-[13px] font-medium text-[#DE2825] hover:underline"
              >
                Browse all {previewPackages.length > 0 ? "packages" : ""}
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Restrained Preview Cards */}
            <div className="mt-4 grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {previewPackages.slice(0, 3).map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => onInspectPackage(pkg)}
                  className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DE2825] ${
                    pkg.featured
                      ? "border-[#DE2825]/35 bg-[#FEF4F4]/55"
                      : "border-[#E8E8E8] bg-[#FDFDFD] hover:border-[#171717]/20"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#737373]">
                        {pkg.primaryCategory}
                      </span>
                      {pkg.featured && (
                        <span className="rounded-full bg-[#DE2825] px-2 py-0.5 text-[11px] font-medium text-white">
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-[16px] font-semibold tracking-[-0.02em] text-[#171717]">
                      {pkg.name}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[13px] leading-relaxed text-[#737373]">
                      {pkg.includedTestGroups
                        .flatMap((g) => g.tests.map((t) => t.name))
                        .slice(0, 3)
                        .join(" · ")}
                    </p>
                  </div>

                  <div className="mt-4 flex items-baseline justify-between border-t border-[#E8E8E8] pt-3">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-[18px] font-semibold text-[#171717]">
                        ₹{pkg.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[12px] text-[#737373]">
                        • {pkg.testCount} tests
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#171717] group-hover:text-[#DE2825]">
                      Inspect
                      <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
