"use client";

import { m, useReducedMotion } from "motion/react";
import type { Variants, TargetAndTransition } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import { VARIANTS, staggerParent, toInstant, VIEWPORT, type RevealVariant } from "./variants";

type Tag = "div" | "section" | "span" | "ul" | "li" | "p" | "h2" | "h3";

/**
 * Primitivo de scroll-reveal. Anima da variant `hidden` → `show` ao entrar na
 * viewport. Se `stagger` for definido, vira container orquestrador cujos filhos
 * `RevealItem` herdam o estado de animação (sem observer próprio).
 *
 * reduced-motion (regra do projeto): o markup do primeiro render é idêntico ao
 * SSR (sem ramificar por reduced → sem hydration mismatch); só PÓS-MONTAGEM,
 * para quem prefere movimento reduzido, trocamos para variants de duração 0,
 * saltando direto ao estado final sem movimento.
 */
export function Reveal({
  as = "div",
  variant = "fadeUp",
  delay = 0,
  amount = VIEWPORT.amount,
  once = VIEWPORT.once,
  stagger,
  play = "inView",
  className = "",
  children,
}: {
  as?: Tag;
  variant?: RevealVariant;
  delay?: number;
  amount?: number;
  once?: boolean;
  stagger?: number;
  /** "inView" (padrão, dispara na viewport) ou "mount" (dispara ao montar). */
  play?: "inView" | "mount";
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const instant = mounted && reduce === true;

  const MotionTag = m[as] as typeof m.div;
  const base: Variants = stagger
    ? staggerParent(stagger, delay)
    : withDelay(VARIANTS[variant], delay);
  const variants = instant ? toInstant(base) : base;

  const trigger =
    play === "mount"
      ? { animate: "show" as const }
      : { whileInView: "show" as const, viewport: { once, amount } };

  return (
    <MotionTag className={className} variants={variants} initial="hidden" {...trigger}>
      {children}
    </MotionTag>
  );
}

/** Injeta um delay no estado `show` sem mutar a variant original. */
function withDelay(base: Variants, delay: number): Variants {
  if (!delay) return base;
  const show = base.show as TargetAndTransition;
  return {
    ...base,
    show: {
      ...show,
      transition: { ...(show.transition ?? {}), delay },
    },
  };
}
