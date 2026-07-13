"use client";

import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

const STATS: Stat[] = [
  { value: 120, suffix: "+", label: "Produtos entregues" },
  { value: 99.98, decimals: 2, suffix: "%", label: "Uptime médio" },
  { value: 40, suffix: "+", label: "Especialistas" },
  { value: 12, suffix: "M+", label: "Requisições por dia" },
];

function useCountUp(target: number, decimals: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    if (reduce) {
      raf = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(raf);
    }
    const duration = 1600;
    let startTime = 0;
    const tick = (t: number) => {
      if (!startTime) startTime = t;
      const p = Math.min(1, (t - startTime) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(target * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, active]);

  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

function StatCard({ stat, active }: { stat: Stat; active: boolean }) {
  const display = useCountUp(stat.value, stat.decimals ?? 0, active);
  return (
    <div className="text-center sm:text-left">
      <div className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
        {stat.prefix}
        <span className="text-gradient">{display}</span>
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm text-muted">{stat.label}</div>
    </div>
  );
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative border-y border-border/60 bg-surface/30">
      <div
        ref={ref}
        className="mx-auto grid w-full max-w-7xl grid-cols-2 gap-8 px-6 py-14 sm:py-16 lg:grid-cols-4"
      >
        {STATS.map((stat) => (
          <StatCard key={stat.label} stat={stat} active={active} />
        ))}
      </div>
    </section>
  );
}
