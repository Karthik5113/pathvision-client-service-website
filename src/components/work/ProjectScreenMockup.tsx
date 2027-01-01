"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/data/homepage";

interface ProjectScreenMockupProps {
  project: ProjectItem;
}

const MOBILE_SLUGS = new Set(["agripulse-360", "imas", "carbonntracer"]);

const PROJECT_SCREEN_GALLERIES: Record<string, string[]> = {
  "agripulse-360": [
    "/images/screens/agripulse-360/01-splash.jpg",
    "/images/screens/agripulse-360/02-home.jpg",
    "/images/screens/agripulse-360/03-crop-management.jpg",
    "/images/screens/agripulse-360/04-crop-recommendation.jpg",
    "/images/screens/agripulse-360/05-soil-assessment.jpg",
    "/images/screens/agripulse-360/06-water-management.jpg",
    "/images/screens/agripulse-360/07-marketplace.jpg",
    "/images/screens/agripulse-360/08-financial.jpg",
    "/images/screens/agripulse-360/09-learning.jpg",
  ],
  carbonlantis: [
    "/images/screens/carbonlantis/01-dashboard.jpg",
    "/images/screens/carbonlantis/02-monitoring.jpg",
    "/images/screens/carbonlantis/03-mineral.png",
    "/images/screens/carbonlantis/04-dosing.png",
    "/images/screens/carbonlantis/05-carbon-removal.png",
    "/images/screens/carbonlantis/06-user-management.png",
    "/images/screens/carbonlantis/07-reports.png",
    "/images/screens/carbonlantis/08-settings.png",
  ],
  dravyantra: [
    "/images/screens/dravyantra/01-dashboard.png",
    "/images/screens/dravyantra/02-vehicles.png",
    "/images/screens/dravyantra/03-live-tracking.jpg",
    "/images/screens/dravyantra/04-trips.png",
    "/images/screens/dravyantra/05-drivers.png",
    "/images/screens/dravyantra/06-fuel-management.jpg",
    "/images/screens/dravyantra/07-alerts.png",
    "/images/screens/dravyantra/08-analytics.png",
    "/images/screens/dravyantra/09-reports.png",
    "/images/screens/dravyantra/10-settings.jpg",
  ],
  imas: [
    "/images/screens/imas/01-landing.jpg",
    "/images/screens/imas/02-sign-in.jpg",
    "/images/screens/imas/03-sign-up.jpg",
    "/images/screens/imas/04-dashboard.jpg",
    "/images/screens/imas/05-fleet-map.jpg",
    "/images/screens/imas/06-alert-center.jpg",
    "/images/screens/imas/07-add-vehicle.jpg",
    "/images/screens/imas/08-profile.jpg",
    "/images/screens/imas/09-sign-out.jpg",
  ],
  carbonntracer: [
    "/images/screens/carbonntracer/01-dashboard.png",
    "/images/screens/carbonntracer/02-facility-management.jpg",
    "/images/screens/carbonntracer/03-supply-manager.png",
    "/images/screens/carbonntracer/04-biomass-supply.png",
    "/images/screens/carbonntracer/05-create-biomass-slot.png",
    "/images/screens/carbonntracer/06-biomass-sourcing.jpg",
    "/images/screens/carbonntracer/07-biomass-preprocessing.png",
    "/images/screens/carbonntracer/08-biochar-post-processing.png",
    "/images/screens/carbonntracer/09-biochar-storage.png",
  ],
};

