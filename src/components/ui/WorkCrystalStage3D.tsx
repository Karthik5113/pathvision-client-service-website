"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import type { ProjectItem } from "@/data/homepage";

interface Voxel3D {
  x: number;
  y: number;
  z: number;
  sx: number;
  sy: number;
  sz: number;
  r: number;
  g: number;
  b: number;
  size: number;
  cos: number;
  sin: number;
  delay: number;
}

interface WorkCrystalStage3DProps {
  project: ProjectItem;
  accentHex: string;
}

function sampleProject3DVoxels(
  img: HTMLImageElement,
  w: number,
  h: number,
): Voxel3D[] {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  if (!ctx) return [];

  // Cover-fit image into w x h
  const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
  const boxRatio = w / Math.max(1, h);
  let drawW = w;
  let drawH = h;
  let offsetX = 0;
  let offsetY = 0;
  if (imgRatio > boxRatio) {
    drawW = h * imgRatio;
    offsetX = (w - drawW) / 2;
  } else {
    drawH = w / imgRatio;
    offsetY = (h - drawH) / 2;
  }
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

  const data = ctx.getImageData(0, 0, w, h).data;
  const step = w < 480 ? 6 : 7;
  const voxels: Voxel3D[] = [];
  const halfW = w / 2;
  const halfH = h / 2;

  for (let py = 0; py < h; py += step) {
    for (let px = 0; px < w; px += step) {
      const idx = (py * w + px) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      // Skip ultra-dark void background pixels slightly to accentuate 3D subject silhouette
      if (lum < 0.04 && (px + py) % 2 === 0) continue;

      const x = px - halfW;
      const y = py - halfH;
      // 3D depth relief: highlights & foreground hardware extrude forward (+z)
      const radialFalloff =
        1 - Math.min(1, Math.hypot(x / halfW, y / halfH) * 0.45);
      const z = (lum * 95 - 32) * radialFalloff;

      const angle = Math.random() * Math.PI * 2;
      const scatterR = 140 + Math.random() * 240;
      voxels.push({
        x,
        y,
        z,
        sx: x + Math.cos(angle) * scatterR,
        sy: y + Math.sin(angle) * scatterR * 0.75,
        sz: (Math.random() - 0.5) * 320,
        r,
        g,
        b,
        size: 1.9 + lum * 1.4,
        cos: Math.cos(angle),
        sin: Math.sin(angle),
        delay: Math.random() * 0.2,
      });
    }
  }
  return voxels;
}

