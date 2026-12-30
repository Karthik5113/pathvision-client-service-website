import { ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { OUR_VALUES_CONTENT } from "@/data/about";

export function OurValuesSection() {
  return (
    <StickyOverlapSection className="z-30">
      <section
        id="our-values"
        aria-labelledby="our-values-heading"
        className="relative bg-[#F5EFE6] py-20 text-[#1C1410] sm:py-24 lg:py-28"
      >
        <SectionCurve fill="#F5EFE6" variant="a" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={OUR_VALUES_CONTENT.eyebrow}
              heading={OUR_VALUES_CONTENT.heading}
              subheading={OUR_VALUES_CONTENT.subheading}
              headingId="our-values-heading"
              tone="light"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {OUR_VALUES_CONTENT.values.map((value, idx) => (
              <Reveal key={value.code} delay={idx * 0.12}>
                <article className="flex h-full flex-col border border-[#D6C7B4] bg-[#EAE0D2] p-7 transition-colors duration-300 hover:border-[#1C1410]">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.2em] text-[#5C493E] tabular-nums">
                      {value.code}
                    </span>
                    <ShieldCheck
                      className="h-4 w-4 text-[#5C493E]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-medium text-[#1C1410]">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C493E]">
                    {value.description}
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
