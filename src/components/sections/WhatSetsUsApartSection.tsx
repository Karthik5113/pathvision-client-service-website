import { Layers } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { WHAT_SETS_US_APART_CONTENT } from "@/data/about";

export function WhatSetsUsApartSection() {
  return (
    <StickyOverlapSection className="z-20">
      <section
        id="what-sets-us-apart"
        aria-labelledby="what-sets-us-apart-heading"
        className="relative bg-[#1C1410] py-20 text-[#F5EFE6] sm:py-24 lg:py-28"
      >
        <SectionCurve fill="#1C1410" variant="b" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={WHAT_SETS_US_APART_CONTENT.eyebrow}
              heading={WHAT_SETS_US_APART_CONTENT.heading}
              subheading={WHAT_SETS_US_APART_CONTENT.subheading}
              headingId="what-sets-us-apart-heading"
              tone="dark"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHAT_SETS_US_APART_CONTENT.pillars.map((pillar, idx) => (
              <Reveal key={pillar.number} delay={idx * 0.12}>
                <article className="flex h-full flex-col justify-between border border-[#47362D] bg-[#251B16] p-8 transition-colors duration-300 hover:border-[#D9CBB8]/60 sm:p-9">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#D9CBB8] uppercase">
                        Pillar {pillar.number}
                      </span>
                      <Layers
                        className="h-4 w-4 text-[#8B7664]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-4 font-serif text-2xl font-medium text-[#F5EFE6] sm:text-3xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#CBBBA8] sm:text-base">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
