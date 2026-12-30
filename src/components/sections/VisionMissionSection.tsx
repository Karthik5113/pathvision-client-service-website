import { Compass, Target } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { VISION_MISSION_CONTENT } from "@/data/about";

export function VisionMissionSection() {
  const cards = [
    {
      id: "vision",
      icon: Compass,
      data: VISION_MISSION_CONTENT.vision,
    },
    {
      id: "mission",
      icon: Target,
      data: VISION_MISSION_CONTENT.mission,
    },
  ];

  return (
    <StickyOverlapSection className="z-20">
      <section
        id="vision-mission"
        aria-labelledby="vision-mission-heading"
        className="relative bg-[#F5EFE6] py-20 text-[#1C1410] sm:py-24 lg:py-28"
      >
        <SectionCurve fill="#F5EFE6" variant="a" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={VISION_MISSION_CONTENT.eyebrow}
              heading={VISION_MISSION_CONTENT.heading}
              subheading={VISION_MISSION_CONTENT.subheading}
              headingId="vision-mission-heading"
              tone="light"
            />
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {cards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.id} delay={0.1 + idx * 0.12} className="flex">
                  <article
                    id={card.id}
                    className="flex w-full flex-col justify-between border border-[#D6C7B4] bg-[#EAE0D2]/70 p-8 transition-colors duration-300 hover:border-[#1C1410]/45 hover:bg-[#EAE0D2] sm:p-10"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-[#D6C7B4] pb-5">
                        <span className="text-xs font-semibold tracking-[0.22em] text-[#5C493E] uppercase">
                          {card.data.label}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center border border-[#D6C7B4] bg-[#F5EFE6] text-[#1C1410]">
                          <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                        </div>
                      </div>

                      <h3 className="mt-7 font-[family-name:var(--font-cormorant)] text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[#1C1410] sm:text-4xl">
                        {card.data.title}
                      </h3>

                      <p className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base">
                        {card.data.description}
                      </p>
                    </div>

                    <ul className="mt-8 space-y-2.5 border-t border-[#D6C7B4] pt-6">
                      {card.data.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm font-medium text-[#1C1410]/90"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1C1410]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
