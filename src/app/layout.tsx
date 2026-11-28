import type { Metadata, Viewport } from "next";
import { Anek_Tamil, Big_Shoulders, DM_Sans, Yellowtail } from "next/font/google";
import Header from "@/components/Header";
import AutoTransition from "@/components/AutoTransition";
import { InlineScript } from "@/components/InlineScript";
import Mascot from "@/components/Mascot";
import { FooterLine } from "@/components/HomeSections";
import { PREFS_SCRIPT } from "@/lib/prefs";
import "./globals.css";

const bigShoulders = Big_Shoulders({ subsets: ["latin"], variable: "--font-big-shoulders", display: "swap" });
const yellowtail = Yellowtail({ weight: "400", subsets: ["latin"], variable: "--font-yellowtail", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const anekTamil = Anek_Tamil({ subsets: ["tamil"], axes: ["wdth"], variable: "--font-anek-tamil", display: "swap" });

export const metadata: Metadata = {
  title: "Chennai — city field guide",
  description: "A clutter-free field guide to Chennai: live map, must-visits, hidden gems, food, culture and cinema.",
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
        <Header />
        {children}
        <footer className="relative z-10 px-4 md:px-10 pb-8 pr-28 md:pr-36">
          <div className="rule-double" />
          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 font-display uppercase tracking-[0.18em] text-[11px] text-ink-soft">
            <FooterLine />
            <span>Map data © OpenStreetMap contributors · Tiles by OpenFreeMap</span>
          </div>
        </footer>
        <Mascot />
      </body>
    </html>
  );
}
