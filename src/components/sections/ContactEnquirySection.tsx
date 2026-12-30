"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { FOOTER_CONTENT, SERVICES_CONTENT } from "@/data/homepage";

export function ContactEnquirySection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [selectedService, setSelectedService] = useState<string>(
    SERVICES_CONTENT.items[0].title,
  );
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setOrganization("");
    setSelectedService(SERVICES_CONTENT.items[0].title);
    setMessage("");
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
              Share your technical goals, timeline, and engineering domain. Our
              team reviews every enquiry and responds with clear next steps for
              research, prototyping, or full-stack delivery.
            </p>

            <div className="mt-8 space-y-4">
              <a
                href={`mailto:${FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}`}
                className="flex items-start gap-4 border border-[#D6C7B4] bg-[#EAE0D2] p-5 transition-colors hover:border-[#1C1410]"
              >
                <Mail
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#47362D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1C1410]">
                    {FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${FOOTER_CONTENT.contactPlaceholders.phone.placeholderValue.replace(/\s+/g, "")}`}
                className="flex items-start gap-4 border border-[#D6C7B4] bg-[#EAE0D2] p-5 transition-colors hover:border-[#1C1410]"
              >
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#47362D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                    Phone
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1C1410]">
                    {FOOTER_CONTENT.contactPlaceholders.phone.placeholderValue}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4 border border-[#D6C7B4] bg-[#EAE0D2] p-5">
                <MapPin
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#47362D]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#1C1410]">
                    {
                      FOOTER_CONTENT.contactPlaceholders.address
                        .placeholderValue
                    }
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Interactive Enquiry Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="border border-[#D6C7B4] bg-[#EAE0D2] p-7 shadow-[0_24px_60px_rgba(28,20,16,0.08)] sm:p-10">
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
                    Thank you, <span className="font-semibold text-[#1C1410]">{fullName}</span>. Your enquiry for{" "}
                    <span className="font-semibold text-[#1C1410]">{selectedService}</span> has been recorded. We will reach out to{" "}
                    <span className="font-semibold text-[#1C1410]">{email}</span> shortly.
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
                        Full Name *
                      </label>
                      <input
                        id="enquiry-name"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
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

                  <div>
                    <label
                      htmlFor="enquiry-org"
                      className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                    >
                      Company / Organization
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

                  <div>
                    <span className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase">
                      Service Discipline
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {SERVICES_CONTENT.items.map((service) => {
                        const active = selectedService === service.title;
                        return (
                          <button
                            key={service.slug}
                            type="button"
                            onClick={() => setSelectedService(service.title)}
                            className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors ${
                              active
                                ? "border-[#1C1410] bg-[#1C1410] text-[#F5EFE6]"
                                : "border-[#C9B7A2] bg-[#F5EFE6] text-[#47362D] hover:border-[#1C1410] hover:text-[#1C1410]"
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
                      htmlFor="enquiry-message"
                      className="block text-xs font-semibold tracking-[0.16em] text-[#5C493E] uppercase"
                    >
                      Project Enquiry Details *
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe your technical challenge, goals, hardware/software requirements, or target timeline..."
                      className="mt-2 w-full resize-y border border-[#C9B7A2] bg-[#F5EFE6] px-4 py-3 text-sm text-[#1C1410] placeholder:text-[#8B7664] focus:border-[#1C1410] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full cursor-pointer items-center justify-center gap-2 border border-[#1C1410] bg-[#1C1410] px-7 py-3.5 text-sm font-semibold text-[#F5EFE6] transition-colors hover:bg-[#33251E] sm:w-auto"
                  >
                    <span>Send Enquiry</span>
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
            d="M0,32 C360,96 760,0 1120,56 C1280,80 1380,68 1440,36 L1440,100 L0,100 Z"
            fill="#1C1410"
          />
        </svg>
      </div>
    </section>
  );
}
