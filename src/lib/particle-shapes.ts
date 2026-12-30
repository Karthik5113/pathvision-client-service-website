export interface MorphStageMeta {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  status: string;
  technologies: string[];
  href: string;
  ctaLabel: string;
}

export const MORPH_STAGES: MorphStageMeta[] = [
  {
    id: "vision-sensor",
    number: "01",
    title: "AI & Computer Vision",
    category: "Intelligent Visual Processing",
    description:
      "Multi-element optical perception sensors, CNN inference pipelines, and real-time spatial depth estimation.",
    status: "Core Capability",
    technologies: ["Computer Vision", "PyTorch / CNN", "Edge Inference"],
    href: "/services",
    ctaLabel: "Explore Capability",
  },
  {
    id: "embedded-pcb",
    number: "02",
    title: "Embedded Systems",
    category: "Hardware & Firmware Architecture",
    description:
      "Custom microcontroller boards, high-speed sensor interfaces, and deterministic low-power firmware.",
    status: "Core Capability",
    technologies: ["Custom PCB", "Embedded C/C++", "RTOS & Bus"],
    href: "/services",
    ctaLabel: "Explore Capability",
  },
  {
    id: "software-workstation",
    number: "03",
    title: "Software Development",
    category: "Digital Product Engineering",
    description:
      "Full-stack web platforms, telemetry dashboards, and scalable cloud-to-edge control interfaces.",
    status: "Core Capability",
    technologies: ["TypeScript", "Next.js", "Real-Time Telemetry"],
    href: "/work/carbonntracer",
    ctaLabel: "Explore Project",
  },
  {
    id: "imas-vehicle",
    number: "04",
    title: "IMAS — Intelligent Mobility",
    category: "Research Prototype",
    description:
      "Perception-driven mobility assistance architecture integrating stereo vision, sensor fusion, and real-time hazard alerts.",
    status: "Prototype",
    technologies: ["Sensor Fusion", "Stereo Vision", "Embedded Compute"],
    href: "/work/imas",
    ctaLabel: "Explore Project",
  },
  {
    id: "agripulse-drone",
    number: "05",
    title: "AgriPulse 360 — Smart Agriculture",
    category: "Concept & Field Telemetry",
    description:
      "Autonomous aerial and in-situ agricultural sensing platform for soil microclimate and crop-health intelligence.",
    status: "Concept",
    technologies: ["IoT Telemetry", "Multispectral", "Field Analytics"],
    href: "/work/agripulse-360",
    ctaLabel: "Explore Project",
  },
  {
    id: "robotic-prototype",
    number: "06",
    title: "Product Engineering & Robotics",
    category: "In Development",
    description:
      "Precision mechanical actuators, fluidic instrumentation, and integrated hardware-software prototypes built for validation.",
    status: "In Development",
    technologies: ["Mechatronics", "CAD & Prototyping", "System Testing"],
    href: "/work/dravyantra",
    ctaLabel: "Explore Project",
  },
  {
    id: "pathvision-emblem",
    number: "07",
    title: "PathVision Innovations",
    category: "Research | Engineering | Innovation",
    description:
      "Where applied research, intelligent algorithms, and physical engineering converge into practical systems.",
    status: "Brand Identity",
    technologies: ["Applied R&D", "AI & Vision", "Product Innovation"],
    href: "/work",
    ctaLabel: "View All Work",
  },
];

function fillBoxSurface(
  out: Float32Array,
  idxRef: { i: number },
  maxCount: number,
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  d: number,
  budget: number,
) {
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;
  for (let k = 0; k < budget && idxRef.i < maxCount; k++) {
    const face = Math.floor(Math.random() * 6);
    const u = (Math.random() - 0.5) * 2;
    const v = (Math.random() - 0.5) * 2;
    let x = 0;
    let y = 0;
    let z = 0;
    if (face === 0) {
      x = hw;
      y = u * hh;
      z = v * hd;
    } else if (face === 1) {
      x = -hw;
      y = u * hh;
      z = v * hd;
    } else if (face === 2) {
      y = hh;
      x = u * hw;
      z = v * hd;
    } else if (face === 3) {
      y = -hh;
      x = u * hw;
      z = v * hd;
    } else if (face === 4) {
      z = hd;
      x = u * hw;
      y = v * hh;
    } else {
      z = -hd;
      x = u * hw;
      y = v * hh;
    }
    const base = idxRef.i * 3;
    out[base] = cx + x;
    out[base + 1] = cy + y;
    out[base + 2] = cz + z;
    idxRef.i++;
  }
}

