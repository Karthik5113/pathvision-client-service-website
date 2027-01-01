"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface WorkScrollConnectorProps {
  variant: "hero-to-first" | "left-to-right" | "right-to-left";
}

export function WorkScrollConnector({ variant }: WorkScrollConnectorProps) {
  const ref = useRef<HTMLDivElement>(null);
  const desktopBoxRef = useRef<HTMLDivElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);

  const [size, setSize] = useState({ w: 1200, h: variant === "hero-to-first" ? 240 : 140 });
  const [progress, setProgress] = useState(0);
  const [totalLen, setTotalLen] = useState(0);
  const [tip, setTip] = useState({ x: 0, y: 0, angle: 90 });
  const [heroReady, setHeroReady] = useState(variant !== "hero-to-first");

  useEffect(() => {
    if (variant !== "hero-to-first") return;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      const id = window.setTimeout(() => setHeroReady(true), 0);
      return () => window.clearTimeout(id);
    }
    const timer = window.setTimeout(() => setHeroReady(true), 3150);
    return () => window.clearTimeout(timer);
  }, [variant]);

  // Measure actual pixel dimensions of the desktop SVG container
  useEffect(() => {
    const box = desktopBoxRef.current;
    if (!box) return;

    const measure = () => {
      const w = Math.round(box.clientWidth);
      const h = Math.round(box.clientHeight);
      if (w > 0 && h > 0) {
        setSize((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
      }
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  // Build exact 1:1 pixel-space SVG path
  const pathD = useMemo(() => {
    const { w, h } = size;
    const r = Math.min(34, h * 0.25);
    const midY = h * 0.52;

    let startX = w * 0.42;
    let endX = w * 0.22;

    if (variant === "hero-to-first") {
      startX = w * 0.43;
      endX = w * 0.2;
    } else if (variant === "left-to-right") {
      startX = w * 0.2;
      endX = w * 0.75;
    } else {
      startX = w * 0.75;
      endX = w * 0.2;
    }

    const dir = endX > startX ? 1 : -1;
    const endY = h - 4;

    return [
      `M ${startX.toFixed(1)} 0`,
      `L ${startX.toFixed(1)} ${(midY - r).toFixed(1)}`,
      `Q ${startX.toFixed(1)} ${midY.toFixed(1)} ${(startX + dir * r).toFixed(1)} ${midY.toFixed(1)}`,
      `L ${(endX - dir * r).toFixed(1)} ${midY.toFixed(1)}`,
      `Q ${endX.toFixed(1)} ${midY.toFixed(1)} ${endX.toFixed(1)} ${(midY + r).toFixed(1)}`,
      `L ${endX.toFixed(1)} ${endY.toFixed(1)}`,
    ].join(" ");
  }, [size, variant]);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      let p = 1;
      if (!reducedMotion) {
        const rect = el.getBoundingClientRect();
        const startY = window.innerHeight * 0.85;
        const endY = window.innerHeight * 0.42;
        const raw = (startY - rect.top) / Math.max(startY - endY, 1);
        p = Math.max(0, Math.min(1, raw));
      }
      setProgress(p);

      const pathEl = desktopPathRef.current;
      if (pathEl) {
        const len = pathEl.getTotalLength();
        if (len > 0) {
          setTotalLen(len);
          const curLen = len * p;
          const pt = pathEl.getPointAtLength(curLen);
          const ahead = pathEl.getPointAtLength(Math.min(len, curLen + 2));
          const behind = pathEl.getPointAtLength(Math.max(0, curLen - 2));
          const angle =
            (Math.atan2(ahead.y - behind.y, ahead.x - behind.x) * 180) /
            Math.PI;
          setTip({ x: pt.x, y: pt.y, angle });
        }
      }
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathD]);

  const active = progress > 0.01;
  const dashOffset = totalLen > 0 ? totalLen * (1 - progress) : 9999;

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none relative w-full transition-opacity duration-700 select-none ${
        heroReady ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Mobile vertical thin beige arrow */}
      <div className="relative mx-auto flex h-14 w-px justify-center lg:hidden">
        <svg viewBox="0 0 16 56" className="h-14 w-4 overflow-visible" fill="none">
          {active && (
            <>
              <path
                d="M8 0V52"
                stroke="#D9CBB8"
                strokeWidth="1.2"
                strokeDasharray="52 60"
                strokeDashoffset={52 * (1 - progress)}
              />
              <path
                d="M3.5 -5L8 0L12.5 -5"
                transform={`translate(0, ${(progress * 52).toFixed(1)})`}
                stroke="#F5EFE6"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}
        </svg>
      </div>

      {/* Desktop 1:1 pixel-space curvy thin beige arrow */}
      <div
        ref={desktopBoxRef}
        className={`relative hidden w-full lg:block ${
          variant === "hero-to-first" ? "h-56 xl:h-64" : "h-32 xl:h-36"
        }`}
      >
        <svg
          viewBox={`0 0 ${size.w} ${size.h}`}
          className="h-full w-full overflow-visible"
          fill="none"
        >
          <path
            ref={desktopPathRef}
            d={pathD}
            stroke="#D9CBB8"
            strokeOpacity={active ? 0.9 : 0}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeDasharray={totalLen > 0 ? `${totalLen} ${totalLen + 20}` : "0 9999"}
            strokeDashoffset={dashOffset}
          />

          {/* Arrowhead glued at exact (0,0) tip along curve tangent */}
          {active && totalLen > 0 && (
            <path
              d="M -7 -4.5 L 0 0 L -7 4.5"
              transform={`translate(${tip.x.toFixed(1)}, ${tip.y.toFixed(1)}) rotate(${tip.angle.toFixed(1)})`}
              stroke="#F5EFE6"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
        </svg>
      </div>
    </div>
  );
}
