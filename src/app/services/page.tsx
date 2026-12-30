import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Footer } from "@/components/sections/Footer";
import { Navbar } from "@/components/sections/Navbar";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { SERVICES_CONTENT } from "@/data/homepage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "UI/UX Design & Digital Development, Algorithms & Intelligent Systems, Hardware & Embedded Systems, Research & Development, and Prototyping & Product Development.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#1C1410] text-[#F5EFE6]">
      <Navbar />
      <main id="main-content" className="flex-1">
        <ServicesSection showOverviewLink={false} />

        {/* Extended Technical Scope Breakdown (Beige Alternating Section) */}
        <StickyOverlapSection className="z-40">
          <section className="border-t border-[#D6C7B4] bg-[#F5EFE6] py-16 text-[#1C1410] shadow-[0_-24px_60px_rgba(28,20,16,0.35)] sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-[#1C1410] sm:text-3xl">
                Detailed Engineering Scope
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {SERVICES_CONTENT.items.map((service) => (
                  <div
                    key={service.slug}
                    className="flex flex-col justify-between border border-[#D6C7B4] bg-[#EAE0D2] p-7"
                  >
                    <div>
                      <p className="text-xs font-semibold tracking-[0.2em] text-[#5C493E] uppercase">
                        Discipline {service.number}
                      </p>
                      <h3 className="mt-2 text-xl font-bold text-[#1C1410]">
                        {service.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#5C493E]">
                        {service.extendedOverview}
                      </p>
                    </div>
                    <Link
                      href={`/services/${service.slug}`}
                      className="mt-6 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#1C1410] uppercase transition-colors hover:text-[#5C493E]"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ))}
              </div>

              <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-[#47362D] bg-[#1C1410] p-8 text-[#F5EFE6] sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-[#F5EFE6]">
                    Need a multidisciplinary engineering team?
                  </h3>
                  <p className="mt-1.5 text-sm text-[#CBBBA8]">
                    Structure your technical scope and start a conversation with
                    PathVision Innovations.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-[#F5EFE6] px-6 py-3 text-sm font-semibold text-[#1C1410] transition-colors hover:bg-[#E2D6C5]"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </section>
        </StickyOverlapSection>
      </main>
      <Footer />
    </div>
  );
}
