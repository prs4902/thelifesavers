import type { Metadata } from "next";
import { PackagesPageClient } from "@/components/packages/PackagesPageClient";
import { PackagesTrustAndFAQ } from "@/components/packages/PackagesTrustAndFAQ";
import { HEALTH_PACKAGES_FAQ } from "@/data/healthPackages";

export const metadata: Metadata = {
  title: "Explore Package same theme",
  description:
    "Physician-curated preventive health checkup packages, side-by-side test comparisons, pincode availability checks, and diagnostic lab booking.",
  keywords: [
    "health checkup packages",
    "diagnostic test bundles",
    "full body health checkup",
    "blood test online booking",
    "preventive health screening",
    "home sample collection",
    "The Life Savers",
  ],
  alternates: {
    canonical: "/explore-package-same-theme",
  },
  openGraph: {
    title: "Explore Package same theme | The Life Savers",
    description:
      "Compare preventive health checkup packages, inspect included tests, validate pincode availability, and book diagnostic services online.",
    url: "/explore-package-same-theme",
    type: "website",
    siteName: "The Life Savers",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Explore Package same theme | The Life Savers",
    description:
      "Explore preventive health checkup packages, compare included tests, and book diagnostic services online.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

export default function ExplorePackageSameThemePage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://example.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Explore Package same theme",
        item: "https://example.com/explore-package-same-theme",
      },
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Explore Package same theme | The Life Savers",
    url: "https://example.com/explore-package-same-theme",
    description:
      "Explore preventive health checkup packages, compare test inclusions, check location availability, and book diagnostic tests online.",
    inLanguage: "en-IN",
    publisher: {
      "@type": "Organization",
      name: "The Life Savers",
      url: "https://example.com",
    },
  };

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
          __html: JSON.stringify([breadcrumbJsonLd, webPageJsonLd, faqJsonLd]),
        }}
      />
      <PackagesPageClient
        variant="doctors"
        brandTitle="The Life Savers"
        logoSrc="/images/TLS_-_Logo.png"
        trustAndFaqSection={<PackagesTrustAndFAQ variant="doctors" />}
      />
    </>
  );
}
