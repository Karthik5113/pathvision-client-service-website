"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { PROJECT_THEMES, WORK_CONTENT } from "@/data/homepage";

interface WorkSectionProps {
  showAllIndexLink?: boolean;
}

export function WorkSection({ showAllIndexLink = true }: WorkSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = WORK_CONTENT.projects[activeIndex];
  const activeTheme = PROJECT_THEMES[activeProject.theme];

  return (
    <StickyOverlapSection className="z-40">
      <section
        id="work"
        aria-labelledby="work-heading"
        className="relative bg-[#F5EFE6] pt-20 pb-28 text-[#1C1410] sm:pt-24 sm:pb-32 lg:pt-28"
      >
        <SectionCurve fill="#F5EFE6" variant="a" />
        <div
          data-crystal-stage="work"
          className="mx-auto max-w-7xl px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeader
                eyebrow={WORK_CONTENT.eyebrow}
                heading={WORK_CONTENT.heading}
                subheading={WORK_CONTENT.subheading}
                headingId="work-heading"
                tone="light"
              />
            </Reveal>

            {showAllIndexLink && (
              <Reveal delay={0.14}>
                <Link
                  href="/work"
                  className="group inline-flex shrink-0 items-center gap-2 border border-[#1C1410] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#1C1410] transition-colors hover:bg-[#1C1410] hover:text-[#F5EFE6]"
                >
                  <span>View All Projects</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            )}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left: Content-Only Featured Project Card */}
            <Reveal delay={0.08} className="flex lg:col-span-7">
              <article
                className={`flex w-full flex-col justify-between border p-8 transition-colors duration-300 sm:p-10 ${activeTheme.cardBgClass} ${activeTheme.borderClass}`}
              >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-5">
                  <span className="text-xs font-semibold tracking-[0.2em] text-white/75 uppercase">
                    {activeProject.code}
                  </span>
                </div>

                <p
                  className={`mt-7 text-xs font-semibold tracking-[0.18em] uppercase ${activeTheme.accentTextClass}`}
                >
                  {activeProject.subtitle}
                </p>

                <h3 className="mt-2 font-[family-name:var(--font-cormorant)] text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl lg:text-[2.75rem]">
                  {activeProject.title}
                </h3>

                <p className="mt-5 text-sm leading-relaxed text-[#D0D0D0] sm:text-base">
                  {activeProject.summary}
                </p>

                <div className="mt-7 border-t border-white/10 pt-6">
                  <p className="text-[11px] font-semibold tracking-[0.18em] text-white/60 uppercase">
                    Engineering Focus
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
                    {activeProject.engineeringFocus}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {activeProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`border px-3 py-1 text-xs font-medium ${activeTheme.tagClass}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-9 border-t border-white/10 pt-6">
                <Link
                  href="/work"
                  className={`group/btn inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold tracking-wider uppercase transition-colors ${activeTheme.buttonClass}`}
                >
                  <span>Explore Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
              </article>
            </Reveal>

            {/* Right: 5-Project Editorial Index Selector */}
            <div className="flex flex-col justify-center lg:col-span-5">
              <ol className="divide-y divide-[#D6C7B4] border-y border-[#D6C7B4]">
                {WORK_CONTENT.projects.map((project, index) => {
                  const theme = PROJECT_THEMES[project.theme];
                  const isActive = index === activeIndex;

                  return (
                    <li key={project.slug}>
                      <Reveal delay={0.08 + index * 0.09}>
                        <div
                          className={`flex items-center justify-between gap-4 px-4 py-4 transition-colors duration-200 sm:px-5 sm:py-5 ${
                            isActive
                              ? "bg-[#EAE0D2]"
                              : "bg-transparent hover:bg-[#EAE0D2]/50"
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            onMouseEnter={() => setActiveIndex(index)}
                            aria-pressed={isActive}
                            className="flex min-w-0 flex-1 items-start gap-4 text-left"
                          >
                            <span
                              className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-200"
                              style={{
                                backgroundColor: theme.accentHex,
                                transform: isActive ? "scale(1.25)" : "scale(1)",
                              }}
                              aria-hidden="true"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2.5">
                                <span className="text-[11px] font-bold tracking-[0.18em] text-[#7A6658] tabular-nums">
                                  0{index + 1}
                                </span>
                                <h3 className="truncate font-[family-name:var(--font-cormorant)] text-2xl font-medium tracking-[-0.015em] text-[#1C1410]">
                                  {project.title}
                                </h3>
                              </div>
                              <p className="mt-0.5 truncate text-xs text-[#5C493E] sm:text-sm">
                                {project.subtitle}
                              </p>
                            </div>
                          </button>

                          <Link
                            href="/work"
                            aria-label={`Explore ${project.title} on Work page`}
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center border transition-colors duration-200 ${
                              isActive
                                ? "border-[#1C1410] bg-[#1C1410] text-[#F5EFE6]"
                                : "border-[#D6C7B4] bg-transparent text-[#1C1410] hover:border-[#1C1410]"
                            }`}
                          >
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </Reveal>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
        <SectionCurve fill="#1C1410" position="bottom" variant="b" />
      </section>
    </StickyOverlapSection>
  );
}
