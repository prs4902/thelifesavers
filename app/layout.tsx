import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BRAND_NAME, SITE_URL } from "@/data/siteConfig";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `Preventive Health Checkup Packages & Blood Tests | ${BRAND_NAME}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description:
    "Explore preventive health checkup packages, full body checkups, thyroid, diabetes, liver, kidney & vitamin blood test bundles with home sample collection via The Life Savers.",
  keywords: [
    "The Life Savers",
    "health checkup packages",
    "full body checkup package",
    "blood test online booking",
    "preventive health screening India",
    "home sample collection blood test",
    "thyroid profile TSH T3 T4 test",
    "diabetes HbA1c package",
    "lipid profile liver kidney function test",
  ],
  applicationName: BRAND_NAME,
  authors: [{ name: BRAND_NAME, url: SITE_URL }],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  category: "Healthcare & Diagnostics",
  openGraph: {
    type: "website",
    siteName: BRAND_NAME,
    locale: "en_IN",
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

export const viewport: Viewport = {
  themeColor: "#fff5f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    name: BRAND_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/images/TLS_-_Logo.png`,
    sameAs: ["https://www.thelifesavers.in"],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND_NAME,
    url: SITE_URL,
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fffafa] text-[#101018]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd, websiteJsonLd]),
          }}
        />
        {children}
      </body>
    </html>
  );
}
