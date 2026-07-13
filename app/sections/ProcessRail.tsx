"use client";

import { m, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Wrapper da timeline do Process. O trilho horizontal "desenha" da esquerda
 * para a direita conforme a seção cruza a viewport (scroll-linked scaleX) —
 * toque de scrollytelling. Em reduced-motion o trilho já entra completo.
 */
export function ProcessRail({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 65%", "end 45%"],
  });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    mass: 0.4,
  });

  return (
    <div ref={ref} className="relative mt-16">
      {/* trilho conectando os nós (desktop) */}
      <m.div
        aria-hidden
        className="bg-gradient-brand absolute inset-x-8 top-7 hidden h-px origin-left opacity-40 lg:block"
        style={{ scaleX: mounted && reduce ? 1 : scaleX }}
      />
      {children}
    </div>
  );
}
