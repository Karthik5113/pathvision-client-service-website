import { ArrowRight, Handshake } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { COLLABORATION_CONTENT } from "@/data/homepage";

export function CollaborationSection() {
  return (
    <StickyOverlapSection className="z-40">
      <section
        id="collaborations"
        aria-labelledby="collaborations-heading"
        className="scroll-mt-20 border-y border-[#D6C7B4] bg-[#F5EFE6] py-20 text-[#1C1410] shadow-[0_-24px_60px_rgba(28,20,16,0.35)] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <SectionHeader
                eyebrow={COLLABORATION_CONTENT.eyebrow}
                heading={COLLABORATION_CONTENT.heading}
                subheading={COLLABORATION_CONTENT.description}
                headingId="collaborations-heading"
                tone="light"
              />

              <div className="mt-8 border border-[#D6C7B4] bg-[#EAE0D2] p-6">
                <div className="flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-[#5C493E] uppercase">
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  <span>{COLLABORATION_CONTENT.partnerInvite.label}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[#1C1410]">
                  {COLLABORATION_CONTENT.partnerInvite.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5C493E]">
                  {COLLABORATION_CONTENT.partnerInvite.body}
                </p>
                <a
                  href={COLLABORATION_CONTENT.partnerInvite.ctaHref}
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#1C1410] transition-colors hover:text-[#5C493E]"
                >
                  <span>{COLLABORATION_CONTENT.partnerInvite.ctaLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>

            <div className="space-y-4 lg:col-span-7">
              {COLLABORATION_CONTENT.pillars.map((pillar, index) => (
                <Reveal key={pillar.code} delay={index * 0.06}>
                  <article className="group border border-[#D6C7B4] bg-[#EAE0D2]/75 p-6 transition-colors duration-300 hover:border-[#1C1410] sm:p-7">
                    <div className="flex items-start gap-5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#D6C7B4] bg-[#F5EFE6] text-xs font-bold text-[#5C493E] tabular-nums transition-colors group-hover:border-[#1C1410]">
                        {pillar.code}
                      </span>
                      <div>
                        <h3 className="text-lg font-bold text-[#1C1410]">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#5C493E]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
