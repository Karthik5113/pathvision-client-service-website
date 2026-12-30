"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, FileText } from "lucide-react";
import { AccessibleModal } from "@/components/ui/AccessibleModal";
import { Reveal } from "@/components/ui/Reveal";
import { StickyOverlapSection } from "@/components/ui/StickyOverlapSection";
import {
  FINAL_CTA_CONTENT,
  FOOTER_CONTENT,
  SERVICES_CONTENT,
} from "@/data/homepage";

const PROJECT_STAGES = [
  "Research & Feasibility Study",
  "Concept / Architecture Design",
  "Proof of Concept / Functional Prototype",
  "Custom Software / Digital Platform",
  "Embedded Hardware & Integration",
];

export function ContactCtaSection() {
  const [briefModalOpen, setBriefModalOpen] = useState(false);
  const [selectedDomains, setSelectedDomains] = useState<string[]>([
    SERVICES_CONTENT.items[0].title,
  ]);
  const [selectedStage, setSelectedStage] = useState<string>(PROJECT_STAGES[0]);
  const [projectNotes, setProjectNotes] = useState("");
  const [copiedBrief, setCopiedBrief] = useState(false);

  const toggleDomain = (title: string) => {
    setSelectedDomains((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title],
    );
  };

  const formattedBrief = [
    "PathVision Innovations — Project Initiation Brief",
    "--------------------------------------------------",
    `Target Stage: ${selectedStage}`,
    `Engineering Domains: ${
      selectedDomains.length > 0
        ? selectedDomains.join(", ")
        : "General R&D Inquiry"
    }`,
    `Project Notes: ${
      projectNotes.trim() ||
      "[Add your technical problem statement, goals, or constraints]"
    }`,
    "",
    `Contact Channel Placeholder: ${FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}`,
  ].join("\n");

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopiedBrief(true);
      window.setTimeout(() => setCopiedBrief(false), 2500);
    } catch {
      setCopiedBrief(false);
    }
  };

  return (
    <StickyOverlapSection className="z-20">
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-20 border-t border-[#47362D] bg-[#1C1410] py-20 text-[#F5EFE6] shadow-[0_-24px_60px_rgba(28,20,16,0.45)] sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden border border-[#47362D] bg-[#251B16] px-7 py-14 sm:px-14 sm:py-20">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 border-[#D9CBB8]"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-8 w-8 border-r-2 border-b-2 border-[#D9CBB8]"
              />

              <div className="mx-auto max-w-3xl text-center">
                <div className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.22em] text-[#D9CBB8] uppercase">
                  <span className="h-px w-6 bg-[#D9CBB8]" aria-hidden="true" />
                  <span>{FINAL_CTA_CONTENT.eyebrow}</span>
                  <span className="h-px w-6 bg-[#D9CBB8]" aria-hidden="true" />
                </div>

                <h2
                  id="contact-heading"
                  className="mt-5 text-3xl font-extrabold tracking-tight text-[#F5EFE6] sm:text-4xl lg:text-5xl lg:leading-[1.12]"
                >
                  {FINAL_CTA_CONTENT.headline}
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#CBBBA8] sm:text-lg">
                  {FINAL_CTA_CONTENT.description}
                </p>

                <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setBriefModalOpen(true)}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-sm bg-[#F5EFE6] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#1C1410] transition-colors duration-200 hover:bg-[#E2D6C5] sm:w-auto"
                  >
                    <span>{FINAL_CTA_CONTENT.primaryCta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  <a
                    href={FINAL_CTA_CONTENT.secondaryCta.href}
                    className="inline-flex w-full items-center justify-center rounded-sm border border-[#47362D] bg-[#2E221C] px-8 py-3.5 text-sm font-semibold tracking-wide text-[#F5EFE6] transition-colors duration-200 hover:border-[#F5EFE6] sm:w-auto"
                  >
                    {FINAL_CTA_CONTENT.secondaryCta.label}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <AccessibleModal
          open={briefModalOpen}
          onClose={() => setBriefModalOpen(false)}
          titleId="brief-modal-title"
          closeLabel="Close project brief builder"
          headerContent={
            <>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#D9CBB8] uppercase">
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Project Scope Builder</span>
              </div>
              <h3
                id="brief-modal-title"
                className="mt-2 text-2xl font-bold text-[#F5EFE6]"
              >
                Prepare Your Engineering Brief
              </h3>
              <p className="mt-1.5 text-sm text-[#CBBBA8]">
                Select your target capabilities and stage to generate a structured
                project brief you can copy and share via our configured contact channel.
              </p>
            </>
          }
          footerContent={
            <>
              <button
                type="button"
                onClick={() => setBriefModalOpen(false)}
                className="border border-[#47362D] bg-[#2E221C] px-5 py-2.5 text-sm font-medium text-[#F5EFE6] transition-colors hover:border-[#D9CBB8]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-2 bg-[#F5EFE6] px-6 py-2.5 text-sm font-semibold text-[#1C1410] transition-colors hover:bg-[#E2D6C5]"
              >
                {copiedBrief ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Brief Copied to Clipboard</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copy Project Brief</span>
                  </>
                )}
              </button>
            </>
          }
        >
          <div className="space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D9CBB8] uppercase">
                1. Engineering Domains
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SERVICES_CONTENT.items.map((service) => {
                  const selected = selectedDomains.includes(service.title);
                  return (
                    <button
                      key={service.number}
                      type="button"
                      onClick={() => toggleDomain(service.title)}
                      aria-pressed={selected}
                      className={`border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        selected
                          ? "border-[#F5EFE6] bg-[#F5EFE6]/15 text-[#F5EFE6]"
                          : "border-[#47362D] bg-[#2E221C] text-[#CBBBA8] hover:border-[#D9CBB8] hover:text-[#F5EFE6]"
                      }`}
                    >
                      {service.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="project-stage-select"
                className="block text-xs font-semibold tracking-[0.18em] text-[#D9CBB8] uppercase"
              >
                2. Current Stage
              </label>
              <select
                id="project-stage-select"
                value={selectedStage}
                onChange={(event) => setSelectedStage(event.target.value)}
                className="mt-3 w-full border border-[#47362D] bg-[#2E221C] px-3.5 py-2.5 text-sm text-[#F5EFE6]"
              >
                {PROJECT_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="project-notes-input"
                className="block text-xs font-semibold tracking-[0.18em] text-[#D9CBB8] uppercase"
              >
                3. Technical Problem or Objective
              </label>
              <textarea
                id="project-notes-input"
                rows={3}
                value={projectNotes}
                onChange={(event) => setProjectNotes(event.target.value)}
                placeholder="Describe what you are exploring, building, or prototyping..."
                className="mt-3 w-full border border-[#47362D] bg-[#2E221C] px-3.5 py-2.5 text-sm text-[#F5EFE6] placeholder:text-[#9A8978]"
              />
            </div>

            <div className="border border-[#47362D] bg-[#1C1410] p-4">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-[#CBBBA8] uppercase">
                Formatted Brief Preview
              </p>
              <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#F5EFE6]/90">
                {formattedBrief}
              </pre>
            </div>

            <p className="text-xs leading-relaxed text-[#CBBBA8]">
              Direct submission endpoints are not connected on this build. Copy
              your brief below or configure active contact channels in{" "}
              <code className="text-[#F5EFE6]">src/data/homepage.ts</code>.
            </p>
          </div>
        </AccessibleModal>
      </section>
    </StickyOverlapSection>
  );
}
