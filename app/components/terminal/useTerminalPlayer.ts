"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import type { RenderLine, TerminalEvent } from "./types";

// Timings (ms) por tipo de evento.
const CHAR_MS = 26; // por caractere digitado
const CMD_TAIL = 280; // respiro após terminar de digitar um comando
const OUTPUT_MS = 220;
const STAGE_MS = 300;
const SPIN_MS = 780; // spinner braille antes do ✓
const TASK_TAIL = 180;
const PROGRESS_MS = 1000;
const PROGRESS_TAIL = 160;
const HOLD_MS = 3600; // segura o estado final antes de reiniciar
const FADE_MS = 450; // fade-out no fim do hold

type Compiled = { ev: TerminalEvent; start: number; dur: number };

function textLen(segments: { text: string }[]): number {
  return segments.reduce((n, s) => n + s.text.length, 0);
}

function compile(script: TerminalEvent[]): { items: Compiled[]; total: number } {
  let t = 0;
  const items = script.map((ev) => {
    let dur = 0;
    switch (ev.kind) {
      case "command":
        dur = textLen(ev.segments) * CHAR_MS + CMD_TAIL;
        break;
      case "output":
        dur = OUTPUT_MS;
        break;
      case "stage":
        dur = STAGE_MS;
        break;
      case "task":
        dur = SPIN_MS + TASK_TAIL;
        break;
      case "progress":
        dur = PROGRESS_MS + PROGRESS_TAIL;
        break;
      case "wait":
        dur = ev.ms;
        break;
    }
    const item: Compiled = { ev, start: t, dur };
    t += dur;
    return item;
  });
  return { items, total: t };
}

function fmtTs(ms: number): string {
  return `+${(ms / 1000).toFixed(1)}s`;
}

/** Deriva as linhas visíveis para o instante `t` (clampado ao total). */
function deriveLines(items: Compiled[], t: number): RenderLine[] {
  const lines: RenderLine[] = [];
  for (let i = 0; i < items.length; i++) {
    const it = items[i];
    if (it.start > t) break;
    const local = t - it.start;
    const ts = fmtTs(it.start);
    const ev = it.ev;
    switch (ev.kind) {
      case "wait":
        break;
      case "command": {
        const full = textLen(ev.segments);
        const typed = Math.min(full, Math.floor(local / CHAR_MS));
        lines.push({ id: i, kind: "command", segments: ev.segments, typed, caret: local < it.dur, ts });
        break;
      }
      case "output":
        lines.push({ id: i, kind: "output", segments: ev.segments, ts });
        break;
      case "stage":
        lines.push({ id: i, kind: "stage", label: ev.label, accent: ev.accent, ts });
        break;
      case "task":
        lines.push({
          id: i,
          kind: "task",
          segments: ev.segments,
          status: ev.status ?? "ok",
          spinning: local < SPIN_MS,
          ts,
        });
        break;
      case "progress":
        lines.push({ id: i, kind: "progress", label: ev.label, value: Math.min(1, local / PROGRESS_MS), ts });
        break;
    }
  }
  return lines;
}

export type TerminalState = { lines: RenderLine[]; opacity: number };

/**
 * Deriva o estado do terminal a partir de um relógio virtual. Pausa = congelar
 * o relógio (nenhum avanço enquanto `active` é falso). Loop = ao passar do
 * total + hold, reinicia. reduced-motion = estado final imediato, sem loop.
 */
export function useTerminalPlayer(script: TerminalEvent[], active: boolean): TerminalState {
  const reduce = useReducedMotion();
  const { items, total } = useMemo(() => compile(script), [script]);
  const tRef = useRef(0);
  // Inicial SEMPRE vazio (igual ao SSR) — o `reduce` só entra no effect, pós-mount,
  // para não divergir do markup do servidor (evita hydration mismatch).
  const [state, setState] = useState<TerminalState>({ lines: [], opacity: 1 });

  useEffect(() => {
    if (reduce) {
      setState({ lines: deriveLines(items, total), opacity: 1 });
      return;
    }
    if (!active) return; // congela no estado atual

    const loopEnd = total + HOLD_MS;
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      let t = tRef.current + dt;
      if (t >= loopEnd) t = 0;
      tRef.current = t;

      const visible = Math.min(t, total);
      const opacity = t > loopEnd - FADE_MS ? Math.max(0, (loopEnd - t) / FADE_MS) : 1;
      setState({ lines: deriveLines(items, visible), opacity });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [active, reduce, items, total]);

  return state;
}
