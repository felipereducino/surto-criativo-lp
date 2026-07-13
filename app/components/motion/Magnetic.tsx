"use client";

import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useRef, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { useFinePointer } from "../../hooks/useFinePointer";

/**
 * Envolve um filho e o "atrai" em direção ao cursor quando o ponteiro está
 * dentro do `radius`. Desligado em ponteiro grosso / reduced-motion. Não toca
 * no componente filho (ex.: Button permanece intacto).
 */
export function Magnetic({
  strength = 0.4,
  radius = 120,
  className = "",
  children,
}: {
  strength?: number;
  radius?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const enabled = fine && !reduce;

  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.3 });

  const onPointerMove = (e: ReactPointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = e.clientX - cx;
    const dy = e.clientY - cy;
    if (Math.hypot(dx, dy) < radius) {
      x.set(dx * strength);
      y.set(dy * strength);
    } else {
      x.set(0);
      y.set(0);
    }
  };

  const onPointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <m.div
      ref={ref}
      className={className}
      style={enabled ? { x: sx, y: sy } : undefined}
      onPointerMove={enabled ? onPointerMove : undefined}
      onPointerLeave={enabled ? onPointerLeave : undefined}
    >
      {children}
    </m.div>
  );
}
