"use client";

import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowRight, GitCompareArrows, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  AVAILABLE_MARKETPLACE_CATEGORIES,
  DEMO_PINCODE_DIRECTORY,
  MARKETPLACE_PACKAGES,
  type MarketplaceCategory,
  type MarketplacePackage,
  type PincodeServiceArea,
} from "@/data/healthPackagesMarketplace";
import { BookingDrawer } from "./BookingDrawer";
import { CategoryNavigation } from "./CategoryNavigation";
import {
  FilterPanel,
  type MarketplacePriceRange,
  type MarketplaceSortOption,
  type MarketplaceTestCountRange,
} from "./FilterPanel";
import { Header } from "./Header";
import { Hero } from "./Hero";
import { PackageComparison } from "./PackageComparison";
import { PackageDetailsDrawer } from "./PackageDetailsDrawer";
import { PackageGrid } from "./PackageGrid";
import { PincodeChecker } from "./PincodeChecker";

export function HealthPackagesMarketplace({
  staticSections,
}: {
  staticSections: React.ReactNode;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<MarketplaceCategory>("All Packages");
  const [priceRange, setPriceRange] = useState<MarketplacePriceRange>("all");
  const [testCountRange, setTestCountRange] =
    useState<MarketplaceTestCountRange>("all");
  const [onlyHomeCollection, setOnlyHomeCollection] = useState(false);
  const [sortBy, setSortBy] = useState<MarketplaceSortOption>("recommended");

  const [comparedIds, setComparedIds] = useState<string[]>([
    "essential-health",
    "advanced-health",
  ]);
  const [detailsPkg, setDetailsPkg] = useState<MarketplacePackage | null>(null);
  const [bookingPkg, setBookingPkg] = useState<MarketplacePackage | null>(null);

  const [pincode, setPincode] = useState("");
  const [hasCheckedPincode, setHasCheckedPincode] = useState(false);
  const [pincodeError, setPincodeError] = useState<string | null>(null);

  const checkedArea: PincodeServiceArea | null =
    hasCheckedPincode && !pincodeError
      ? DEMO_PINCODE_DIRECTORY[pincode] ?? null
      : null;

  const countsByCategory = useMemo(() => {
    const map: Record<string, number> = {
      "All Packages": MARKETPLACE_PACKAGES.length,
    };
    AVAILABLE_MARKETPLACE_CATEGORIES.forEach((cat) => {
      if (cat === "All Packages") return;
      map[cat] = MARKETPLACE_PACKAGES.filter((p) =>
        p.categories.includes(cat)
      ).length;
    });
    return map;
  }, []);

  const filteredPackages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = MARKETPLACE_PACKAGES.filter((pkg) => {
      if (
        selectedCategory !== "All Packages" &&
        !pkg.categories.includes(selectedCategory)
      ) {
        return false;
      }

      if (onlyHomeCollection && !pkg.homeCollectionAvailable) {
        return false;
      }

      if (priceRange === "under-1000" && pkg.price >= 1000) return false;
      if (
        priceRange === "1000-2000" &&
        (pkg.price < 1000 || pkg.price > 2000)
      ) {
        return false;
      }
      if (priceRange === "above-2000" && pkg.price <= 2000) return false;

      if (testCountRange === "1-5" && pkg.testCount > 5) return false;
      if (
        testCountRange === "6-8" &&
        (pkg.testCount < 6 || pkg.testCount > 8)
      ) {
        return false;
      }
      if (testCountRange === "9-plus" && pkg.testCount < 9) return false;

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
        case "recommended":
        default:
          return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
    });
  }, [
    searchQuery,
    selectedCategory,
    priceRange,
    testCountRange,
    onlyHomeCollection,
    sortBy,
  ]);

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "All Packages" ||
    priceRange !== "all" ||
    testCountRange !== "all" ||
    onlyHomeCollection;

  const handleResetAll = () => {
    setSearchQuery("");
    setSelectedCategory("All Packages");
    setPriceRange("all");
    setTestCountRange("all");
    setOnlyHomeCollection(false);
    setSortBy("recommended");
  };

  const handleToggleCompare = (pkg: MarketplacePackage) => {
    setComparedIds((prev) => {
      if (prev.includes(pkg.id)) return prev.filter((id) => id !== pkg.id);
      if (prev.length >= 3) return prev;
      return [...prev, pkg.id];
    });
  };

  const comparedPackages = useMemo(
    () => MARKETPLACE_PACKAGES.filter((p) => comparedIds.includes(p.id)),
    [comparedIds]
  );

  const handleCheckPincode = (rawPin: string) => {
    const clean = rawPin.trim();
    setPincode(clean);
    setHasCheckedPincode(true);
    if (!/^[1-9][0-9]{5}$/.test(clean)) {
      setPincodeError(
        "Please enter a valid 6-digit Indian pincode (e.g. 110001)."
      );
      return;
    }
    setPincodeError(null);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const previewPackages = useMemo(() => {
    const featured = MARKETPLACE_PACKAGES.find((p) => p.featured);
    const others = MARKETPLACE_PACKAGES.filter((p) => p.id !== featured?.id);
    return featured ? [featured, ...others.slice(0, 2)] : others.slice(0, 3);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-clip bg-[#FDFDFD] text-[#171717]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#DE2825] focus:px-4 focus:py-2 focus:text-[13px] font-medium text-white"
        >
          Skip to main content
        </a>

        <Header
          onSelectIndividualTests={() =>
            setSelectedCategory("Individual Blood Tests")
          }
        />

        <main id="main-content" className="flex-1">
          <Hero
            previewPackages={previewPackages}
            onInspectPackage={(pkg) => setDetailsPkg(pkg)}
            onJumpToCompare={() => scrollToSection("compare-packages")}
            onJumpToPincode={() => scrollToSection("pincode-checker")}
            onFilterHomeCollection={() => {
              setOnlyHomeCollection(true);
              scrollToSection("discover-packages");
            }}
          />

          {/* Central Package Discovery Section */}
          <section
            id="discover-packages"
            aria-labelledby="discover-packages-heading"
            className="bg-[#FDFDFD] py-16 sm:py-24"
          >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
              <div className="max-w-[680px]">
                <h2
                  id="discover-packages-heading"
                  className="font-semibold tracking-[-0.03em] text-[#171717]"
                  style={{
                    fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)",
                    lineHeight: 1.12,
                  }}
                >
                  Find a health package that fits your needs.
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.6] text-[#737373]">
                  Explore available packages, understand what&apos;s included,
                  and compare your options before booking. Demonstration
                  packages are shown until live lab inventory is connected.
                </p>
              </div>

              <div className="mt-8 space-y-5">
                <CategoryNavigation
                  categories={AVAILABLE_MARKETPLACE_CATEGORIES}
                  selected={selectedCategory}
                  onSelect={setSelectedCategory}
                  countsByCategory={countsByCategory}
                />

                <FilterPanel
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  categories={AVAILABLE_MARKETPLACE_CATEGORIES}
                  selectedCategory={selectedCategory}
                  onSelectCategory={setSelectedCategory}
                  priceRange={priceRange}
                  onPriceRangeChange={setPriceRange}
                  testCountRange={testCountRange}
                  onTestCountRangeChange={setTestCountRange}
                  onlyHomeCollection={onlyHomeCollection}
                  onToggleHomeCollection={setOnlyHomeCollection}
                  sortBy={sortBy}
                  onSortChange={setSortBy}
                  totalMatching={filteredPackages.length}
                  hasActiveFilters={hasActiveFilters}
                  onResetAll={handleResetAll}
                />

                <PackageGrid
                  packages={filteredPackages}
                  comparedIds={comparedIds}
                  checkedArea={checkedArea}
                  checkedPincode={
                    hasCheckedPincode && !pincodeError ? pincode : ""
                  }
                  onViewDetails={(pkg) => setDetailsPkg(pkg)}
                  onToggleCompare={handleToggleCompare}
                  onBookPackage={(pkg) => setBookingPkg(pkg)}
                  onResetAll={handleResetAll}
                />
              </div>
            </div>
          </section>

          <PackageComparison
            allPackages={MARKETPLACE_PACKAGES}
            selectedPackages={comparedPackages}
            checkedArea={checkedArea}
            onToggleCompare={handleToggleCompare}
            onClearCompare={() => setComparedIds([])}
            onBookPackage={(pkg) => setBookingPkg(pkg)}
            onViewDetails={(pkg) => setDetailsPkg(pkg)}
          />

          <PincodeChecker
            pincode={pincode}
            checkedArea={checkedArea}
            validationError={pincodeError}
            hasChecked={hasCheckedPincode}
            onCheckPincode={handleCheckPincode}
          />

          {staticSections}
        </main>

        {/* Sticky Bottom Comparison Action Bar */}
        <AnimatePresence>
          {comparedPackages.length > 0 && (
            <motion.aside
              aria-label="Selected packages for comparison"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.2 }}
              className="fixed bottom-4 left-1/2 z-30 w-[min(100%-1.5rem,42rem)] -translate-x-1/2 rounded-xl border border-[#171717]/15 bg-[#171717]/95 px-4 py-2.5 text-white shadow-xl backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/10 text-[#DE2825]">
                    <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="truncate text-[13px] text-white/85">
                    <strong className="font-semibold text-white">
                      Compare ({comparedPackages.length}/3):
                    </strong>{" "}
                    {comparedPackages.map((p) => p.name).join(" · ")}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    aria-label="Clear selected comparison packages"
                    onClick={() => setComparedIds([])}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-white/75 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href="#compare-packages"
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-[#DE2825] px-3.5 text-[13px] font-medium text-white transition-colors hover:bg-[#C41E1B]"
                  >
                    Compare
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        <PackageDetailsDrawer
          pkg={detailsPkg}
          checkedArea={checkedArea}
          checkedPincode={hasCheckedPincode && !pincodeError ? pincode : ""}
          onClose={() => setDetailsPkg(null)}
          onBookPackage={(pkg) => setBookingPkg(pkg)}
        />

        <BookingDrawer
          key={`${bookingPkg?.id ?? "closed"}-${pincode}`}
          pkg={bookingPkg}
          initialPincode={hasCheckedPincode && !pincodeError ? pincode : ""}
          onClose={() => setBookingPkg(null)}
        />
      </div>
    </MotionConfig>
  );
}
