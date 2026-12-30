"use client";

import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tone: "beige" | "sand";
}

export function FloatingParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let bgTime = 0;

    const createParticles = (w: number, h: number): Particle[] => {
      const count = w < 640 ? 40 : w < 1024 ? 56 : 78;
      return Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -(Math.random() * 0.45 + 0.15),
        radius: Math.random() * 2.5 + 1.3,
        baseAlpha: Math.random() * 0.4 + 0.25,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.02 + 0.01,
        tone: idx % 3 === 0 ? "sand" : "beige",
      }));
    };

    let particles: Particle[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawAnimatedBackground = (t: number) => {
      const x1 = width * (0.3 + 0.14 * Math.sin(t * 0.5));
      const y1 = height * (0.28 + 0.1 * Math.cos(t * 0.4));
      const grad1 = ctx.createRadialGradient(
        x1,
        y1,
        0,
        x1,
        y1,
        Math.max(width, height) * 0.55,
      );
      grad1.addColorStop(0, "rgba(150, 108, 78, 0.22)");
      grad1.addColorStop(0.5, "rgba(92, 66, 48, 0.08)");
      grad1.addColorStop(1, "rgba(28, 20, 16, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const x2 = width * (0.72 + 0.12 * Math.cos(t * 0.35));
      const y2 = height * (0.62 + 0.1 * Math.sin(t * 0.45));
      const grad2 = ctx.createRadialGradient(
        x2,
        y2,
        0,
        x2,
        y2,
        Math.max(width, height) * 0.48,
      );
      grad2.addColorStop(0, "rgba(245, 239, 230, 0.1)");
      grad2.addColorStop(1, "rgba(28, 20, 16, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);
    };

    const drawFrame = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      if (animate) {
        bgTime += 0.012;
      }
      drawAnimatedBackground(bgTime);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (animate) {
          p.phase += p.speed;
          p.x += p.vx;
          p.y += p.vy;

          if (p.y < -14) {
            p.y = height + 14;
            p.x = Math.random() * width;
          }
          if (p.x < -14) p.x = width + 14;
          if (p.x > width + 14) p.x = -14;
        }

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15625) {
            const lineAlpha = (1 - Math.sqrt(distSq) / 125) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(217, 203, 184, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        const alpha = animate
          ? p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase))
          : p.baseAlpha;

        ctx.save();
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(245, 239, 230, 0.35)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle =
          p.tone === "sand"
            ? `rgba(217, 203, 184, ${alpha.toFixed(3)})`
            : `rgba(245, 239, 230, ${alpha.toFixed(3)})`;
        ctx.fill();
        ctx.restore();
      }
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    if (reducedMotion) {
      drawFrame(false);
    } else {
      const loop = () => {
        drawFrame(true);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
