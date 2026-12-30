"use client";

import { useEffect, useRef } from "react";
import { HERO_CONTENT } from "@/data/homepage";

interface CrystalPoint {
  x: number;
  y: number;
  alpha: number;
  ox: number;
  oy: number;
  bx: number;
  by: number;
  delay: number;
  size: number;
  cos: number;
  sin: number;
  toneIndex: number;
}

interface HeroItem {
  el: HTMLElement;
  points: CrystalPoint[];
}

interface SectionCrystalItem {
  el: HTMLElement;
  sectionEl: HTMLElement;
  isLight: boolean;
  points: CrystalPoint[];
}

const SECTION_CONFIGS = [
  { id: "about", isLight: true },
  { id: "approach", isLight: false },
  { id: "services", isLight: false },
  { id: "work", isLight: true },
  { id: "collaborations", isLight: true },
  { id: "footer-contact", isLight: false },
] as const;

const DARK_SURFACE_TONES = [
  "245, 239, 230",
  "217, 203, 184",
  "255, 251, 244",
  "203, 187, 168",
];

const LIGHT_SURFACE_TONES = [
  "28, 20, 16",
  "61, 46, 37",
  "92, 73, 62",
  "122, 102, 88",
];

const MAX_POINTS_PER_ITEM = 1100;

function drawWrapped(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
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
    ctx.fillText(line, x, y + idx * lineHeight);
  });
}

function makeCrystalPoint(x: number, y: number, alpha: number, disperseUp = false): CrystalPoint {
  const angle = Math.random() * Math.PI * 2;
  const dist = 70 + Math.random() * 190;
  return {
    x,
    y,
    alpha: alpha * (0.65 + Math.random() * 0.35),
    ox: (Math.random() - 0.5) * dist * 1.4,
    oy: disperseUp ? 70 + Math.random() * 200 : -(70 + Math.random() * 180),
    bx: (Math.random() - 0.5) * 90,
    by: (Math.random() - 0.5) * 60,
    delay: Math.random() * 0.22,
    size: Math.random() * 0.85 + 0.95,
    cos: Math.cos(angle),
    sin: Math.sin(angle),
    toneIndex: Math.floor(Math.random() * DARK_SURFACE_TONES.length),
  };
}

function downsampleAndBuild(
  raw: Array<{ x: number; y: number; alpha: number }>,
  disperseUp = false,
): CrystalPoint[] {
  if (raw.length === 0) return [];
  const limit = Math.min(raw.length, MAX_POINTS_PER_ITEM);
  const stride = raw.length / limit;
  const out: CrystalPoint[] = [];
  for (let i = 0; i < limit; i++) {
    const pt = raw[Math.floor(i * stride)];
    out.push(makeCrystalPoint(pt.x, pt.y, pt.alpha, disperseUp));
  }
  return out;
}

