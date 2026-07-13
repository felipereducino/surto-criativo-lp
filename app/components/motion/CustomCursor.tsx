"use client";

import { useEffect, useState } from "react";
import { m, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useFinePointer } from "../../hooks/useFinePointer";

const INTERACTIVE = '[data-cursor="hover"], a, button';

// Seta = ícone "mouse-pointer" (Lucide). Renderizada em SIZE px sobre viewBox 24;
// a ponta (hotspot) do path fica em (4.04, 4.69) → convertida para px abaixo, de
// modo que a PONTA caia exatamente sobre (clientX, clientY).
const SIZE = 26;
const K = SIZE / 24;
const TIP_X = 4.037 * K;
const TIP_Y = 4.688 * K;

/**
 * Cursor da marca: uma seta de ponteiro preenchida com o gradiente Surto Criativo,
 * contorno em `--foreground` (contrasta sempre, em dark e light) e leve sombra.
 * A seta segue o ponteiro SEM atraso (precisa como um cursor de verdade); um halo
 * de marca com trilha suave floresce sobre elementos interativos, onde a seta
 * também cresce e, havendo `data-cursor-label`, exibe o rótulo.
 *
 * O cursor nativo só é escondido pós-montagem via `.has-custom-cursor` no <html>,
 * e apenas em ponteiro fino sem reduced-motion — sem JS/touch/reduced ele fica.
 *
 * Hidratação: `useFinePointer()` é `false` no server e no 1º render → retorna
 * `null` em ambos (markup idêntico); tudo mais ocorre pós-montagem.
 */
export function CustomCursor() {
  const fine = useFinePointer();
  const reduce = useReducedMotion();
  const active = fine && !reduce;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  // Halo com leve trilha (spring); a seta usa x/y diretos (precisão total).
  const haloX = useSpring(x, { stiffness: 500, damping: 30, mass: 0.4 });
  const haloY = useSpring(y, { stiffness: 500, damping: 30, mass: 0.4 });

  const [hover, setHover] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!active) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null;
      setHover(Boolean(t?.closest?.(INTERACTIVE)));
      const labelEl = t?.closest?.("[data-cursor-label]");
      setLabel(labelEl?.getAttribute("data-cursor-label") ?? "");
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [active, x, y]);

  useEffect(() => {
    if (!active) return;
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");
    return () => root.classList.remove("has-custom-cursor");
  }, [active]);

  if (!active) return null;

  const showLabel = hover && label !== "";

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[70]"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .2s ease" }}
    >
      {/* Halo de marca — trilha suave; floresce sobre elementos interativos. */}
      <m.div className="fixed left-0 top-0" style={{ x: haloX, y: haloY }}>
        <m.div
          className="absolute rounded-full"
          style={{
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            background:
              "radial-gradient(circle, color-mix(in srgb, var(--accent-violet) 60%, transparent) 0%, color-mix(in srgb, var(--accent-cyan) 30%, transparent) 45%, transparent 72%)",
            filter: "blur(3px)",
          }}
          initial={false}
          animate={{ scale: hover ? 1 : 0.25, opacity: hover ? 0.85 : 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 22 }}
        />
      </m.div>

      {/* Seta gradiente (o cursor) + rótulo — seguem o ponteiro sem atraso. */}
      <m.div className="fixed left-0 top-0" style={{ x, y }}>
        <m.div
          className="absolute left-0 top-0"
          style={{ transformOrigin: "top left" }}
          animate={{ scale: hover ? 1.18 : 1 }}
          transition={{ type: "spring", stiffness: 420, damping: 26 }}
        >
          <svg
            width={SIZE}
            height={SIZE}
            viewBox="0 0 24 24"
            style={{
              display: "block",
              marginLeft: -TIP_X,
              marginTop: -TIP_Y,
              overflow: "visible",
              filter: "drop-shadow(0 2px 4px rgba(0,0,0,.45))",
            }}
          >
            <defs>
              <linearGradient id="sc-cursor-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#00e8c3" />
                <stop offset="20%" stopColor="#27d7f9" />
                <stop offset="40%" stopColor="#5389ff" />
                <stop offset="55%" stopColor="#7b61ff" />
                <stop offset="70%" stopColor="#c55bff" />
                <stop offset="85%" stopColor="#ff5fc7" />
                <stop offset="100%" stopColor="#ff8a4d" />
              </linearGradient>
            </defs>
            <path
              d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"
              fill="url(#sc-cursor-grad)"
              stroke="var(--foreground)"
              strokeWidth={1.5}
              strokeLinejoin="round"
              style={{ paintOrder: "stroke" }}
            />
          </svg>
        </m.div>

        {/* Rótulo — camada sólida, alto contraste, abaixo da ponta. */}
        <span
          className="absolute whitespace-nowrap rounded-md px-2 py-[3px] font-mono text-[11px] font-medium shadow-sm"
          style={{
            left: 10,
            top: 24,
            background: "var(--foreground)",
            color: "var(--background)",
            opacity: showLabel ? 1 : 0,
            transform: showLabel ? "translateY(0)" : "translateY(4px)",
            transition: "opacity .15s ease, transform .15s ease",
          }}
        >
          {label}
        </span>
      </m.div>
    </div>
  );
}
