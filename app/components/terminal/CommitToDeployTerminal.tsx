"use client";

import { useEffect, useRef } from "react";
import { useInView } from "motion/react";
import { accentVar } from "../../lib/accents";
import type { RenderLine, Segment } from "./types";
import { PIPELINE_SCRIPT } from "./pipeline.script";
import { useTerminalPlayer } from "./useTerminalPlayer";
import { TerminalWindow } from "./TerminalWindow";
import { Spinner } from "./Spinner";
import { ProgressBar } from "./ProgressBar";

/** Renderiza os segmentos até `limit` caracteres (para o efeito typewriter). */
function Segments({ segments, limit }: { segments: Segment[]; limit?: number }) {
  let remaining = limit ?? Infinity;
  return (
    <>
      {segments.map((s, i) => {
        if (remaining <= 0) return null;
        const text = remaining < s.text.length ? s.text.slice(0, remaining) : s.text;
        remaining -= text.length;
        return (
          <span
            key={i}
            className={`${s.dim ? "text-muted" : ""} ${s.bold ? "font-semibold" : ""}`}
            style={s.accent ? { color: accentVar(s.accent) } : undefined}
          >
            {text}
          </span>
        );
      })}
    </>
  );
}

function Line({ line }: { line: RenderLine }) {
  const ts = (
    <span className="ml-auto hidden shrink-0 pl-4 tabular-nums text-muted/70 sm:inline">
      {line.ts}
    </span>
  );

  switch (line.kind) {
    case "command":
      return (
        <div className="flex items-baseline">
          <span className="mr-2 select-none text-cyan">$</span>
          <span className="min-w-0">
            <Segments segments={line.segments} limit={line.typed} />
            {line.caret && <span className="ml-0.5 inline-block animate-pulse text-foreground">▋</span>}
          </span>
          {ts}
        </div>
      );
    case "output":
      return (
        <div className="flex items-baseline pl-4">
          <span className="min-w-0">
            <Segments segments={line.segments} />
          </span>
          {ts}
        </div>
      );
    case "stage":
      return (
        <div className="mt-2 flex items-baseline gap-2">
          <span
            className="rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider"
            style={{
              color: accentVar(line.accent),
              background: `color-mix(in srgb, ${accentVar(line.accent)} 14%, transparent)`,
            }}
          >
            {line.label}
          </span>
          {ts}
        </div>
      );
    case "task":
      return (
        <div className="flex items-baseline pl-4">
          <span className="mr-2 w-3 shrink-0">
            {line.spinning ? (
              <Spinner />
            ) : (
              <span style={{ color: accentVar(line.status === "fail" ? "pink" : line.status === "warn" ? "yellow" : "cyan") }}>
                {line.status === "fail" ? "✗" : "✓"}
              </span>
            )}
          </span>
          <span className="min-w-0 whitespace-pre">
            <Segments segments={line.segments} />
          </span>
          {ts}
        </div>
      );
    case "progress":
      return (
        <div className="flex items-baseline pl-4">
          <ProgressBar value={line.value} label={line.label} />
          {ts}
        </div>
      );
  }
}

export function CommitToDeployTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  // Ativo enquanto qualquer parte estiver visível (pausa fora da tela e resume).
  const inView = useInView(ref, { amount: 0 });
  const { lines, opacity } = useTerminalPlayer(PIPELINE_SCRIPT, inView);

  // Auto-scroll para a última linha.
  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines.length]);

  return (
    <div ref={ref}>
      <TerminalWindow>
        <div
          ref={scrollRef}
          className="absolute inset-0 overflow-y-auto p-4 font-mono text-[11px] leading-relaxed text-secondary sm:text-xs"
          style={{ opacity }}
        >
          <div className="flex min-h-full flex-col justify-end gap-0.5">
            {lines.map((line) => (
              <Line key={line.id} line={line} />
            ))}
          </div>
        </div>
      </TerminalWindow>
    </div>
  );
}
