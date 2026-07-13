"use client";

import { m } from "motion/react";
import type { ReactNode } from "react";
import { useTilt } from "../motion/useTilt";

export function GlassCard({
  children,
  className = "",
  glow = false,
  interactive = false,
  tilt = false,
  cursorLabel,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
  interactive?: boolean;
  tilt?: boolean;
  /** Rótulo exibido pelo cursor custom ao pairar (via `data-cursor-label`). */
  cursorLabel?: string;
}) {
  const t = useTilt({ glow: true });
  const tiltOn = tilt && t.enabled;

  const base = `glass relative rounded-2xl ${glow ? "glow-brand" : ""} ${
    interactive
      ? `transition-all duration-300 hover:border-border-strong${tiltOn ? "" : " hover:-translate-y-1"}`
      : ""
  } ${className}`;

  if (tiltOn) {
    return (
      <m.div
        ref={t.ref}
        className={`group ${base}`}
        style={t.style}
        data-cursor="hover"
        data-cursor-label={cursorLabel}
        {...t.handlers}
      >
        {children}
        {/* brilho radial que segue o cursor */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(240px circle at var(--glow-x, 50%) var(--glow-y, 50%), color-mix(in srgb, var(--accent-violet) 16%, transparent), transparent 70%)",
          }}
        />
      </m.div>
    );
  }

  return (
    <div
      className={base}
      data-cursor={tilt ? "hover" : undefined}
      data-cursor-label={tilt ? cursorLabel : undefined}
    >
      {children}
    </div>
  );
}
