"use client";

import { useEffect, useRef, useState } from "react";
import { ABOUT_CONTENT } from "@/data/homepage";

export function AboutCrystalText() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      const id = window.setTimeout(() => setSettled(true), 0);
      return () => window.clearTimeout(id);
    }

    const sectionEl = wrapper.closest("section");
    let rafId = 0;

    const update = () => {
      rafId = 0;
      if (window.scrollY <= 2) {
        setSettled(false);
        return;
      }
      const rect = (sectionEl ?? wrapper).getBoundingClientRect();
      const startTop = window.innerHeight;
      const endTop = window.innerHeight * 0.22;
      const raw = (startTop - rect.top) / Math.max(1, startTop - endTop);
      const progress = Math.min(1, Math.max(0, raw));
      setSettled(progress >= 0.97);
    };

    const schedule = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <div
        className={
          settled
            ? "opacity-100 transition-opacity duration-500"
            : "opacity-0 transition-none"
        }
      >
        <p
          data-crystal-about-eyebrow=""
          className="text-xs font-semibold tracking-[0.22em] text-[#5C493E] uppercase"
        >
          {ABOUT_CONTENT.eyebrow}
        </p>

        <h2
          id="about-heading"
          data-crystal-about-heading=""
          className="mt-3 text-3xl leading-[1.15] font-semibold tracking-tight text-[#1C1410] sm:text-4xl lg:text-[2.65rem]"
        >
          {ABOUT_CONTENT.heading}
        </h2>

        <p
          data-crystal-about-lead=""
          className="mt-6 text-base leading-relaxed text-[#1C1410]/90 sm:text-lg"
        >
          {ABOUT_CONTENT.lead}
        </p>
        <p
          data-crystal-about-body=""
          className="mt-4 text-sm leading-relaxed text-[#5C493E] sm:text-base"
        >
          {ABOUT_CONTENT.body}
        </p>
      </div>
    </div>
  );
}
