import type { Metadata } from "next";
import { ContactEnquirySection } from "@/components/sections/ContactEnquirySection";
import { FaqSection } from "@/components/sections/FaqSection";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { CrystalHeadline } from "@/components/ui/CrystalHeadline";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { FINAL_CTA_CONTENT } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Send a project enquiry or explore frequently asked questions about collaborating with PathVision Innovations.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#1C1410] text-[#F5EFE6]">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero Section (matching Home, About, Work & Services) */}
        <section
          aria-labelledby="hero-heading"
          className="relative -mt-[76px] flex min-h-screen flex-col justify-center overflow-hidden bg-[#1C1410] pt-28 pb-28 text-[#F5EFE6] sm:-mt-[84px] sm:pt-32 sm:pb-32"
        >
          <FloatingParticles />

          <svg
            aria-hidden="true"
            viewBox="0 0 1440 720"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-35"
          >
            <path
              d="M-60 440 C 260 290, 520 560, 880 390 C 1140 270, 1300 180, 1520 260"
              fill="none"
              stroke="#47362D"
              strokeWidth="1.5"
            />
            <path
              d="M-60 490 C 280 340, 550 600, 910 430 C 1170 310, 1320 220, 1520 300"
              fill="none"
              stroke="#5C493E"
              strokeWidth="1.2"
            />
            <path
              d="M-60 540 C 300 390, 580 640, 940 470 C 1200 350, 1340 260, 1520 340"
              fill="none"
              stroke="#D9CBB8"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <path
              d="M-60 595 C 320 445, 610 685, 970 515 C 1230 395, 1360 305, 1520 385"
              fill="none"
              stroke="#47362D"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
            <CrystalHeadline
              eyebrow={FINAL_CTA_CONTENT.eyebrow}
              headlineLead="Let's Build Something"
              headlineAccent="Extraordinary."
              description={FINAL_CTA_CONTENT.description}
              primaryCta={{
                label: "Send an Enquiry",
                href: "#enquiry-form",
              }}
              secondaryCta={{
                label: "Explore Our Work",
                href: "/work",
              }}
            />
          </div>

          {/* Curvy wave divider into the warm-beige Enquiry section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 -bottom-px left-0 z-10 w-full overflow-hidden leading-none"
          >
            <svg
              viewBox="0 0 1440 120"
              preserveAspectRatio="none"
              className="block h-14 w-full sm:h-20 lg:h-24"
            >
              <path
                d="M0,48 C320,120 560,0 920,64 C1180,110 1330,86 1440,36 L1440,120 L0,120 Z"
                fill="#F5EFE6"
              />
            </svg>
          </div>
        </section>

        <ContactEnquirySection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
