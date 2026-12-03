"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number; z: number };
type RGB = [number, number, number];

const COUNT = 620;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));

function readVar(name: string, fallback: RGB): RGB {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  const parts = value.split(/\s+/).map(Number);
  if (parts.length >= 3 && parts.every((n) => Number.isFinite(n))) {
    return [parts[0], parts[1], parts[2]];
  }
  return fallback;
}

function makeSprite([r, g, b]: RGB) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, `rgba(${r},${g},${b},1)`);
  gradient.addColorStop(0.2, `rgba(${r},${g},${b},0.85)`);
  gradient.addColorStop(0.5, `rgba(${r},${g},${b},0.22)`);
  gradient.addColorStop(1, `rgba(${r},${g},${b},0)`);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

export function ParticleSphere({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Fibonacci sphere
    const points: Point[] = [];
    for (let i = 0; i < COUNT; i += 1) {
      const y = 1 - (i / (COUNT - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = GOLDEN * i;
      points.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      });
    }

    // Precompute a couple of nearest neighbours per point for the wireframe.
    const pairs: [number, number][] = [];
    for (let i = 0; i < COUNT; i += 2) {
      let best = -1;
      let bestDist = 99;
      let second = -1;
      let secondDist = 99;
      const a = points[i];
      for (let j = 0; j < COUNT; j += 1) {
        if (j === i) continue;
        const b = points[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const dist = dx * dx + dy * dy + dz * dz;
        if (dist < bestDist) {
          secondDist = bestDist;
          second = best;
          bestDist = dist;
          best = j;
        } else if (dist < secondDist) {
          secondDist = dist;
          second = j;
        }
      }
      if (best >= 0) pairs.push([i, best]);
      if (second >= 0) pairs.push([i, second]);
    }

    let sprites: HTMLCanvasElement[] = [];
    let palette: RGB[] = [];
    function rebuildPalette() {
      palette = [
        readVar("--accent", [198, 255, 74]),
        readVar("--accent-2", [110, 231, 255]),
        readVar("--violet", [167, 139, 250]),
      ];
      sprites = palette.map(makeSprite);
    }
    rebuildPalette();

    let width = 0;
    let height = 0;
    let dpr = 1;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const themeObserver = new MutationObserver(rebuildPalette);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let visible = true;

    const onPointer = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth) * 2 - 1;
      targetY = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(canvas);

    // Reusable per-frame buffers
    const sx = new Float32Array(COUNT);
    const sy = new Float32Array(COUNT);
    const depth = new Float32Array(COUNT);
    const scale = new Float32Array(COUNT);

    let raf = 0;
    let start = 0;

    const draw = (time: number) => {
      if (!start) start = time;
      const t = (time - start) / 1000;

      ctx.clearRect(0, 0, width, height);

      pointerX += (targetX - pointerX) * 0.045;
      pointerY += (targetY - pointerY) * 0.045;

      const ry = reduced ? 0.6 : t * 0.22 + pointerX * 0.55;
      const rx = reduced ? -0.18 : Math.sin(t * 0.16) * 0.14 + pointerY * 0.32;
      const cosY = Math.cos(ry);
      const sinY = Math.sin(ry);
      const cosX = Math.cos(rx);
      const sinX = Math.sin(rx);

      const radius = Math.min(width, height) * 0.36;
      const fov = 3.4;
      const cx = width / 2;
      const cy = height / 2;

      for (let i = 0; i < COUNT; i += 1) {
        const p = points[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const perspective = fov / (fov + z2);
        sx[i] = cx + x1 * radius * perspective;
        sy[i] = cy + y2 * radius * perspective;
        depth[i] = (1 - z2) / 2;
        scale[i] = 0.55 + depth[i] * 1.9;
      }

      // wireframe
      ctx.lineWidth = 0.6;
      for (const [a, b] of pairs) {
        const d = (depth[a] + depth[b]) / 2;
        if (d < 0.35) continue;
        ctx.strokeStyle = `rgba(${palette[1][0]},${palette[1][1]},${palette[1][2]},${
          (d - 0.35) * 0.28
        })`;
        ctx.beginPath();
        ctx.moveTo(sx[a], sy[a]);
        ctx.lineTo(sx[b], sy[b]);
        ctx.stroke();
      }

      // particles
      for (let i = 0; i < COUNT; i += 1) {
        const d = depth[i];
        if (d < 0.22) continue;
        const colorIndex =
          d > 0.72 ? 0 : points[i].y > 0.15 ? 1 : 2;
        const sprite = sprites[colorIndex];
        const size = scale[i] * 7.5;
        ctx.globalAlpha = 0.12 + d * 0.85;
        ctx.drawImage(sprite, sx[i] - size / 2, sy[i] - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      if (!reduced) raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      aria-hidden="true"
      style={{ pointerEvents: "none" }}
    />
  );
}
