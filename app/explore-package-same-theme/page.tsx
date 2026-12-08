import type { Metadata } from "next";
import { PackagesPageClient } from "@/components/packages/PackagesPageClient";
import { PackagesTrustAndFAQ } from "@/components/packages/PackagesTrustAndFAQ";
import { HEALTH_PACKAGES_FAQ } from "@/data/healthPackages";
import { BRAND_NAME, SITE_URL } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Health Checkup Packages (Medical Red & White Edition)",
  description:
    "Explore preventive health checkup packages, compare test inclusions side by side, check pincode availability, and book diagnostic tests online with The Life Savers.",
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    title: `Health Checkup Packages | ${BRAND_NAME}`,
    description:
      "Compare preventive health checkup packages, inspect included tests, validate pincode availability, and book diagnostic services online.",
    url: `${SITE_URL}/packages`,
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_IN",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function ExplorePackageSameThemePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HEALTH_PACKAGES_FAQ.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd),
        }}
      />
      <PackagesPageClient
        variant="doctors"
        brandTitle={BRAND_NAME}
        logoSrc="/images/TLS_-_Logo.png"
        trustAndFaqSection={<PackagesTrustAndFAQ variant="doctors" />}
      />
    </>
  );
}
