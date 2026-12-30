"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import {
  CONTACT_NAV_ITEM,
  NAVIGATION_ITEMS,
  SERVICES_CONTENT,
} from "@/data/homepage";

function isRgbLight(color: string): boolean | null {
  const match = color.match(
    /rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)(?:\s*,\s*(\d+(?:\.\d+)?))?\s*\)/,
  );
  if (!match) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const a = match[4] !== undefined ? Number(match[4]) : 1;
  if (a < 0.25) return null;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55;
}

export function Navbar() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const servicesMenuRef = useRef<HTMLDivElement>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverLight, setIsOverLight] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateNavContrast = () => {
      rafId = 0;
      setIsScrolled(window.scrollY > 24);

      const headerEl = headerRef.current;
      if (!headerEl) return;
      const rect = headerEl.getBoundingClientRect();
      const probeY = Math.min(
        window.innerHeight - 1,
        Math.max(0, rect.top + rect.height * 0.55),
      );
      const probeX = Math.floor(window.innerWidth / 2);
      const stack = document.elementsFromPoint(probeX, probeY);

      for (const el of stack) {
        if (headerEl.contains(el)) continue;
        const bg = getComputedStyle(el).backgroundColor;
        const light = isRgbLight(bg);
        if (light !== null) {
          setIsOverLight(light);
          return;
        }
      }
      setIsOverLight(false);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateNavContrast);
      }
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setServicesOpen(false);
      }
    };
    const handleMouseDown = (event: globalThis.MouseEvent) => {
      if (
        servicesMenuRef.current &&
        !servicesMenuRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    if (mobileMenuOpen || servicesOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    if (servicesOpen) {
      document.addEventListener("mousedown", handleMouseDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleMouseDown);
    };
  }, [mobileMenuOpen, servicesOpen]);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const updateContactOrigin = (e: MouseEvent<HTMLAnchorElement>) => {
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
    <header
      ref={headerRef}
      className={`sticky top-0 z-[60] w-full bg-transparent pt-3 transition-all duration-300 sm:pt-4 ${
        isScrolled || mobileMenuOpen ? "backdrop-blur-md" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:h-[68px] md:grid md:grid-cols-3 lg:px-8">
        {/* Left: Official Logo (links to Home /) */}
        <div className="justify-self-start">
          <BrandLogo href="/" />
        </div>

        {/* Center: About Us, Work, Services */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center justify-center gap-10 justify-self-center md:flex lg:gap-14"
        >
          {NAVIGATION_ITEMS.map((item) => {
            const isActive = isRouteActive(item.href);
            if (item.id === "services") {
              return (
                <div
                  key={item.id}
                  ref={servicesMenuRef}
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="menu"
                    className={`relative inline-flex cursor-default items-center gap-1.5 py-1.5 text-base font-medium tracking-wide whitespace-nowrap transition-colors duration-200 sm:text-lg lg:text-xl ${
                      isOverLight
                        ? isActive || servicesOpen
                          ? "text-[#1C1410]"
                          : "text-[#5C493E] hover:text-[#1C1410]"
                        : isActive || servicesOpen
                          ? "text-[#F5EFE6]"
                          : "text-[#CBBBA8] hover:text-[#F5EFE6]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        aria-hidden="true"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className={`absolute right-0 bottom-0 left-0 h-[2px] transition-colors duration-200 ${
                          isOverLight ? "bg-[#1C1410]" : "bg-[#F5EFE6]"
                        }`}
                      />
                    )}
                  </button>

                  {servicesOpen && (
                    <div className="absolute top-full left-1/2 z-50 w-[360px] -translate-x-1/2 pt-3">
                      <div
                        role="menu"
                        aria-label="Services options"
                        className="flex flex-col gap-0.5 border border-[#47362D] bg-[#1C1410]/95 p-2 shadow-[0_24px_60px_rgba(0,0,0,0.7)] backdrop-blur-md"
                      >
                        {SERVICES_CONTENT.items.map((service) => {
                          const serviceHref = `/services/${service.slug}`;
                          const isServiceActive = pathname === serviceHref;
                          return (
                            <Link
                              key={service.slug}
                              href={serviceHref}
                              role="menuitem"
                              onClick={() => setServicesOpen(false)}
                              className={`group flex items-start gap-3 px-3.5 py-2.5 transition-colors ${
                                isServiceActive
                                  ? "bg-[#2C201A] text-[#F5EFE6]"
                                  : "text-[#CBBBA8] hover:bg-[#251B16] hover:text-[#F5EFE6]"
                              }`}
                            >
                              <span className="mt-0.5 text-[11px] font-semibold tracking-[0.16em] text-[#8B7664]">
                                {service.number}
                              </span>
                              <span className="flex flex-col">
                                <span className="text-sm font-medium text-[#F5EFE6]">
                                  {service.title}
                                </span>
                                <span className="text-xs text-[#A89682]">
                                  {service.shortTitle}
                                </span>
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative py-1.5 text-base font-medium tracking-wide whitespace-nowrap transition-colors duration-200 sm:text-lg lg:text-xl ${
                  isOverLight
                    ? isActive
                      ? "text-[#1C1410]"
                      : "text-[#5C493E] hover:text-[#1C1410]"
                    : isActive
                      ? "text-[#F5EFE6]"
                      : "text-[#CBBBA8] hover:text-[#F5EFE6]"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className={`absolute right-0 bottom-0 left-0 h-[2px] transition-colors duration-200 ${
                      isOverLight ? "bg-[#1C1410]" : "bg-[#F5EFE6]"
                    }`}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Contact Us CTA Button (Desktop) & Hamburger (Mobile) */}
        <div className="flex items-center justify-self-end">
          <Link
            href={CONTACT_NAV_ITEM.href}
            aria-current={
              isRouteActive(CONTACT_NAV_ITEM.href) ? "page" : undefined
            }
            onMouseEnter={updateContactOrigin}
            onMouseMove={updateContactOrigin}
            onMouseLeave={updateContactOrigin}
            className={`group relative hidden overflow-hidden border bg-transparent px-6 py-2 text-base font-semibold tracking-wide whitespace-nowrap transition-colors duration-[950ms] ease-out lg:text-lg md:inline-flex ${
              isOverLight
                ? "border-[#1C1410]/70 text-[#1C1410] hover:border-[#1C1410] hover:text-[#F5EFE6]"
                : "border-[#F5EFE6]/70 text-[#F5EFE6] hover:border-[#F5EFE6] hover:text-[#1C1410]"
            } ${
              isRouteActive(CONTACT_NAV_ITEM.href)
                ? isOverLight
                  ? "ring-1 ring-[#1C1410]/35"
                  : "ring-1 ring-[#F5EFE6]/35"
                : ""
            }`}
          >
            {blobLayers.map((layerClass, idx) => (
              <span
                key={idx}
                aria-hidden="true"
                style={{
                  left: "var(--hover-x, 50%)",
                  top: "var(--hover-y, 50%)",
                }}
                className={`pointer-events-none absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 scale-0 group-hover:scale-[2.6] ${
                  isOverLight ? "bg-[#1C1410]" : "bg-[#F5EFE6]"
                } ${layerClass}`}
              />
            ))}
            <span className="relative z-10">{CONTACT_NAV_ITEM.label}</span>
          </Link>

          <button
            type="button"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-sm border transition-colors duration-200 md:hidden ${
              isOverLight
                ? "border-[#C9B7A2] bg-[#F5EFE6]/85 text-[#1C1410] hover:border-[#1C1410]"
                : "border-[#47362D] bg-[#251B16]/85 text-[#F5EFE6] hover:border-[#F5EFE6]"
            }`}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[#47362D] bg-[#1C1410]/95 px-6 py-4 backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col divide-y divide-[#47362D]/60">
            {[...NAVIGATION_ITEMS, CONTACT_NAV_ITEM].map((item) => {
              const isActive = isRouteActive(item.href);
              if (item.id === "services") {
                return (
                  <li key={item.id} className="py-1">
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className={`flex w-full items-center justify-between py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? "text-[#F5EFE6]"
                          : "text-[#CBBBA8] hover:text-[#F5EFE6]"
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {mobileServicesOpen && (
                      <div className="mb-2 flex flex-col gap-1 border-l border-[#47362D] pl-3">
                        {SERVICES_CONTENT.items.map((service) => (
                          <Link
                            key={service.slug}
                            href={`/services/${service.slug}`}
                            onClick={() => {
                              setMobileMenuOpen(false);
                              setMobileServicesOpen(false);
                            }}
                            className={`py-1.5 text-sm transition-colors ${
                              pathname === `/services/${service.slug}`
                                ? "font-semibold text-[#F5EFE6]"
                                : "text-[#CBBBA8] hover:text-[#F5EFE6]"
                            }`}
                          >
                            {service.number} · {service.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between py-3.5 text-base font-medium transition-colors ${
                      isActive
                        ? "text-[#F5EFE6]"
                        : "text-[#CBBBA8] hover:text-[#F5EFE6]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isActive ? "bg-[#F5EFE6]" : "bg-[#47362D]"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
