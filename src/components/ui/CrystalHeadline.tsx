"use client";

import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { HERO_CONTENT } from "@/data/homepage";

interface MinuteCrystal {
  startX: number;
  startY: number;
  ctrlX: number;
  ctrlY: number;
  targetX: number;
  targetY: number;
  disperseX: number;
  disperseY: number;
  disperseCtrlX: number;
  disperseCtrlY: number;
  disperseDelay: number;
  size: number;
  rotation: number;
  delay: number;
  duration: number;
  alpha: number;
  tone: string;
}

function drawCenteredWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  startY: number,
  maxWidth: number,
  lineHeight: number,
) {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);

  lines.forEach((line, idx) => {
    ctx.fillText(line, centerX, startY + idx * lineHeight);
  });
}

interface OrganicHoverLinkProps {
  linkRef: RefObject<HTMLAnchorElement | null>;
  href: string;
  label: string;
  mode: "hollow-on-hover" | "fill-on-hover";
}

function OrganicHoverLink({
  linkRef,
  href,
  label,
  mode,
}: OrganicHoverLinkProps) {
  const updateOrigin = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--hover-x", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--hover-y", `${e.clientY - rect.top}px`);
  };

  const isHollowOnHover = mode === "hollow-on-hover";
  const blobScaleClass = isHollowOnHover
    ? "scale-[2.8] group-hover:scale-0"
    : "scale-0 group-hover:scale-[2.8]";

  const blobLayers = [
    "ml-2 -mt-1.5 rounded-[44%] transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "-ml-4 mt-2 rounded-[48%_38%_52%_42%] transition-transform delay-75 duration-[1150ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
    "ml-3 mt-1 rounded-[38%_52%_42%_48%] transition-transform delay-150 duration-[1350ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
  ];

  return (
    <Link
      ref={linkRef}
      href={href}
      data-crystal-hero-cta1={isHollowOnHover ? "" : undefined}
      data-crystal-hero-cta2={!isHollowOnHover ? "" : undefined}
      onMouseEnter={updateOrigin}
      onMouseMove={updateOrigin}
      onMouseLeave={updateOrigin}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden border bg-transparent px-5 py-3 text-xs font-semibold tracking-wide transition-colors duration-[950ms] ease-out sm:gap-2.5 sm:px-7 sm:py-3.5 sm:text-sm ${
        isHollowOnHover
          ? "border-[#F5EFE6] text-[#1C1410] hover:text-[#F5EFE6]"
          : "border-[#D9CBB8]/55 text-[#F5EFE6] hover:border-[#F5EFE6] hover:text-[#1C1410]"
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
          className={`pointer-events-none absolute h-44 w-44 -translate-x-1/2 -translate-y-1/2 bg-[#F5EFE6] ${blobScaleClass} ${layerClass}`}
        />
      ))}
      <ArrowUpRight
        className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <span className="relative z-10">{label}</span>
    </Link>
  );
}

interface CrystalHeadlineProps {
  eyebrow?: string;
  headlineLead?: string;
  headlineAccent?: string;
  description?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function CrystalHeadline({
  eyebrow = HERO_CONTENT.eyebrow,
  headlineLead = HERO_CONTENT.headlineLead,
  headlineAccent = HERO_CONTENT.headlineAccent,
  description = HERO_CONTENT.description,
  primaryCta = HERO_CONTENT.primaryCta,
  secondaryCta = HERO_CONTENT.secondaryCta,
}: CrystalHeadlineProps = {}) {
  const pathname = usePathname();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const primaryCtaRef = useRef<HTMLAnchorElement>(null);
  const secondaryCtaRef = useRef<HTMLAnchorElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [settled, setSettled] = useState(false);
  const [scrollDispersing, setScrollDispersing] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);

  useEffect(() => {
    const handlePageShow = (e: PageTransitionEvent) => {
      if (e.persisted) {
        setSettled(false);
        setScrollDispersing(false);
        setReplayNonce((n) => n + 1);
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const eyebrowEl = eyebrowRef.current;
    const headingEl = headingRef.current;
    const descEl = descRef.current;
    const primaryCtaEl = primaryCtaRef.current;
    const secondaryCtaEl = secondaryCtaRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !eyebrowEl || !headingEl || !descEl || !canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      const id = window.setTimeout(() => setSettled(true), 0);
      return () => window.clearTimeout(id);
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let cancelled = false;

    const runAnimation = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // continue with available font metrics
      }
      // Wait one animation frame so Next.js route scroll-to-top settles before sampling
      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => resolve());
      });
      if (cancelled) return;

