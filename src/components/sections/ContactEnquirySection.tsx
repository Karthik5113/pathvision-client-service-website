"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Check, CheckCircle2, ChevronDown } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FOOTER_CONTENT } from "@/data/homepage";

interface ServiceOptionGroup {
  id: string;
  label: string;
  officialName: string;
  subOptions: { id: string; label: string }[];
}

const SERVICE_GROUPS: ServiceOptionGroup[] = [
  {
    id: "ui-ux-digital",
    label: "Website, App & Design",
    officialName: "UI/UX & Digital Development",
    subOptions: [
      { id: "ui-ux", label: "UI / UX Design" },
      { id: "website", label: "Website" },
      { id: "web-app", label: "Web App / Dashboard" },
      { id: "mobile-app", label: "Mobile App (Android / iOS)" },
    ],
  },
  {
    id: "algorithms-ai",
    label: "Smart Software & AI",
    officialName: "Algorithms & Intelligent Systems",
    subOptions: [
      { id: "vision", label: "Camera & Image Detection" },
      { id: "ai-tools", label: "AI & Smart Automation" },
      { id: "data-alerts", label: "Data Analysis & Alerts" },
      { id: "custom-logic", label: "Custom Software Logic" },
    ],
  },
  {
    id: "hardware-iot",
    label: "Hardware, Sensors & IoT",
    officialName: "Hardware & Embedded Systems",
    subOptions: [
      { id: "iot-sensors", label: "IoT Devices & Sensors" },
      { id: "pcb-firmware", label: "Circuit Board & Firmware" },
      { id: "gps-tracking", label: "GPS & Live Tracking" },
      { id: "cloud-sync", label: "Device-to-Cloud Connection" },
    ],
  },
  {
    id: "research-dev",
    label: "Research & Idea Testing",
    officialName: "Research & Development",
    subOptions: [
      { id: "feasibility", label: "Check If Idea Is Possible" },
      { id: "poc", label: "Working Demo (Proof of Concept)" },
      { id: "tech-research", label: "New Product Research" },
      { id: "architecture", label: "System Planning" },
    ],
  },
  {
    id: "prototyping-product",
    label: "Product Building & Prototype",
    officialName: "Prototyping & Product Development",
    subOptions: [
      { id: "first-model", label: "First Working Model" },
      { id: "full-product", label: "Complete Product Build" },
      { id: "hw-sw-sync", label: "Hardware + Software Setup" },
      { id: "testing-launch", label: "Testing & Launch Help" },
    ],
  },
];

const COMPANY_SIZE_OPTIONS = [
  "Just Me (1)",
  "2–10 People",
  "11–50 People",
  "51–200 People",
  "200+ People",
];

