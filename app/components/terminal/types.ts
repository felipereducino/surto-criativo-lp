import type { AccentToken } from "../../lib/accents";

export type { AccentToken };

export type TaskStatus = "ok" | "warn" | "fail";

/** Trecho de texto com destaque opcional (highlight de syntax do terminal). */
export type Segment = {
  text: string;
  accent?: AccentToken;
  dim?: boolean;
  bold?: boolean;
};

/** Roteiro declarativo do pipeline — dados puros, sem "use client". */
export type TerminalEvent =
  | { kind: "command"; segments: Segment[] }
  | { kind: "output"; segments: Segment[] }
  | { kind: "stage"; label: string; accent: AccentToken }
  | { kind: "task"; segments: Segment[]; status?: TaskStatus }
  | { kind: "progress"; label: string }
  | { kind: "wait"; ms: number };

/** Linha já resolvida pelo player para um instante `t` da timeline. */
export type RenderLine =
  | { id: number; kind: "command"; segments: Segment[]; typed: number; caret: boolean; ts: string }
  | { id: number; kind: "output"; segments: Segment[]; ts: string }
  | { id: number; kind: "stage"; label: string; accent: AccentToken; ts: string }
  | { id: number; kind: "task"; segments: Segment[]; status: TaskStatus; spinning: boolean; ts: string }
  | { id: number; kind: "progress"; label: string; value: number; ts: string };
