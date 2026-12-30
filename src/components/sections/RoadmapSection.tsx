import { CalendarDays } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { ROADMAP_CONTENT } from "@/data/about";

export function RoadmapSection() {
  return (
    <StickyOverlapSection className="z-40">
      <section
        id="roadmap"
        aria-labelledby="roadmap-heading"
        className="border-y border-[#D6C7B4] bg-[#F5EFE6] py-20 text-[#1C1410] shadow-[0_-24px_60px_rgba(28,20,16,0.35)] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow={ROADMAP_CONTENT.eyebrow}
              heading={ROADMAP_CONTENT.heading}
              subheading={ROADMAP_CONTENT.subheading}
              headingId="roadmap-heading"
              align="center"
              tone="light"
            />
          </Reveal>

          {/* Center-Spine Alternating Stepped Timeline (matching reference theme) */}
          <div className="relative mt-16 lg:mt-20">
            {/* Top cap & continuous vertical center spine on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-[#5C493E]/55 lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 left-1/2 hidden h-1 w-6 -translate-x-1/2 bg-[#1C1410] lg:block"
            />

            {/* Mobile/Tablet left spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 bottom-0 left-3 w-px bg-[#5C493E]/45 lg:hidden"
            />

            <ol className="space-y-12 lg:space-y-16">
              {ROADMAP_CONTENT.milestones.map((milestone, index) => {
                const isLeft = milestone.side === "left";

                return (
                  <li
                    key={milestone.phase}
                    className="relative grid grid-cols-1 items-start lg:grid-cols-2"
                  >
                    {/* Center anchor square node (Desktop) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-8 left-1/2 z-10 hidden -translate-x-1/2 items-center lg:flex"
                    >
                      {/* Stepped L-connector branch pointing to active side */}
                      {isLeft ? (
                        <div className="flex items-center">
                          <span className="h-px w-12 border-t border-dotted border-[#5C493E]" />
                          <span className="-mt-4 h-4 w-px border-l border-dotted border-[#5C493E]" />
                          <span className="-mt-8 h-px w-10 border-t border-dotted border-[#5C493E]" />
                          <span className="h-2.5 w-2.5 bg-[#1C1410]" />
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <span className="h-2.5 w-2.5 bg-[#1C1410]" />
                          <span className="h-px w-10 border-t border-dotted border-[#5C493E]" />
                          <span className="mt-4 h-4 w-px border-r border-dotted border-[#5C493E]" />
                          <span className="mt-8 h-px w-12 border-t border-dotted border-[#5C493E]" />
                        </div>
                      )}
                    </div>

                    {/* Mobile/Tablet anchor node */}
                    <span
                      aria-hidden="true"
                      className="absolute top-2.5 left-3 z-10 h-2.5 w-2.5 -translate-x-1/2 bg-[#1C1410] lg:hidden"
                    />

                    {/* Milestone Content Block */}
                    <div
                      className={`pl-9 lg:pl-0 ${
                        isLeft
                          ? "lg:col-start-1 lg:pr-24 lg:text-left"
                          : "lg:col-start-2 lg:pl-24 lg:text-left"
                      }`}
                    >
                      <Reveal delay={0.06 + index * 0.08}>
                        <div className="inline-flex items-center gap-3">
                          <span className="font-[family-name:var(--font-cormorant)] text-3xl font-semibold tracking-tight text-[#1C1410] sm:text-4xl">
                            {milestone.phase}
                          </span>
                        </div>
                        <h3 className="mt-1 text-sm font-semibold tracking-[0.14em] text-[#5C493E] uppercase">
                          {milestone.title}
                        </h3>
                      </Reveal>

                      <ul className="mt-6 space-y-5">
                        {milestone.entries.map((entry, entryIdx) => (
                          <li key={entry}>
                            <Reveal delay={0.1 + index * 0.08 + entryIdx * 0.06}>
                              <div className="flex items-start gap-4">
                                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#D6C7B4] bg-[#EAE0D2] text-[#1C1410]">
                                  <CalendarDays
                                    className="h-4 w-4"
                                    strokeWidth={1.6}
                                    aria-hidden="true"
                                  />
                                </div>
                                <p className="text-sm leading-relaxed text-[#5C493E] sm:text-base">
                                  {entry}
                                </p>
                              </div>
                            </Reveal>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
