import type { Metadata } from "next";
import { PackagesPageClient } from "@/components/packages/PackagesPageClient";
import { PackagesTrustAndFAQ } from "@/components/packages/PackagesTrustAndFAQ";
import { HEALTH_PACKAGES, HEALTH_PACKAGES_FAQ } from "@/data/healthPackages";
import { BRAND_NAME, SITE_URL } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Health Checkup Packages & Full Body Blood Tests",
  description:
    "Explore preventive health checkup packages, full body checkups, thyroid, diabetes HbA1c, liver, kidney & vitamin blood test bundles. Compare inclusions and book online with The Life Savers.",
  keywords: [
    "health checkup packages",
    "full body health checkup",
    "diagnostic test bundles",
    "blood test online booking",
    "preventive health screening",
    "home sample collection",
    "thyroid profile test",
    "diabetes care package",
    "The Life Savers",
  ],
  alternates: {
    canonical: "/packages",
  },
  openGraph: {
    title: `Health Checkup Packages & Full Body Blood Tests | ${BRAND_NAME}`,
    description:
      "Compare preventive health checkup packages, inspect included tests, check pincode availability, and book diagnostic tests online.",
    url: `${SITE_URL}/packages`,
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: `Health Checkup Packages & Full Body Blood Tests | ${BRAND_NAME}`,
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

export default function PackagesPage() {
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
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: `Health Checkup Packages & Full Body Blood Tests | ${BRAND_NAME}`,
    url: `${SITE_URL}/packages`,
    description:
      "Explore preventive health checkup packages, compare test inclusions, check location availability, and book diagnostic tests online.",
    inLanguage: "en-IN",
    publisher: {
      "@type": "MedicalOrganization",
      name: BRAND_NAME,
      url: SITE_URL,
    },
  };

  const offerCatalogJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Preventive Health Checkup Packages",
    itemListElement: HEALTH_PACKAGES.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/packages/${pkg.slug}`,
      item: {
        "@type": "Product",
        name: pkg.name,
        description: pkg.shortDescription,
        category: pkg.primaryCategory,
        url: `${SITE_URL}/packages/${pkg.slug}`,
        offers: {
          "@type": "Offer",
          price: pkg.price,
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/packages/${pkg.slug}`,
        },
      },
    })),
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
          __html: JSON.stringify([
            breadcrumbJsonLd,
            webPageJsonLd,
            offerCatalogJsonLd,
            faqJsonLd,
          ]),
        }}
      />
      <PackagesPageClient
        brandTitle={BRAND_NAME}
        logoSrc="/images/TLS_-_Logo.png"
        trustAndFaqSection={<PackagesTrustAndFAQ />}
      />
    </>
  );
}
