import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HEALTH_PACKAGES } from "@/data/healthPackages";
import { BRAND_NAME, SITE_URL } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `Preventive Health Checkup Packages & Blood Tests | ${BRAND_NAME}`,
  description:
    "Book preventive health checkup packages, full body blood tests, thyroid, diabetes HbA1c, liver, kidney & vitamin panels with home sample collection via The Life Savers.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `Preventive Health Checkup Packages & Blood Tests | ${BRAND_NAME}`,
    description:
      "Compare curated diagnostic health checkup packages, check pincode availability, and book lab tests online with The Life Savers.",
    url: `${SITE_URL}/`,
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_IN",
  },
};

export default function Home() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${BRAND_NAME} Diagnostic Health Packages`,
    itemListElement: HEALTH_PACKAGES.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: pkg.name,
      url: `${SITE_URL}/packages/${pkg.slug}`,
    })),
  };

  return (
    <main className="mx-auto max-w-5xl px-6 py-14 sm:py-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
      />

      <header className="flex items-center gap-3">
        <Image
          src="/images/TLS_-_Logo.png"
          alt={BRAND_NAME}
          width={40}
          height={40}
          className="h-10 w-10 rounded-xl border border-red-100 bg-white object-contain p-1 shadow-xs"
        />
        <span className="text-sm font-bold tracking-tight text-[#B91C1C]">
          {BRAND_NAME} • Preventive Diagnostics
        </span>
      </header>

      <h1 className="mt-6 max-w-3xl text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.08]">
        Preventive Health Checkup Packages &amp; Blood Tests Online
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        Compare comprehensive full body checkups, thyroid profiles, diabetes
        HbA1c screenings, liver &amp; kidney function tests, and vitamin panels
        with transparent pricing and home sample collection across supported
        pincodes.
      </p>

      <div className="mt-7 flex flex-wrap gap-3">
        <Link
          href="/packages"
          className="inline-flex min-h-11 items-center rounded-full bg-[#1F212F] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
        >
          Explore Packages (New Page)
        </Link>
        <Link
          href="/explore-package-same-theme"
          className="inline-flex min-h-11 items-center rounded-full bg-gradient-to-r from-[#B91C1C] via-[#DC2626] to-[#EF4444] px-6 py-2.5 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Explore Package same theme
        </Link>
      </div>

      <section aria-labelledby="home-packages-heading" className="mt-14">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="home-packages-heading"
            className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl"
          >
            Popular Diagnostic Checkup Packages
          </h2>
          <Link
            href="/packages"
            className="text-sm font-semibold text-[#B91C1C] underline-offset-4 hover:underline"
          >
            Compare all {HEALTH_PACKAGES.length} packages →
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {HEALTH_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className="flex flex-col justify-between rounded-2xl border border-red-100 bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:border-red-200 hover:shadow-md"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#B91C1C]">
                  {pkg.primaryCategory}
                </p>
                <h3 className="mt-1 text-base font-extrabold text-slate-950">
                  <Link
                    href={`/packages/${pkg.slug}`}
                    className="hover:text-[#DC2626]"
                  >
                    {pkg.name}
                  </Link>
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {pkg.shortDescription}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div>
                  <span className="text-lg font-black text-slate-950">
                    ₹{pkg.price.toLocaleString("en-IN")}
                  </span>
                  <span className="ml-2 text-xs text-slate-500">
                    {pkg.testCount} Tests
                    {pkg.parameterCount ? ` • ${pkg.parameterCount} Params` : ""}
                  </span>
                </div>
                <Link
                  href={`/packages/${pkg.slug}`}
                  className="text-xs font-bold text-[#DC2626] hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
