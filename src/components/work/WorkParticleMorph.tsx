"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import * as THREE from "three";
import {
  MORPH_STAGES,
  buildAgriDronePoints,
  buildEmbeddedPcbPoints,
  buildFallbackEyeEmblemPoints,
  buildImasVehiclePoints,
  buildLaptopWorkstationPoints,
  buildRoboticArmPoints,
  buildVisionCameraPoints,
  loadPathVisionEmblemPoints,
} from "@/lib/particle-shapes";
import fallbackWorkImage from "../../../public/images/project-imas-darkblue.jpg";

interface WorkParticleMorphProps {
  activeIndex: number;
  onStageChange: (index: number) => void;
  isPaused?: boolean;
}

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aTargetB;
  attribute vec3 aRandom;
  attribute float aSize;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uMorph;
  uniform float uPixelRatio;
  uniform vec2 uMouse;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    // Smooth quintic ease-in-out
    float t = clamp(uMorph, 0.0, 1.0);
    float ease = t * t * t * (t * (t * 6.0 - 15.0) + 10.0);

    // Mid-transition dispersion envelope (0 at endpoints, 1 at midpoint)
    float burst = sin(t * 3.14159265);

    vec3 pos = mix(position, aTargetB, ease);

    // Organic 3D swirl & curl-like turbulence during morph
    float angle = burst * 1.45 * (aRandom.x * 0.8 + 0.4);
    float cs = cos(angle);
    float sn = sin(angle);
    vec2 rotatedXZ = vec2(pos.x * cs - pos.z * sn, pos.x * sn + pos.z * cs);
    pos.x = rotatedXZ.x;
    pos.z = rotatedXZ.y;

    vec3 swirl = vec3(
      sin(uTime * 1.4 + aRandom.y * 6.2831),
      cos(uTime * 1.2 + aRandom.z * 6.2831),
      sin(uTime * 1.1 + aRandom.x * 6.2831)
    );
    pos += aRandom * (burst * 1.65) + swirl * (burst * 0.32 + 0.025);

    // Subtle mouse repulsion in 3D space
    vec2 toMouse = pos.xy - uMouse * 2.2;
    float distMouse = length(toMouse);
    float repel = smoothstep(1.15, 0.0, distMouse) * 0.28;
    pos.xy += normalize(toMouse + vec2(0.0001)) * repel;
    pos.z += repel * 0.6;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float sizePulse = 1.0 + burst * 0.25;
    gl_PointSize = clamp(aSize * sizePulse * uPixelRatio * (270.0 / max(1.5, -mvPosition.z)), 1.5, 18.0);

    vColorMix = aColorMix;
    vAlpha = 0.82 + 0.18 * (1.0 - burst * 0.4);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorSecondary;
  uniform vec3 uColorHighlight;

  varying float vColorMix;
  varying float vAlpha;

  void main() {
    float dist = length(gl_PointCoord - vec2(0.5));
    if (dist > 0.5) discard;

    // Soft circular core with restrained editorial glow
    float alpha = smoothstep(0.5, 0.08, dist) * vAlpha;
    float core = smoothstep(0.24, 0.0, dist);

    vec3 baseColor = mix(uColorPrimary, uColorSecondary, vColorMix);
    vec3 finalColor = mix(baseColor, uColorHighlight, core * 0.42);

    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function getAdaptiveParticleCount(): number {
  if (typeof window === "undefined") return 6000;
  const w = window.innerWidth;
  if (w < 640) return 3200;
  if (w < 1024) return 5500;
  return 9000;
}

export function WorkParticleMorph({
  activeIndex,
  onStageChange,
  isPaused = false,
}: WorkParticleMorphProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  const requestedIndexRef = useRef(activeIndex);
  const isPausedRef = useRef(isPaused);
  const onStageChangeRef = useRef(onStageChange);
  const triggerMorphRef = useRef<((targetIdx: number) => void) | null>(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  useEffect(() => {
    onStageChangeRef.current = onStageChange;
  }, [onStageChange]);

  useEffect(() => {
    if (requestedIndexRef.current !== activeIndex) {
      requestedIndexRef.current = activeIndex;
      triggerMorphRef.current?.(activeIndex);
    }
  }, [activeIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reducedMotion) {
      const id = window.setTimeout(() => setFallbackMode(true), 0);
      return () => window.clearTimeout(id);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const id = window.setTimeout(() => setFallbackMode(true), 0);
      return () => window.clearTimeout(id);
    }

    const count = getAdaptiveParticleCount();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x080808, 1);

    const rect = container.getBoundingClientRect();
    const width = Math.max(300, Math.floor(rect.width));
    const height = Math.max(260, Math.floor(rect.height));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 6.2);

    // Build all 7 target point-cloud datasets
    const shapes: Float32Array[] = [
      buildVisionCameraPoints(count),
      buildEmbeddedPcbPoints(count),
      buildLaptopWorkstationPoints(count),
      buildImasVehiclePoints(count),
      buildAgriDronePoints(count),
      buildRoboticArmPoints(count),
      buildFallbackEyeEmblemPoints(count),
    ];

    let cancelled = false;
    loadPathVisionEmblemPoints(count).then((emblemPts) => {
      if (!cancelled) {
        shapes[6] = emblemPts;
      }
    });

    // Scatter start buffer so initial load gathers from surrounding 3D space
    const initialScatter = new Float32Array(count * 3);
    const randomAttr = new Float32Array(count * 3);
    const sizeAttr = new Float32Array(count);
    const colorMixAttr = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 3.2 + Math.random() * 2.8;
      initialScatter[i3] = r * Math.sin(phi) * Math.cos(theta);
      initialScatter[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      initialScatter[i3 + 2] = r * Math.cos(phi);

      randomAttr[i3] = (Math.random() - 0.5) * 2;
      randomAttr[i3 + 1] = (Math.random() - 0.5) * 2;
      randomAttr[i3 + 2] = (Math.random() - 0.5) * 2;

      sizeAttr[i] = 1.8 + Math.random() * 2.2;
      colorMixAttr[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    const posAttr = new THREE.BufferAttribute(initialScatter.slice(), 3);
    const targetBAttr = new THREE.BufferAttribute(shapes[0].slice(), 3);

    geometry.setAttribute("position", posAttr);
    geometry.setAttribute("aTargetB", targetBAttr);
    geometry.setAttribute("aRandom", new THREE.BufferAttribute(randomAttr, 3));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizeAttr, 1));
    geometry.setAttribute(
      "aColorMix",
      new THREE.BufferAttribute(colorMixAttr, 1),
    );

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uMorph: { value: 0 },
        uPixelRatio: { value: dpr },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uColorPrimary: { value: new THREE.Color("#F5A015") },
        uColorSecondary: { value: new THREE.Color("#D4AF37") },
        uColorHighlight: { value: new THREE.Color("#FFF3D6") },
      },
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // State machine: morphing -> holding -> morphing...
    let currentShapeIdx = 0;
    let nextShapeIdx = 0;
    let morphProgress = 0;
    let isMorphing = true; // initial gather from scatter into shape 0
    let holdTimer = 0;
    const morphDuration = 2.1; // seconds
    const holdDuration = 2.8; // seconds

    const beginMorphTo = (targetIdx: number) => {
      if (targetIdx === currentShapeIdx && !isMorphing) return;
      // Freeze current interpolated positions into position attribute
      const aArr = posAttr.array as Float32Array;
      const bArr = targetBAttr.array as Float32Array;
      const t = Math.max(0, Math.min(1, morphProgress));
      const ease = t * t * t * (t * (t * 6 - 15) + 10);
      for (let i = 0; i < aArr.length; i++) {
        aArr[i] = aArr[i] + (bArr[i] - aArr[i]) * ease;
      }
      posAttr.needsUpdate = true;

      bArr.set(shapes[targetIdx]);
      targetBAttr.needsUpdate = true;

      nextShapeIdx = targetIdx;
      morphProgress = 0;
      isMorphing = true;
      holdTimer = 0;
    };

    triggerMorphRef.current = (targetIdx: number) => {
      beginMorphTo(targetIdx);
    };

    // Pause WebGL rendering when offscreen
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const r = container.getBoundingClientRect();
      const nw = Math.max(300, Math.floor(r.width));
      const nh = Math.max(260, Math.floor(r.height));
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    let rafId = 0;
    let lastNow = performance.now();
    const smoothMouse = new THREE.Vector2(0, 0);

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;

      if (!isVisible) return;

      material.uniforms.uTime.value += dt;
      smoothMouse.lerp(mouseRef.current, 0.06);
      material.uniforms.uMouse.value.copy(smoothMouse);

      // Subtle camera parallax + gentle 3D turntable
      camera.position.x = smoothMouse.x * 0.45;
      camera.position.y = 0.15 + smoothMouse.y * 0.3;
      camera.lookAt(0, 0, 0);
      points.rotation.y = Math.sin(material.uniforms.uTime.value * 0.32) * 0.38;
      points.rotation.x = Math.cos(material.uniforms.uTime.value * 0.24) * 0.12;

      if (isMorphing) {
        morphProgress = Math.min(1, morphProgress + dt / morphDuration);
        material.uniforms.uMorph.value = morphProgress;

        if (morphProgress >= 1) {
          isMorphing = false;
          currentShapeIdx = nextShapeIdx;
          holdTimer = 0;
          requestedIndexRef.current = currentShapeIdx;
          onStageChangeRef.current(currentShapeIdx);
        }
      } else if (!isPausedRef.current) {
        holdTimer += dt;
        const targetHold =
          currentShapeIdx === MORPH_STAGES.length - 1
            ? holdDuration * 1.25
            : holdDuration;
        if (holdTimer >= targetHold) {
          const next = (currentShapeIdx + 1) % MORPH_STAGES.length;
          beginMorphTo(next);
          requestedIndexRef.current = next;
          onStageChangeRef.current(next);
        }
      }

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      triggerMorphRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    mouseRef.current.set(nx, ny);
  };

  const handleMouseLeave = () => {
    mouseRef.current.set(0, 0);
  };

  if (fallbackMode) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#292929] bg-[#080808]">
        <Image
          src={fallbackWorkImage}
          alt="PathVision Innovations 3D engineering prototype visualization"
          fill
          loading="lazy"
          placeholder="blur"
          sizes="(max-width: 1024px) 100vw, 60vw"
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Interactive 3D point-cloud particle morphing showcase"
      className="relative aspect-[16/10] w-full overflow-hidden border border-[#292929] bg-[#080808]"
    />
  );
}
