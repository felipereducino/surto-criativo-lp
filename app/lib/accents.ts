/**
 * Tokens de acento da marca (espelham as CSS vars `--accent-*` de globals.css,
 * idênticas em dark/light). Usados por terminal, diagrama e dashboard para
 * colorir a partir de dados puros sem hardcode de hex.
 */
export type AccentToken =
  | "cyan"
  | "sky"
  | "blue"
  | "violet"
  | "purple"
  | "pink"
  | "orange"
  | "yellow";

/** `accentVar("cyan")` → `"var(--accent-cyan)"`. */
export function accentVar(token: AccentToken): string {
  return `var(--accent-${token})`;
}
