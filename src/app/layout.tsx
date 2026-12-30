import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Cormorant_Garamond, Manrope, Outfit } from "next/font/google";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { BackToTopButton } from "@/components/ui/BackToTopButton";
import { GlobalCursorGlow } from "@/components/ui/GlobalCursorGlow";
import { SITE_METADATA } from "@/data/homepage";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["800", "900"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1c1410",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://pathvision-innovations.example",
  ),
  title: {
    default: SITE_METADATA.title,
    template: "%s | PathVision Innovations",
  },
  description: SITE_METADATA.description,
  keywords: SITE_METADATA.keywords,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_METADATA.brandName,
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: [
      {
        url: "/images/hero-engineering.jpg",
        width: 1408,
        height: 768,
        alt: "PathVision Innovations — Precision R&D, Computer Vision & Embedded Hardware Engineering",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_METADATA.title,
    description: SITE_METADATA.description,
    images: ["/images/hero-engineering.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${manrope.variable} ${outfit.variable} ${barlowCondensed.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#1C1410] text-[#F5EFE6] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-[#F5EFE6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#1C1410]"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <GlobalCursorGlow />
          {children}
          <BackToTopButton />
        </MotionProvider>
      </body>
    </html>
  );
}
