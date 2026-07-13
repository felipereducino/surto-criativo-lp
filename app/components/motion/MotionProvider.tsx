"use client";

import { LazyMotion, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Provedor único de motion no topo da árvore. `domAnimation` carrega só o
 * subconjunto necessário (LazyMotion → bundle menor); `strict` obriga o uso
 * do componente `m.*` (nunca `motion.*`) em todo o app.
 *
 * reduced-motion é tratado peça a peça em JS (regra do projeto): Reveal/RevealItem
 * saltam ao estado final via variants instantâneas pós-mount; terminal, diagrama,
 * dashboard, cursor, tilt, magnético e scramble checam `useReducedMotion()`
 * diretamente. Não usamos MotionConfig global porque ele alteraria o render no
 * cliente reduzido vs. servidor (mismatch de atributo transform).
 *
 * Os children continuam server components — o provedor apenas injeta contexto.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
