"use client";

import { m, useReducedMotion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef, type ReactNode } from "react";
import { useFinePointer } from "../../hooks/useFinePointer";

/**
 * Deslocamento vertical sutil conforme o elemento cruza a viewport.
 * Desligado em reduced-motion e em ponteiro grosso (mobile/touch) — nesses
 * casos renderiza sem transform. Os hooks são sempre chamados (ordem estável);
 * só o binding do `style` é condicional.
 */
export function Parallax({
  speed = 0.2,
  className = "",
  children,
}: {
  speed?: number;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const fine = useFinePointer();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const distance = 100 * speed;
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  const springY = useSpring(y, { stiffness: 120, damping: 30, mass: 0.4 });

  const enabled = !reduce && fine;

  return (
    <m.div ref={ref} className={className} style={enabled ? { y: springY } : undefined}>
      {children}
    </m.div>
  );
}
