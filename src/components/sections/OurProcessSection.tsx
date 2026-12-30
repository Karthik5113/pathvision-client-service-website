import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { OUR_PROCESS_CONTENT } from "@/data/about";

export function OurProcessSection() {
  return (
    <StickyOverlapSection className="z-30">
      <section
        id="our-process"
        aria-labelledby="our-process-heading"
        className="relative bg-[#1C1410] py-20 text-[#F5EFE6] sm:py-24 lg:py-28"
      >
        <SectionCurve fill="#1C1410" variant="b" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={OUR_PROCESS_CONTENT.eyebrow}
              heading={OUR_PROCESS_CONTENT.heading}
              subheading={OUR_PROCESS_CONTENT.subheading}
              headingId="our-process-heading"
              tone="dark"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OUR_PROCESS_CONTENT.steps.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.12}>
                <article className="flex h-full flex-col border border-[#47362D] bg-[#251B16] p-7 transition-colors duration-300 hover:border-[#D9CBB8]/60">
                  <span className="text-[11px] font-semibold tracking-[0.2em] text-[#D9CBB8] uppercase">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#F5EFE6]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#CBBBA8]">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