function sampleHero(heroEl: HTMLElement): HeroItem | null {
  const rect = heroEl.getBoundingClientRect();
  const w = Math.max(300, Math.floor(rect.width));
  const h = Math.max(300, Math.floor(rect.height));

  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  if (!ctx) return null;

  ctx.fillStyle = "#FFFFFF";
  ctx.textBaseline = "top";
  ctx.textAlign = "center";

  const eyebrow = heroEl.querySelector<HTMLElement>("[data-crystal-hero-eyebrow]");
  const heading = heroEl.querySelector<HTMLElement>("[data-crystal-hero-heading]");
  const desc = heroEl.querySelector<HTMLElement>("[data-crystal-hero-desc]");
  const cta1 = heroEl.querySelector<HTMLElement>("[data-crystal-hero-cta1]");
  const cta2 = heroEl.querySelector<HTMLElement>("[data-crystal-hero-cta2]");

  if (eyebrow) {
    const r = eyebrow.getBoundingClientRect();
    const s = getComputedStyle(eyebrow);
    ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    ctx.fillText(
      HERO_CONTENT.eyebrow,
      r.left - rect.left + r.width / 2,
      r.top - rect.top,
    );
  }

  if (heading) {
    const r = heading.getBoundingClientRect();
    const s = getComputedStyle(heading);
    const fs = parseFloat(s.fontSize) || 48;
    const lh = parseFloat(s.lineHeight) || fs * 1.05;
    const cx = r.left - rect.left + r.width / 2;
    const cy = r.top - rect.top + r.height / 2;
    const full = `${HERO_CONTENT.headlineLead} ${HERO_CONTENT.headlineAccent}`;

    ctx.save();
    if (s.whiteSpace === "nowrap") {
      ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      const leadText = `${HERO_CONTENT.headlineLead} `;
      const leadW = ctx.measureText(leadText).width;
      ctx.font = `italic 400 ${s.fontSize} ${s.fontFamily}`;
      const accentW = ctx.measureText(HERO_CONTENT.headlineAccent).width;
      const startX = cx - (leadW + accentW) / 2;

      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      ctx.fillStyle = "#FFFFFF";
      ctx.fillText(leadText, startX, cy);

      ctx.font = `italic 400 ${s.fontSize} ${s.fontFamily}`;
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 1.25;
      ctx.strokeText(HERO_CONTENT.headlineAccent, startX + leadW, cy);
    } else {
      ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
      ctx.textBaseline = "top";
      drawWrapped(ctx, full, cx, r.top - rect.top, r.width + 8, lh);
    }
    ctx.restore();
  }

  if (desc) {
    const r = desc.getBoundingClientRect();
    const s = getComputedStyle(desc);
    const fs = parseFloat(s.fontSize) || 18;
    const lh = parseFloat(s.lineHeight) || fs * 1.65;
    ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    drawWrapped(
      ctx,
      HERO_CONTENT.description,
      r.left - rect.left + r.width / 2,
      r.top - rect.top,
      r.width + 4,
      lh,
    );
  }

  if (cta1) {
    const r = cta1.getBoundingClientRect();
    const s = getComputedStyle(cta1);
    const px = r.left - rect.left;
    const py = r.top - rect.top;
    ctx.save();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(px, py, r.width, r.height);
    ctx.globalCompositeOperation = "destination-out";
    ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.fillText(
      HERO_CONTENT.primaryCta.label,
      px + r.width / 2 + 8,
      py + r.height / 2,
    );
    ctx.restore();
  }

  if (cta2) {
    const r = cta2.getBoundingClientRect();
    const s = getComputedStyle(cta2);
    const sx = r.left - rect.left;
    const sy = r.top - rect.top;
    ctx.save();
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = 2;
    ctx.strokeRect(sx + 1, sy + 1, r.width - 2, r.height - 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    ctx.textBaseline = "middle";
    ctx.fillText(
      HERO_CONTENT.secondaryCta.label,
      sx + r.width / 2 + 8,
      sy + r.height / 2,
    );
    ctx.restore();
  }

  const data = ctx.getImageData(0, 0, w, h).data;
  const step = 3;
  const raw: Array<{ x: number; y: number; alpha: number }> = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const a = data[(y * w + x) * 4 + 3];
      if (a > 95) raw.push({ x, y, alpha: a / 255 });
    }
  }
  const limit = Math.min(raw.length, 3200);
  const stride = raw.length / Math.max(1, limit);
  const points: CrystalPoint[] = [];
  for (let i = 0; i < limit; i++) {
    const pt = raw[Math.floor(i * stride)];
    points.push(makeCrystalPoint(pt.x, pt.y, pt.alpha, true));
  }
  return { el: heroEl, points };
}

