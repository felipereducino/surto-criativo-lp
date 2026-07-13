"use client";

import { useEffect, useState } from "react";

const FRAMES = "⠋⠙⠹⠸⠼⠴⠦⠧";
const FRAME_MS = 80;

/**
 * Spinner braille. Só é montado enquanto uma task está "rodando" (nunca em
 * reduced-motion, onde a task já entra como ✓), então o rAF próprio é seguro.
 */
export function Spinner({ className = "" }: { className?: string }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let idx = 0;
    const tick = (now: number) => {
      if (now - last >= FRAME_MS) {
        idx = (idx + 1) % FRAMES.length;
        setI(idx);
        last = now;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <span className={className} style={{ color: "var(--accent-sky)" }}>
      {FRAMES[i]}
    </span>
  );
}
