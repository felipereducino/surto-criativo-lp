"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import { accentVar } from "../../lib/accents";
import { NODES, EDGES } from "./diagram.data";
import { buildAdjacency, edgePath, nodeMap } from "./geometry";
import { NodeIcon } from "./NodeIcon";
import type { ArchEdge, ArchNode } from "./types";

const H = { w: 160, h: 90 };
const V = { w: 100, h: 180 };

export function CloudArchitectureDiagram() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0 });

  const [mounted, setMounted] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 639px)");
    const upd = () => setIsMobile(mq.matches);
    upd();
    mq.addEventListener("change", upd);
    return () => mq.removeEventListener("change", upd);
  }, []);

  const nodes = useMemo(() => nodeMap(NODES), []);
  const adj = useMemo(() => buildAdjacency(EDGES), []);

  const vb = isMobile ? V : H;
  const S = isMobile
    ? { R: 6, ICON: 7, DY: 4.6, FS: 3.8, PKT: 1.3 }
    : { R: 7, ICON: 8, DY: 5, FS: 4, PKT: 1.4 };
  const coord = (n: ArchNode) => (isMobile ? { x: n.mx, y: n.my } : { x: n.x, y: n.y });
  const packetsOn = mounted && inView && !reduce && !isMobile;

  const activeNode = active ? nodes[active] : null;

  return (
    <div ref={ref}>
      <div className="glass glow-brand border-gradient relative overflow-hidden rounded-2xl">
        <div className={`relative ${isMobile ? "aspect-[5/9]" : "aspect-video"}`}>
          {mounted && (
            <svg
              viewBox={`0 0 ${vb.w} ${vb.h}`}
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-label="Diagrama de arquitetura em nuvem: cliente, CDN, API gateway, microsserviços, event bus, workers, IA, bancos de dados e observabilidade."
              onPointerLeave={() => setActive(null)}
            >
              {/* Arestas */}
              <g>
                {EDGES.map((e) => {
                  const d = edgePath(coord(nodes[e.from]), coord(nodes[e.to]), e.curve ?? 0);
                  const isAdj = active != null && (e.from === active || e.to === active);
                  const opacity = active
                    ? isAdj
                      ? 0.95
                      : 0.1
                    : e.telemetry
                      ? 0.28
                      : 0.5;
                  return (
                    <path
                      key={e.id}
                      id={`path-${e.id}`}
                      d={d}
                      fill="none"
                      stroke={e.telemetry ? "var(--muted)" : accentVar(e.accent ?? "blue")}
                      strokeWidth={e.telemetry ? 0.4 : isAdj ? 1.3 : 0.8}
                      strokeDasharray={e.dashed ? (e.telemetry ? "1.4 2.4" : "3 3") : undefined}
                      strokeLinecap="round"
                      opacity={opacity}
                      style={{ transition: "opacity .3s ease, stroke-width .3s ease" }}
                    />
                  );
                })}
              </g>

              {/* Pacotes (SMIL animateMotion sobre o mesmo `d`) — desktop, em view, sem reduced */}
              {packetsOn && (
                <g aria-hidden>
                  {EDGES.filter((e) => e.packets).map((e, i) => {
                    const isAdj = active != null && (e.from === active || e.to === active);
                    const dim = active != null && !isAdj;
                    const dur = 2.2 + (i % 4) * 0.35;
                    const delay = (i * 0.45) % 2.2;
                    return (
                      <circle
                        key={e.id}
                        r={S.PKT}
                        fill={accentVar(e.accent ?? "cyan")}
                        opacity={dim ? 0.12 : 0.95}
                        style={{ transition: "opacity .3s ease" }}
                      >
                        <animateMotion
                          dur={`${dur}s`}
                          begin={`${delay}s`}
                          repeatCount="indefinite"
                          rotate="0"
                        >
                          <mpath xlinkHref={`#path-${e.id}`} />
                        </animateMotion>
                      </circle>
                    );
                  })}
                </g>
              )}

              {/* Nós */}
              <g>
                {NODES.map((n) => {
                  const p = coord(n);
                  const isActiveNode = active === n.id;
                  const nodeAdj =
                    active != null && (isActiveNode || adj[active]?.has(n.id));
                  const nodeOpacity = active ? (nodeAdj ? 1 : 0.28) : 1;
                  return (
                    <m.g
                      key={n.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`${n.label}: ${n.tech}`}
                      onHoverStart={() => setActive(n.id)}
                      onHoverEnd={() => setActive(null)}
                      onTap={() => setActive(isActiveNode ? null : n.id)}
                      onFocus={() => setActive(n.id)}
                      onBlur={() => setActive(null)}
                      animate={{ scale: !reduce && isActiveNode ? 1.05 : 1 }}
                      transition={{ duration: 0.2 }}
                      style={{
                        color: accentVar(n.accent),
                        opacity: nodeOpacity,
                        transformBox: "view-box",
                        transformOrigin: `${p.x}px ${p.y}px`,
                        cursor: "pointer",
                        outline: "none",
                        transition: "opacity .3s ease",
                      }}
                    >
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={S.R}
                        fill="var(--surface)"
                        stroke="currentColor"
                        strokeWidth={isActiveNode ? 1.4 : 1}
                        style={{
                          filter: isActiveNode ? "drop-shadow(0 0 3px currentColor)" : undefined,
                        }}
                      />
                      <NodeIcon name={n.icon} x={p.x - S.ICON / 2} y={p.y - S.ICON / 2} size={S.ICON} />
                      <text
                        x={p.x}
                        y={p.y + S.R + S.DY}
                        textAnchor="middle"
                        fontSize={S.FS}
                        style={{ fill: "var(--secondary)", fontWeight: 500 }}
                      >
                        {n.label}
                      </text>
                    </m.g>
                  );
                })}
              </g>
            </svg>
          )}

          {/* Tooltip HTML overlay (posição via % do viewBox — não foreignObject) */}
          {activeNode && (
            <div
              className="glass pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] whitespace-nowrap rounded-lg px-2.5 py-1.5 text-center shadow-lg"
              style={{
                left: `${(coord(activeNode).x / vb.w) * 100}%`,
                top: `${(coord(activeNode).y / vb.h) * 100}%`,
              }}
            >
              <div className="text-xs font-semibold text-foreground">{activeNode.label}</div>
              <div className="font-mono text-[10px] text-muted">{activeNode.tech}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
