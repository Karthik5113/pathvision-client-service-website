"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { AccessibleModal } from "@/components/ui/AccessibleModal";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { Reveal } from "@/components/ui/Reveal";
import {
  CONTACT_NAV_ITEM,
  FOOTER_CONTENT,
  NAVIGATION_ITEMS,
  type PlaceholderLink,
} from "@/data/homepage";

export function Footer() {
  const [activePlaceholder, setActivePlaceholder] =
    useState<PlaceholderLink | null>(null);

  return (
    <footer
      id="footer-contact"
      className="relative z-50 border-t border-[#47362D] bg-[#1C1410] text-[#CBBBA8] shadow-[0_-24px_60px_rgba(28,20,16,0.45)]"
    >
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div
          data-crystal-stage="footer"
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Brand Column */}
          <Reveal className="lg:col-span-4">
            <BrandLogo href="/" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#CBBBA8]">
              {FOOTER_CONTENT.description}
            </p>
          </Reveal>

          {/* Navigation Column */}
          <Reveal delay={0.09} className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#F5EFE6] uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-[#CBBBA8] transition-colors hover:text-[#F5EFE6]"
                >
                  Home
                </Link>
              </li>
              {[...NAVIGATION_ITEMS, CONTACT_NAV_ITEM]
                .filter((item) => item.id !== "services")
                .map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-sm text-[#CBBBA8] transition-colors hover:text-[#F5EFE6]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Contact Placeholders */}
          <Reveal delay={0.18} className="lg:col-span-4">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#F5EFE6] uppercase">
              Contact Channels
            </h2>
            <ul className="mt-4 space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9CBB8]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#CBBBA8]/70">
                    {FOOTER_CONTENT.contactPlaceholders.email.label}
                  </span>
                  <a
                    href={`mailto:${FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}`}
                    className="text-[#F5EFE6]/90 transition-colors hover:text-[#F5EFE6] hover:underline"
                  >
                    {FOOTER_CONTENT.contactPlaceholders.email.placeholderValue}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9CBB8]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#CBBBA8]/70">
                    {FOOTER_CONTENT.contactPlaceholders.phone.label}
                  </span>
                  <a
                    href={`tel:${FOOTER_CONTENT.contactPlaceholders.phone.placeholderValue.replace(/\s+/g, "")}`}
                    className="text-[#F5EFE6]/90 transition-colors hover:text-[#F5EFE6] hover:underline"
                  >
                    {FOOTER_CONTENT.contactPlaceholders.phone.placeholderValue}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#D9CBB8]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block text-xs text-[#CBBBA8]/70">
                    {FOOTER_CONTENT.contactPlaceholders.address.label}
                  </span>
                  <span className="text-[#F5EFE6]/90">
                    {FOOTER_CONTENT.contactPlaceholders.address.placeholderValue}
                  </span>
                </div>
              </li>
            </ul>
          </Reveal>

          {/* Social Links */}
          <Reveal delay={0.27} className="lg:col-span-2">
            <h2 className="text-xs font-semibold tracking-[0.2em] text-[#F5EFE6] uppercase">
              Connect
            </h2>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_CONTENT.socialLinks.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-left text-sm text-[#CBBBA8] transition-colors hover:text-[#F5EFE6] hover:underline"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Bottom Copyright & Legal Placeholders */}
        <Reveal delay={0.2} className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#47362D] pt-8 text-xs sm:flex-row sm:items-center">
          <p>
            &copy; {FOOTER_CONTENT.copyrightYear} {FOOTER_CONTENT.copyrightHolder}.
            All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {FOOTER_CONTENT.legalLinks.map((legal) => (
              <button
                key={legal.label}
                type="button"
                onClick={() => setActivePlaceholder(legal)}
                className="text-xs text-[#CBBBA8] transition-colors hover:text-[#F5EFE6]"
              >
                {legal.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Configurable Placeholder Notice Modal */}
      <AccessibleModal
        open={activePlaceholder !== null}
        onClose={() => setActivePlaceholder(null)}
        titleId="placeholder-modal-title"
        closeLabel="Close placeholder details"
        maxWidthClass="max-w-md"
        headerContent={
          activePlaceholder && (
            <>
              <p className="text-[11px] font-semibold tracking-[0.2em] text-[#D9CBB8] uppercase">
                Configurable Placeholder
              </p>
              <h3
                id="placeholder-modal-title"
                className="mt-1 text-lg font-bold text-[#F5EFE6]"
              >
                {activePlaceholder.label}
              </h3>
            </>
          )
        }
        footerContent={
          <div className="flex w-full justify-end">
            <button
              type="button"
              onClick={() => setActivePlaceholder(null)}
              className="border border-[#D9CBB8]/70 px-4 py-2 text-xs font-semibold text-[#F5EFE6] transition-colors hover:bg-[#F5EFE6] hover:text-[#1C1410]"
            >
              Done
            </button>
          </div>
        }
      >
        {activePlaceholder && (
          <>
            <p className="text-sm font-medium text-[#F5EFE6]/90">
              {activePlaceholder.placeholderValue}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#CBBBA8]">
              {activePlaceholder.note}
            </p>
          </>
        )}
      </AccessibleModal>
    </footer>
  );
}
