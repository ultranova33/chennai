import type { Metadata, Viewport } from "next";
import { Anek_Tamil, Big_Shoulders, DM_Sans, Yellowtail } from "next/font/google";
import Header from "@/components/Header";
import AutoTransition from "@/components/AutoTransition";
import { InlineScript } from "@/components/InlineScript";
import Mascot from "@/components/Mascot";
import GuideChooser from "@/components/GuideChooser";
import { FestiveBanner, FestiveLayer } from "@/components/Festive";
import { Analytics } from "@vercel/analytics/next";
import { FooterLine } from "@/components/HomeSections";
import { PREFS_SCRIPT } from "@/lib/prefs";
import "./globals.css";

const bigShoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-big-shoulders", display: "swap" });
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-yellowtail", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const anekTamil = Anek_Tamil({ subsets: ["tamil"], axes: ["wdth"], variable: "--font-anek-tamil", display: "swap" });

const SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Chennai · a field guide to the city",
  description: "Food, temples, old theatres, hidden gems and a local guide who replies in Tanglish. A free, clutter-free map of Chennai.",
  openGraph: { title: "CHENNAI · a field guide to the city", description: "Food, temples, old theatres, hidden gems and a local guide who replies in Tanglish.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#EFE2C6" },
    { media: "(prefers-color-scheme: dark)", color: "#151A2E" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="day"
      suppressHydrationWarning
      className={`${bigShoulders.variable} ${yellowtail.variable} ${dmSans.variable} ${anekTamil.variable} h-full antialiased`}
    >
      <head>
        <InlineScript html={PREFS_SCRIPT} />
      </head>
      <body className="min-h-full flex flex-col">
        <AutoTransition />
        <FestiveLayer />
        <Header />
        <FestiveBanner />
        {children}
        <footer className="relative z-10 px-4 md:px-10 pb-8 pr-28 md:pr-36">
          <div className="rule-double" />
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 font-display uppercase tracking-[0.18em] text-[11px] text-ink-soft">
            <FooterLine />
            <span>Map data © OpenStreetMap contributors · Tiles by OpenFreeMap</span>
          </div>
        </footer>
        <Mascot />
        <GuideChooser />
        {/* Page views only, no cookies; active on Vercel, a no-op locally */}
        <Analytics />
      </body>
    </html>
  );
}
