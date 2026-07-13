import type { ArchEdge, ArchNode } from "./types";

/** Topologia casada com o copy: k8s, microsserviços, event-driven, observabilidade. */
export const NODES: ArchNode[] = [
  { id: "client", label: "Cliente", tech: "Web · Mobile", icon: "client", accent: "sky", x: 12, y: 45, mx: 50, my: 12 },
  { id: "edge", label: "CDN / Edge", tech: "Cache de borda", icon: "edge", accent: "cyan", x: 40, y: 45, mx: 50, my: 32 },
  { id: "gateway", label: "API Gateway", tech: "Roteamento · Auth", icon: "gateway", accent: "blue", x: 66, y: 45, mx: 50, my: 52 },
  { id: "auth", label: "Auth", tech: "Serviço · OAuth2", icon: "service", accent: "violet", x: 95, y: 16, mx: 20, my: 74, group: "cluster" },
  { id: "orders", label: "Orders", tech: "Serviço · Kubernetes", icon: "service", accent: "blue", x: 95, y: 45, mx: 50, my: 74, group: "cluster" },
  { id: "payments", label: "Payments", tech: "Serviço · Kubernetes", icon: "service", accent: "purple", x: 95, y: 70, mx: 80, my: 74, group: "cluster" },
  { id: "bus", label: "Event Bus", tech: "Kafka / NATS", icon: "bus", accent: "violet", x: 122, y: 45, mx: 50, my: 96 },
  { id: "workers", label: "Workers", tech: "Consumidores async", icon: "worker", accent: "orange", x: 148, y: 18, mx: 32, my: 116 },
  { id: "ai", label: "IA / Inference", tech: "Modelos · GPU", icon: "ai", accent: "cyan", x: 122, y: 70, mx: 80, my: 116 },
  { id: "postgres", label: "Postgres", tech: "Dados relacionais", icon: "db", accent: "sky", x: 148, y: 45, mx: 32, my: 140 },
  { id: "redis", label: "Redis", tech: "Cache · filas", icon: "cache", accent: "pink", x: 148, y: 68, mx: 68, my: 140 },
  { id: "observ", label: "Observability", tech: "Métricas · traces", icon: "observ", accent: "yellow", x: 66, y: 72, mx: 50, my: 162 },
];

export const EDGES: ArchEdge[] = [
  // Fluxo principal (síncrono, com pacotes)
  { id: "client-edge", from: "client", to: "edge", accent: "cyan", packets: true },
  { id: "edge-gateway", from: "edge", to: "gateway", accent: "blue", packets: true },
  { id: "gateway-auth", from: "gateway", to: "auth", accent: "violet", packets: true, curve: -8 },
  { id: "gateway-orders", from: "gateway", to: "orders", accent: "blue", packets: true },
  { id: "gateway-payments", from: "gateway", to: "payments", accent: "purple", packets: true, curve: 8 },
  { id: "orders-postgres", from: "orders", to: "postgres", accent: "sky", packets: true },
  { id: "workers-postgres", from: "workers", to: "postgres", accent: "orange", packets: true },
  { id: "payments-redis", from: "payments", to: "redis", accent: "pink", packets: true },
  // Assíncrono / event-driven (tracejado, com pacotes)
  { id: "orders-bus", from: "orders", to: "bus", accent: "violet", dashed: true, packets: true },
  { id: "payments-bus", from: "payments", to: "bus", accent: "violet", dashed: true, packets: true },
  { id: "bus-workers", from: "bus", to: "workers", accent: "orange", dashed: true, packets: true, curve: -8 },
  { id: "bus-ai", from: "bus", to: "ai", accent: "cyan", dashed: true, packets: true, curve: 8 },
  // Telemetria → observabilidade (fino, esmaecido, sem pacotes)
  { id: "gateway-observ", from: "gateway", to: "observ", accent: "yellow", dashed: true, telemetry: true },
  { id: "orders-observ", from: "orders", to: "observ", accent: "yellow", dashed: true, telemetry: true },
  { id: "bus-observ", from: "bus", to: "observ", accent: "yellow", dashed: true, telemetry: true },
];
