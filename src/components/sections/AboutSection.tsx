"use client";

import { useState, type MouseEvent } from "react";
import Image from "next/image";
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

  const updateCtaOrigin = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--hover-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--hover-y", `${e.clientY - rect.top}px`);
  };

  const blobLayers = [
    "ml-2 -mt-1.5 rounded-[44%] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "-ml-4 mt-2 rounded-[48%_38%_52%_42%] transition-transform delay-75 duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "ml-3 mt-1 rounded-[38%_52%_42%_48%] transition-transform delay-150 duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
  ];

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
            {/* Left: Lab Visual + Core Engineering Pillars */}
            <div className="lg:col-span-5">
              <Reveal>
                <figure
                  data-crystal-about-figure=""
                  className="group relative border border-[#D6C7B4] bg-[#EAE0D2] p-2.5 sm:p-3"
                >
                  <div
                    data-crystal-about-image-box=""
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#1C1410]"
                  >
                    <Image
                      src={ABOUT_CONTENT.image}
                      alt={ABOUT_CONTENT.imageAlt}
                      fill
                      loading="lazy"
                      placeholder="blur"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <figcaption className="mt-3 flex items-center justify-between border-t border-[#D6C7B4] px-1 pt-2.5 text-xs font-medium tracking-[0.14em] text-[#5C493E] uppercase">
                    <span data-crystal-about-caption="">
                      {ABOUT_CONTENT.imageCaption}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#1C1410]"
                      aria-hidden="true"
                    />
                  </figcaption>
                </figure>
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
                            <span
                              data-crystal-about-step-num=""
                              className={`mt-0.5 text-xs font-bold tabular-nums transition-colors duration-200 ${
                                isActive ? "text-[#1C1410]" : "text-[#7A6658]"
                              }`}
                            >
                              0{index + 1}
                            </span>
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

              <Reveal delay={0.16} className="mt-8">
                <Link
                  href={ABOUT_CONTENT.cta.href}
                  data-crystal-about-cta=""
                  onMouseEnter={updateCtaOrigin}
                  onMouseMove={updateCtaOrigin}
                  onMouseLeave={updateCtaOrigin}
                  className="group relative inline-flex items-center gap-2 overflow-hidden border border-[#1C1410] bg-transparent px-5 py-3 text-xs font-semibold tracking-wide text-[#1C1410] transition-colors duration-[950ms] ease-out hover:text-[#F5EFE6] sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm"
                >
                  {blobLayers.map((layerClass, idx) => (
                    <span
                      key={idx}
                      aria-hidden="true"
                      style={{
                        left: "var(--hover-x, 50%)",
                        top: "var(--hover-y, 50%)",
                      }}
                      className={`pointer-events-none absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 scale-0 bg-[#1C1410] group-hover:scale-[2.8] ${layerClass}`}
                    />
                  ))}
                  <span className="relative z-10">{ABOUT_CONTENT.cta.label}</span>
                  <ArrowRight
                    className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
