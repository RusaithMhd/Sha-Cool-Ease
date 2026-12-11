"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const WORDMARK_TEXT = "SHA CoolEase LTD";

// Restrained matte metallic silver and muted blue-grey dust palette
const PARTICLE_COLORS = [
  "#c6d4dc",
  "#b4c4ce",
  "#9db1bd",
  "#7b93a2",
  "#647e8e",
] as const;

interface Particle {
  ox: number;
  oy: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
}

/**
 * Tactile Canvas 2D editorial particle wordmark for the footer.
 * Appears nearly solid and crisp when idle, gently disperses fine metallic
 * dust along the cursor trajectory, and springs back precisely to rest.
 */
export function ParticleWordmark() {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reduced) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let particles: Particle[] = [];
    let cssWidth = 0;
    let cssHeight = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let isVisible = false;
    let hasRevealed = false;
    let revealAlpha = 1;
    let disposed = false;

    const pointer = {
      active: false,
      x: 0,
      y: 0,
      prevX: 0,
      prevY: 0,
      vx: 0,
      vy: 0,
    };

    const drawStaticFrame = () => {
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssWidth, cssHeight);
      ctx.globalAlpha = revealAlpha;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }

      ctx.restore();
    };

    const sampleParticles = () => {
      const rect = container.getBoundingClientRect();
      if (rect.width < 10) return;

      cssWidth = Math.round(rect.width);
      // Responsive height matching clamp(2.4rem, 9vw, 8rem) editorial scale
      const fontSize = Math.max(36, Math.min(126, cssWidth * 0.098));
      cssHeight = Math.round(fontSize * 1.24);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;

      // Offscreen rasterization of the actual computed site display font
      const offscreen = document.createElement("canvas");
      offscreen.width = cssWidth;
      offscreen.height = cssHeight;
      const octx = offscreen.getContext("2d");
      if (!octx) return;

      const computedFont =
        getComputedStyle(container).fontFamily || "ui-sans-serif, system-ui, sans-serif";
      const fontSpec = `600 ${fontSize}px ${computedFont}`;

      octx.font = fontSpec;
      octx.textAlign = "center";
      octx.textBaseline = "middle";
      octx.fillStyle = "#ffffff";

      // Subtle tight editorial tracking when supported by the browser canvas
      if ("letterSpacing" in octx) {
        (octx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing =
          `${(-0.045 * fontSize).toFixed(2)}px`;
      }

      octx.fillText(WORDMARK_TEXT, cssWidth / 2, cssHeight / 2 + fontSize * 0.04);

      const imageData = octx.getImageData(0, 0, cssWidth, cssHeight).data;
      // Tighter step on desktop for dense, nearly solid metallic typography
      const step = cssWidth >= 900 ? 2 : 3;
      const baseSize = cssWidth >= 900 ? 1.55 : 2.1;

      const nextParticles: Particle[] = [];
      for (let y = 0; y < cssHeight; y += step) {
        const rowOffset = y * cssWidth * 4;
        for (let x = 0; x < cssWidth; x += step) {
          const alpha = imageData[rowOffset + x * 4 + 3];
          if (alpha < 115) continue;

          // Deterministic subtle hash for repeatable natural grain
          const hash = ((x * 73856093) ^ (y * 19349663)) >>> 0;
          const colorIdx =
            hash % 100 < 78 ? hash % 3 : 3 + (hash % 2);
          const jitterSize = baseSize * (0.88 + ((hash % 17) / 17) * 0.24);

          nextParticles.push({
            ox: x,
            oy: y,
            x,
            y,
            vx: 0,
            vy: 0,
            size: jitterSize,
            color: PARTICLE_COLORS[colorIdx],
          });
        }
      }

      particles = nextParticles;
      revealAlpha = hasRevealed ? 1 : 0;
      drawStaticFrame();
    };

    const scheduleFrame = () => {
      if (disposed || rafId !== null || !isVisible) return;
      rafId = window.requestAnimationFrame(tick);
    };

    const tick = () => {
      rafId = null;
      if (disposed || !isVisible) return;

      const radius = Math.max(48, Math.min(82, cssHeight * 0.62));
      const radiusSq = radius * radius;
      const spring = 0.072;
      const damping = 0.78;

      let moving = false;

      if (revealAlpha < 0.998) {
        revealAlpha += (1 - revealAlpha) * 0.1;
        moving = true;
      } else {
        revealAlpha = 1;
      }

      // Decay pointer impulse smoothly each frame
      const pvx = pointer.vx;
      const pvy = pointer.vy;
      pointer.vx *= 0.6;
      pointer.vy *= 0.6;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (pointer.active) {
          const dxp = p.x - pointer.x;
          const dyp = p.y - pointer.y;
          const distSq = dxp * dxp + dyp * dyp;

          if (distSq < radiusSq && distSq > 0.001) {
            const dist = Math.sqrt(distSq);
            const falloff = (1 - dist / radius) * (1 - dist / radius);
            const nx = dxp / dist;
            const ny = dyp / dist;

            // Gentle localized radial erosion + cursor directional drift
            p.vx += nx * falloff * 1.45 + pvx * falloff * 0.16;
            p.vy += ny * falloff * 1.45 + pvy * falloff * 0.16;
          }
        }

        // Spring return precisely to original glyph coordinate
        p.vx += (p.ox - p.x) * spring;
        p.vy += (p.oy - p.y) * spring;
        p.vx *= damping;
        p.vy *= damping;

        p.x += p.vx;
        p.y += p.vy;

        if (
          Math.abs(p.ox - p.x) > 0.08 ||
          Math.abs(p.oy - p.y) > 0.08 ||
          Math.abs(p.vx) > 0.08 ||
          Math.abs(p.vy) > 0.08
        ) {
          moving = true;
        } else {
          p.x = p.ox;
          p.y = p.oy;
          p.vx = 0;
          p.vy = 0;
        }
      }

      drawStaticFrame();

      if (moving || pointer.active) {
        scheduleFrame();
      }
    };

    const triggerEntranceReveal = () => {
      if (hasRevealed) return;
      hasRevealed = true;
      revealAlpha = 0.01;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.y = p.oy + 7;
        p.vy = 0;
      }
      scheduleFrame();
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      if (!pointer.active) {
        pointer.prevX = x;
        pointer.prevY = y;
      }

      pointer.vx = Math.max(-18, Math.min(18, x - pointer.prevX));
      pointer.vy = Math.max(-18, Math.min(18, y - pointer.prevY));
      pointer.prevX = x;
      pointer.prevY = y;
      pointer.x = x;
      pointer.y = y;
      pointer.active = true;
      scheduleFrame();
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.vx = 0;
      pointer.vy = 0;
      scheduleFrame();
    };

    // Wait briefly for web fonts so rasterized glyphs use the exact site font
    const init = () => {
      if (disposed) return;
      sampleParticles();
      if (isVisible) triggerEntranceReveal();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(init).catch(init);
    } else {
      init();
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && particles.length > 0) {
          if (!hasRevealed) {
            triggerEntranceReveal();
          } else {
            drawStaticFrame();
          }
        }
      },
      { threshold: 0.1 }
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      if (disposed) return;
      sampleParticles();
    });
    ro.observe(container);

    canvas.addEventListener("pointermove", onPointerMove, { passive: true });
    canvas.addEventListener("pointerdown", onPointerMove, { passive: true });
    canvas.addEventListener("pointerleave", onPointerLeave, { passive: true });
    canvas.addEventListener("pointercancel", onPointerLeave, { passive: true });

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerdown", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("pointercancel", onPointerLeave);
    };
  }, [reduced]);

  if (reduced) {
    return (
      <div className="py-10 sm:py-14">
        <p className="select-none text-center font-display text-[clamp(2.4rem,9vw,8rem)] font-semibold leading-none tracking-[-0.055em] text-silver/85">
          {WORDMARK_TEXT}
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="relative py-10 font-display sm:py-14"
      style={{ touchAction: "pan-y" }}
    >
      <span className="sr-only">{WORDMARK_TEXT}</span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="mx-auto block w-full cursor-default select-none"
      />
    </div>
  );
}
