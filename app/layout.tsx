import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  metadataBase: new URL("https://example.com"),
  title: {
    default: "Preventive Lab Tests & Checkup Bundles | The Life Savers",
    template: "%s | The Life Savers",
  },
  description:
    "Explore preventive health checkup packages, compare diagnostic test inclusions, check location availability, and book lab tests online with The Life Savers.",
  applicationName: "The Life Savers",
  authors: [{ name: "The Life Savers", url: "https://example.com" }],
  openGraph: {
    type: "website",
    siteName: "The Life Savers",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#fff5f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fffafa] text-[#101018]">
        {children}
      </body>
    </html>
  );
}
