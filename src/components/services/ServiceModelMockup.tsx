"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface ServiceModelMockupProps {
  slug: string;
  title: string;
}

function createPcbTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#161210";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle PCB grid & copper traces
    ctx.strokeStyle = "rgba(212, 164, 90, 0.28)";
    ctx.lineWidth = 2;
    for (let i = 32; i < 480; i += 28) {
      ctx.beginPath();
      ctx.moveTo(40, i);
      ctx.lineTo(180, i);
      ctx.lineTo(210, i + 16);
      ctx.lineTo(472, i + 16);
      ctx.stroke();
    }

    // Silkscreen border
    ctx.strokeStyle = "rgba(245, 239, 230, 0.35)";
    ctx.lineWidth = 3;
    ctx.strokeRect(18, 18, 476, 476);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBrushedMetalTexture(baseHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = baseHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 2) {
      ctx.fillStyle =
        y % 4 === 0 ? "rgba(255,255,255,0.035)" : "rgba(0,0,0,0.04)";
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createVisionDashboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Deep espresso-charcoal UI background
    const bg = ctx.createLinearGradient(0, 0, 1024, 640);
    bg.addColorStop(0, "#14110F");
    bg.addColorStop(1, "#0D0B0A");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 640);

    // Top bar
    ctx.fillStyle = "#F59E0B";
    ctx.beginPath();
    ctx.arc(64, 52, 16, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#F5EFE6";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("PathVision", 92, 50);
    ctx.fillStyle = "#A89682";
    ctx.font = "14px sans-serif";
    ctx.fillText("Innovations", 92, 68);

    ctx.fillStyle = "#CBBBA8";
    ctx.font = "16px sans-serif";
    ctx.fillText("Home    Solutions    Work    About", 650, 56);

    // Main Computer Vision road detection viewport
    ctx.fillStyle = "#1A1917";
    ctx.strokeStyle = "rgba(245, 158, 11, 0.35)";
    ctx.lineWidth = 2;
    ctx.fillRect(48, 110, 580, 460);
    ctx.strokeRect(48, 110, 580, 460);

    // Road perspective surface
    const roadGrad = ctx.createLinearGradient(338, 220, 338, 570);
    roadGrad.addColorStop(0, "#1E2426");
    roadGrad.addColorStop(1, "#121516");
    ctx.fillStyle = roadGrad;
    ctx.beginPath();
    ctx.moveTo(240, 260);
    ctx.lineTo(436, 260);
    ctx.lineTo(628, 570);
    ctx.lineTo(48, 570);
    ctx.closePath();
    ctx.fill();

    // Glowing lane detection lines
    ctx.strokeStyle = "rgba(52, 211, 153, 0.7)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(290, 280);
    ctx.lineTo(150, 560);
    ctx.moveTo(385, 280);
    ctx.lineTo(525, 560);
    ctx.stroke();

    // Amber bounding boxes around detected vehicles
    const boxes: [number, number, number, number, string][] = [
      [155, 395, 115, 86, "CAR 98%"],
      [420, 345, 145, 130, "TRUCK 96%"],
      [295, 325, 78, 56, "OBJ 94%"],
    ];
    ctx.font = "bold 13px monospace";
    for (const [bx, by, bw, bh, label] of boxes) {
      ctx.fillStyle = "rgba(245, 158, 11, 0.14)";
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeStyle = "#F59E0B";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(bx, by, bw, bh);
      ctx.fillStyle = "#F59E0B";
      ctx.fillRect(bx, by - 20, 82, 20);
      ctx.fillStyle = "#14110F";
      ctx.fillText(label, bx + 6, by - 5);
    }

    // Right Top Panel: Amber Area Waveform Chart
    ctx.fillStyle = "#1A1715";
    ctx.fillRect(656, 110, 320, 215);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.25)";
    ctx.strokeRect(656, 110, 320, 215);

    const waveGrad = ctx.createLinearGradient(0, 140, 0, 300);
    waveGrad.addColorStop(0, "rgba(245, 158, 11, 0.85)");
    waveGrad.addColorStop(1, "rgba(245, 158, 11, 0.08)");
    ctx.fillStyle = waveGrad;
    ctx.beginPath();
    ctx.moveTo(676, 300);
    ctx.lineTo(676, 230);
    ctx.lineTo(735, 195);
    ctx.lineTo(790, 225);
    ctx.lineTo(845, 165);
    ctx.lineTo(905, 190);
    ctx.lineTo(956, 155);
    ctx.lineTo(956, 300);
    ctx.closePath();
    ctx.fill();

    // Right Bottom Panel: Amber Bar Analytics Chart
    ctx.fillStyle = "#1A1715";
    ctx.fillRect(656, 355, 320, 215);
    ctx.strokeRect(656, 355, 320, 215);

    const barHeights = [72, 108, 64, 134, 92, 148, 118, 162];
    barHeights.forEach((h, idx) => {
      const bx = 682 + idx * 34;
      const by = 542 - h;
      ctx.fillStyle = idx % 2 === 0 ? "#D97706" : "#F59E0B";
      ctx.fillRect(bx, by, 20, h);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAiChipTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#181310";
    ctx.fillRect(0, 0, 512, 512);

    // Glowing amber inner border
    ctx.strokeStyle = "#F59E0B";
    ctx.lineWidth = 10;
    ctx.strokeRect(24, 24, 464, 464);

    // Subtle circuit pads
    ctx.fillStyle = "#D49B46";
    for (let i = 64; i <= 448; i += 48) {
      ctx.fillRect(i - 6, 4, 12, 16);
      ctx.fillRect(i - 6, 492, 12, 16);
      ctx.fillRect(4, i - 6, 16, 12);
      ctx.fillRect(492, i - 6, 16, 12);
    }

    // Center "AI" typography
    ctx.fillStyle = "#FFF4E0";
    ctx.font = "bold 170px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("AI", 256, 266);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildAlgorithmsScene(
  pcbMat: THREE.Material,
  darkMat: THREE.Material,
  bronzeMat: THREE.Material,
  goldMat: THREE.Material,
  dashboardTex: THREE.Texture,
  aiChipTex: THREE.Texture,
): THREE.Group {
  const group = new THREE.Group();

  // Glowing amber halo ring behind monitor
  const haloMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.85,
  });
  const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.42, 0.025, 16, 80),
    haloMat,
  );
  haloRing.position.set(0, 0.42, -0.52);
  group.add(haloRing);

  // Studio Monitor Stand Neck & Spine
  const standNeck = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.95, 0.14),
    bronzeMat,
  );
  standNeck.castShadow = true;
  standNeck.position.set(0, -0.45, -0.42);
  group.add(standNeck);

  // Workstation Monitor Body
  const monitorShell = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 1.72, 0.09),
    bronzeMat,
  );
  monitorShell.castShadow = true;
  monitorShell.position.set(0, 0.38, -0.24);
  group.add(monitorShell);

  const monitorBezel = new THREE.Mesh(
    new THREE.BoxGeometry(2.68, 1.65, 0.02),
    darkMat,
  );
  monitorBezel.position.set(0, 0.38, -0.19);
  group.add(monitorBezel);

  const screenMat = new THREE.MeshBasicMaterial({ map: dashboardTex });
  const monitorScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.54, 1.52),
    screenMat,
  );
  monitorScreen.position.set(0, 0.38, -0.178);
  group.add(monitorScreen);

  // Processor Base Platform
  const baseSlab = new THREE.Mesh(
    new THREE.BoxGeometry(2.45, 0.18, 1.65),
    pcbMat,
  );
  baseSlab.castShadow = true;
  baseSlab.receiveShadow = true;
  baseSlab.position.set(0, -0.98, 0.08);
  group.add(baseSlab);

  // Glowing amber trace ring around base top
  const baseGlowMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const baseGlow = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.03, 1.02),
    baseGlowMat,
  );
  baseGlow.position.set(0, -0.88, 0.32);
  group.add(baseGlow);

  // Tilted Glowing 3D "AI" Microchip on front of base
  const aiChipGroup = new THREE.Group();
  aiChipGroup.position.set(0, -0.68, 0.42);
  aiChipGroup.rotation.x = 0.46;

  const chipEdge = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.1, 0.94),
    goldMat,
  );
  chipEdge.castShadow = true;
  aiChipGroup.add(chipEdge);

  const chipTopMat = new THREE.MeshBasicMaterial({ map: aiChipTex });
  const chipTop = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 0.84),
    chipTopMat,
  );
  chipTop.rotation.x = -Math.PI / 2;
  chipTop.position.y = 0.052;
  aiChipGroup.add(chipTop);

  group.add(aiChipGroup);

  group.rotation.set(0.12, -0.16, 0);
  return group;
}

