import type { Variants } from "motion/react";

/**
 * Curva de saída que espelha o "feel" do count-up do Stats
 * (ease-out acentuado). Tipada como bezier mutável para casar com o
 * tipo `Easing` do motion sem depender de `readonly`.
 */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Distância padrão de deslocamento vertical das entradas. */
const Y = 24;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: Y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export const blurIn: Variants = {
  hidden: { opacity: 0, filter: "blur(12px)", y: 12 },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export const clipReveal: Variants = {
  hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
  show: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    transition: { duration: 0.7, ease: EASE_OUT },
  },
};

export type RevealVariant =
  | "fadeUp"
  | "fadeIn"
  | "scaleIn"
  | "blurIn"
  | "clipReveal";

export const VARIANTS: Record<RevealVariant, Variants> = {
  fadeUp,
  fadeIn,
  scaleIn,
  blurIn,
  clipReveal,
};

/**
 * Container orquestrador para revelações em cascata. Usar no elemento pai
 * com filhos `RevealItem` que consomem as variants herdadas.
 */
export const staggerParent = (stagger = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Gatilho de viewport padrão — espelha o IO 0.35 do Stats. */
export const VIEWPORT = { once: true, amount: 0.35 } as const;

/**
 * Versão "instantânea" de uma variant: mesmos alvos, transição de duração 0.
 * Usada em reduced-motion (pós-mount) para saltar direto ao estado final sem
 * animação nem movimento — mantendo o mesmo markup do SSR (sem hydration
 * mismatch, já que a troca só ocorre depois da hidratação).
 */
export function toInstant(variants: Variants): Variants {
  const out: Variants = {};
  for (const key of Object.keys(variants)) {
    const state = variants[key];
    if (state && typeof state === "object" && !Array.isArray(state)) {
      out[key] = { ...state, transition: { duration: 0 } };
    } else {
      out[key] = state;
    }
  }
  return out;
}
