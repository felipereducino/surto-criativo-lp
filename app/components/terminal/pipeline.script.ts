import type { TerminalEvent } from "./types";

/**
 * Roteiro "do commit ao deploy". Highlight por convenção:
 * binário=orange · flags=dim · paths=sky · sucesso=cyan · warn=yellow.
 */
export const PIPELINE_SCRIPT: TerminalEvent[] = [
  {
    kind: "command",
    segments: [
      { text: "git", accent: "orange", bold: true },
      { text: " push " },
      { text: "origin main", accent: "sky" },
    ],
  },
  { kind: "output", segments: [{ text: "Enumerando objetos: 48, concluído.", dim: true }] },
  { kind: "wait", ms: 260 },

  { kind: "stage", label: "CI · Build", accent: "violet" },
  { kind: "task", segments: [{ text: "npm", accent: "orange" }, { text: " ci " }, { text: "· deps em cache", dim: true }] },
  { kind: "progress", label: "Compilando bundle" },
  { kind: "task", segments: [{ text: "Lint & typecheck " }, { text: "· 0 erros", dim: true }] },

  { kind: "stage", label: "CI · Testes", accent: "sky" },
  { kind: "task", segments: [{ text: "Testes unitários  " }, { text: "312 passaram", accent: "cyan" }] },
  { kind: "task", segments: [{ text: "Testes e2e        " }, { text: "28 passaram", accent: "cyan" }] },
  { kind: "wait", ms: 260 },

  {
    kind: "command",
    segments: [
      { text: "kubectl", accent: "orange", bold: true },
      { text: " apply " },
      { text: "-f", dim: true },
      { text: " " },
      { text: "k8s/", accent: "sky" },
    ],
  },
  {
    kind: "output",
    segments: [
      { text: "deployment.apps/", dim: true },
      { text: "surto-api", accent: "sky" },
      { text: " configurado", dim: true },
    ],
  },

  { kind: "stage", label: "Deploy · Kubernetes", accent: "purple" },
  { kind: "progress", label: "Rollout surto-api" },
  { kind: "task", segments: [{ text: "Health " }, { text: "/healthz", accent: "sky" }, { text: " → " }, { text: "200", accent: "cyan" }] },
  { kind: "wait", ms: 300 },

  {
    kind: "output",
    segments: [
      { text: "✔ ", accent: "cyan" },
      { text: "Deploy concluído em 1m12s ", accent: "cyan", bold: true },
      { text: "· v2.4.0 → prod", dim: true },
    ],
  },
];