function buildHardwareScene(
  pcbMat: THREE.Material,
  darkMat: THREE.Material,
  bronzeMat: THREE.Material,
  goldMat: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();

  // Main PCB board
  const pcb = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.12, 2.05), pcbMat);
  pcb.castShadow = true;
  pcb.receiveShadow = true;
  group.add(pcb);

  // Gold mounting pads
  const padGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.14, 24);
  for (const [px, pz] of [
    [-1.24, -0.86],
    [1.24, -0.86],
    [-1.24, 0.86],
    [1.24, 0.86],
  ]) {
    const pad = new THREE.Mesh(padGeo, goldMat);
    pad.position.set(px, 0, pz);
    group.add(pad);
  }

  // Central SoC / QFP processor
  const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.15, 0.78), darkMat);
  mcu.castShadow = true;
  mcu.position.set(0, 0.13, 0);
  group.add(mcu);

  // Metallic heat-spreader cap
  const cap = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.04, 0.54), bronzeMat);
  cap.position.set(0, 0.21, 0);
  group.add(cap);

  // Power inductor & SMD modules
  const smd1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.16, 0.42),
    bronzeMat,
  );
  smd1.castShadow = true;
  smd1.position.set(-0.78, 0.13, -0.24);
  group.add(smd1);

  const smd2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.12, 0.48),
    darkMat,
  );
  smd2.castShadow = true;
  smd2.position.set(0.76, 0.11, 0.24);
  group.add(smd2);

  // USB-C port
  const usb = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 0.4), goldMat);
  usb.castShadow = true;
  usb.position.set(-1.32, 0.14, 0.26);
  group.add(usb);

  // Dual GPIO pin headers
  const pinGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.32, 10);
  const headerBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.15, 0.09, 0.14),
    darkMat,
  );
  headerBase.position.set(0, 0.1, -0.78);
  group.add(headerBase);

  const headerBase2 = headerBase.clone();
  headerBase2.position.z = 0.78;
  group.add(headerBase2);

  for (let i = 0; i < 12; i++) {
    const x = -0.98 + i * 0.178;
    const p1 = new THREE.Mesh(pinGeo, goldMat);
    p1.position.set(x, 0.22, -0.78);
    group.add(p1);

    const p2 = new THREE.Mesh(pinGeo, goldMat);
    p2.position.set(x, 0.22, 0.78);
    group.add(p2);
  }

  group.rotation.set(0.46, -0.45, 0.06);
  return group;
}

function createCadMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#12100E";
    ctx.fillRect(0, 0, 1024, 640);

    // Subtle CAD grid
    ctx.strokeStyle = "rgba(245, 239, 230, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y < 640; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Side toolbars
    ctx.fillStyle = "#1C1714";
    ctx.fillRect(24, 48, 170, 544);
    ctx.fillRect(830, 48, 170, 544);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.28)";
    ctx.strokeRect(24, 48, 170, 544);
    ctx.strokeRect(830, 48, 170, 544);

    // Wireframe Rover Blueprint in center
    ctx.strokeStyle = "#F5EFE6";
    ctx.lineWidth = 2.2;
    // Chassis wireframe
    ctx.strokeRect(370, 290, 284, 96);
    ctx.strokeRect(410, 250, 200, 40);
    // Mast & stereo camera wireframe
    ctx.beginPath();
    ctx.moveTo(512, 250);
    ctx.lineTo(512, 185);
    ctx.stroke();
    ctx.strokeRect(462, 145, 100, 40);
    ctx.strokeStyle = "#F59E0B";
    ctx.beginPath();
    ctx.arc(490, 165, 10, 0, Math.PI * 2);
    ctx.arc(534, 165, 10, 0, Math.PI * 2);
    ctx.stroke();
    // Wheels wireframe
    ctx.strokeStyle = "#E2D6C5";
    ctx.beginPath();
    ctx.arc(410, 405, 42, 0, Math.PI * 2);
    ctx.arc(614, 405, 42, 0, Math.PI * 2);
    ctx.stroke();

    // Amber CAD telemetry accents
    ctx.fillStyle = "#F59E0B";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(850, 90 + i * 36, 90 + (i % 3) * 20, 10);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildResearchScene(
  pcbMat: THREE.Material,
  darkMat: THREE.Material,
  bronzeMat: THREE.Material,
  goldMat: THREE.Material,
  cadTex: THREE.Texture,
): THREE.Group {
  const group = new THREE.Group();

  const amberGlowMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.85,
  });

  // Glowing amber halo behind CAD monitor
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.38, 0.022, 16, 80),
    amberGlowMat,
  );
  halo.position.set(0.08, 0.48, -0.58);
  group.add(halo);

  // Workbench Platform + glowing amber under-rim
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(3.2, 0.16, 2.05),
    darkMat,
  );
  bench.castShadow = true;
  bench.receiveShadow = true;
  bench.position.set(0, -0.96, 0.05);
  group.add(bench);

  const benchGlow = new THREE.Mesh(
    new THREE.BoxGeometry(3.16, 0.03, 2.01),
    amberGlowMat,
  );
  benchGlow.position.set(0, -1.04, 0.05);
  group.add(benchGlow);

  // CAD Workstation Monitor
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.85, 0.1),
    bronzeMat,
  );
  stand.position.set(0.08, -0.42, -0.48);
  group.add(stand);

  const monitorShell = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 1.46, 0.08),
    bronzeMat,
  );
  monitorShell.castShadow = true;
  monitorShell.position.set(0.08, 0.36, -0.35);
  group.add(monitorShell);

  const monitorScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.22, 1.34),
    new THREE.MeshBasicMaterial({ map: cadTex }),
  );
  monitorScreen.position.set(0.08, 0.36, -0.305);
  group.add(monitorScreen);

  // 3D Autonomous Research Rover (center foreground)
  const rover = new THREE.Group();
  rover.position.set(-0.08, -0.68, 0.35);
  rover.rotation.y = 0.28;

  const roverBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.76, 0.26, 1.05),
    bronzeMat,
  );
  roverBody.castShadow = true;
  rover.add(roverBody);

  const roverMast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.36, 16),
    darkMat,
  );
  roverMast.position.set(0, 0.28, 0.18);
  rover.add(roverMast);

  const roverCam = new THREE.Mesh(
    new THREE.BoxGeometry(0.38, 0.16, 0.22),
    darkMat,
  );
  roverCam.castShadow = true;
  roverCam.position.set(0, 0.46, 0.22);
  rover.add(roverCam);

  // Amber stereo eyes & headlights
  const eyeGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.04, 16);
  for (const ex of [-0.1, 0.1]) {
    const eye = new THREE.Mesh(eyeGeo, amberGlowMat);
    eye.rotation.x = Math.PI / 2;
    eye.position.set(ex, 0.46, 0.33);
    rover.add(eye);
  }

  // 4 Rugged Wheels
  const wheelGeo = new THREE.CylinderGeometry(0.18, 0.18, 0.15, 24);
  for (const [wx, wz] of [
    [-0.44, -0.34],
    [0.44, -0.34],
    [-0.44, 0.34],
    [0.44, 0.34],
  ]) {
    const wheel = new THREE.Mesh(wheelGeo, darkMat);
    wheel.rotation.z = Math.PI / 2;
    wheel.castShadow = true;
    wheel.position.set(wx, -0.06, wz);
    rover.add(wheel);
  }
  group.add(rover);

  // Hovering 3D Research Drone (top right)
  const drone = new THREE.Group();
  drone.position.set(1.05, 1.24, 0.18);
  drone.rotation.set(0.18, -0.35, -0.06);

  const droneCore = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.12, 0.46),
    darkMat,
  );
  droneCore.castShadow = true;
  drone.add(droneCore);

  const droneLed = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.04, 0.04),
    amberGlowMat,
  );
  droneLed.position.set(0, 0, 0.24);
  drone.add(droneLed);

  const rotorGeo = new THREE.CylinderGeometry(0.2, 0.2, 0.015, 20);
  const armGeo = new THREE.BoxGeometry(0.45, 0.03, 0.04);
  for (const [ax, az, rotY] of [
    [-0.28, -0.24, 0.7],
    [0.28, -0.24, -0.7],
    [-0.28, 0.24, -0.7],
    [0.28, 0.24, 0.7],
  ]) {
    const arm = new THREE.Mesh(armGeo, bronzeMat);
    arm.position.set(ax * 0.55, 0.02, az * 0.55);
    arm.rotation.y = rotY;
    drone.add(arm);

    const rotor = new THREE.Mesh(rotorGeo, goldMat);
    rotor.position.set(ax, 0.06, az);
    drone.add(rotor);
  }
  group.add(drone);

  // Lab Microscope (left) & PCB (front-left)
  const scope = new THREE.Group();
  scope.position.set(-1.05, -0.58, -0.15);
  const scopeBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.34, 0.08, 0.42),
    bronzeMat,
  );
  scopeBase.position.y = -0.26;
  scope.add(scopeBase);
  const scopeArm = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.56, 0.14),
    darkMat,
  );
  scopeArm.position.set(0, 0.02, -0.1);
  scope.add(scopeArm);
  const scopeTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 0.42, 16),
    bronzeMat,
  );
  scopeTube.rotation.x = 0.35;
  scopeTube.position.set(0, 0.22, 0.05);
  scope.add(scopeTube);
  group.add(scope);

  const miniPcb = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.05, 0.32),
    pcbMat,
  );
  miniPcb.position.set(-1.08, -0.85, 0.56);
  miniPcb.rotation.y = 0.35;
  group.add(miniPcb);

  // Compact Diagnostic Laptop (front-right)
  const miniLaptop = new THREE.Group();
  miniLaptop.position.set(1.02, -0.84, 0.42);
  miniLaptop.rotation.y = -0.42;

  const mlBase = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.04, 0.52),
    bronzeMat,
  );
  miniLaptop.add(mlBase);

  const mlLid = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.48, 0.03),
    darkMat,
  );
  mlLid.position.set(0, 0.24, -0.24);
  mlLid.rotation.x = -0.22;
  miniLaptop.add(mlLid);
  group.add(miniLaptop);

  group.rotation.set(0.16, -0.18, 0);
  return group;
}

function createPrototypingMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = "#120F0D";
    ctx.fillRect(0, 0, 1024, 640);

    // CAD blueprint grid
    ctx.strokeStyle = "rgba(245, 239, 230, 0.06)";
    ctx.lineWidth = 1;
    for (let x = 0; x < 1024; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y < 640; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y);
      ctx.stroke();
    }

    // Header bar
    ctx.fillStyle = "#F59E0B";
    ctx.font = "bold 20px monospace";
    ctx.fillText("PATHVISION CAD // PROTOTYPE REV 2.4", 44, 52);

    // Exploded Enclosure Isometric Wireframe
    ctx.strokeStyle = "#F5EFE6";
    ctx.lineWidth = 2.4;
    // Top lid
    ctx.strokeRect(330, 130, 360, 90);
    // Middle PCB layer
    ctx.strokeStyle = "#F59E0B";
    ctx.strokeRect(350, 260, 320, 80);
    // Bottom CNC base
    ctx.strokeStyle = "#E2D6C5";
    ctx.strokeRect(330, 380, 360, 100);

    // Vertical alignment guides
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.5)";
    ctx.beginPath();
    ctx.moveTo(330, 220);
    ctx.lineTo(330, 380);
    ctx.moveTo(690, 220);
    ctx.lineTo(690, 380);
    ctx.stroke();
    ctx.setLineDash([]);

    // Dimension & tolerance bars
    ctx.fillStyle = "#1C1714";
    ctx.fillRect(740, 120, 240, 380);
    ctx.strokeStyle = "rgba(245, 158, 11, 0.3)";
    ctx.strokeRect(740, 120, 240, 380);
    ctx.fillStyle = "#F59E0B";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(764, 160 + i * 52, 130 + (i % 2) * 45, 12);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPrototypingScene(
  pcbMat: THREE.Material,
  darkMat: THREE.Material,
  bronzeMat: THREE.Material,
  goldMat: THREE.Material,
  protoMonitorTex: THREE.Texture,
): THREE.Group {
  const group = new THREE.Group();

  const amberGlowMat = new THREE.MeshBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.85,
  });

  // Glowing amber halo behind CAD monitor
  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(1.36, 0.022, 16, 80),
    amberGlowMat,
  );
  halo.position.set(0.06, 0.48, -0.58);
  group.add(halo);

  // Dark anodized prototyping workbench + glowing under-rim
  const bench = new THREE.Mesh(
    new THREE.BoxGeometry(3.15, 0.16, 2.0),
    darkMat,
  );
  bench.castShadow = true;
  bench.receiveShadow = true;
  bench.position.set(0, -0.96, 0.05);
  group.add(bench);

  const benchGlow = new THREE.Mesh(
    new THREE.BoxGeometry(3.11, 0.03, 1.96),
    amberGlowMat,
  );
  benchGlow.position.set(0, -1.04, 0.05);
  group.add(benchGlow);

  // CAD Workstation Monitor
  const stand = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.85, 0.1),
    bronzeMat,
  );
  stand.position.set(0.06, -0.42, -0.48);
  group.add(stand);

  const monitorShell = new THREE.Mesh(
    new THREE.BoxGeometry(2.35, 1.46, 0.08),
    bronzeMat,
  );
  monitorShell.castShadow = true;
  monitorShell.position.set(0.06, 0.36, -0.35);
  group.add(monitorShell);

  const monitorScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.22, 1.34),
    new THREE.MeshBasicMaterial({ map: protoMonitorTex }),
  );
  monitorScreen.position.set(0.06, 0.36, -0.305);
  group.add(monitorScreen);

  // Centerpiece Exploded 3D Product Enclosure Assembly
  const proto = new THREE.Group();
  proto.position.set(-0.08, -0.64, 0.36);
  proto.rotation.y = 0.28;

  // CNC-machined lower chassis shell
  const lowerShell = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.14, 0.86),
    bronzeMat,
  );
  lowerShell.castShadow = true;
  lowerShell.position.y = -0.14;
  proto.add(lowerShell);

  // Internal custom PCB suspended on brass standoffs
  const innerPcb = new THREE.Mesh(
    new THREE.BoxGeometry(1.04, 0.05, 0.74),
    pcbMat,
  );
  innerPcb.castShadow = true;
  innerPcb.position.y = 0.06;
  proto.add(innerPcb);

  const innerSoc = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.05, 0.3),
    goldMat,
  );
  innerSoc.position.set(0, 0.1, 0);
  proto.add(innerSoc);

  // Floating CNC top housing lid above PCB
  const upperShell = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.1, 0.86),
    darkMat,
  );
  upperShell.castShadow = true;
  upperShell.position.y = 0.32;
  proto.add(upperShell);

  const topAccent = new THREE.Mesh(
    new THREE.BoxGeometry(0.56, 0.025, 0.08),
    amberGlowMat,
  );
  topAccent.position.set(0, 0.38, 0.22);
  proto.add(topAccent);

  // 4 Brass alignment standoffs
  const postGeo = new THREE.CylinderGeometry(0.024, 0.024, 0.46, 12);
  for (const [px, pz] of [
    [-0.5, -0.34],
    [0.5, -0.34],
    [-0.5, 0.34],
    [0.5, 0.34],
  ]) {
    const post = new THREE.Mesh(postGeo, goldMat);
    post.position.set(px, 0.08, pz);
    proto.add(post);
  }
  group.add(proto);

  // Articulated CNC Robotic Arm / Calibration Probe (left side)
  const arm = new THREE.Group();
  arm.position.set(-1.12, -0.68, 0.1);
  const armBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.28, 0.16, 24),
    bronzeMat,
  );
  armBase.position.y = -0.12;
  arm.add(armBase);
  const armColumn = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.52, 0.14),
    darkMat,
  );
  armColumn.position.set(0, 0.18, 0);
  armColumn.rotation.z = -0.18;
  arm.add(armColumn);
  const armJoint = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.2, 20),
    goldMat,
  );
  armJoint.rotation.x = Math.PI / 2;
  armJoint.position.set(0.05, 0.44, 0);
  arm.add(armJoint);
  const armBoom = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.1, 0.1),
    bronzeMat,
  );
  armBoom.position.set(0.26, 0.48, 0);
  armBoom.rotation.z = 0.2;
  arm.add(armBoom);
  group.add(arm);

  // Compact Testbench Controller (right front)
  const controller = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.12, 0.46),
    bronzeMat,
  );
  controller.castShadow = true;
  controller.position.set(1.06, -0.82, 0.44);
  controller.rotation.y = -0.38;
  group.add(controller);

  const knobGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.06, 16);
  for (const kx of [0.94, 1.12]) {
    const knob = new THREE.Mesh(knobGeo, goldMat);
    knob.position.set(kx, -0.74, 0.46);
    group.add(knob);
  }

  group.rotation.set(0.16, -0.18, 0);
  return group;
}