export function WorkCrystalStage3D({
  project,
  accentHex,
}: WorkCrystalStage3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cacheRef = useRef<Map<string, Voxel3D[]>>(new Map());
  const activeVoxelsRef = useRef<Voxel3D[]>([]);
  const prevVoxelsRef = useRef<Voxel3D[]>([]);
  const transitionStartRef = useRef<number>(0);
  const tiltRef = useRef({ targetX: 0, targetY: 0, currX: 0, currY: 0 });
  const [imageReady, setImageReady] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const id = window.setTimeout(() => setReducedMotion(mq.matches), 0);
    return () => window.clearTimeout(id);
  }, []);

  // Sample project image into 3D voxels & trigger decrystallize -> crystallize transition
  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let cancelled = false;
    const rect = container.getBoundingClientRect();
    const w = Math.max(320, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));

    const startTransition = (nextVoxels: Voxel3D[]) => {
      if (cancelled) return;
      prevVoxelsRef.current = activeVoxelsRef.current;
      activeVoxelsRef.current = nextVoxels;
      transitionStartRef.current = performance.now();
      setImageReady(false);
    };

    const cached = cacheRef.current.get(project.slug);
    if (cached) {
      const id = window.setTimeout(() => startTransition(cached), 0);
      return () => {
        cancelled = true;
        window.clearTimeout(id);
      };
    }

    const img = new window.Image();
    img.src = project.image.src;
    img.onload = () => {
      if (cancelled) return;
      const voxels = sampleProject3DVoxels(img, w, h);
      cacheRef.current.set(project.slug, voxels);
      startTransition(voxels);
    };

    return () => {
      cancelled = true;
    };
  }, [project.slug, project.image.src, reducedMotion]);

  // Continuous 3D render loop (rotates gently + responds to cursor 3D tilt + animates transitions)
  useEffect(() => {
    if (reducedMotion) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let rafId = 0;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.floor(rect.width));
      const h = Math.max(200, Math.floor(rect.height));
      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      return { w, h };
    };

    const drawVoxelSet = (
      voxels: Voxel3D[],
      w: number,
      h: number,
      progress: number,
      isOutgoing: boolean,
      rotY: number,
      rotX: number,
      globalAlpha: number,
    ) => {
      if (globalAlpha <= 0.01 || voxels.length === 0) return;
      const cx = w / 2;
      const cy = h / 2;
      const focal = 680;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      for (const v of voxels) {
        const localP = Math.max(0, Math.min(1, (progress - v.delay * 0.4) / 0.8));
        const e = isOutgoing
          ? localP * localP
          : 1 - Math.pow(1 - localP, 3);

        const vx = isOutgoing
          ? v.x + (v.sx - v.x) * e
          : v.sx + (v.x - v.sx) * e;
        const vy = isOutgoing
          ? v.y + (v.sy - v.y) * e
          : v.sy + (v.y - v.sy) * e;
        const vz = isOutgoing
          ? v.z + (v.sz - v.z) * e
          : v.sz + (v.z - v.sz) * e;

        // 3D rotation around Y then X
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;

        const scale = focal / Math.max(120, focal + z2);
        const px = cx + x1 * scale;
        const py = cy + y2 * scale;
        if (px < -12 || px > w + 12 || py < -12 || py > h + 12) continue;

        const a = globalAlpha * (isOutgoing ? 1 - localP : Math.min(1, localP * 1.4));
        if (a <= 0.02) continue;

        const s = v.size * scale;
        const dx = v.cos * s;
        const dy = v.sin * s;
        const pxOff = -v.sin * s * 0.65;
        const pyOff = v.cos * s * 0.65;

        ctx.fillStyle = `rgba(${v.r}, ${v.g}, ${v.b}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(px + dx, py + dy);
        ctx.lineTo(px + pxOff, py + pyOff);
        ctx.lineTo(px - dx, py - dy);
        ctx.lineTo(px - pxOff, py - pyOff);
        ctx.closePath();
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (cancelled) return;
      const { w, h } = syncSize();
      ctx.clearRect(0, 0, w, h);

      const tilt = tiltRef.current;
      // Subtle ambient 3D orbit + interactive cursor tilt
      const ambientY = Math.sin(now * 0.0011) * 0.07;
      const ambientX = Math.cos(now * 0.0009) * 0.04;
      tilt.currX += (tilt.targetX + ambientX - tilt.currX) * 0.08;
      tilt.currY += (tilt.targetY + ambientY - tilt.currY) * 0.08;

      const elapsed = now - transitionStartRef.current;
      const decrystDur = 450;
      const crystDur = 950;

      const prevVoxels = prevVoxelsRef.current;
      const currVoxels = activeVoxelsRef.current;

      if (prevVoxels.length > 0 && elapsed < decrystDur) {
        const outP = Math.min(1, elapsed / decrystDur);
        drawVoxelSet(
          prevVoxels,
          w,
          h,
          outP,
          true,
          tilt.currY,
          tilt.currX,
          1 - outP * 0.85,
        );
      }

      if (currVoxels.length > 0) {
        const inElapsed = Math.max(0, elapsed - (prevVoxels.length > 0 ? 180 : 0));
        const inP = Math.min(1, inElapsed / crystDur);
        if (inP >= 0.96) {
          setImageReady(true);
        }
        // Keep subtle 3D crystal shimmer over the settled 3D-tilted hardware image
        const crystalAlpha = inP < 0.96 ? 1 : 0.32;
        drawVoxelSet(
          currVoxels,
          w,
          h,
          inP,
          false,
          tilt.currY,
          tilt.currX,
          crystalAlpha,
        );
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    tiltRef.current.targetY = nx * 0.34;
    tiltRef.current.targetX = -ny * 0.24;
  };

  const handleMouseLeave = () => {
    tiltRef.current.targetX = 0;
    tiltRef.current.targetY = 0;
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: "1000px" }}
      className="relative aspect-[16/10] w-full overflow-hidden bg-[#080808]"
    >
      {/* Settled 3D-tilted hardware visual */}
      <div
        className={`relative h-full w-full transition-opacity duration-500 ${
          imageReady || reducedMotion ? "opacity-100" : "opacity-0"
        }`}
        style={{
          transform: "translateZ(0) scale(1.02)",
        }}
      >
        <Image
          key={project.slug}
          src={project.image}
          alt={project.imageAlt}
          fill
          loading="lazy"
          placeholder="blur"
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
      </div>

      {/* Real-time 3D Crystal Model & Decrystallize/Crystallize Canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        />
      )}

      {/* Subtle 3D rim accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-30"
        style={{
          background: `radial-gradient(circle at 50% 60%, ${accentHex}26 0%, transparent 65%)`,
        }}
      />
    </div>
  );
}
