"use client";

import { useEffect, useRef } from "react";

interface TrailPoint {
  x: number;
  y: number;
  life: number;
}

export function GlobalCursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const smooth = { x: -9999, y: -9999 };
    const trail: TrailPoint[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        if (smooth.x < -1000) {
          smooth.x = pointer.x;
          smooth.y = pointer.y;
        } else {
          smooth.x += (pointer.x - smooth.x) * 0.35;
          smooth.y += (pointer.y - smooth.y) * 0.35;
        }
      }

      // Decay trail points
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.055;
        if (trail[i].life <= 0) {
          trail.splice(i, 1);
        }
      }

      // Crisp tapered ribbon trail
      if (trail.length > 1) {
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          const progress = i / trail.length;
          const alpha = Math.max(0, curr.life) * progress;

          // Subtle crisp outer contrast line
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(28, 20, 16, ${(alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = Math.max(1.5, progress * 4.5);
          ctx.stroke();

          // Sharp luminous inner filament
          ctx.save();
          ctx.shadowBlur = 6;
          ctx.shadowColor = "rgba(245, 239, 230, 0.65)";
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(245, 239, 230, ${(alpha * 0.9).toFixed(3)})`;
          ctx.lineWidth = Math.max(0.75, progress * 2.4);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Crisp precision cursor ring + tight glow
      if (pointer.active) {
        // Outer dark contrast ring for visibility on beige sections
        ctx.beginPath();
        ctx.arc(smooth.x, smooth.y, 11, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(28, 20, 16, 0.45)";
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Crisp beige ring with tight glow
        ctx.save();
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(245, 239, 230, 0.7)";
        ctx.beginPath();
        ctx.arc(smooth.x, smooth.y, 11, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(245, 239, 230, 0.92)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Sharp center dot
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(245, 239, 230, 0.95)";
        ctx.fill();
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      trail.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (trail.length > 22) trail.shift();
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave);
    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] h-screen w-screen"
    />
  );
}
