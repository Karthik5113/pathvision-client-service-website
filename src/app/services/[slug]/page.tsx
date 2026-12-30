import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServiceModelMockup } from "@/components/services/ServiceModelMockup";
import { CrystalHeadline } from "@/components/ui/CrystalHeadline";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { Reveal } from "@/components/ui/Reveal";
import { SERVICES_CONTENT } from "@/data/homepage";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return SERVICES_CONTENT.items.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_CONTENT.items.find((item) => item.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: service.title,
    description: service.summary,
  };
}

export default function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#1C1410] text-[#F5EFE6]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<div className="min-h-[70vh] bg-[#1C1410]" />}>
          <ServiceDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

async function ServiceDetailContent({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const serviceIndex = SERVICES_CONTENT.items.findIndex(
    (item) => item.slug === slug,
  );

  if (serviceIndex === -1) {
    notFound();
  }

  const service = SERVICES_CONTENT.items[serviceIndex];
  const prevService =
    SERVICES_CONTENT.items[
      (serviceIndex - 1 + SERVICES_CONTENT.items.length) %
        SERVICES_CONTENT.items.length
    ];
  const nextService =
    SERVICES_CONTENT.items[(serviceIndex + 1) % SERVICES_CONTENT.items.length];

  const ampIndex = service.title.indexOf("&");
  const headlineLead =
    ampIndex !== -1 ? service.title.slice(0, ampIndex + 1).trim() : service.shortTitle;
  const headlineAccent =
    ampIndex !== -1 ? service.title.slice(ampIndex + 1).trim() : service.title;

  return (
    <>
      {/* Hero Section (matching Home, About & Work pages) */}
      <section
        aria-labelledby="hero-heading"
        className="relative -mt-[76px] flex min-h-screen flex-col justify-center overflow-hidden bg-[#1C1410] pt-28 pb-28 text-[#F5EFE6] sm:-mt-[84px] sm:pt-32 sm:pb-32"
      >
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

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
          <CrystalHeadline
            eyebrow={`DISCIPLINE ${service.number} — ${service.shortTitle.toUpperCase()}`}
            headlineLead={headlineLead}
            headlineAccent={headlineAccent}
            description={service.summary}
            primaryCta={{
              label: "Explore Capabilities",
              href: "#service-details",
            }}
            secondaryCta={{
              label: "Discuss This Service",
              href: "/contact",
            }}
          />
        </div>

        {/* Curvy wave divider into the beige section */}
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

      {/* Discipline Overview & Capabilities (Warm Beige) */}
      <section
        id="service-details"
        className="relative bg-[#F5EFE6] pt-12 pb-24 text-[#1C1410] sm:pt-16 sm:pb-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 pb-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#5C493E] uppercase">
                Technical Approach
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1410] sm:text-4xl">
                {service.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#47362D] sm:text-lg">
                {service.extendedOverview}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border border-[#1C1410] bg-[#1C1410] px-6 py-3 text-sm font-semibold text-[#F5EFE6] transition-colors hover:bg-[#33251E]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 border border-[#B8A58E] px-6 py-3 text-sm font-semibold text-[#1C1410] transition-colors hover:border-[#1C1410]"
                >
                  <span>View Related Work</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="lg:col-span-6">
              <ServiceModelMockup slug={service.slug} title={service.title} />
            </Reveal>
          </div>

          <div className="grid grid-cols-1 gap-12 border-t border-[#D6C7B4] pt-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.22em] text-[#5C493E] uppercase">
                Core Capabilities
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium text-[#1C1410] sm:text-4xl">
                What This Discipline Delivers
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base">
                Every engagement is structured around measurable technical
                milestones—moving from architecture and feasibility into
                reliable, testable deliverables.
              </p>
            </Reveal>

            <div className="lg:col-span-7">
              <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {service.capabilities.map((capability, idx) => (
                  <li key={capability}>
                    <Reveal
                      delay={idx * 0.14}
                      className="flex h-full items-start gap-3 border border-[#D6C7B4] bg-[#EAE0D2] p-5"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#47362D]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#5C493E] uppercase">
                          0{idx + 1}
                        </p>
                        <p className="mt-1 text-base font-semibold text-[#1C1410]">
                          {capability}
                        </p>
                      </div>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Previous / Next Service Navigation */}
          <Reveal className="mt-14 flex flex-col justify-between gap-4 border-t border-[#D6C7B4] pt-8 sm:flex-row sm:items-center">
            <Link
              href={`/services/${prevService.slug}`}
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#5C493E] transition-colors hover:text-[#1C1410]"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover:-translate-x-1"
                aria-hidden="true"
              />
              <span>
                <span className="block text-[11px] tracking-[0.16em] uppercase opacity-75">
                  Previous ({prevService.number})
                </span>
                <span className="font-semibold text-[#1C1410]">
                  {prevService.title}
                </span>
              </span>
            </Link>

            <Link
              href={`/services/${nextService.slug}`}
              className="group inline-flex items-center gap-3 text-right text-sm font-medium text-[#5C493E] transition-colors hover:text-[#1C1410] sm:self-end"
            >
              <span>
                <span className="block text-[11px] tracking-[0.16em] uppercase opacity-75">
                  Next ({nextService.number})
                </span>
                <span className="font-semibold text-[#1C1410]">
                  {nextService.title}
                </span>
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        {/* Curvy wave divider into Footer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 -bottom-px left-0 z-10 w-full overflow-hidden leading-none"
        >
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="block h-12 w-full sm:h-16"
          >
            <path
              d="M0,32 C360,96 760,0 1120,56 C1280,80 1380,68 1440,36 L1440,100 L0,100 Z"
              fill="#1C1410"
            />
          </svg>
        </div>
      </section>
    </>
  );
}
