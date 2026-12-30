import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { TEAM_CONTENT } from "@/data/about";

export function TeamSection() {
  return (
    <StickyOverlapSection className="z-30">
      <section
        id="team"
        aria-labelledby="team-heading"
        className="bg-[#1C1410] py-20 text-[#F5EFE6] shadow-[0_-24px_60px_rgba(28,20,16,0.45)] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={TEAM_CONTENT.eyebrow}
              heading={TEAM_CONTENT.heading}
              subheading={TEAM_CONTENT.subheading}
              headingId="team-heading"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            {TEAM_CONTENT.units.map((unit, idx) => (
              <Reveal key={unit.code} delay={0.08 + idx * 0.1} className="flex">
                <article className="flex w-full flex-col justify-between border border-[#47362D] bg-[#251B16] p-7 transition-colors duration-300 hover:border-[#D9CBB8]/70 hover:bg-[#2E221C] sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-[#47362D] pb-4">
                      <span className="text-xs font-bold tracking-[0.2em] text-[#D9CBB8] uppercase">
                        {unit.code}
                      </span>
                      <span className="text-xs font-medium tracking-[0.14em] text-[#A99785] uppercase">
                        {unit.discipline}
                      </span>
                    </div>

                    <h3 className="mt-6 font-[family-name:var(--font-cormorant)] text-2xl font-medium tracking-[-0.015em] text-[#F5EFE6] sm:text-3xl">
                      {unit.role}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#CBBBA8] sm:text-base">
                      {unit.focus}
                    </p>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2 border-t border-[#47362D]/80 pt-5">
                    {unit.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="border border-[#47362D] bg-[#1C1410] px-3 py-1 text-xs font-medium text-[#D9CBB8]"
                      >
                        {cap}
                      </span>
                    ))}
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
