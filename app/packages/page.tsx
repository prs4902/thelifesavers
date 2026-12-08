import type { Metadata } from "next";
import { PackagesPageClient } from "@/components/packages/PackagesPageClient";
import { PackagesTrustAndFAQ } from "@/components/packages/PackagesTrustAndFAQ";
import { HEALTH_PACKAGES_FAQ } from "@/data/healthPackages";

export const metadata: Metadata = {
  title: "Health Packages & Diagnostic Checkup Bundles",
  description:
    "Explore preventive health checkup packages, compare test inclusions side by side, check pincode availability, and book lab tests online on The Life Savers.",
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
    canonical: "/packages",
  },
  openGraph: {
    title: "Health Packages & Diagnostic Checkup Bundles | The Life Savers",
    description:
      "Compare preventive health checkup packages, inspect included tests, validate pincode availability, and book lab tests online.",
    url: "/packages",
    type: "website",
    siteName: "The Life Savers",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Packages & Diagnostic Checkup Bundles | The Life Savers",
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
        item: "https://example.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Packages",
        item: "https://example.com/packages",
      },
    ],
  };

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Health Packages & Diagnostic Checkup Bundles | The Life Savers",
    url: "https://example.com/packages",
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
        brandTitle="The Life Savers"
        logoSrc="/images/TLS_-_Logo.png"
        trustAndFaqSection={<PackagesTrustAndFAQ />}
      />
    </>
  );
}

