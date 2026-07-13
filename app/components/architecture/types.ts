import type { AccentToken } from "../../lib/accents";

export type { AccentToken };

export type NodeIconName =
  | "client"
  | "edge"
  | "gateway"
  | "service"
  | "bus"
  | "worker"
  | "db"
  | "cache"
  | "ai"
  | "observ";

export type ArchNode = {
  id: string;
  label: string;
  tech: string;
  icon: NodeIconName;
  accent: AccentToken;
  /** Coordenadas no layout horizontal (desktop), viewBox 160×90. */
  x: number;
  y: number;
  /** Coordenadas no layout vertical (mobile), viewBox 100×180. */
  mx: number;
  my: number;
  group?: string;
};

export type ArchEdge = {
  id: string;
  from: string;
  to: string;
  accent?: AccentToken;
  /** Assíncrona (event-driven) → traço tracejado. */
  dashed?: boolean;
  /** Recebe pacotes animados (fluxo ao vivo). */
  packets?: boolean;
  /** Curvatura perpendicular ao segmento (0 = reta). */
  curve?: number;
  /** Linha fina de telemetria (→ observabilidade), sempre esmaecida. */
  telemetry?: boolean;
};
