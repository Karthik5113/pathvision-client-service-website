import type { Metadata } from "next";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { CrystalHeadline } from "@/components/ui/CrystalHeadline";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { WorkDirectory } from "@/components/work/WorkDirectory";
import { WORK_CONTENT } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore PathVision Innovations R&D projects including AgriPulse 360, IMAS, Dravyantra, CarbonnTracer, and Carbonlantis.",
};

export default function WorkPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#1C1410] text-[#F5EFE6]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section
          aria-labelledby="hero-heading"
          className="relative -mt-[76px] overflow-hidden bg-[#1C1410] text-[#F5EFE6] sm:-mt-[84px]"
        >
          <FloatingParticles />

          {/* Hero Viewport (matching Home & About Us) */}
          <div className="relative z-10 flex min-h-screen flex-col justify-center pt-28 pb-16 sm:pt-32">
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
                eyebrow={WORK_CONTENT.eyebrow}
                headlineLead="Turning Technical"
                headlineAccent="Challenges Into Solutions."
                description={WORK_CONTENT.subheading}
                primaryCta={{
                  label: "Explore Projects",
                  href: "#work-projects",
                }}
                secondaryCta={{ label: "Start a Project", href: "/contact" }}
              />
            </div>
          </div>

          {/* Projects Continuing Directly Below Hero in the Same Section */}
          <div
            id="work-projects"
            className="relative z-10 mx-auto max-w-7xl scroll-mt-24 px-6 pb-24 lg:px-8 lg:pb-28"
          >
            <WorkDirectory />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