function fillCylinderZ(
  out: Float32Array,
  idxRef: { i: number },
  maxCount: number,
  cx: number,
  cy: number,
  cz: number,
  radius: number,
  length: number,
  budget: number,
  ringOnly = false,
) {
  for (let k = 0; k < budget && idxRef.i < maxCount; k++) {
    const a = Math.random() * Math.PI * 2;
    const r = ringOnly ? radius * (0.92 + Math.random() * 0.08) : radius * Math.sqrt(Math.random());
    const z = (Math.random() - 0.5) * length;
    const base = idxRef.i * 3;
    out[base] = cx + Math.cos(a) * r;
    out[base + 1] = cy + Math.sin(a) * r;
    out[base + 2] = cz + z;
    idxRef.i++;
  }
}

function fillCylinderY(
  out: Float32Array,
  idxRef: { i: number },
  maxCount: number,
  cx: number,
  cy: number,
  cz: number,
  radius: number,
  height: number,
  budget: number,
  ringOnly = false,
) {
  for (let k = 0; k < budget && idxRef.i < maxCount; k++) {
    const a = Math.random() * Math.PI * 2;
    const r = ringOnly ? radius * (0.9 + Math.random() * 0.1) : radius * Math.sqrt(Math.random());
    const y = (Math.random() - 0.5) * height;
    const base = idxRef.i * 3;
    out[base] = cx + Math.cos(a) * r;
    out[base + 1] = cy + y;
    out[base + 2] = cz + Math.sin(a) * r;
    idxRef.i++;
  }
}

function fillSegment(
  out: Float32Array,
  idxRef: { i: number },
  maxCount: number,
  x1: number,
  y1: number,
  z1: number,
  x2: number,
  y2: number,
  z2: number,
  thickness: number,
  budget: number,
) {
  for (let k = 0; k < budget && idxRef.i < maxCount; k++) {
    const t = Math.random();
    const base = idxRef.i * 3;
    out[base] = x1 + (x2 - x1) * t + (Math.random() - 0.5) * thickness;
    out[base + 1] = y1 + (y2 - y1) * t + (Math.random() - 0.5) * thickness;
    out[base + 2] = z1 + (z2 - z1) * t + (Math.random() - 0.5) * thickness;
    idxRef.i++;
  }
}

function padRemaining(
  out: Float32Array,
  idxRef: { i: number },
  maxCount: number,
) {
  const filled = Math.max(1, idxRef.i);
  while (idxRef.i < maxCount) {
    const src = Math.floor(Math.random() * filled) * 3;
    const dst = idxRef.i * 3;
    out[dst] = out[src] + (Math.random() - 0.5) * 0.04;
    out[dst + 1] = out[src + 1] + (Math.random() - 0.5) * 0.04;
    out[dst + 2] = out[src + 2] + (Math.random() - 0.5) * 0.04;
    idxRef.i++;
  }
}

/** 01. AI & Computer Vision — 3D Optical Camera & Sensor Assembly */
export function buildVisionCameraPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Main camera body
  fillBoxSurface(out, idx, count, 0, -0.1, -0.35, 2.5, 1.45, 0.95, Math.floor(count * 0.36));
  // Top viewfinder / prism housing
  fillBoxSurface(out, idx, count, 0, 0.82, -0.28, 1.05, 0.45, 0.65, Math.floor(count * 0.1));
  // Outer lens barrel
  fillCylinderZ(out, idx, count, 0, -0.08, 0.65, 0.62, 0.95, Math.floor(count * 0.24), true);
  // Inner optical focus ring & glass aperture
  fillCylinderZ(out, idx, count, 0, -0.08, 1.05, 0.42, 0.25, Math.floor(count * 0.16), true);
  fillCylinderZ(out, idx, count, 0, -0.08, 1.16, 0.24, 0.08, Math.floor(count * 0.08), false);
  // Right shutter dial
  fillCylinderY(out, idx, count, 0.88, 0.7, -0.3, 0.22, 0.18, Math.floor(count * 0.06), true);
  padRemaining(out, idx, count);
  return out;
}

