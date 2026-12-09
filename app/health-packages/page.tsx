import type { Metadata } from "next";
import { FAQ } from "@/components/marketplace/FAQ";
import { Footer } from "@/components/marketplace/Footer";
import { HealthPackagesMarketplace } from "@/components/marketplace/HealthPackagesMarketplace";
import { HowItWorks } from "@/components/marketplace/HowItWorks";
import { TrustSection } from "@/components/marketplace/TrustSection";
import {
  MARKETPLACE_FAQS,
  MARKETPLACE_PACKAGES,
} from "@/data/healthPackagesMarketplace";

export const metadata: Metadata = {
  title: "Health Checkup Packages in India | Compare & Book Lab Tests",
  description:
    "Discover preventive health checkup packages, inspect included blood tests, compare prices, check pincode availability, and book diagnostic tests online with The Life Savers.",
  keywords: [
    "health checkup packages in India",
    "full body checkup packages",
    "online health checkup booking",
    "blood test packages",
    "diagnostic test packages",
    "preventive health checkup",
    "health packages with home sample collection",
    "The Life Savers",
  ],
  alternates: {
    canonical: "/health-packages",
  },
  openGraph: {
    title: "Health Checkup Packages | The Life Savers",
    description:
      "Discover diagnostic health packages, explore included tests, compare prices, and check booking availability with The Life Savers.",
    url: "https://thelifesavers.in/health-packages",
    type: "website",
    siteName: "The Life Savers",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Health Checkup Packages | The Life Savers",
    description:
      "Compare preventive health checkup packages, inspect included tests, and check pincode availability.",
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

export default function HealthPackagesPage() {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "The Life Savers",
    url: "https://thelifesavers.in",
    logo: "https://thelifesavers.in/images/TLS_-_Logo.png",
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "The Life Savers",
    url: "https://thelifesavers.in",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://thelifesavers.in/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Health Packages",
        item: "https://thelifesavers.in/health-packages",
      },
    ],
  };

  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "The Life Savers Health Checkup Packages (Demonstration Listings)",
    url: "https://thelifesavers.in/health-packages",
    numberOfItems: MARKETPLACE_PACKAGES.length,
    itemListElement: MARKETPLACE_PACKAGES.map((pkg, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: pkg.name,
        description: pkg.shortDescription,
        provider: {
          "@type": "Organization",
          name: "The Life Savers Partner Laboratory Network",
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "INR",
          price: pkg.price,
          availability: "https://schema.org/InStock",
        },
      },
    })),
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MARKETPLACE_FAQS.map((item) => ({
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
            organizationJsonLd,
            websiteJsonLd,
            breadcrumbJsonLd,
            itemListJsonLd,
            faqJsonLd,
          ]),
        }}
      />
      <HealthPackagesMarketplace
        staticSections={
          <>
            <HowItWorks />
            <TrustSection />
            <FAQ />
            <Footer />
          </>
        }
      />
    </>
  );
}
