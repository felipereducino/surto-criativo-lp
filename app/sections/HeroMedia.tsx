"use client";

import { m } from "motion/react";
import { useTilt } from "../components/motion/useTilt";

/**
 * Card do vídeo do Hero. `float` idle no wrapper externo (CSS) + tilt 3D sutil
 * no card interno (motion) — camadas separadas para os transforms não brigarem.
 * Tilt/glow desligam sozinhos em ponteiro grosso / reduced-motion.
 */
export function HeroMedia() {
  const t = useTilt({ max: 6, glow: true });

  return (
    <div className="relative animate-float-slow">
      <m.div
        ref={t.ref}
        style={t.style}
        data-cursor="hover"
        className="group glass glow-brand relative overflow-hidden rounded-3xl border-gradient"
        {...t.handlers}
      >
        <video
          autoPlay
          muted
          loop
          playsInline
          poster="/hero-flow-poster.jpg"
          className="aspect-video h-auto w-full"
        >
          <source src="/hero-flow.webm" type="video/webm" />
          <source src="/hero-flow.mp4" type="video/mp4" />
        </video>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(300px circle at var(--glow-x, 50%) var(--glow-y, 50%), color-mix(in srgb, var(--accent-cyan) 20%, transparent), transparent 70%)",
          }}
        />
      </m.div>
    </div>
  );
}
