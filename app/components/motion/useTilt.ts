"use client";

import {
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionStyle,
} from "motion/react";
import { useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useFinePointer } from "../../hooks/useFinePointer";

type TiltHandlers = {
  onPointerMove?: (e: ReactPointerEvent) => void;
  onPointerLeave?: () => void;
};

export type TiltResult = {
  ref: React.RefObject<HTMLDivElement | null>;
  style: MotionStyle | undefined;
  handlers: TiltHandlers;
  enabled: boolean;
};

/**
 * Tilt 3D a partir da posição do mouse sobre o elemento. Com `glow`, expõe
 * `--glow-x`/`--glow-y` (percentuais) para um brilho radial que segue o cursor.
 * No-op em ponteiro grosso ou reduced-motion (style/handlers vazios → estático).
 */
export function useTilt(opts?: { max?: number; glow?: boolean }): TiltResult {
  const max = opts?.max ?? 8;
  const glow = opts?.glow ?? false;
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const enabled = fine && !reduce;

  const ref = useRef<HTMLDivElement | null>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 220, damping: 18, mass: 0.4 });
  const sry = useSpring(ry, { stiffness: 220, damping: 18, mass: 0.4 });
  const glowX = useMotionTemplate`${gx}%`;
  const glowY = useMotionTemplate`${gy}%`;

  const onPointerMove = (e: ReactPointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    ry.set((px - 0.5) * 2 * max);
    rx.set(-(py - 0.5) * 2 * max);
    if (glow) {
      gx.set(px * 100);
      gy.set(py * 100);
    }
  };

  const onPointerLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  const style = enabled
    ? ({
        rotateX: srx,
        rotateY: sry,
        transformPerspective: 800,
        ...(glow ? { "--glow-x": glowX, "--glow-y": glowY } : {}),
      } as MotionStyle)
    : undefined;

  const handlers: TiltHandlers = enabled ? { onPointerMove, onPointerLeave } : {};

  return { ref, style, handlers, enabled };
}
