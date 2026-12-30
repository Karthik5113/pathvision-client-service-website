import type { Metadata } from "next";
import { AboutOverviewSection } from "@/components/sections/AboutOverviewSection";
import { ClientReviewsSection } from "@/components/sections/ClientReviewsSection";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { OurProcessSection } from "@/components/sections/OurProcessSection";
import { OurValuesSection } from "@/components/sections/OurValuesSection";
import { VisionMissionSection } from "@/components/sections/VisionMissionSection";
import { WhatSetsUsApartSection } from "@/components/sections/WhatSetsUsApartSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Explore PathVision Innovations — our company overview, vision, mission, values, engineering process, and client reviews.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#1C1410] text-[#F5EFE6]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <AboutOverviewSection />
        <VisionMissionSection />
        <WhatSetsUsApartSection />
        <OurValuesSection />
        <OurProcessSection />
        <ClientReviewsSection />
      </main>
      <Footer />
    </div>
  );
}
