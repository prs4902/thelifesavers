"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, GitCompareArrows, X } from "lucide-react";
import { useMemo, useState } from "react";
import { BookingModal } from "@/components/health-packages/BookingModal";
import { BodyTestExplorer } from "@/components/health-packages/BodyTestExplorer";
import { HowItWorks } from "@/components/health-packages/HowItWorks";
import { PackageDetails } from "@/components/health-packages/PackageDetails";
import type {
  PriceRangeOption,
  SortOption,
} from "@/components/health-packages/PackageSearch";
import {
  HEALTH_PACKAGES,
  type HealthPackage,
  type PackageCategory,
} from "@/data/healthPackages";
import {
  getPackagesTheme,
  type PackagesThemeVariant,
} from "@/data/packagesTheme";
import { PackagesComparison } from "./PackagesComparison";
import { PackagesFooter } from "./PackagesFooter";
import { PackagesHero } from "./PackagesHero";
import { PackagesNavbar } from "./PackagesNavbar";
import { PackagesShowcase } from "./PackagesShowcase";
import { PackagesWalkthrough } from "./PackagesWalkthrough";

export function PackagesPageClient({
  trustAndFaqSection,
  variant = "coframe",
  brandTitle = "Packages Page Design",
  logoSrc,
}: {
  trustAndFaqSection: React.ReactNode;
  variant?: PackagesThemeVariant;
  brandTitle?: string;
  logoSrc?: string;
}) {
  const themeCfg = getPackagesTheme(variant);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<PackageCategory>("All Packages");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [priceRange, setPriceRange] = useState<PriceRangeOption>("all");
  const [onlyHomeCollection, setOnlyHomeCollection] = useState(false);

  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<{
    valid: boolean;
    message: string;
  } | null>(null);

  const [comparedIds, setComparedIds] = useState<string[]>([
    "essential-health",
    "advanced-health",
  ]);
  const [detailsPkg, setDetailsPkg] = useState<HealthPackage | null>(null);
  const [bookingPkg, setBookingPkg] = useState<HealthPackage | null>(null);

  const handlePincodeSubmit = (pin: string) => {
    setPincode(pin);
    if (!/^[1-9][0-9]{5}$/.test(pin)) {
      setPincodeStatus({
        valid: false,
        message: "Please enter a valid 6-digit Indian pincode (e.g. 110001).",
      });
      return;
    }
    setPincodeStatus({
      valid: true,
      message: `Pincode ${pin} saved. Partner lab & home collection options confirmed at booking.`,
    });
  };

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = HEALTH_PACKAGES.filter((pkg) => {
      if (
        selectedCategory !== "All Packages" &&
        !pkg.categories.includes(selectedCategory)
      ) {
        return false;
      }
      if (onlyHomeCollection && !pkg.homeCollectionAvailable) return false;
      if (priceRange === "under-1000" && pkg.price >= 1000) return false;
      if (
        priceRange === "1000-2000" &&
        (pkg.price < 1000 || pkg.price > 2000)
      ) {
        return false;
      }
      if (priceRange === "above-2000" && pkg.price <= 2000) return false;

      if (q) {
        const inName = pkg.name.toLowerCase().includes(q);
        const inDesc = pkg.shortDescription.toLowerCase().includes(q);
        const inCat = pkg.categories.some((c) => c.toLowerCase().includes(q));
        const inTests = pkg.includedTestGroups.some(
          (g) =>
            g.category.toLowerCase().includes(q) ||
            g.tests.some(
              (t) =>
                t.name.toLowerCase().includes(q) ||
                t.description.toLowerCase().includes(q)
            )
        );
        if (!inName && !inDesc && !inCat && !inTests) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "tests-desc":
          return b.testCount - a.testCount;
        case "featured":
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
    });
  }, [searchQuery, selectedCategory, sortBy, priceRange, onlyHomeCollection]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "All Packages" ||
    priceRange !== "all" ||
    onlyHomeCollection;

  const handleClearAll = () => {
    setSearchQuery("");
    setSelectedCategory("All Packages");
    setPriceRange("all");
    setOnlyHomeCollection(false);
    setSortBy("featured");
  };

  const handleToggleCompare = (pkg: HealthPackage) => {
    setComparedIds((prev) => {
      if (prev.includes(pkg.id)) return prev.filter((id) => id !== pkg.id);
      if (prev.length >= 3) return prev;
      return [...prev, pkg.id];
    });
  };

  const comparedPackages = useMemo(
    () => HEALTH_PACKAGES.filter((p) => comparedIds.includes(p.id)),
    [comparedIds]
  );

  const handleQuickBook = () => {
    const featured =
      HEALTH_PACKAGES.find((p) => p.featured) ?? HEALTH_PACKAGES[0];
    setBookingPkg(featured);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#1F212F] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <PackagesNavbar
          onQuickBook={handleQuickBook}
          variant={variant}
          brandTitle={brandTitle}
          logoSrc={logoSrc}
        />

        <main id="main-content" className="flex-1">
          <PackagesHero
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            pincode={pincode}
            onPincodeSubmit={handlePincodeSubmit}
            pincodeStatus={pincodeStatus}
            variant={variant}
          />

          <PackagesWalkthrough variant={variant} />

          <PackagesShowcase
            packages={filteredPackages}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            sortBy={sortBy}
            onSortChange={setSortBy}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            onlyHomeCollection={onlyHomeCollection}
            onToggleHomeCollection={setOnlyHomeCollection}
            hasActiveFilters={hasActiveFilters}
            onClearAll={handleClearAll}
            comparedIds={comparedIds}
            onViewTests={(pkg) => setDetailsPkg(pkg)}
            onToggleCompare={handleToggleCompare}
            onBookNow={(pkg) => setBookingPkg(pkg)}
            variant={variant}
          />

          {/* Sticky Scroll Funnel ("How Booking Works") + Body Explorer */}
          <div data-nav-theme="dark" className="relative z-[17]">
            <HowItWorks variant={variant} />
            <BodyTestExplorer
              onExplorePackages={(query) => setSearchQuery(query)}
              exploreTargetId="packages-showcase"
              variant={variant}
            />
          </div>

          <PackagesComparison
            allPackages={HEALTH_PACKAGES}
            selectedPackages={comparedPackages}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setComparedIds([])}
            onBookNow={(pkg) => setBookingPkg(pkg)}
            onViewTests={(pkg) => setDetailsPkg(pkg)}
            variant={variant}
          />

          {trustAndFaqSection}

          <PackagesFooter
            onBookLabTest={handleQuickBook}
            variant={variant}
            brandTitle={brandTitle}
            logoSrc={logoSrc}
          />
        </main>

        {/* Sticky Bottom Comparison Pill */}
        <AnimatePresence>
          {comparedPackages.length > 0 && (
            <motion.aside
              aria-label="Selected packages for comparison"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.2 }}
              className={`fixed bottom-4 left-1/2 z-40 w-[min(100%-1.5rem,44rem)] -translate-x-1/2 rounded-full border px-4 py-2.5 text-white shadow-[0_18px_45px_rgba(0,0,0,0.3)] backdrop-blur-md ${
                themeCfg.isDoctors
                  ? "border-[#FECACA]/25 bg-[#13090B]/95"
                  : "border-white/20 bg-[#1F212F]/95"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 ${
                      themeCfg.isDoctors
                        ? "text-[#FCA5A5]"
                        : "text-[#C6DA7E]"
                    }`}
                  >
                    <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="truncate text-xs text-white/85">
                    <strong className="text-white">
                      Compare ({comparedPackages.length}/3):
                    </strong>{" "}
                    {comparedPackages.map((p) => p.name).join(" • ")}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Clear comparison"
                    onClick={() => setComparedIds([])}
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 text-white/70 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href="#compare-packages"
                    className={`inline-flex h-8 items-center gap-1 rounded-full px-3.5 text-xs font-medium transition ${
                      themeCfg.isDoctors
                        ? "bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] text-white hover:brightness-110"
                        : "bg-white text-[#1F212F] hover:bg-[#E6F4EA]"
                    }`}
                  >
                    Compare
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <PackageDetails
          pkg={detailsPkg}
          onClose={() => setDetailsPkg(null)}
          onBookNow={(pkg) => setBookingPkg(pkg)}
          variant={variant}
        />

        <BookingModal
          key={`${bookingPkg?.id ?? "closed"}-${pincode}`}
          pkg={bookingPkg}
          initialPincode={pincode}
          onClose={() => setBookingPkg(null)}
          variant={variant}
        />
      </div>
    </MotionConfig>
  );
}

