"use client";

import { m, useReducedMotion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { VARIANTS, toInstant, type RevealVariant } from "./variants";

type Tag = "div" | "li" | "span" | "ul";

/**
 * Filho de um `Reveal` com `stagger`. Declara as variants mas NÃO tem observer
 * nem estado próprio — herda `hidden`/`show` do pai, participando da cascata.
 * Sempre renderiza `m.*` (mesmo markup no SSR e no primeiro render do cliente);
 * em reduced-motion, pós-montagem, usa variants de duração 0 para saltar ao
 * estado final sem movimento — junto com o pai.
 */
export function RevealItem({
  as = "div",
  variant = "fadeUp",
  className = "",
  children,
}: {
  as?: Tag;
  variant?: RevealVariant;
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const instant = mounted && reduce === true;

  const MotionTag = m[as] as typeof m.div;
  const variants = instant ? toInstant(VARIANTS[variant]) : VARIANTS[variant];
  return (
    <MotionTag className={className} variants={variants}>
      {children}
    </MotionTag>
  );
}