/** 02. Embedded Systems — 3D Microcontroller & PCB Board */
export function buildEmbeddedPcbPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Tilted PCB substrate
  fillBoxSurface(out, idx, count, 0, 0, 0, 2.9, 0.12, 2.0, Math.floor(count * 0.38));
  // Central QFP microcontroller IC
  fillBoxSurface(out, idx, count, 0, 0.18, 0, 0.92, 0.2, 0.92, Math.floor(count * 0.2));
  // Pin headers along 4 sides of IC
  const pinBudget = Math.floor(count * 0.16);
  for (let p = 0; p < 8; p++) {
    const off = -0.38 + (p / 7) * 0.76;
    const perPin = Math.max(4, Math.floor(pinBudget / 32));
    fillSegment(out, idx, count, off, 0.1, 0.46, off, 0.1, 0.72, 0.04, perPin);
    fillSegment(out, idx, count, off, 0.1, -0.46, off, 0.1, -0.72, 0.04, perPin);
    fillSegment(out, idx, count, 0.46, 0.1, off, 0.72, 0.1, off, 0.04, perPin);
    fillSegment(out, idx, count, -0.46, 0.1, off, -0.72, 0.1, off, 0.04, perPin);
  }
  // Capacitors & GPIO edge headers
  fillCylinderY(out, idx, count, -1.05, 0.24, -0.55, 0.16, 0.36, Math.floor(count * 0.08), true);
  fillCylinderY(out, idx, count, -1.05, 0.24, 0.45, 0.16, 0.36, Math.floor(count * 0.08), true);
  fillBoxSurface(out, idx, count, 1.15, 0.22, 0, 0.28, 0.28, 1.45, Math.floor(count * 0.1));
  padRemaining(out, idx, count);
  return out;
}

/** 03. Software Development — 3D Laptop Workstation */
export function buildLaptopWorkstationPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Keyboard base
  fillBoxSurface(out, idx, count, 0, -0.55, 0.48, 2.7, 0.12, 1.75, Math.floor(count * 0.32));
  // Angled display screen (tilted back ~18 deg)
  const screenCount = Math.floor(count * 0.48);
  for (let k = 0; k < screenCount && idx.i < count; k++) {
    const sx = (Math.random() - 0.5) * 2.65;
    const sy = Math.random() * 1.65;
    const isBorder = Math.abs(sx) > 1.24 || sy < 0.08 || sy > 1.56;
    const zTilt = -0.38 - sy * 0.32 + (isBorder ? 0.03 : 0);
    const base = idx.i * 3;
    out[base] = sx;
    out[base + 1] = -0.48 + sy * 0.94;
    out[base + 2] = zTilt;
    idx.i++;
  }
  // Floating UI/code lines in front of screen
  const lineBudget = Math.floor(count * 0.2);
  for (let l = 0; l < 5; l++) {
    const ly = -0.15 + l * 0.26;
    const len = 0.7 + ((l * 37) % 10) * 0.09;
    fillSegment(
      out,
      idx,
      count,
      -0.85,
      ly,
      -0.36 - (ly + 0.48) * 0.3,
      -0.85 + len,
      ly,
      -0.36 - (ly + 0.48) * 0.3,
      0.03,
      Math.floor(lineBudget / 5),
    );
  }
  padRemaining(out, idx, count);
  return out;
}

/** 04. Intelligent Mobility — 3D IMAS Vehicle Silhouette & Roof Sensor */
export function buildImasVehiclePoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Lower aerodynamic chassis
  fillBoxSurface(out, idx, count, 0, -0.25, 0, 3.2, 0.56, 1.35, Math.floor(count * 0.38));
  // Cabin greenhouse
  fillBoxSurface(out, idx, count, -0.1, 0.32, 0, 1.75, 0.54, 1.15, Math.floor(count * 0.26));
  // Roof IMAS perception sensor bar
  fillBoxSurface(out, idx, count, 0.15, 0.68, 0, 0.48, 0.14, 0.92, Math.floor(count * 0.08));
  // 4 wheels
  const wheelBudget = Math.floor(count * 0.28 / 4);
  fillCylinderZ(out, idx, count, -1.0, -0.52, 0.68, 0.34, 0.22, wheelBudget, true);
  fillCylinderZ(out, idx, count, 1.0, -0.52, 0.68, 0.34, 0.22, wheelBudget, true);
  fillCylinderZ(out, idx, count, -1.0, -0.52, -0.68, 0.34, 0.22, wheelBudget, true);
  fillCylinderZ(out, idx, count, 1.0, -0.52, -0.68, 0.34, 0.22, wheelBudget, true);
  padRemaining(out, idx, count);
  return out;
}

