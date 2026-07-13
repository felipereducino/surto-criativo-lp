"use client";

import { memo, useId } from "react";
import { accentVar, type AccentToken } from "../../lib/accents";

/**
 * Sparkline SVG (linha + área) que preenche a largura disponível. Memoizado por
 * `data` — o pai pode re-renderizar a cada frame (count-up) sem redesenhar aqui;
 * só muda quando a série ganha um ponto novo.
 */
export const Sparkline = memo(function Sparkline({
  data,
  accent,
}: {
  data: number[];
  accent: AccentToken;
}) {
  const gid = useId();
  const W = 100;
  const Hh = 30;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const span = max - min || 1;
  const pts = data.map((v, i) => {
    const x = data.length > 1 ? (i / (data.length - 1)) * W : 0;
    const y = Hh - ((v - min) / span) * (Hh - 5) - 2.5;
    return [x, y] as const;
  });
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"} ${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
  const area = `${line} L ${W} ${Hh} L 0 ${Hh} Z`;

  return (
    <svg viewBox={`0 0 ${W} ${Hh}`} preserveAspectRatio="none" className="h-9 w-full" aria-hidden>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={accentVar(accent)} stopOpacity="0.35" />
          <stop offset="1" stopColor={accentVar(accent)} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path
        d={line}
        fill="none"
        stroke={accentVar(accent)}
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
});
