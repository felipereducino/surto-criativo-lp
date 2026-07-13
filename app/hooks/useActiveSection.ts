"use client";

import { useEffect, useState } from "react";

/**
 * Retorna o id da seção atualmente ativa. Um único IntersectionObserver observa
 * todas as `<section id>`; a `rootMargin` cria uma faixa fina no meio da tela e
 * a seção que a cruza vira a ativa.
 */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState("");
  const key = ids.join(",");

  useEffect(() => {
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
