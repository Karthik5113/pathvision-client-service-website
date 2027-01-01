"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { ABOUT_CONTENT, HERO_CONTENT } from "@/data/homepage";

const DISCIPLINE_DETAILS = [
  "Frame the operational constraints, user needs, and measurable success criteria before writing code or laying out hardware.",
  "Evaluate algorithms, sensor modalities, and system architectures through structured feasibility checks.",
  "Architect modular software, intelligent pipelines, and embedded electronics built to integrate cleanly.",
  "Build working software platforms, vision models, and custom firmware in iterative engineering sprints.",
  "Validate performance under realistic conditions and refine reliability toward deployment readiness.",
];

export function AboutSection() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <StickyOverlapSection className="z-20">
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative bg-[#F5EFE6] py-20 text-[#1C1410] sm:py-24 lg:py-28"
      >
        <SectionCurve fill="#F5EFE6" variant="a" />
        <div
          data-crystal-stage="about"
          className="mx-auto max-w-7xl px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Editorial About Highlight Card + Core Engineering Pillars */}
            <div className="lg:col-span-5">
              <Reveal delay={0.05}>
                <div className="border border-[#D6C7B4] bg-[#1C1410] p-7 text-[#F5EFE6] sm:p-8">
                  <p className="text-xs font-semibold tracking-[0.22em] text-[#D9CBB8] uppercase">
                    Inside PathVision Innovations
                  </p>
                  <Reveal delay={0.12}>
                    <h3 className="mt-3 font-[family-name:var(--font-cormorant)] text-3xl leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFE6] sm:text-4xl">
                      Built for Real World Impact, Not Just Ideas.
                    </h3>
                  </Reveal>
                  <Reveal delay={0.2}>
                    <p className="mt-4 text-sm leading-relaxed text-[#D9CBB8] sm:text-base">
                      From early feasibility research to deployed hardware and
                      intelligent software, see the vision, engineering culture,
                      and standards that shape every system we deliver.
                    </p>
                  </Reveal>
                  <Reveal delay={0.28}>
                    <div className="mt-6 space-y-3 border-t border-[#47362D] pt-5 text-xs leading-relaxed text-[#EAE0D2] sm:text-sm">
                      <p>
                        <span className="font-semibold text-[#F5EFE6]">
                          Unified Engineering Team:
                        </span>{" "}
                        Design, software, AI, and embedded hardware working
                        together from day one.
                      </p>
                      <p>
                        <span className="font-semibold text-[#F5EFE6]">
                          Practical Execution:
                        </span>{" "}
                        Every prototype and platform is engineered for
                        reliability in real operating environments.
                      </p>
                    </div>
                  </Reveal>
                  <Reveal delay={0.34}>
                    <Link
                      href={ABOUT_CONTENT.cta.href}
                      data-crystal-about-cta=""
                      className="mt-7 inline-flex items-center gap-2 border border-[#D9CBB8]/45 px-5 py-2.5 text-xs font-semibold tracking-wide text-[#F5EFE6] transition-colors hover:border-[#F5EFE6] hover:bg-[#F5EFE6] hover:text-[#1C1410] sm:text-sm"
                    >
                      <span>{ABOUT_CONTENT.cta.label}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Reveal>
                </div>
              </Reveal>

              {/* Three Core Disciplines */}
              <div className="mt-5 grid grid-cols-1 gap-3">
                {HERO_CONTENT.disciplines.map((item, idx) => (
                  <Reveal key={item.label} delay={0.08 + idx * 0.09}>
                    <div
                      data-crystal-about-pillar=""
                      className="flex flex-wrap items-center justify-between gap-2 border border-[#D6C7B4] bg-[#EAE0D2]/55 px-4 py-3 transition-colors duration-200 hover:border-[#1C1410]/40 hover:bg-[#EAE0D2]"
                    >
                      <span
                        data-crystal-about-pillar-label=""
                        className="text-xs font-semibold tracking-[0.14em] text-[#5C493E] uppercase"
                      >
                        {item.label}
                      </span>
                      <span
                        data-crystal-about-pillar-title=""
                        className="text-sm font-semibold text-[#1C1410]"
                      >
                        {item.title}
                      </span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Right: Company Introduction + Interactive 5-Step Discipline */}
            <div className="lg:col-span-7">
              <Reveal delay={0.05}>
                <p
                  data-crystal-about-eyebrow=""
                  className="text-xs font-semibold tracking-[0.22em] text-[#5C493E] uppercase"
                >
                  {ABOUT_CONTENT.eyebrow}
                </p>

                <h2
                  id="about-heading"
                  data-crystal-about-heading=""
                  className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl leading-[1.1] font-medium tracking-[-0.02em] text-[#1C1410] sm:text-[2.75rem] lg:text-[3.25rem] lg:leading-[1.08]"
                >
                  {ABOUT_CONTENT.heading}
                </h2>
              </Reveal>

              <Reveal delay={0.14}>
                <p
                  data-crystal-about-lead=""
                  className="mt-6 text-base leading-relaxed text-[#1C1410]/90 sm:text-lg"
                >
                  {ABOUT_CONTENT.lead}
                </p>
              </Reveal>

              <Reveal delay={0.22}>
                <p
                  data-crystal-about-body=""
                  className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base"
                >
                  {ABOUT_CONTENT.body}
                </p>
              </Reveal>

              <div className="mt-8 border-t border-[#D6C7B4] pt-6">
                <Reveal delay={0.06}>
                  <h3
                    data-crystal-about-steps-title=""
                    className="text-xs font-semibold tracking-[0.2em] text-[#5C493E] uppercase"
                  >
                    {ABOUT_CONTENT.approachPointsTitle}
                  </h3>
                </Reveal>

                <ol className="mt-4 divide-y divide-[#D6C7B4] border-y border-[#D6C7B4]">
                  {ABOUT_CONTENT.approachPoints.map((point, index) => {
                    const isActive = activeStep === index;
                    return (
                      <li key={point}>
                        <Reveal delay={index * 0.07}>
                          <button
                            type="button"
                            data-crystal-about-step=""
                            onClick={() => setActiveStep(index)}
                            onMouseEnter={() => setActiveStep(index)}
                            aria-expanded={isActive}
                            className={`flex w-full items-start gap-4 px-4 py-3.5 text-left transition-colors duration-200 ${
                              isActive
                                ? "bg-[#EAE0D2]/90"
                                : "bg-transparent hover:bg-[#EAE0D2]/45"
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <p
                                data-crystal-about-step-text=""
                                className="text-sm font-semibold text-[#1C1410] sm:text-base"
                              >
                                {point}
                              </p>
                              {isActive && (
                                <p
                                  data-crystal-about-step-detail=""
                                  className="mt-1 text-xs leading-relaxed text-[#5C493E] sm:text-sm"
                                >
                                  {DISCIPLINE_DETAILS[index]}
                                </p>
                              )}
                            </div>
                            <span
                              aria-hidden="true"
                              className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-200 ${
                                isActive ? "bg-[#1C1410]" : "bg-[#D6C7B4]"
                              }`}
                            />
                          </button>
                        </Reveal>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