function sampleElementPoints(
  el: HTMLElement,
  isLight: boolean,
): CrystalPoint[] {
  const rect = el.getBoundingClientRect();
  const w = Math.max(24, Math.floor(rect.width));
  const h = Math.max(20, Math.floor(rect.height));

  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  const fg = isLight ? "#1C1410" : "#F5EFE6";

  const imgs = el.querySelectorAll<HTMLImageElement>("img");
  imgs.forEach((img) => {
    const r = img.getBoundingClientRect();
    if (r.width <= 0 || r.height <= 0) return;
    const ix = r.left - rect.left;
    const iy = r.top - rect.top;
    if (img.complete && img.naturalWidth > 0) {
      try {
        ctx.drawImage(img, ix, iy, r.width, r.height);
      } catch {
        ctx.fillStyle = fg;
        ctx.fillRect(ix, iy, r.width, r.height);
      }
    } else {
      ctx.fillStyle = fg;
      ctx.fillRect(ix, iy, r.width, r.height);
    }
  });

  if (
    el.tagName === "A" ||
    el.tagName === "BUTTON" ||
    el.tagName === "FIGURE" ||
    el.tagName === "ARTICLE" ||
    el.hasAttribute("data-crystal-about-pillar")
  ) {
    ctx.strokeStyle = fg;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(1, 1, w - 2, h - 2);
  }

  ctx.fillStyle = fg;
  ctx.textBaseline = "top";
  ctx.textAlign = "left";

  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  let node: Node | null;
  while ((node = walker.nextNode())) {
    const text = node.textContent;
    if (!text || !text.trim()) continue;
    const parent = node.parentElement;
    if (!parent) continue;
    const pr = parent.getBoundingClientRect();
    if (pr.width <= 0 || pr.height <= 0) continue;
    const style = getComputedStyle(parent);
    if (style.visibility === "hidden" || style.display === "none") continue;
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;

    const wordRegex = /\S+/g;
    let match: RegExpExecArray | null;
    while ((match = wordRegex.exec(text)) !== null) {
      range.setStart(node, match.index);
      range.setEnd(node, match.index + match[0].length);
      const wr = range.getBoundingClientRect();
      if (wr.width <= 0 || wr.height <= 0) continue;
      ctx.fillText(match[0], wr.left - rect.left, wr.top - rect.top);
    }
  }

  const data = ctx.getImageData(0, 0, w, h).data;
  const step = 3;
  const raw: Array<{ x: number; y: number; alpha: number }> = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const idx = (y * w + x) * 4;
      const a = data[idx + 3];
      if (a > 85) {
        const lum =
          (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) /
          255;
        const density = isLight
          ? Math.max(0.35, 1 - lum * 0.6)
          : Math.max(0.35, 0.4 + lum * 0.6);
        raw.push({ x, y, alpha: (a / 255) * density });
      }
    }
  }
  return downsampleAndBuild(raw, false);
}

function collectSectionItems(sectionEl: HTMLElement): HTMLElement[] {
  const candidates = Array.from(
    sectionEl.querySelectorAll<HTMLElement>(
      "figure, article, [data-crystal-about-pillar], h2, h3, p, li, a, button",
    ),
  );
  const selected: HTMLElement[] = [];
  for (const el of candidates) {
    // Skip if an ancestor is already selected as a cohesive unit (e.g. figure, article, li, a)
    if (
      selected.some(
        (parent) => parent !== el && parent.contains(el),
      )
    ) {
      continue;
    }
    const r = el.getBoundingClientRect();
    if (r.width < 12 || r.height < 12) continue;
    selected.push(el);
  }
  return selected;
}

