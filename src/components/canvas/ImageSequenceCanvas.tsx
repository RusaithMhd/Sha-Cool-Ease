"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface ImageSequenceCanvasProps {
  frameCount?: number;
  progress: number; // 0 to 1
  desktopBasePath?: string;
  mobileBasePath?: string;
  fallbackImage?: string;
  fallbackAlt?: string;
  className?: string;
}

function padFrame(n: number): string {
  return String(n).padStart(4, "0");
}

export function ImageSequenceCanvas({
  frameCount = 150,
  progress,
  desktopBasePath = "/assets/sequences/compressor",
  mobileBasePath = "/assets/sequences/compressor-mobile",
  fallbackImage = "/assets/images/equipment/compressor-exploded.webp",
  fallbackAlt = "SHA CoolEase LTD industrial refrigeration compressor assembly",
  className = "",
}: ImageSequenceCanvasProps) {
  const reducedMotion = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cacheRef = useRef<Map<number, HTMLImageElement>>(new Map());
  const loadingRef = useRef<Set<number>>(new Set());
  const targetFrameRef = useRef(1);
  const drawnFrameRef = useRef(-1);
  const [isMobile, setIsMobile] = useState(false);
  const [firstReady, setFirstReady] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const basePath = isMobile ? mobileBasePath : desktopBasePath;

  const loadFrame = (index: number) => {
    const clamped = Math.max(1, Math.min(frameCount, index));
    if (cacheRef.current.has(clamped) || loadingRef.current.has(clamped)) return;
    loadingRef.current.add(clamped);

    const img = new window.Image();
    img.decoding = "async";
    img.src = `${basePath}/frame-${padFrame(clamped)}.webp`;
    img.onload = () => {
      cacheRef.current.set(clamped, img);
      loadingRef.current.delete(clamped);
      if (clamped === 1 || clamped === 28) setFirstReady(true);
    };
    img.onerror = () => {
      loadingRef.current.delete(clamped);
    };
  };

  // Clear cache when switching mobile <-> desktop sequence resolution
  useEffect(() => {
    cacheRef.current.clear();
    loadingRef.current.clear();
    drawnFrameRef.current = -1;

    // Essential milestone frames first for immediate crisp scrubbing
    const milestones = [1, 12, 28, 42, 56, 78, 90, 108, 115, 123, 139, 150];
    milestones.forEach(loadFrame);

    // Progressive background preload in gentle chunks so we don't choke bandwidth
    let cursor = 1;
    let rafId = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;

    const pump = () => {
      for (let i = 0; i < 4 && cursor <= frameCount; i += 1) {
        loadFrame(cursor);
        cursor += 1;
      }
      if (cursor <= frameCount) {
        timerId = setTimeout(() => {
          rafId = requestAnimationFrame(pump);
        }, 45);
      }
    };

    timerId = setTimeout(() => {
      rafId = requestAnimationFrame(pump);
    }, 180);

    return () => {
      if (timerId) clearTimeout(timerId);
      cancelAnimationFrame(rafId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [basePath, frameCount]);

  // Map scroll progress to target frame and warm nearby neighborhood window
  useEffect(() => {
    const mapped = Math.max(1, Math.min(frameCount, Math.round(1 + progress * (frameCount - 1))));
    targetFrameRef.current = mapped;

    for (let offset = -10; offset <= 10; offset += 1) {
      loadFrame(mapped + offset);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, frameCount, basePath]);

  // RequestAnimationFrame render loop with nearest-cached fallback (zero flicker)
  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let rafId = 0;

    const drawBestAvailable = (desired: number) => {
      const cache = cacheRef.current;
      let img = cache.get(desired);

      if (!img) {
        // Find closest loaded frame so canvas never blanks or flickers
        let bestDist = Infinity;
        for (const [k, candidate] of cache.entries()) {
          const dist = Math.abs(k - desired);
          if (dist < bestDist) {
            bestDist = dist;
            img = candidate;
          }
        }
      }

      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.fillStyle = "#090d12";
      ctx.fillRect(0, 0, targetW, targetH);

      // Draw aspect-fitted cover/contain hybrid (contain on narrow viewports so full machine stays unclipped)
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = targetW / targetH;
      const useContain = canvasAspect < 1.35;

      let drawW = targetW;
      let drawH = targetH;
      let drawX = 0;
      let drawY = 0;

      if (useContain ? canvasAspect > imgAspect : canvasAspect < imgAspect) {
        drawH = targetH;
        drawW = targetH * imgAspect;
        drawX = (targetW - drawW) / 2;
      } else {
        drawW = targetW;
        drawH = targetW / imgAspect;
        drawY = (targetH - drawH) / 2;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      drawnFrameRef.current = desired;
    };

    const tick = () => {
      drawBestAvailable(targetFrameRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reducedMotion, firstReady]);

  if (reducedMotion) {
    return (
      <div className={`relative h-full w-full bg-charcoal ${className}`}>
        <Image
          src={fallbackImage}
          alt={fallbackAlt}
          fill
          sizes="(min-width: 1024px) 1200px, 100vw"
          className="object-contain"
          priority={false}
        />
      </div>
    );
  }

  return (
    <div className={`relative h-full w-full bg-charcoal ${className}`}>
      <canvas ref={canvasRef} aria-label={fallbackAlt} className="block h-full w-full" />
    </div>
  );
}
