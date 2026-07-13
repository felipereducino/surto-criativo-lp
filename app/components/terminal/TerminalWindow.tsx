import type { ReactNode } from "react";

/**
 * Moldura de terminal: frame glass com titlebar (3 "traffic lights") e corpo
 * em `aspect-video` (casa com o banner original e evita CLS). O conteúdo rola
 * internamente.
 */
export function TerminalWindow({
  title = "surto-ci — deploy",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="glass glow-brand border-gradient overflow-hidden rounded-2xl">
      <div className="flex items-center gap-2 border-b border-border/60 bg-surface/40 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-muted">{title}</span>
      </div>
      <div className="relative aspect-video w-full">{children}</div>
    </div>
  );
}
