import type { ArchEdge, ArchNode } from "./types";

export type Point = { x: number; y: number };

/**
 * Caminho SVG de uma aresta. Com `curve`, desloca o ponto de controle
 * perpendicular ao segmento (Bézier quadrática) para um traçado elegante.
 */
export function edgePath(a: Point, b: Point, curve = 0): string {
  if (!curve) return `M ${a.x} ${a.y} L ${b.x} ${b.y}`;
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const px = -dy / len;
  const py = dx / len;
  const cx = mx + px * curve;
  const cy = my + py * curve;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
}

/** Mapa id→node para lookups. */
export function nodeMap(nodes: ArchNode[]): Record<string, ArchNode> {
  const map: Record<string, ArchNode> = {};
  for (const n of nodes) map[n.id] = n;
  return map;
}

/** Adjacência não-direcionada: id → set de ids vizinhos. */
export function buildAdjacency(edges: ArchEdge[]): Record<string, Set<string>> {
  const adj: Record<string, Set<string>> = {};
  const add = (a: string, b: string) => {
    (adj[a] ??= new Set()).add(b);
  };
  for (const e of edges) {
    add(e.from, e.to);
    add(e.to, e.from);
  }
  return adj;
}
