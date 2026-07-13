"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

const POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&/<>{}[]".split("");

// PRNG determinístico para o estado inicial (mesmo scramble no server e no
// cliente → sem mismatch de hidratação).
function seededScramble(text: string): string {
  let a = 0;
  for (let i = 0; i < text.length; i++) a = (a * 31 + text.charCodeAt(i)) | 0;
  let out = "";
  for (let i = 0; i < text.length; i++) {
    if (text[i] === " ") {
      out += " ";
      continue;
    }
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    const idx = ((t ^ (t >>> 14)) >>> 0) % POOL.length;
    out += POOL[idx];
  }
  return out;
}

type Tag = "span" | "div";

/**
 * "Descriptografa" o texto ao entrar na viewport, resolvendo da esquerda para a
 * direita a partir de um pool de caracteres aleatórios.
 * Acessibilidade: o texto real fica sempre no DOM em `.sr-only`; a camada
 * animada é `aria-hidden`. reduced-motion → texto final direto.
 */
export function Scramble({
  text,
  as = "span",
  className = "",
  speed = 2,
}: {
  text: string;
  as?: Tag;
  className?: string;
  /** Caracteres resolvidos por frame (maior = mais rápido). */
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const [display, setDisplay] = useState(() => seededScramble(text));

  useEffect(() => {
    if (reduce) {
      setDisplay(text);
      return;
    }
    if (!inView) return;

    let raf = 0;
    let frame = 0;
    const total = text.length;
    const tick = () => {
      frame++;
      const revealed = Math.floor((frame * speed) / 3);
      let out = "";
      for (let i = 0; i < total; i++) {
        if (text[i] === " ") {
          out += " ";
        } else if (i < revealed) {
          out += text[i];
        } else {
          out += POOL[Math.floor(Math.random() * POOL.length)];
        }
      }
      setDisplay(out);
      if (revealed < total) {
        raf = requestAnimationFrame(tick);
      } else {
        setDisplay(text);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, text, speed]);

  const Tag = as;
  return (
    <Tag ref={ref as React.Ref<HTMLSpanElement & HTMLDivElement>} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>{display}</span>
    </Tag>
  );
}