function buildDigitalScene(
  darkMat: THREE.Material,
  bronzeMat: THREE.Material,
  goldMat: THREE.Material,
  laptopScreenTex: THREE.Texture,
  phoneScreenTex: THREE.Texture,
): THREE.Group {
  const group = new THREE.Group();

  // --- 1. Real 3D Laptop Assembly (centered slightly left to leave room for phone on right) ---
  const laptop = new THREE.Group();
  laptop.position.set(-0.35, -0.45, 0);

  // Unibody Base Chassis (solid extruded slab)
  const baseBody = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 0.1, 1.82),
    bronzeMat,
  );
  baseBody.castShadow = true;
  baseBody.receiveShadow = true;
  laptop.add(baseBody);

  // Recessed dark keyboard well
  const kbWell = new THREE.Mesh(
    new THREE.BoxGeometry(2.22, 0.02, 0.86),
    darkMat,
  );
  kbWell.position.set(0, 0.052, -0.28);
  laptop.add(kbWell);

  // Individual 3D Keycaps (4 rows x 13 cols)
  const keyGeo = new THREE.BoxGeometry(0.135, 0.024, 0.135);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 13; col++) {
      const key = new THREE.Mesh(keyGeo, darkMat);
      key.position.set(
        -0.96 + col * 0.16,
        0.068,
        -0.58 + row * 0.17,
      );
      laptop.add(key);
    }
  }
  // Spacebar row
  const spacebar = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 0.024, 0.135),
    darkMat,
  );
  spacebar.position.set(0, 0.068, 0.09);
  laptop.add(spacebar);

  // Glass Trackpad
  const trackpad = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 0.014, 0.54),
    darkMat,
  );
  trackpad.position.set(0, 0.052, 0.52);
  laptop.add(trackpad);

  // Continuous Metallic Hinge Barrel
  const hinge = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.055, 2.24, 24),
    goldMat,
  );
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.06, -0.88);
  laptop.add(hinge);

  // Hinged 3D Display Lid (tilted open at ~106 deg)
  const lidPivot = new THREE.Group();
  lidPivot.position.set(0, 0.06, -0.88);
  lidPivot.rotation.x = -0.24;

  const lidShell = new THREE.Mesh(
    new THREE.BoxGeometry(2.65, 1.66, 0.065),
    bronzeMat,
  );
  lidShell.castShadow = true;
  lidShell.position.set(0, 0.84, -0.032);
  lidPivot.add(lidShell);

  // Thin dark inner bezel
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(2.58, 1.59, 0.016),
    darkMat,
  );
  bezel.position.set(0, 0.84, 0.005);
  lidPivot.add(bezel);

  // Live Dashboard Screen Plane
  const laptopScreenMat = new THREE.MeshBasicMaterial({
    map: laptopScreenTex,
  });
  const laptopScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(2.48, 1.48),
    laptopScreenMat,
  );
  laptopScreen.position.set(0, 0.84, 0.016);
  lidPivot.add(laptopScreen);

  laptop.add(lidPivot);
  group.add(laptop);

  // --- 2. Real 3D Smartphone standing cleanly to the right side of the laptop ---
  const phone = new THREE.Group();
  phone.position.set(1.42, -0.06, 0.62);
  phone.rotation.set(-0.14, -0.28, 0.02);

  const phoneBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 1.32, 0.07),
    bronzeMat,
  );
  phoneBody.castShadow = true;
  phone.add(phoneBody);

  const phoneBezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, 1.28, 0.015),
    darkMat,
  );
  phoneBezel.position.z = 0.035;
  phone.add(phoneBezel);

  const phoneScreenMat = new THREE.MeshBasicMaterial({
    map: phoneScreenTex,
  });
  const phoneScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(0.56, 1.22),
    phoneScreenMat,
  );
  phoneScreen.position.z = 0.045;
  phone.add(phoneScreen);

  group.add(phone);

  group.rotation.set(0.24, -0.34, 0);
  return group;
}

