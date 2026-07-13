"use client";

import { useEffect, useState } from "react";

/**
 * `true` quando o dispositivo tem um ponteiro fino e preciso (mouse/trackpad).
 * SSR-safe: retorna `false` no server e no primeiro paint, evitando mismatch de
 * hidratação — as camadas gated (cursor, tilt, magnético) só montam client-side.
 */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return fine;
}
