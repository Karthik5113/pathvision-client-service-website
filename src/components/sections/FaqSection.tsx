"use client";

import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import { FAQ_CONTENT } from "@/data/homepage";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    FAQ_CONTENT.items[0]?.id ?? null,
  );

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <StickyOverlapSection className="z-30">
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="scroll-mt-20 border-t border-[#D6C7B4] bg-[#F5EFE6] py-20 text-[#1C1410] shadow-[0_-24px_60px_rgba(28,20,16,0.35)] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <SectionHeader
                  eyebrow={FAQ_CONTENT.eyebrow}
                  heading={FAQ_CONTENT.heading}
                  subheading={FAQ_CONTENT.subheading}
                  headingId="faq-heading"
                  tone="light"
                />

                <div className="mt-8 border border-[#D6C7B4] bg-[#EAE0D2] p-6">
                  <p className="text-sm leading-relaxed text-[#5C493E]">
                    Have a specific technical feasibility question or product scope
                    to discuss with our engineering team?
                  </p>
                  <a
                    href="#contact"
                    className="group mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1C1410] transition-colors hover:text-[#5C493E]"
                  >
                    <span>Initiate a Technical Inquiry</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <div className="divide-y divide-[#D6C7B4] border-y border-[#D6C7B4]">
                {FAQ_CONTENT.items.map((item, index) => {
                  const isOpen = openId === item.id;
                  const buttonId = `${item.id}-trigger`;
                  const panelId = `${item.id}-panel`;

                  return (
                    <div key={item.id} className="py-1">
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => toggleItem(item.id)}
                          className="group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors"
                        >
                          <span className="flex items-start gap-4">
                            <span className="mt-1 text-xs font-semibold text-[#5C493E] tabular-nums">
                              0{index + 1}
                            </span>
                            <span className="text-base font-semibold text-[#1C1410] transition-colors group-hover:text-[#5C493E] sm:text-lg">
                              {item.question}
                            </span>
                          </span>

                          <ChevronDown
                            className={`mt-1 h-5 w-5 shrink-0 text-[#5C493E] transition-transform duration-300 ${
                              isOpen ? "rotate-180" : "rotate-0"
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        hidden={!isOpen}
                        className="pb-6 pl-8 pr-8 text-sm leading-relaxed text-[#5C493E] sm:text-base"
                      >
                        {item.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </StickyOverlapSection>
  );
}