      setSettled(false);
      setScrollDispersing(false);

      const wrapRect = wrapper.getBoundingClientRect();
      const pad = 224;
      const boxW = Math.max(280, Math.floor(wrapRect.width));
      const boxH = Math.max(180, Math.floor(wrapRect.height));
      const width = boxW + pad * 2;
      const height = boxH + pad * 2;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      offCtx.fillStyle = "#FFFFFF";
      offCtx.textBaseline = "top";
      offCtx.textAlign = "center";

      const centerX = pad + boxW / 2;

      // 1. Sample Eyebrow exact layout
      const eyeRect = eyebrowEl.getBoundingClientRect();
      const eyeStyle = getComputedStyle(eyebrowEl);
      offCtx.font = `${eyeStyle.fontWeight} ${eyeStyle.fontSize} ${eyeStyle.fontFamily}`;
      if ("letterSpacing" in offCtx && eyeStyle.letterSpacing !== "normal") {
        (offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          eyeStyle.letterSpacing;
      }
      offCtx.fillText(
        eyebrow,
        centerX,
        pad + (eyeRect.top - wrapRect.top),
      );
      if ("letterSpacing" in offCtx) {
        (offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          "0px";
      }

      // 2. Sample Headline exact layout (single line on desktop, centered)
      const headRect = headingEl.getBoundingClientRect();
      const headStyle = getComputedStyle(headingEl);
      const headFontSize = parseFloat(headStyle.fontSize) || 44;
      const headLineHeight =
        parseFloat(headStyle.lineHeight) || headFontSize * 1.2;
      offCtx.font = `${headStyle.fontWeight} ${headStyle.fontSize} ${headStyle.fontFamily}`;
      if ("letterSpacing" in offCtx && headStyle.letterSpacing !== "normal") {
        (offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          headStyle.letterSpacing;
      }
      const headTop = pad + (headRect.top - wrapRect.top);
      const headCenterY = headTop + headRect.height / 2;
      const fullHeadline = `${headlineLead} ${headlineAccent}`;
      offCtx.save();
      if (headStyle.whiteSpace === "nowrap") {
        offCtx.font = `${headStyle.fontWeight} ${headStyle.fontSize} ${headStyle.fontFamily}`;
        const leadText = `${headlineLead} `;
        const leadW = offCtx.measureText(leadText).width;
        offCtx.font = `italic 400 ${headStyle.fontSize} ${headStyle.fontFamily}`;
        const accentW = offCtx.measureText(headlineAccent).width;
        const startX = centerX - (leadW + accentW) / 2;

        offCtx.textAlign = "left";
        offCtx.textBaseline = "middle";
        offCtx.font = `${headStyle.fontWeight} ${headStyle.fontSize} ${headStyle.fontFamily}`;
        offCtx.fillStyle = "#FFFFFF";
        offCtx.fillText(leadText, startX, headCenterY);

        offCtx.font = `italic 400 ${headStyle.fontSize} ${headStyle.fontFamily}`;
        offCtx.strokeStyle = "#D9CBB8";
        offCtx.lineWidth = 1.25;
        offCtx.strokeText(headlineAccent, startX + leadW, headCenterY);
      } else {
        offCtx.textBaseline = "top";
        drawCenteredWrappedText(
          offCtx,
          fullHeadline,
          centerX,
          headTop,
          headRect.width + 8,
          headLineHeight,
        );
      }
      offCtx.restore();
      if ("letterSpacing" in offCtx) {
        (offCtx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          "0px";
      }

      // 3. Sample Description exact layout
      const descRect = descEl.getBoundingClientRect();
      const descStyle = getComputedStyle(descEl);
      const descFontSize = parseFloat(descStyle.fontSize) || 18;
      const descLineHeight =
        parseFloat(descStyle.lineHeight) || descFontSize * 1.6;
      offCtx.font = `${descStyle.fontWeight} ${descStyle.fontSize} ${descStyle.fontFamily}`;
      drawCenteredWrappedText(
        offCtx,
        description,
        centerX,
        pad + (descRect.top - wrapRect.top),
        descRect.width,
        descLineHeight,
      );

      // 4. Sample Primary CTA button (solid crystal fill with carved-out label)
      if (primaryCtaEl) {
        const pRect = primaryCtaEl.getBoundingClientRect();
        const pStyle = getComputedStyle(primaryCtaEl);
        const px = pad + (pRect.left - wrapRect.left);
        const py = pad + (pRect.top - wrapRect.top);
        offCtx.save();
        offCtx.fillStyle = "#F5EFE6";
        offCtx.fillRect(px, py, pRect.width, pRect.height);
        offCtx.globalCompositeOperation = "destination-out";
        offCtx.font = `${pStyle.fontWeight} ${pStyle.fontSize} ${pStyle.fontFamily}`;
        offCtx.textAlign = "center";
        offCtx.textBaseline = "middle";
        offCtx.fillText(
          primaryCta.label,
          px + pRect.width / 2 + 8,
          py + pRect.height / 2,
        );
        offCtx.restore();
      }

      // 5. Sample Secondary CTA button (crystal border + label)
      if (secondaryCtaEl) {
        const sRect = secondaryCtaEl.getBoundingClientRect();
        const sStyle = getComputedStyle(secondaryCtaEl);
        const sx = pad + (sRect.left - wrapRect.left);
        const sy = pad + (sRect.top - wrapRect.top);
        offCtx.save();
        offCtx.strokeStyle = "#D9CBB8";
        offCtx.lineWidth = 2;
        offCtx.strokeRect(sx + 1, sy + 1, sRect.width - 2, sRect.height - 2);
        offCtx.fillStyle = "#F5EFE6";
        offCtx.font = `${sStyle.fontWeight} ${sStyle.fontSize} ${sStyle.fontFamily}`;
        offCtx.textAlign = "center";
        offCtx.textBaseline = "middle";
        offCtx.fillText(
          secondaryCta.label,
          sx + sRect.width / 2 + 8,
          sy + sRect.height / 2,
        );
        offCtx.restore();
      }

      const imageData = offCtx.getImageData(0, 0, width, height).data;
      const step = width < 600 ? 2 : 3;
      const tones = [
        "245, 239, 230",
        "217, 203, 184",
        "255, 251, 244",
        "203, 187, 168",
      ];

      const crystals: MinuteCrystal[] = [];
      for (let y = 0; y < height; y += step) {
        for (let x = 0; x < width; x += step) {
          const alpha = imageData[(y * width + x) * 4 + 3];
          if (alpha > 95) {
            const angle = Math.random() * Math.PI * 2;
            const scatter = 120 + Math.random() * 320;
            const startX = x + Math.cos(angle) * scatter * 1.25;
            const startY = y + Math.sin(angle) * scatter * 0.85;
            // Gentle curved bezier control point so motion feels organic, not robotic
            const bend = (Math.random() - 0.5) * 120;
            const ctrlX = (startX + x) / 2 - Math.sin(angle) * bend;
            const ctrlY = (startY + y) / 2 + Math.cos(angle) * bend;

            // Scroll dispersion target: scatter widely and gracefully across the hero section
            const scatterAngle = Math.random() * Math.PI * 2;
            const scatterDist = 110 + Math.random() * 290;
            const disperseX = x + Math.cos(scatterAngle) * scatterDist * 1.25;
            const disperseY = y + Math.sin(scatterAngle) * scatterDist * 0.85 - 25;
            const dBend = (Math.random() - 0.5) * 110;
            const disperseCtrlX =
              (x + disperseX) / 2 - Math.sin(scatterAngle) * dBend;
            const disperseCtrlY =
              (y + disperseY) / 2 + Math.cos(scatterAngle) * dBend;

            crystals.push({
              startX,
              startY,
              ctrlX,
              ctrlY,
              targetX: x,
              targetY: y,
              disperseX,
              disperseY,
              disperseCtrlX,
              disperseCtrlY,
              disperseDelay: (y / height) * 0.22 + Math.random() * 0.14,
              size: Math.random() * 0.85 + 0.75, // Very minute 0.75px–1.6px shards
              rotation: Math.random() * Math.PI * 2,
              delay: 0.2 + (y / height) * 0.25 + Math.random() * 0.28,
              duration: 1.45 + Math.random() * 0.55,
              alpha: (alpha / 255) * (0.55 + Math.random() * 0.45),
              tone: tones[Math.floor(Math.random() * tones.length)],
            });
          }
        }
      }

      const drawCrystal = (
        x: number,
        y: number,
        size: number,
        rot: number,
        tone: string,
        localAlpha: number,
      ) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.fillStyle = `rgba(${tone}, ${localAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(0, -size);
        ctx.lineTo(size * 0.65, 0);
        ctx.lineTo(0, size);
        ctx.lineTo(-size * 0.65, 0);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      let introDone = window.scrollY > 12;
      if (introDone) {
        setSettled(true);
      }

      if (!introDone) {
        const startTime = performance.now();
        const totalDuration = 3050;

        const render = (now: number) => {
          if (cancelled || introDone) return;
          const elapsed = (now - startTime) / 1000;
          ctx.clearRect(0, 0, width, height);

          const globalFade =
            elapsed > 2.35 ? Math.max(0, 1 - (elapsed - 2.35) / 0.65) : 1;

          for (const c of crystals) {
            const t = Math.max(0, Math.min(1, (elapsed - c.delay) / c.duration));
            // Smooth quintic ease-out for natural deceleration
            const e = 1 - Math.pow(1 - t, 4);
            const inv = 1 - e;

            const x =
              inv * inv * c.startX + 2 * inv * e * c.ctrlX + e * e * c.targetX;
            const y =
              inv * inv * c.startY + 2 * inv * e * c.ctrlY + e * e * c.targetY;
            const rot = c.rotation + e * Math.PI * 0.5;
            const localAlpha = Math.min(1, t * 1.55) * c.alpha * globalFade;

            if (localAlpha > 0.015) {
              drawCrystal(x, y, c.size, rot, c.tone, localAlpha);
            }
          }

          if (elapsed >= 2.25) {
            setSettled(true);
          }

          if (now - startTime < totalDuration) {
            rafId = window.requestAnimationFrame(render);
          } else {
            introDone = true;
            ctx.clearRect(0, 0, width, height);
          }
        };

        rafId = window.requestAnimationFrame(render);
      }

      return undefined;
    };

    let cleanupScroll: (() => void) | undefined;
    runAnimation().then((cleanup) => {
      cleanupScroll = cleanup;
    });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cleanupScroll) cleanupScroll();
    };
  }, [
    pathname,
    replayNonce,
    eyebrow,
    headlineLead,
    headlineAccent,
    description,
    primaryCta.label,
    secondaryCta.label,
  ]);

  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
      <div ref={wrapperRef} className="relative w-full">
        <div
          className={`flex flex-col items-center ${
            settled && !scrollDispersing
              ? "opacity-100 transition-opacity duration-700"
              : "opacity-0 transition-none"
          }`}
        >
          <p
            ref={eyebrowRef}
            data-crystal-hero-eyebrow=""
            className="text-xs font-semibold tracking-[0.26em] text-[#D9CBB8] uppercase sm:text-[13px]"
          >
            {eyebrow}
          </p>

          <h1
            ref={headingRef}
            id="hero-heading"
            data-crystal-hero-heading=""
            className="mt-6 font-[family-name:var(--font-cormorant)] text-[2.1rem] leading-[1.12] font-medium tracking-[-0.02em] text-[#F5EFE6] sm:mt-10 sm:text-5xl md:text-[3.1rem] lg:text-[3.4rem] lg:whitespace-nowrap xl:text-[4rem] 2xl:text-[4.35rem]"
          >
            <span>{headlineLead} </span>
            <span
              className="font-normal text-transparent italic"
              style={{ WebkitTextStroke: "1px #D9CBB8" }}
            >
              {headlineAccent}
            </span>
          </h1>

          <p
            ref={descRef}
            data-crystal-hero-desc=""
            className="mx-auto mt-6 max-w-[40rem] text-sm leading-[1.7] text-[#CBBBA8] sm:mt-10 sm:text-base md:text-lg sm:leading-[1.75]"
          >
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-12 sm:gap-5">
            <OrganicHoverLink
              linkRef={primaryCtaRef}
              href={primaryCta.href}
              label={primaryCta.label}
              mode="hollow-on-hover"
            />
            <OrganicHoverLink
              linkRef={secondaryCtaRef}
              href={secondaryCta.href}
              label={secondaryCta.label}
              mode="fill-on-hover"
            />
          </div>
        </div>

        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-56 h-[calc(100%+28rem)] w-[calc(100%+28rem)]"
        />
      </div>
    </div>
  );
}
