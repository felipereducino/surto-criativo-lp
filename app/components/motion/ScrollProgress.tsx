"use client";

import { m, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * Barra fixa no topo que reflete o progresso de rolagem da página.
 * Em reduced-motion usa o valor direto (sem spring); caso contrário suaviza.
 * `aria-hidden` — é decorativa. Montada acima do Nav no layout.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smooth = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.3,
  });

  return (
    <m.div
      aria-hidden
      className="bg-gradient-brand fixed inset-x-0 top-0 z-[60] h-0.5 origin-left"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}
