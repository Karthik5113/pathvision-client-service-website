import { CrystalHeadline } from "@/components/ui/CrystalHeadline";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { ABOUT_OVERVIEW_CONTENT } from "@/data/about";

export function AboutOverviewSection() {
  return (
    <section
      id="company-overview"
      aria-labelledby="hero-heading"
      className="sticky top-0 z-10 -mt-[76px] flex min-h-screen flex-col justify-center overflow-hidden bg-[#1C1410] pt-28 pb-16 text-[#F5EFE6] sm:-mt-[84px] sm:pt-32"
    >
      {/* Animated floating particles & ambient espresso backdrop */}
      <FloatingParticles />

      {/* Subtle flowing architectural contour waves */}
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

      {/* Center-Aligned About Hero Text Forming From Minute Crystals */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <CrystalHeadline
          eyebrow={ABOUT_OVERVIEW_CONTENT.eyebrow}
          headlineLead="Where Innovation Meets"
          headlineAccent="Engineering."
          description={ABOUT_OVERVIEW_CONTENT.lead}
          primaryCta={{ label: "Vision & Mission", href: "#vision-mission" }}
          secondaryCta={{ label: "What Sets Us Apart", href: "#what-sets-us-apart" }}
        />
      </div>
    </section>
  );
}
