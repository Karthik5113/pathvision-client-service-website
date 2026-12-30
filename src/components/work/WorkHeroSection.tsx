import { CrystalHeadline } from "@/components/ui/CrystalHeadline";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { WORK_CONTENT } from "@/data/homepage";

export function WorkHeroSection() {
  return (
    <section
      id="work-hero"
      aria-labelledby="hero-heading"
      className="sticky top-0 z-10 -mt-[76px] flex min-h-screen flex-col justify-center overflow-hidden bg-[#1C1410] pt-28 pb-16 text-[#F5EFE6] sm:-mt-[84px] sm:pt-32"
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
    </section>
  );
}