export function CrystalTransportBridge() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;
    const restoredEls: HTMLElement[] = [];

    const setup = async () => {
      try {
        if (document.fonts?.ready) {
          await document.fonts.ready;
        }
      } catch {
        // continue
      }
      await new Promise<void>((resolve) => {
        window.requestAnimationFrame(() => resolve());
      });
      if (cancelled) return;

      const heroEl = document.getElementById("home");
      const heroItem = heroEl ? sampleHero(heroEl) : null;

      const items: SectionCrystalItem[] = [];
      const imgListeners: Array<{ img: HTMLImageElement; fn: () => void }> = [];

      for (const cfg of SECTION_CONFIGS) {
        const secEl = document.getElementById(cfg.id);
        if (!secEl) continue;
        const els = collectSectionItems(secEl);
        for (const el of els) {
          restoredEls.push(el);
          const item: SectionCrystalItem = {
            el,
            sectionEl: secEl,
            isLight: cfg.isLight,
            points: sampleElementPoints(el, cfg.isLight),
          };
          items.push(item);

          el.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
            if (!img.complete) {
              const fn = () => {
                if (cancelled) return;
                item.points = sampleElementPoints(el, cfg.isLight);
                if (!rafId) rafId = window.requestAnimationFrame(renderFrame);
              };
              img.addEventListener("load", fn, { once: true });
              imgListeners.push({ img, fn });
            }
          });
        }
      }

      const resizeCanvas = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(window.innerWidth * dpr);
        canvas.height = Math.floor(window.innerHeight * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resizeCanvas();

      const drawDiamond = (
        x: number,
        y: number,
        pt: CrystalPoint,
        tone: string,
        alpha: number,
      ) => {
        const dx = pt.cos * pt.size;
        const dy = pt.sin * pt.size;
        const px = -pt.sin * pt.size * 0.65;
        const py = pt.cos * pt.size * 0.65;
        ctx.fillStyle = `rgba(${tone}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(x + dx, y + dy);
        ctx.lineTo(x + px, y + py);
        ctx.lineTo(x - dx, y - dy);
        ctx.lineTo(x - px, y - py);
        ctx.closePath();
        ctx.fill();
      };

      const renderFrame = () => {
        rafId = 0;
        if (cancelled) return;

        const vw = window.innerWidth;
        const vh = window.innerHeight;
        ctx.clearRect(0, 0, vw, vh);

        // 1. Hero departure crystals when scrolling down from top
        if (heroItem && window.scrollY > 2 && window.scrollY < 460) {
          const heroP = Math.min(1, window.scrollY / 420);
          const heroRect = heroItem.el.getBoundingClientRect();
          const fadeOut = heroP > 0.7 ? Math.max(0, 1 - (heroP - 0.7) / 0.3) : 1;
          if (fadeOut > 0.01) {
            for (const pt of heroItem.points) {
              const localP = Math.max(0, Math.min(1, (heroP - pt.delay * 0.35) / 0.8));
              const e = localP * localP * (3 - 2 * localP);
              const sx = heroRect.left + pt.x;
              const sy = heroRect.top + pt.y;
              const tx = sx + pt.ox;
              const ty = sy + pt.oy;
              const cx = (sx + tx) / 2 + pt.bx;
              const cy = (sy + ty) / 2 + pt.by;
              const inv = 1 - e;
              const x = inv * inv * sx + 2 * inv * e * cx + e * e * tx;
              const y = inv * inv * sy + 2 * inv * e * cy + e * e * ty;
              if (y < -20 || y > vh + 20 || x < -20 || x > vw + 20) continue;
              drawDiamond(
                x,
                y,
                pt,
                DARK_SURFACE_TONES[pt.toneIndex],
                pt.alpha * fadeOut,
              );
            }
          }
        }

        // 2. Progressive per-element crystal formation strictly locked to scroll position
        const enterY = vh * 0.98;
        const formedY = vh * 0.82;
        const span = Math.max(1, enterY - formedY);

        for (const item of items) {
          const r = item.el.getBoundingClientRect();
          if (r.top >= enterY) {
            item.el.style.transition = "none";
            item.el.style.opacity = "0";
            continue;
          }

          const secTop = item.sectionEl.getBoundingClientRect().top;
          const p =
            secTop <= 4 ? 1 : Math.min(1, Math.max(0, (enterY - r.top) / span));

          if (p >= 1) {
            item.el.style.transition = "none";
            item.el.style.opacity = "1";
            continue;
          }

          // Gradually solidify DOM element over final 20% of its entrance
          const domOpacity = p > 0.8 ? (p - 0.8) / 0.2 : 0;
          item.el.style.transition = "none";
          item.el.style.opacity = domOpacity.toFixed(3);

          const crystalFade =
            p < 0.14 ? p / 0.14 : p > 0.82 ? Math.max(0, (1 - p) / 0.18) : 1;
          if (crystalFade <= 0.01) continue;

          const tones = item.isLight ? LIGHT_SURFACE_TONES : DARK_SURFACE_TONES;
          for (const pt of item.points) {
            const localP = Math.max(0, Math.min(1, (p - pt.delay * 0.35) / 0.82));
            const e = localP * localP * (3 - 2 * localP);
            const inv = 1 - e;

            const tx = r.left + pt.x;
            const ty = r.top + pt.y;
            const sx = tx + pt.ox;
            const sy = ty + pt.oy;
            const cx = (sx + tx) / 2 + pt.bx;
            const cy = (sy + ty) / 2 + pt.by;

            const x = inv * inv * sx + 2 * inv * e * cx + e * e * tx;
            const y = inv * inv * sy + 2 * inv * e * cy + e * e * ty;
            if (y < -20 || y > vh + 20 || x < -20 || x > vw + 20) continue;

            drawDiamond(x, y, pt, tones[pt.toneIndex], pt.alpha * crystalFade);
          }
        }
      };

      let introPlaying = !heroEl && window.scrollY <= 12;
      let introRafId = 0;

      const onScroll = () => {
        if (introPlaying && window.scrollY > 12) {
          introPlaying = false;
          if (introRafId) {
            window.cancelAnimationFrame(introRafId);
            introRafId = 0;
          }
        }
        if (!rafId) {
          rafId = window.requestAnimationFrame(renderFrame);
        }
      };

      const onResize = () => {
        resizeCanvas();
        onScroll();
      };

      if (introPlaying) {
        const vh = window.innerHeight;
        const introItems = items.filter((item) => {
          const r = item.el.getBoundingClientRect();
          return r.top < vh * 0.92;
        });
        for (const item of items) {
          item.el.style.transition = "none";
          item.el.style.opacity = "0";
        }

        const startTime = performance.now();
        const totalMs = 2350;

        const tickIntro = (now: number) => {
          if (cancelled || !introPlaying) return;
          const elapsed = (now - startTime) / 1000;
          const vw = window.innerWidth;
          const curVh = window.innerHeight;
          ctx.clearRect(0, 0, vw, curVh);

          const progress = Math.min(1, Math.max(0, (elapsed - 0.16) / 1.95));
          const domOpacity =
            progress > 0.78 ? Math.min(1, (progress - 0.78) / 0.22) : 0;
          const crystalFade =
            progress < 0.15
              ? progress / 0.15
              : progress > 0.8
                ? Math.max(0, (1 - progress) / 0.2)
                : 1;

          for (const item of introItems) {
            item.el.style.transition = "none";
            item.el.style.opacity = domOpacity.toFixed(3);
            if (crystalFade <= 0.01) continue;

            const r = item.el.getBoundingClientRect();
            const tones = item.isLight ? LIGHT_SURFACE_TONES : DARK_SURFACE_TONES;
            for (const pt of item.points) {
              const localP = Math.max(
                0,
                Math.min(1, (progress - pt.delay * 0.35) / 0.82),
              );
              const e = 1 - Math.pow(1 - localP, 3.2);
              const inv = 1 - e;

              const tx = r.left + pt.x;
              const ty = r.top + pt.y;
              const sx = tx + pt.ox;
              const sy = ty + pt.oy;
              const cx = (sx + tx) / 2 + pt.bx;
              const cy = (sy + ty) / 2 + pt.by;

              const x = inv * inv * sx + 2 * inv * e * cx + e * e * tx;
              const y = inv * inv * sy + 2 * inv * e * cy + e * e * ty;
              if (y < -20 || y > curVh + 20 || x < -20 || x > vw + 20) continue;

              drawDiamond(x, y, pt, tones[pt.toneIndex], pt.alpha * crystalFade);
            }
          }

          if (now - startTime < totalMs) {
            introRafId = window.requestAnimationFrame(tickIntro);
          } else {
            introPlaying = false;
            renderFrame();
          }
        };

        introRafId = window.requestAnimationFrame(tickIntro);
      } else {
        renderFrame();
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize, { passive: true });

      return () => {
        if (introRafId) window.cancelAnimationFrame(introRafId);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        for (const { img, fn } of imgListeners) {
          img.removeEventListener("load", fn);
        }
      };
    };

    let cleanup: (() => void) | undefined;
    setup().then((fn) => {
      cleanup = fn;
    });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      if (cleanup) cleanup();
      for (const el of restoredEls) {
        el.style.opacity = "";
        el.style.transition = "";
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[55] h-screen w-screen"
    />
  );
}
