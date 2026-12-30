"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

interface StickyOverlapSectionProps {
  children: ReactNode;
  className?: string;
}

/**
 * Keeps sections <= 100vh pinned at `top: 0` and sections > 100vh pinned once
 * their bottom enters the viewport (`top: viewportHeight - sectionHeight`),
 * so scrolling down overlaps the current section and scrolling up un-overlaps it.
 */
export function StickyOverlapSection({
  children,
  className = "",
}: StickyOverlapSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const updateTop = () => {
      const sectionHeight = el.getBoundingClientRect().height;
      const viewportHeight = window.innerHeight;
      setStickyTop(Math.min(0, Math.round(viewportHeight - sectionHeight)));
    };

    updateTop();
    const observer = new ResizeObserver(updateTop);
    observer.observe(el);
    window.addEventListener("resize", updateTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateTop);
    };
  }, []);

  return (
    <div
      ref={ref}
      style={{ top: `${stickyTop}px` }}
      className={`sticky ${className}`}
    >
      {children}
    </div>
  );
}
