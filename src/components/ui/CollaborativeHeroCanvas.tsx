"use client";

import { useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

interface CollaborativeHeroCanvasProps {
  image: StaticImageData;
  imageAlt: string;
  activeDiscipline: number;
  onSelectDiscipline?: (index: number) => void;
}

const COLLABORATOR_CURSORS = [
  {
    id: "vision",
    label: "Vision AI",
    color: "#D4AF37",
    textColor: "#080808",
    xKeys: ["64%", "72%", "60%", "64%"],
    yKeys: ["32%", "44%", "38%", "32%"],
    duration: 9,
  },
  {
    id: "firmware",
    label: "Firmware",
    color: "#FFFFFF",
    textColor: "#080808",
    xKeys: ["34%", "46%", "28%", "34%"],
    yKeys: ["62%", "52%", "68%", "62%"],
    duration: 11,
  },
  {
    id: "ui",
    label: "Product UI",
    color: "#B89642",
    textColor: "#080808",
    xKeys: ["18%", "26%", "20%", "18%"],
    yKeys: ["24%", "18%", "30%", "24%"],
    duration: 10,
  },
];

const HOTSPOT_NODES = [
  { id: 0, label: "Digital Interface", x: "22%", y: "24%" },
  { id: 1, label: "Optical Perception", x: "70%", y: "38%" },
  { id: 2, label: "Embedded PCB", x: "38%", y: "62%" },
];

export function CollaborativeHeroCanvas({
  image,
  imageAlt,
  activeDiscipline,
  onSelectDiscipline,
}: CollaborativeHeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [pointerInside, setPointerInside] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, { stiffness: 320, damping: 28 });
  const springY = useSpring(rawY, { stiffness: 320, damping: 28 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    rawX.set(event.clientX - rect.left);
    rawY.set(event.clientY - rect.top);
  };

  return (
    <div className="relative border border-[#303030] bg-[#121212] p-2.5 sm:p-3">
      {/* Precision corner reticles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#D4AF37]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-px -bottom-px h-4 w-4 border-r-2 border-b-2 border-[#D4AF37]"
      />

      <div
        ref={containerRef}
        onPointerEnter={() => setPointerInside(true)}
        onPointerLeave={() => setPointerInside(false)}
        onPointerMove={handlePointerMove}
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#080808]"
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 1024px) 100vw, 44vw"
          className="object-cover"
        />

        {/* Vignette for clean UI legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-[#080808]/15 to-transparent"
        />

        {/* Synchronized Node Connection SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <motion.path
            d="M 22 24 L 70 38 L 38 62 Z"
            fill="none"
            stroke="#D4AF37"
            strokeOpacity="0.35"
            strokeWidth="0.35"
            strokeDasharray="1.5 1.5"
            animate={
              prefersReducedMotion
                ? undefined
                : { strokeDashoffset: [0, -12] }
            }
            transition={{
              repeat: Infinity,
              duration: 3.5,
              ease: "linear",
            }}
          />
        </svg>

        {/* Interactive Hotspot Nodes */}
        {HOTSPOT_NODES.map((node) => {
          const isFocused = activeDiscipline === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectDiscipline?.(node.id)}
              style={{ left: node.x, top: node.y }}
              aria-label={`Inspect ${node.label}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <span className="relative flex h-5 w-5 items-center justify-center">
                {isFocused && !prefersReducedMotion && (
                  <motion.span
                    layoutId="hero-node-pulse"
                    className="absolute inset-0 rounded-full border border-[#D4AF37]"
                    animate={{ scale: [1, 1.9, 1], opacity: [0.8, 0, 0.8] }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.2,
                      ease: "easeInOut",
                    }}
                  />
                )}
                <span
                  className={`h-2.5 w-2.5 rounded-full border transition-colors ${
                    isFocused
                      ? "border-white bg-[#D4AF37]"
                      : "border-[#D4AF37] bg-[#080808]/90 group-hover:bg-[#D4AF37]"
                  }`}
                />
              </span>
            </button>
          );
        })}

        {/* Real-time Multi-Discipline Collaborator Cursors */}
        {COLLABORATOR_CURSORS.map((cursor) => (
          <motion.div
            key={cursor.id}
            aria-hidden="true"
            className="pointer-events-none absolute z-10 hidden sm:block"
            initial={{ left: cursor.xKeys[0], top: cursor.yKeys[0] }}
            animate={
              prefersReducedMotion
                ? { left: cursor.xKeys[0], top: cursor.yKeys[0] }
                : { left: cursor.xKeys, top: cursor.yKeys }
            }
            transition={{
              repeat: prefersReducedMotion ? 0 : Infinity,
              duration: cursor.duration,
              ease: "easeInOut",
            }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              className="drop-shadow"
            >
              <path
                d="M1 1L6.2 14L8.2 8.2L14 6.2L1 1Z"
                fill={cursor.color}
                stroke="#080808"
                strokeWidth="1"
              />
            </svg>
            <span
              style={{
                backgroundColor: cursor.color,
                color: cursor.textColor,
              }}
              className="mt-0.5 ml-3 inline-block rounded-xs px-1.5 py-0.5 text-[10px] font-bold tracking-wide whitespace-nowrap shadow-sm"
            >
              {cursor.label}
            </span>
          </motion.div>
        ))}

        {/* User's Live Spring Pointer Reticle */}
        {!prefersReducedMotion && pointerInside && (
          <motion.div
            aria-hidden="true"
            style={{ x: springX, y: springY }}
            className="pointer-events-none absolute top-0 left-0 z-20 hidden -translate-x-1 -translate-y-1 sm:block"
          >
            <span className="inline-flex items-center gap-1 rounded-xs border border-[#D4AF37]/80 bg-[#080808]/90 px-1.5 py-0.5 text-[10px] font-semibold text-[#D4AF37] shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D4AF37]" />
              You
            </span>
          </motion.div>
        )}

        {/* Live Studio Status Bar Overlay */}
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-center justify-between border border-[#303030]/90 bg-[#080808]/85 px-3 py-1.5 backdrop-blur-xs">
          <div className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.16em] text-white uppercase">
            <span className="relative flex h-2 w-2">
              {!prefersReducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>Co-Engineering Session</span>
          </div>
          <span className="text-[10px] font-medium tracking-[0.12em] text-[#D4AF37] uppercase">
            {HOTSPOT_NODES[activeDiscipline]?.label ?? "Systems Sync"}
          </span>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between border-t border-[#303030] px-1 pt-2.5 text-[11px] font-medium tracking-[0.16em] text-[#A3A3A3] uppercase">
        <span>Applied R&amp;D Systems</span>
        <span className="text-[#D4AF37]">Optics • Embedded • AI</span>
      </div>
    </div>
  );
}