export function ProjectScreenMockup({ project }: ProjectScreenMockupProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const isMobileApp = MOBILE_SLUGS.has(project.slug);
  const gallery = PROJECT_SCREEN_GALLERIES[project.slug];
  const [screenIndex, setScreenIndex] = useState(0);

  useEffect(() => {
    if (!gallery || gallery.length <= 1) return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const timer = window.setInterval(() => {
      setScreenIndex((prev) => (prev + 1) % gallery.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [gallery]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    el.style.setProperty("--ry", `${(nx * 22).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-ny * 16).toFixed(2)}deg`);
  };

  const handleMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  if (isMobileApp) {
    return (
      <div
        ref={stageRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: "1100px",
          ["--ry" as string]: "0deg",
          ["--rx" as string]: "0deg",
        }}
        aria-label={`${project.title} 3D mobile app showcase`}
        className="group/device relative flex min-h-[340px] w-full items-center justify-center bg-transparent py-4 sm:min-h-[460px]"
      >
        {/* Ambient floor shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 h-10 w-56 rounded-full bg-black/70 blur-xl transition-transform duration-500 group-hover/device:scale-105"
        />

        {/* 3D Smartphone Assembly — glossy gradient espresso brown bezel */}
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: "rotateY(var(--ry)) rotateX(var(--rx))",
          }}
          className="relative w-[214px] transition-transform duration-300 ease-out sm:w-[238px] lg:w-[254px]"
        >
          {/* Subtle glossy brown 3D chassis depth layer */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(-8px)" }}
            className="absolute inset-0 rounded-[32px] bg-gradient-to-b from-[#33251E] to-[#17100C] ring-1 ring-[#D9CBB8]/20 sm:rounded-[36px]"
          />

          {/* Glossy gradient brown outer frame */}
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#523E33] via-[#2C201A] to-[#140E0B] p-[4px] shadow-[inset_0_1px_1px_rgba(245,239,230,0.22),0_28px_60px_rgba(0,0,0,0.75)] ring-1 ring-[#8B7664]/45 sm:rounded-[36px] sm:p-[5px]">
            {/* Specular glossy bezel sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[32px] bg-gradient-to-tr from-transparent via-[#F5EFE6]/[0.06] to-[#F5EFE6]/[0.18] sm:rounded-[36px]"
            />

            {/* Edge-to-edge rounded inner display */}
            <div className="relative aspect-[95/200] w-full overflow-hidden rounded-[28px] bg-[#120D0A] sm:rounded-[31px]">
              {/* Subtle glass reflection */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-[#F5EFE6]/[0.08] via-transparent to-transparent"
              />
              {gallery ? (
                gallery.map((src, idx) => (
                  <Image
                    key={src}
                    src={src}
                    alt={`${project.title} mobile app screen ${idx + 1}`}
                    fill
                    unoptimized
                    quality={100}
                    loading={idx === 0 ? "eager" : "lazy"}
                    sizes="280px"
                    className={`object-cover object-top transition-opacity duration-700 ease-in-out ${
                      idx === screenIndex ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))
              ) : (
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="280px"
                  className="object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: "1300px",
        ["--ry" as string]: "0deg",
        ["--rx" as string]: "0deg",
      }}
      aria-label={`${project.title} 3D laptop showcase`}
      className="group/device relative flex min-h-[290px] w-full flex-col items-center justify-center bg-transparent py-4 sm:min-h-[420px] lg:min-h-[460px]"
    >
      {/* Ambient studio shadow beneath base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 h-10 w-80 rounded-full bg-black/80 blur-2xl transition-transform duration-500 group-hover/device:scale-105 sm:w-[420px]"
      />

      {/* 3D Unibody Laptop Assembly */}
      <div
        style={{
          transformStyle: "preserve-3d",
          transform: "rotateY(var(--ry)) rotateX(var(--rx))",
        }}
        className="relative flex w-full max-w-[440px] flex-col items-center transition-transform duration-300 ease-out sm:max-w-[520px] lg:max-w-[560px]"
      >
        {/* Display Lid */}
        <div
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-[86%] rounded-t-[10px] border border-[#8B7664]/50 bg-gradient-to-br from-[#523E33] via-[#2A1F19] to-[#140E0B] p-1 shadow-[inset_0_1px_1px_rgba(245,239,230,0.22),0_22px_50px_rgba(0,0,0,0.75)] sm:p-1.5"
        >
          {/* Glossy specular sheen across lid bezel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-t-[10px] bg-gradient-to-tr from-transparent via-[#F5EFE6]/[0.06] to-[#F5EFE6]/[0.16]"
          />

          {/* Rear anodized shell depth */}
          <div
            aria-hidden="true"
            style={{ transform: "translateZ(-6px)" }}
            className="absolute inset-0 rounded-t-[10px] border border-[#6E5B4D]/45 bg-gradient-to-b from-[#3A2B23] to-[#1A120E]"
          />

          {/* Top camera dot */}
          <div className="relative z-10 mx-auto mb-0.5 flex items-center justify-center">
            <span className="h-1 w-1 rounded-full bg-[#47362D] ring-1 ring-[#F5EFE6]/25" />
          </div>

          {/* 16:9 Display Panel (matches widescreen dashboard screenshots cleanly) */}
          <div className="relative aspect-video w-full overflow-hidden rounded-[3px] bg-[#120D0A] ring-1 ring-[#F5EFE6]/12">
            {/* Subtle glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-[#F5EFE6]/[0.07] via-transparent to-transparent"
            />
            {gallery ? (
              gallery.map((src, idx) => (
                <Image
                  key={src}
                  src={src}
                  alt={`${project.title} dashboard screen ${idx + 1}`}
                  fill
                  unoptimized
                  quality={100}
                  loading={idx === 0 ? "eager" : "lazy"}
                  sizes="(max-width: 1024px) 95vw, 640px"
                  className={`object-contain object-center transition-opacity duration-700 ease-in-out ${
                    idx === screenIndex ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))
            ) : (
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                quality={95}
                loading="lazy"
                placeholder="blur"
                sizes="(max-width: 1024px) 95vw, 640px"
                className="object-cover"
              />
            )}
          </div>
        </div>

        {/* Continuous Hinge Barrel */}
        <div className="relative z-10 h-1.5 w-[86%] bg-gradient-to-r from-[#1A120E] via-[#6E5B4D] to-[#1A120E] shadow-inner" />

        {/* Angled 3D Unibody Keyboard Deck (exact same width as lid at hinge) */}
        <div
          style={{
            transformOrigin: "top center",
            transform: "perspective(950px) rotateX(56deg)",
          }}
          className="relative -mt-px flex w-[86%] flex-col items-center overflow-hidden rounded-b-[14px] border-x border-t border-[#8B7664]/45 bg-gradient-to-br from-[#4D3B30] via-[#2B201A] to-[#17100C] px-7 pt-3 pb-4 shadow-[inset_0_1px_0_rgba(245,239,230,0.20),0_20px_35px_rgba(0,0,0,0.7)] sm:px-9"
        >
          {/* Glossy deck sheen */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[#F5EFE6]/[0.05] to-[#F5EFE6]/[0.13]"
          />

          {/* Recessed Keyboard Well */}
          <div className="relative z-10 w-full rounded-[4px] border border-black/60 bg-gradient-to-b from-[#1A120E] to-[#100B08] p-2 shadow-inner">
            <div className="grid grid-cols-12 gap-1">
              {Array.from({ length: 36 }).map((_, idx) => (
                <span
                  key={idx}
                  className="h-2 rounded-[1.5px] bg-gradient-to-b from-[#30231C] to-[#1B130F] ring-1 ring-[#F5EFE6]/[0.07]"
                />
              ))}
            </div>
            {/* Spacebar & modifier row */}
            <div className="mt-1 grid grid-cols-12 gap-1">
              <span className="col-span-2 h-2 rounded-[1.5px] bg-gradient-to-b from-[#30231C] to-[#1B130F] ring-1 ring-[#F5EFE6]/[0.07]" />
              <span className="col-span-2 h-2 rounded-[1.5px] bg-gradient-to-b from-[#30231C] to-[#1B130F] ring-1 ring-[#F5EFE6]/[0.07]" />
              <span className="col-span-4 h-2 rounded-[1.5px] bg-gradient-to-b from-[#392A22] to-[#211813] ring-1 ring-[#F5EFE6]/[0.09]" />
              <span className="col-span-2 h-2 rounded-[1.5px] bg-gradient-to-b from-[#30231C] to-[#1B130F] ring-1 ring-[#F5EFE6]/[0.07]" />
              <span className="col-span-2 h-2 rounded-[1.5px] bg-gradient-to-b from-[#30231C] to-[#1B130F] ring-1 ring-[#F5EFE6]/[0.07]" />
            </div>
          </div>

          {/* Glass Force-Touch Trackpad */}
          <div className="relative z-10 mt-3 h-10 w-32 rounded-[4px] border border-[#6E5B4D]/45 bg-gradient-to-br from-[#3D2E26] via-[#261C17] to-[#18110E] shadow-inner sm:w-36" />
        </div>
      </div>
    </div>
  );
}
