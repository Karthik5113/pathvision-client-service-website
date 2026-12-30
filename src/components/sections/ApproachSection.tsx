import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { APPROACH_CONTENT } from "@/data/homepage";

export function ApproachSection() {
  return (
    <StickyOverlapSection className="z-30">
      <section
        id="approach"
        aria-labelledby="approach-heading"
        className="scroll-mt-20 bg-[#1C1410] py-20 text-[#F5EFE6] shadow-[0_-24px_60px_rgba(28,20,16,0.45)] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={APPROACH_CONTENT.eyebrow}
              heading={APPROACH_CONTENT.heading}
              subheading={APPROACH_CONTENT.subheading}
              headingId="approach-heading"
            />
          </Reveal>

          <div className="relative mt-16 hidden lg:block">
            <ol className="relative grid grid-cols-6 gap-5">
              {APPROACH_CONTENT.steps.map((item, index) => {
                const isLast = index === APPROACH_CONTENT.steps.length - 1;
                return (
                  <li key={item.step} className="group flex flex-col">
                    <Reveal delay={index * 0.05}>
                      <div className="flex flex-col items-start">
                        <div className="flex w-full items-center">
                          <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-[#D9CBB8]/60 bg-[#251B16] text-sm font-bold tracking-wider text-[#F5EFE6] tabular-nums transition-all duration-300 group-hover:border-[#F5EFE6] group-hover:bg-[#F5EFE6] group-hover:text-[#1C1410]">
                            {item.step}
                          </div>
                          {!isLast && (
                            <div
                              aria-hidden="true"
                              className="-mr-5 h-px flex-1 bg-gradient-to-r from-[#D9CBB8]/55 to-[#47362D]"
                            />
                          )}
                        </div>

                        <div
                          aria-hidden="true"
                          className="ml-6 h-5 w-px bg-[#47362D] transition-colors duration-300 group-hover:bg-[#F5EFE6]/70"
                        />

                        <div className="min-h-[156px] w-full border border-[#47362D] bg-[#2E221C] p-5 transition-colors duration-300 group-hover:border-[#D9CBB8]">
                          <h3 className="text-base font-bold text-[#F5EFE6]">
                            {item.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#CBBBA8]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </div>

          <div className="relative mt-12 lg:hidden">
            <div
              aria-hidden="true"
              className="absolute top-6 bottom-6 left-5 w-px bg-[#47362D]"
            />

            <ol className="space-y-5">
              {APPROACH_CONTENT.steps.map((item, index) => (
                <li key={item.step} className="relative pl-14">
                  <Reveal delay={index * 0.04}>
                    <span className="absolute top-4 left-0 flex h-10 w-10 items-center justify-center border border-[#D9CBB8]/70 bg-[#251B16] text-xs font-bold text-[#F5EFE6] tabular-nums">
                      {item.step}
                    </span>

                    <div className="border border-[#47362D] bg-[#2E221C] p-5">
                      <h3 className="text-lg font-bold text-[#F5EFE6]">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#CBBBA8]">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
