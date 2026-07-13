"use client";

import { useEffect, useState } from "react";
import { Logo } from "../ui/Logo";

/**
 * Overlay de "inicialização do sistema" que cobre o Hero no primeiro load e
 * revela a página com um fade. A VISIBILIDADE é decidida por CSS via
 * `html[data-boot="pending"]` (setado pelo bootInitScript antes do paint) —
 * o React sempre renderiza o mesmo markup, então não há mismatch de hidratação
 * nem render condicional. Aqui só dirigimos a barra de progresso e, ao concluir,
 * removemos o atributo (dispara o fade-out) e gravamos a flag de sessão.
 *
 * LCP: duração curta com reveal por min(load, teto ~900ms); reduced-motion e
 * visitas repetidas nem chegam aqui (o atributo não é setado).
 */
export function BootSequence() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = document.documentElement;
    if (el.getAttribute("data-boot") !== "pending") return;

    let raf = 0;
    let done = false;
    let exitTimer = 0;
    const start = performance.now();
    const MIN = 550; // tempo mínimo visível para não "piscar"
    const MAX = 900; // teto absoluto até revelar (proteção de LCP)

    let loaded = document.readyState === "complete";
    const onLoad = () => {
      loaded = true;
    };
    if (!loaded) window.addEventListener("load", onLoad, { once: true });

    const finish = () => {
      if (done) return;
      done = true;
      setProgress(1);
      // deixa a barra chegar visualmente a 100% antes de revelar
      exitTimer = window.setTimeout(() => {
        try {
          sessionStorage.setItem("sc-boot", "1");
        } catch {
          /* sessionStorage indisponível — segue sem persistir */
        }
        el.removeAttribute("data-boot"); // CSS faz o fade-out
      }, 180);
    };

    const tick = (t: number) => {
      const elapsed = t - start;
      setProgress(Math.min(0.92, elapsed / MAX));
      if ((loaded && elapsed >= MIN) || elapsed >= MAX) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(exitTimer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div id="boot-overlay" aria-hidden>
      {/* scanlines sutis */}
      <div className="boot-scanlines pointer-events-none absolute inset-0" />
      {/* glow radial da marca */}
      <div className="bg-gradient-brand-soft pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-3xl" />

      <div className="relative flex w-64 max-w-[70vw] flex-col items-center gap-7">
        <Logo height={30} priority />
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-border/70">
          <div
            className="bg-gradient-brand h-full rounded-full"
            style={{ width: `${progress * 100}%`, transition: "width 140ms linear" }}
          />
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
          Inicializando sistema
        </div>
      </div>
    </div>
  );
}