export function ContactEnquirySection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [companySize, setCompanySize] = useState(COMPANY_SIZE_OPTIONS[1]);
  const [projectName, setProjectName] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [selectedSubServices, setSelectedSubServices] = useState<string[]>([]);
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const toggleExpand = (groupId: string) => {
    setExpandedGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId],
    );
  };

  const toggleSubService = (group: ServiceOptionGroup, subLabel: string) => {
    const isSelected = selectedSubServices.includes(subLabel);
    if (isSelected) {
      const nextSubServices = selectedSubServices.filter(
        (item) => item !== subLabel,
      );
      setSelectedSubServices(nextSubServices);
      const hasRemainingInGroup = group.subOptions.some((s) =>
        nextSubServices.includes(s.label),
      );
      if (!hasRemainingInGroup) {
        setSelectedServices((prev) =>
          prev.filter((item) => item !== group.label),
        );
      }
    } else {
      setSelectedSubServices((prev) => [...prev, subLabel]);
      if (!selectedServices.includes(group.label)) {
        setSelectedServices((prev) => [...prev, group.label]);
      }
    }
  };

  const formCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!submitted) return;
    requestAnimationFrame(() => {
      formCardRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }, [submitted]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;

    setSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          organization,
          companySize,
          projectName,
          services: selectedServices,
          subServices: selectedSubServices,
          message,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error ?? "Something went wrong. Please try again.",
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMessage("Network error. Please check your connection and retry.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setPhone("");
    setOrganization("");
    setCompanySize(COMPANY_SIZE_OPTIONS[1]);
    setProjectName("");
    setSelectedServices([]);
    setSelectedSubServices([]);
    setExpandedGroups([]);
    setMessage("");
    setErrorMessage(null);
    setSubmitted(false);
  };

  return (
    <section
      id="enquiry-form"
      aria-labelledby="enquiry-heading"
      className="relative scroll-mt-24 bg-[#F5EFE6] pt-14 pb-24 text-[#1C1410] sm:pt-20 sm:pb-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Editorial Intro & Direct Channels */}
          <Reveal className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] text-[#5C493E] uppercase">
              Project Enquiry
            </p>
            <h2
              id="enquiry-heading"
              className="mt-3 font-serif text-3xl font-medium text-[#1C1410] sm:text-4xl lg:text-5xl"
            >
              Start a Conversation With Our Team
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#47362D]">
              Tell us what you want to build in simple words. Whether it is a
              website, mobile app, smart software, or a hardware device, our
              team will review your details and guide you on the next steps.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}`}
                className="block border border-[#D6C7B4] bg-[#EAE0D2] p-5 transition-colors hover:border-[#1C1410]"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                  Email
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1410]">
                  {FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}
                </p>
              </a>

              <a
                href={`tel:${FOOTER_CONTENT.contactPlaceholders.phone.placeholderValue.replace(/\s+/g, "")}`}
                className="block border border-[#D6C7B4] bg-[#EAE0D2] p-5 transition-colors hover:border-[#1C1410]"
              >
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                  Phone
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1410]">
                  {FOOTER_CONTENT.contactPlaceholders.phone.placeholderValue}
                </p>
              </a>

              <div className="border border-[#D6C7B4] bg-[#EAE0D2] p-5">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                  Location
                </p>
                <p className="mt-1 text-sm font-semibold text-[#1C1410]">
                  {FOOTER_CONTENT.contactPlaceholders.address.placeholderValue}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Enquiry Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div
              ref={formCardRef}
              className="scroll-mt-28 border border-[#D6C7B4] bg-[#EAE0D2] p-7 shadow-[0_24px_60px_rgba(28,20,16,0.08)] sm:p-10"
            >
              {submitted ? (
                <div className="py-8 text-center sm:py-12">
                  <CheckCircle2
                    className="mx-auto h-12 w-12 text-[#1C1410]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-serif text-3xl font-medium text-[#1C1410]">
                    Enquiry Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5C493E]">
                    Thank you,{" "}
                    <span className="font-semibold text-[#1C1410]">
                      {fullName}
                    </span>
                    . Your enquiry
                    {projectName.trim() ? (
                      <>
                        {" "}
                        for{" "}
                        <span className="font-semibold text-[#1C1410]">
                          {projectName}
                        </span>
                      </>
                    ) : null}{" "}
                    has been saved. We will contact you at{" "}
                    <span className="font-semibold text-[#1C1410]">
                      {email}
                    </span>{" "}
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 inline-flex cursor-pointer items-center gap-2 border border-[#1C1410] bg-[#1C1410] px-6 py-3 text-sm font-semibold text-[#F5EFE6] transition-colors hover:bg-[#33251E]"
                  >
                    <span>Submit Another Enquiry</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                      >
                        Your Name *
                      </label>
                      <input
                        id="enquiry-name"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-2 w-full border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                      >
                        Email Address *
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-2 w-full border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="mt-2 w-full border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-org"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                      >
                        Company / Business Name
                      </label>
                      <input
                        id="enquiry-org"
                        name="organization"
                        type="text"
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder="Optional"
                        className="mt-2 w-full border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-company-size"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                      >
                        How Many People in Your Company?
                      </label>
                      <select
                        id="enquiry-company-size"
                        name="companySize"
                        value={companySize}
                        onChange={(e) => setCompanySize(e.target.value)}
                        className="mt-2 w-full border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] focus:border-[#1C1410] focus:outline-none"
                      >
                        {COMPANY_SIZE_OPTIONS.map((size) => (
                          <option key={size} value={size}>
                            {size}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-project-name"
                        className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                      >
                        Project Name (You Want to Make)
                      </label>
                      <input
                        id="enquiry-project-name"
                        name="projectName"
                        type="text"
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="e.g. Smart Shop App, Fleet Tracker"
                        className="mt-2 w-full border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Expandable Service Accordion with Sub-option Checkboxes */}
                  <div>
                    <span className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                      What Do You Want Us to Build? (Select All That Apply)
                    </span>
                    <div className="mt-3 divide-y divide-[#C9B7A2] border border-[#C9B7A2] bg-[#F5EFE6]">
                      {SERVICE_GROUPS.map((group) => {
                        const isExpanded = expandedGroups.includes(group.id);
                        const selectedSubCount = group.subOptions.filter(
                          (sub) => selectedSubServices.includes(sub.label),
                        ).length;

                        return (
                          <div key={group.id}>
                            <button
                              type="button"
                              onClick={() => toggleExpand(group.id)}
                              aria-expanded={isExpanded}
                              className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors hover:bg-[#EAE0D2]/40 ${
                                selectedSubCount > 0 ? "bg-[#EAE0D2]/60" : ""
                              }`}
                            >
                              <span className="text-sm font-semibold text-[#1C1410]">
                                {group.label}
                              </span>

                              <span className="flex shrink-0 items-center gap-2.5">
                                {selectedSubCount > 0 && (
                                  <span className="border border-[#C9B7A2] bg-[#F5EFE6] px-2 py-0.5 text-[11px] font-medium text-[#47362D]">
                                    {selectedSubCount} selected
                                  </span>
                                )}
                                <ChevronDown
                                  className={`h-4 w-4 text-[#5C493E] transition-transform duration-200 ${
                                    isExpanded ? "rotate-180" : ""
                                  }`}
                                  aria-hidden="true"
                                />
                              </span>
                            </button>

                            {isExpanded && (
                              <div className="grid grid-cols-1 gap-2.5 border-t border-[#D6C7B4]/80 bg-[#F5EFE6]/80 px-4 py-3.5 sm:grid-cols-2">
                                {group.subOptions.map((sub) => {
                                  const subChecked =
                                    selectedSubServices.includes(sub.label);
                                  return (
                                    <label
                                      key={sub.id}
                                      className="flex cursor-pointer items-center gap-2.5 text-xs font-medium text-[#47362D] hover:text-[#1C1410]"
                                    >
                                      <input
                                        type="checkbox"
                                        checked={subChecked}
                                        onChange={() =>
                                          toggleSubService(group, sub.label)
                                        }
                                        className="sr-only"
                                      />
                                      <span
                                        aria-hidden="true"
                                        className={`flex h-4 w-4 shrink-0 items-center justify-center border transition-colors ${
                                          subChecked
                                            ? "border-[#1C1410] bg-[#1C1410] text-[#F5EFE6]"
                                            : "border-[#9C8775] bg-transparent"
                                        }`}
                                      >
                                        {subChecked && (
                                          <Check className="h-2.5 w-2.5" />
                                        )}
                                      </span>
                                      <span>{sub.label}</span>
                                    </label>
                                  );
                                })}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                    >
                      Detailed Description About Your Project *
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Explain what problem you want to solve, who will use it, and any features or timeline you have in mind..."
                      className="mt-2 w-full resize-y border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                    />
                  </div>

                  {errorMessage && (
                    <p
                      role="alert"
                      className="border border-red-800/30 bg-red-900/10 px-4 py-3 text-sm font-medium text-red-900"
                    >
                      {errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#1C1410] bg-[#1C1410] px-7 py-3.5 text-sm font-semibold text-[#F5EFE6] transition-colors hover:bg-[#33251E] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>{submitting ? "Sending..." : "Send Enquiry"}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>

      {/* Curvy wave divider into dark FAQ / Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 -bottom-px left-0 z-10 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-12 w-full sm:h-16"
        >
          <path
            d="M0,44 C320,96 640,0 980,52 C1210,88 1350,70 1440,30 L1440,100 L0,100 Z"
            fill="#1C1410"
          />
        </svg>
      </div>
    </section>
  );
}
