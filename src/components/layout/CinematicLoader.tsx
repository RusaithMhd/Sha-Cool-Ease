"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function CinematicLoader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stageLabel, setStageLabel] = useState("INITIALISING");

  useEffect(() => {
    if (reduced) return;
    try {
      if (sessionStorage.getItem("shacoolease_loaded") === "1") {
        return;
      }
    } catch {
      // ignore storage errors
    }

    let cancelled = false;

    const preloadImage = (src: string) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    const run = async () => {
      setVisible(true);
      setProgress(22);
      const essentialAssets = [
        "/assets/images/hero/hero-skid.webp",
        "/assets/sequences/compressor/frame-0001.webp",
        "/assets/sequences/compressor/frame-0012.webp",
        "/assets/sequences/compressor/frame-0028.webp",
      ];

      let completed = 0;
      setStageLabel("ENGINEERING SYSTEMS");

      await Promise.all(
        essentialAssets.map(async (src) => {
          await preloadImage(src);
          completed += 1;
          if (!cancelled) {
            setProgress(25 + Math.round((completed / essentialAssets.length) * 65));
          }
        })
      );

      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      if (cancelled) return;
      setProgress(100);
      setStageLabel("SYSTEM READY");

      try {
        sessionStorage.setItem("shacoolease_loaded", "1");
      } catch {
        // ignore
      }

      requestAnimationFrame(() => {
        if (!cancelled) setVisible(false);
      });
    };

    run();

    // Safety cap so loader never blocks slow networks indefinitely
    const safety = setTimeout(() => {
      if (!cancelled) setVisible(false);
    }, 2400);

    return () => {
      cancelled = true;
      clearTimeout(safety);
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading SHA CoolEase LTD website"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-pure px-6"
        >
          <div className="w-full max-w-md space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex items-baseline justify-between"
            >
              <span className="font-display text-lg font-medium tracking-[0.28em] text-ice">
                SHA CoolEase LTD
              </span>
              <span className="tech-label text-steel">{progress}%</span>
            </motion.div>

            <div className="h-[1px] w-full bg-gunmetal overflow-hidden">
              <div
                className="h-full bg-brand-cyan transition-all duration-200 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between tech-label text-steel">
              <span>{stageLabel}</span>
              <span>UK REFRIGERATION ENGINEERING</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
