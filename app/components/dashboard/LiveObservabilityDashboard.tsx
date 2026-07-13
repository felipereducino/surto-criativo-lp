"use client";

import { useEffect, useRef, useState } from "react";
import { m, useInView, useReducedMotion } from "motion/react";
import { accentVar, type AccentToken } from "../../lib/accents";
import { EASE_OUT } from "../motion/variants";
import { Sparkline } from "./Sparkline";

type Kpi = {
  key: string;
  label: string;
  baseline: number;
  amp: number;
  accent: AccentToken;
  fmt: (v: number) => string;
};

const KPIS: Kpi[] = [
  { key: "rps", label: "Requisições / s", baseline: 12420, amp: 210, accent: "cyan", fmt: (v) => `${(v / 1000).toFixed(1)}k` },
  { key: "p99", label: "Latência p99", baseline: 43, amp: 6, accent: "sky", fmt: (v) => `${Math.round(v)} ms` },
  { key: "uptime", label: "Uptime", baseline: 99.98, amp: 0.015, accent: "violet", fmt: (v) => `${v.toFixed(2)}%` },
];

const BARS: { label: string; value: number; accent: AccentToken }[] = [
  { label: "us-east-1", value: 0.72, accent: "cyan" },
  { label: "eu-west-1", value: 0.49, accent: "violet" },
  { label: "sa-east-1", value: 0.63, accent: "orange" },
];

const N = 28;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seededSeries(seed: number, baseline: number, amp: number): number[] {
  const r = mulberry32(seed);
  return Array.from({ length: N }, () => baseline + (r() - 0.5) * 2 * amp);
}

function initialSeries(): Record<string, number[]> {
  const s: Record<string, number[]> = {};
  KPIS.forEach((k, i) => (s[k.key] = seededSeries(1009 + i * 37, k.baseline, k.amp)));
  return s;
}

function baselineMap(): Record<string, number> {
  const m: Record<string, number> = {};
  KPIS.forEach((k) => (m[k.key] = k.baseline));
  return m;
}

function zeroMap(): Record<string, number> {
  const m: Record<string, number> = {};
  KPIS.forEach((k) => (m[k.key] = 0));
  return m;
}

export function LiveObservabilityDashboard() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0 });
  const active = inView && !reduce;

  const [display, setDisplay] = useState<Record<string, number>>(zeroMap);
  const [series, setSeries] = useState<Record<string, number[]>>(initialSeries);
  const targetRef = useRef<Record<string, number>>(baselineMap());

  useEffect(() => {
    if (reduce) {
      // estado final estático
      setDisplay(baselineMap());
      setSeries(initialSeries());
      return;
    }
    if (!active) return;

    let raf = 0;
    // Lerp suave display→target (conta de 0 até baseline na entrada e depois
    // acompanha o jitter ao vivo).
    const frame = () => {
      setDisplay((prev) => {
        const next: Record<string, number> = {};
        for (const k of KPIS) {
          const t = targetRef.current[k.key];
          next[k.key] = prev[k.key] + (t - prev[k.key]) * 0.08;
        }
        return next;
      });
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    // Novos pontos ao vivo.
    const interval = window.setInterval(() => {
      for (const k of KPIS) {
        targetRef.current[k.key] = k.baseline + (Math.random() - 0.5) * 2 * k.amp;
      }
      setSeries((prev) => {
        const ns: Record<string, number[]> = {};
        for (const k of KPIS) {
          ns[k.key] = [...prev[k.key].slice(1), targetRef.current[k.key]];
        }
        return ns;
      });
    }, 850);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(interval);
    };
  }, [active, reduce]);

  const barsShown = reduce || active;

  return (
    <div ref={ref}>
      <div className="glass glow-brand border-gradient overflow-hidden rounded-2xl">
        {/* header */}
        <div className="flex items-center gap-2 border-b border-border/60 bg-surface/40 px-4 py-3">
          <span className="relative flex h-2.5 w-2.5">
            {/* animate-ping é animação CSS → o @media reduced-motion já a congela;
                sem branch JS aqui para não divergir do SSR (hydration). */}
            <span
              className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75"
              style={{ background: accentVar("cyan") }}
            />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full" style={{ background: accentVar("cyan") }} />
          </span>
          <span className="font-mono text-xs text-muted">surto-api · produção · ao vivo</span>
        </div>

        <div className="grid gap-4 p-4 sm:p-5">
          {/* KPIs */}
          <div className="grid grid-cols-3 gap-3">
            {KPIS.map((k) => (
              <div key={k.key} className="rounded-xl border border-border/60 bg-surface/30 p-3">
                <div className="truncate text-[11px] text-muted">{k.label}</div>
                <div
                  className="mt-1 text-lg font-semibold tabular-nums tracking-tight sm:text-2xl"
                  style={{ color: accentVar(k.accent) }}
                >
                  {k.fmt(display[k.key])}
                </div>
                <div className="mt-1">
                  <Sparkline data={series[k.key]} accent={k.accent} />
                </div>
              </div>
            ))}
          </div>

          {/* Bars — tráfego por região */}
          <div className="rounded-xl border border-border/60 bg-surface/30 p-3">
            <div className="mb-2.5 text-[11px] text-muted">Tráfego por região</div>
            <div className="flex flex-col gap-2.5">
              {BARS.map((b) => (
                <div key={b.label} className="flex items-center gap-3">
                  <span className="w-20 shrink-0 font-mono text-[11px] text-secondary">{b.label}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-border/60">
                    <m.div
                      className="h-full rounded-full"
                      style={{ background: accentVar(b.accent) }}
                      initial={{ width: "0%" }}
                      animate={{ width: barsShown ? `${b.value * 100}%` : "0%" }}
                      transition={{ duration: reduce ? 0 : 0.9, ease: EASE_OUT }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right text-[11px] tabular-nums text-muted">
                    {Math.round(b.value * 100)}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
