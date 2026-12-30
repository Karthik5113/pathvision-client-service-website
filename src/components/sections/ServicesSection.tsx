"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Cpu,
  FlaskConical,
  Layers,
  ScanEye,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionCurve } from "@/components/ui/SectionCurve";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { SERVICES_CONTENT, type ServiceItem } from "@/data/homepage";

const SERVICE_ICONS: Record<ServiceItem["iconKey"], LucideIcon> = {
  digital: Layers,
  vision: ScanEye,
  hardware: Cpu,
  research: FlaskConical,
  prototyping: Boxes,
};

interface ServicesSectionProps {
  showOverviewLink?: boolean;
}

export function ServicesSection({
  showOverviewLink = true,
}: ServicesSectionProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string>(
    SERVICES_CONTENT.items[0].slug,
  );

  return (
    <StickyOverlapSection className="z-30">
      <section
        id="services"
        aria-labelledby="services-heading"
        className="relative bg-[#1C1410] py-20 text-[#F5EFE6] sm:py-24 lg:py-28"
      >
        <SectionCurve fill="#1C1410" variant="b" />
        <div
          data-crystal-stage="services"
          className="mx-auto max-w-7xl px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeader
                eyebrow={SERVICES_CONTENT.eyebrow}
                heading={SERVICES_CONTENT.heading}
                subheading={SERVICES_CONTENT.subheading}
                headingId="services-heading"
              />
            </Reveal>

            {showOverviewLink && (
              <Reveal delay={0.14}>
                <Link
                  href="/services"
                  className="group inline-flex shrink-0 items-center gap-2 border border-[#47362D] bg-[#251B16] px-5 py-2.5 text-sm font-semibold text-[#F5EFE6] transition-colors hover:border-[#F5EFE6] hover:bg-[#2E221C]"
                >
                  <span>View All Capabilities</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            )}
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES_CONTENT.items.map((service, index) => {
              const IconComponent = SERVICE_ICONS[service.iconKey];
              const isActive = hoveredSlug === service.slug;

              return (
                <Reveal key={service.number} delay={index * 0.12} className="flex">
                  <article
                    onMouseEnter={() => setHoveredSlug(service.slug)}
                    onFocus={() => setHoveredSlug(service.slug)}
                    className={`group relative flex w-full flex-col justify-between border bg-[#251B16] p-7 transition-colors duration-300 ${
                      isActive
                        ? "border-[#D9CBB8]/70 bg-[#2E221C]"
                        : "border-[#47362D] hover:border-[#D9CBB8]/70 hover:bg-[#2E221C]"
                    }`}
                  >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center border border-[#47362D] bg-[#1C1410] text-[#D9CBB8] transition-colors duration-300 group-hover:border-[#D9CBB8] group-hover:text-[#F5EFE6]">
                        <IconComponent
                          className="h-5 w-5"
                          strokeWidth={1.6}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="text-xs font-semibold tracking-[0.2em] text-[#A99785] tabular-nums">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-6 text-lg font-semibold leading-snug text-[#F5EFE6]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#CBBBA8]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#47362D]/80 pt-4">
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D9CBB8] uppercase transition-colors group-hover:text-[#F5EFE6]"
                    >
                      <span>{service.shortTitle}</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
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