/** 05. Smart Agriculture — 3D Autonomous Drone & Field Sensor */
export function buildAgriDronePoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Central fuselage + underslung multispectral sensor pod
  fillBoxSurface(out, idx, count, 0, 0.05, 0, 0.9, 0.32, 0.65, Math.floor(count * 0.2));
  fillCylinderY(out, idx, count, 0, -0.26, 0.1, 0.22, 0.24, Math.floor(count * 0.1), true);
  // 4 radial arms + 4 rotor rings
  const corners: Array<[number, number]> = [
    [-1.15, -0.95],
    [1.15, -0.95],
    [-1.15, 0.95],
    [1.15, 0.95],
  ];
  const armBudget = Math.floor(count * 0.2 / 4);
  const rotorBudget = Math.floor(count * 0.5 / 4);
  for (const [cx, cz] of corners) {
    fillSegment(out, idx, count, 0, 0.05, 0, cx, 0.18, cz, 0.07, armBudget);
    fillCylinderY(out, idx, count, cx, 0.24, cz, 0.58, 0.06, rotorBudget, true);
  }
  padRemaining(out, idx, count);
  return out;
}

/** 06. Product Engineering — 3D Articulated Robotic Arm Prototype */
export function buildRoboticArmPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Rotary base pedestal
  fillCylinderY(out, idx, count, -0.6, -1.05, 0, 0.72, 0.32, Math.floor(count * 0.18), true);
  // Shoulder joint
  fillCylinderZ(out, idx, count, -0.6, -0.78, 0, 0.26, 0.36, Math.floor(count * 0.1), true);
  // Upper arm
  fillSegment(out, idx, count, -0.6, -0.78, 0, -0.05, 0.45, 0, 0.24, Math.floor(count * 0.22));
  // Elbow joint
  fillCylinderZ(out, idx, count, -0.05, 0.45, 0, 0.22, 0.32, Math.floor(count * 0.1), true);
  // Forearm
  fillSegment(out, idx, count, -0.05, 0.45, 0, 1.05, 0.15, 0, 0.18, Math.floor(count * 0.2));
  // Wrist & precision gripper claws
  fillCylinderZ(out, idx, count, 1.08, 0.15, 0, 0.15, 0.24, Math.floor(count * 0.06), true);
  fillSegment(out, idx, count, 1.15, 0.22, 0.14, 1.52, 0.36, 0.08, 0.06, Math.floor(count * 0.07));
  fillSegment(out, idx, count, 1.15, 0.08, -0.14, 1.52, -0.08, -0.08, 0.06, Math.floor(count * 0.07));
  padRemaining(out, idx, count);
  return out;
}

/** 07. PathVision Brand Symbol — Sampled from actual /images/pathvision-emblem-mask.png */
export function buildFallbackEyeEmblemPoints(count: number): Float32Array {
  const out = new Float32Array(count * 3);
  const idx = { i: 0 };
  // Parametric almond eye + iris fallback until emblem PNG loads
  const lidBudget = Math.floor(count * 0.55);
  for (let k = 0; k < lidBudget && idx.i < count; k++) {
    const t = (Math.random() - 0.5) * 2;
    const sign = Math.random() > 0.5 ? 1 : -1;
    const x = t * 1.65;
    const y = sign * (1 - t * t) * 0.72 + (Math.random() - 0.5) * 0.14;
    const z = (Math.random() - 0.5) * 0.24;
    const base = idx.i * 3;
    out[base] = x;
    out[base + 1] = y;
    out[base + 2] = z;
    idx.i++;
  }
  fillCylinderZ(out, idx, count, 0, 0, 0.1, 0.44, 0.22, Math.floor(count * 0.45), true);
  padRemaining(out, idx, count);
  return out;
}

export async function loadPathVisionEmblemPoints(
  count: number,
): Promise<Float32Array> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.src = "/images/pathvision-emblem-mask.png";
    img.onload = () => {
      const size = 180;
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const ctx = off.getContext("2d");
      if (!ctx) {
        resolve(buildFallbackEyeEmblemPoints(count));
        return;
      }
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;
      const pts: Array<[number, number]> = [];
      for (let y = 0; y < size; y += 2) {
        for (let x = 0; x < size; x += 2) {
          const idx = (y * size + x) * 4;
          const a = data[idx + 3];
          const lum = data[idx] + data[idx + 1] + data[idx + 2];
          if (a > 100 && lum > 80) {
            pts.push([(x / size - 0.5) * 3.1, (0.5 - y / size) * 3.1]);
          }
        }
      }
      if (pts.length < 30) {
        resolve(buildFallbackEyeEmblemPoints(count));
        return;
      }
      const out = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const [px, py] = pts[Math.floor((i / count) * pts.length)];
        const b = i * 3;
        out[b] = px + (Math.random() - 0.5) * 0.03;
        out[b + 1] = py + (Math.random() - 0.5) * 0.03;
        out[b + 2] = (Math.random() - 0.5) * 0.28;
      }
      resolve(out);
    };
    img.onerror = () => resolve(buildFallbackEyeEmblemPoints(count));
  });
}
