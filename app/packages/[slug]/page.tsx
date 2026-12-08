import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FlaskConical,
  Home,
  ShieldAlert,
  UtensilsCrossed,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PackageDetailBookingAction } from "@/components/packages/PackageDetailBookingAction";
import {
  HEALTH_PACKAGES,
  HEALTH_PACKAGES_FAQ,
} from "@/data/healthPackages";
import { BRAND_NAME, SITE_URL } from "@/data/siteConfig";

export function generateStaticParams() {
  return HEALTH_PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/packages/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const pkg = HEALTH_PACKAGES.find((p) => p.slug === slug);

  if (!pkg) {
    return {
      title: "Package Not Found",
    };
  }

  const testNames = pkg.includedTestGroups.flatMap((g) =>
    g.tests.map((t) => t.name)
  );
  const paramSuffix = pkg.parameterCount
    ? ` (${pkg.parameterCount} Parameters)`
    : "";

  return {
    title: `${pkg.name}${paramSuffix} — ₹${pkg.price.toLocaleString("en-IN")}`,
    description: `${pkg.shortDescription} Includes ${pkg.testCount} tests (${testNames
      .slice(0, 5)
      .join(", ")}). Book online with ${BRAND_NAME}.`,
    keywords: [
      pkg.name,
      pkg.primaryCategory,
      ...pkg.categories,
      ...testNames,
      `${pkg.name} price`,
      "home sample collection",
      BRAND_NAME,
    ],
    alternates: {
      canonical: `/packages/${pkg.slug}`,
    },
    openGraph: {
      title: `${pkg.name} | ${BRAND_NAME}`,
      description: pkg.shortDescription,
      url: `${SITE_URL}/packages/${pkg.slug}`,
      type: "website",
      siteName: BRAND_NAME,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: `${pkg.name} — ₹${pkg.price.toLocaleString("en-IN")} | ${BRAND_NAME}`,
      description: pkg.shortDescription,
    },
  };
}

export default async function PackageDetailPage({
  params,
}: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  const pkg = HEALTH_PACKAGES.find((p) => p.slug === slug);

  if (!pkg) notFound();

  const relatedPackages = HEALTH_PACKAGES.filter((p) => p.id !== pkg.id).slice(
    0,
    3
  );

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pkg.name,
    description: pkg.shortDescription,
    category: pkg.primaryCategory,
    brand: {
      "@type": "Brand",
      name: BRAND_NAME,
    },
    url: `${SITE_URL}/packages/${pkg.slug}`,
    offers: {
      "@type": "Offer",
      price: pkg.price,
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/packages/${pkg.slug}`,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Health Packages",
        item: `${SITE_URL}/packages`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: pkg.name,
        item: `${SITE_URL}/packages/${pkg.slug}`,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HEALTH_PACKAGES_FAQ.slice(0, 4).map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <main className="mx-auto max-w-4xl px-5 py-12 sm:px-6 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([productJsonLd, breadcrumbJsonLd, faqJsonLd]),
        }}
      />

      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-500">
        <Link href="/" className="hover:text-slate-900">
          Home
        </Link>
        <span>/</span>
        <Link href="/packages" className="hover:text-slate-900">
          Packages
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900">{pkg.name}</span>
      </nav>

      <header className="rounded-3xl border border-red-100 bg-white p-6 shadow-xs sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-block rounded-full bg-[#FEE2E2] px-3 py-1 text-xs font-bold text-[#B91C1C]">
            {pkg.primaryCategory}
          </span>
          <Link
            href="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-950"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Health Packages
          </Link>
        </div>

        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
          {pkg.name}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
          {pkg.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <div className="flex items-baseline gap-2.5">
              <span className="text-3xl font-black text-slate-950">
                ₹{pkg.price.toLocaleString("en-IN")}
              </span>
              {pkg.originalPrice && pkg.originalPrice > pkg.price && (
                <span className="text-sm text-slate-400 line-through">
                  ₹{pkg.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              {pkg.collectionChargeNote}
            </p>
          </div>

          <PackageDetailBookingAction pkg={pkg} />
        </div>
      </header>

      {/* Key Package Facts */}
      <section aria-label="Package overview" className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <FlaskConical className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            Tests Included
          </p>
          <p className="mt-1 text-sm font-bold text-slate-950">
            {pkg.testCount} Tests
            {pkg.parameterCount ? ` • ${pkg.parameterCount} Params` : ""}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <UtensilsCrossed className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            Fasting
          </p>
          <p className="mt-1 text-sm font-bold text-slate-950">
            {pkg.fastingRequired ? "8–10 hrs fasting" : "Not required"}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <Clock className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            Reports
          </p>
          <p className="mt-1 text-sm font-bold text-slate-950">
            {pkg.reportTimeframe ?? "Lab dependent"}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <Home className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
            Collection
          </p>
          <p className="mt-1 text-sm font-bold text-slate-950">
            {pkg.homeCollectionAvailable ? "Home Visit Available" : "Lab Visit"}
          </p>
        </div>
      </section>

      {/* Complete Included Tests Breakdown */}
      <section aria-labelledby="package-tests-heading" className="mt-10">
        <h2
          id="package-tests-heading"
          className="text-xl font-extrabold text-slate-950"
        >
          Included Tests &amp; Biomarkers ({pkg.testCount})
        </h2>
        <div className="mt-4 space-y-4">
          {pkg.includedTestGroups.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <h3 className="text-base font-bold text-slate-950">
                  {group.category}
                </h3>
                <span className="rounded-full bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-bold text-[#B91C1C]">
                  {group.tests.length}{" "}
                  {group.tests.length === 1 ? "Test" : "Tests"}
                </span>
              </div>
              <ul className="mt-3 space-y-3">
                {group.tests.map((test) => (
                  <li key={test.name} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {test.name}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {test.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Preparation */}
      <section
        aria-labelledby="package-prep-heading"
        className="mt-8 rounded-2xl border border-red-100 bg-[#FEF2F2] p-5"
      >
        <h2
          id="package-prep-heading"
          className="flex items-center gap-2 text-base font-bold text-slate-950"
        >
          <ShieldAlert className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
          Preparation Guidelines
        </h2>
        <p className="mt-1.5 text-xs font-semibold text-slate-800">
          {pkg.fastingInfo}
        </p>
        <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-700">
          {pkg.preparationInstructions.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
      </section>

      {/* Related Packages for Internal Linking */}
      <section aria-labelledby="related-packages-heading" className="mt-12">
        <h2
          id="related-packages-heading"
          className="text-lg font-extrabold text-slate-950"
        >
          More Health Checkup Packages
        </h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {relatedPackages.map((rel) => (
            <Link
              key={rel.id}
              href={`/packages/${rel.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-red-200 hover:shadow-sm"
            >
              <p className="text-[11px] font-bold uppercase text-[#B91C1C]">
                {rel.primaryCategory}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-950">
                {rel.name}
              </p>
              <p className="mt-2 text-xs font-semibold text-slate-600">
                ₹{rel.price.toLocaleString("en-IN")} • {rel.testCount} Tests
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