export function ServiceModelMockup({ slug, title }: ServiceModelMockupProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 380;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0.55, 5.7);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Studio 3-point lighting
    const hemi = new THREE.HemisphereLight(0xfff6ea, 0x3b2c23, 1.35);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff3de, 2.8);
    keyLight.position.set(4.5, 6.5, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.radius = 4;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd99b43, 1.6);
    rimLight.position.set(-5, 1, -4);
    scene.add(rimLight);

    // Ground shadow catcher on beige floor
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 12),
      new THREE.ShadowMaterial({ opacity: 0.22 }),
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.25;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const metalTex = createBrushedMetalTexture("#261c17");
    const bronzeTex = createBrushedMetalTexture("#5c493e");
    const pcbTex = createPcbTexture();

    const loader = new THREE.TextureLoader();
    let laptopScreenTex: THREE.Texture | null = null;
    let phoneScreenTex: THREE.Texture | null = null;
    let visionDashTex: THREE.Texture | null = null;
    let aiChipTex: THREE.Texture | null = null;
    let cadMonitorTex: THREE.Texture | null = null;
    let protoMonitorTex: THREE.Texture | null = null;

    const darkMat = new THREE.MeshStandardMaterial({
      map: metalTex,
      roughness: 0.34,
      metalness: 0.68,
    });
    const bronzeMat = new THREE.MeshStandardMaterial({
      map: bronzeTex,
      roughness: 0.3,
      metalness: 0.72,
    });
    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd49b46,
      roughness: 0.22,
      metalness: 0.9,
    });
    const pcbMat = new THREE.MeshStandardMaterial({
      map: pcbTex,
      roughness: 0.42,
      metalness: 0.35,
    });

    let modelGroup: THREE.Group;
    switch (slug) {
      case "ui-ux-digital-development":
        laptopScreenTex = loader.load(
          "/images/screens/carbonlantis/01-dashboard.jpg",
        );
        laptopScreenTex.colorSpace = THREE.SRGBColorSpace;
        phoneScreenTex = loader.load(
          "/images/screens/agripulse-360/02-home.jpg",
        );
        phoneScreenTex.colorSpace = THREE.SRGBColorSpace;
        modelGroup = buildDigitalScene(
          darkMat,
          bronzeMat,
          goldMat,
          laptopScreenTex,
          phoneScreenTex,
        );
        break;
      case "algorithms-intelligent-systems":
        visionDashTex = createVisionDashboardTexture();
        aiChipTex = createAiChipTexture();
        modelGroup = buildAlgorithmsScene(
          pcbMat,
          darkMat,
          bronzeMat,
          goldMat,
          visionDashTex,
          aiChipTex,
        );
        break;
      case "hardware-embedded-systems":
        modelGroup = buildHardwareScene(pcbMat, darkMat, bronzeMat, goldMat);
        break;
      case "research-and-development":
        cadMonitorTex = createCadMonitorTexture();
        modelGroup = buildResearchScene(
          pcbMat,
          darkMat,
          bronzeMat,
          goldMat,
          cadMonitorTex,
        );
        break;
      default:
        protoMonitorTex = createPrototypingMonitorTexture();
        modelGroup = buildPrototypingScene(
          pcbMat,
          darkMat,
          bronzeMat,
          goldMat,
          protoMonitorTex,
        );
        break;
    }

    const baseRotX = modelGroup.rotation.x;
    const baseRotY = modelGroup.rotation.y;
    scene.add(modelGroup);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let orbitOffsetX = 0;
    let orbitOffsetY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;
    let isVisible = true;
    let rafId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        orbitOffsetY += (e.clientX - dragStartX) * 0.008;
        orbitOffsetX = Math.max(
          -0.6,
          Math.min(0.6, orbitOffsetX + (e.clientY - dragStartY) * 0.006),
        );
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        return;
      }
      const rect = container.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    const onPointerLeave = () => {
      isDragging = false;
      targetMouseX = 0;
      targetMouseY = 0;
    };

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointerleave", onPointerLeave);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (!isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!reducedMotion && !isDragging) {
        elapsed += dt;
      }

      currentMouseX += (targetMouseX - currentMouseX) * 0.08;
      currentMouseY += (targetMouseY - currentMouseY) * 0.08;

      modelGroup.rotation.y =
        baseRotY + orbitOffsetY + Math.sin(elapsed * 0.55) * 0.25 + currentMouseX;
      modelGroup.rotation.x =
        baseRotX + orbitOffsetX + Math.cos(elapsed * 0.45) * 0.06 + currentMouseY;
      modelGroup.position.y = Math.sin(elapsed * 1.1) * 0.06;

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointerleave", onPointerLeave);

      metalTex.dispose();
      bronzeTex.dispose();
      pcbTex.dispose();
      laptopScreenTex?.dispose();
      phoneScreenTex?.dispose();
      visionDashTex?.dispose();
      aiChipTex?.dispose();
      cadMonitorTex?.dispose();
      protoMonitorTex?.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [slug]);

  return (
    <div className="relative flex h-[280px] w-full items-center justify-center sm:h-[380px] lg:h-[440px]">
      <div
        ref={containerRef}
        role="img"
        aria-label={`${title} interactive 3D engineering setup`}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
