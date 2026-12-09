import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://thelifesavers.in"),
};

export default function HealthPackagesLayout({
  children,
}: LayoutProps<"/health-packages">) {
  return (
    <div className="min-h-screen bg-[#FDFDFD] text-[#171717] antialiased selection:bg-[#DE2825]/15 selection:text-[#171717]">
      {children}
    </div>
  );
}
