import type { NodeIconName } from "./types";

const PATHS: Record<NodeIconName, React.ReactNode> = {
  client: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
    </>
  ),
  edge: <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.6 1.5A3.5 3.5 0 0 0 6.5 19z" />,
  gateway: (
    <>
      <polyline points="9 7 4 12 9 17" />
      <polyline points="15 7 20 12 15 17" />
    </>
  ),
  service: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M9 9h6v6H9z" />
    </>
  ),
  bus: (
    <>
      <path d="M3 8h18M3 12h18M3 16h18" />
      <circle cx="7" cy="8" r="0.6" fill="currentColor" />
      <circle cx="13" cy="12" r="0.6" fill="currentColor" />
      <circle cx="17" cy="16" r="0.6" fill="currentColor" />
    </>
  ),
  worker: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </>
  ),
  db: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
    </>
  ),
  cache: <path d="M13 2 4 14h6l-1 8 9-12h-6z" />,
  ai: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  observ: (
    <>
      <path d="M3 3v18h18" />
      <polyline points="6 15 10 10 13 13 18 6" />
    </>
  ),
};

/**
 * Ícone de nó do diagrama, no estilo do Services.Icon (stroke 1.8, currentColor).
 * Renderizado como SVG aninhado posicionado/escalado dentro do viewBox principal.
 */
export function NodeIcon({
  name,
  x,
  y,
  size,
}: {
  name: NodeIconName;
  x: number;
  y: number;
  size: number;
}) {
  return (
    <svg
      x={x}
      y={y}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      overflow="visible"
    >
      {PATHS[name]}
    </svg>
  );
}
