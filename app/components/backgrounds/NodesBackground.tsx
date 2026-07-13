"use client";

import { useEffect, useRef } from "react";

// Paradas de accent da marca (glow neon no dark).
const ACCENTS = [
  [0, 232, 195], // cyan
  [39, 215, 249], // sky
  [83, 137, 255], // blue
  [123, 97, 255], // violet
  [197, 91, 255], // purple
  [255, 95, 199], // pink
  [255, 138, 77], // orange
];
// Versão escurecida para o tema claro (o blend aditivo lava sobre fundo claro).
const LIGHT_ACCENTS = ACCENTS.map((c) => c.map((v) => Math.round(v * 0.62)));

// PRNG determinístico (mulberry32) — mantém o frame estático estável.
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

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  ci: number; // índice em ACCENTS
};

// Sprite de glow neon pré-renderizado por cor — desenhado com `drawImage`
// (barato) e acumulado via blend aditivo. Evita createRadialGradient por frame.
function makeGlowSprite(color: number[]): HTMLCanvasElement {
  const S = 64;
  const cv = document.createElement("canvas");
  cv.width = S;
  cv.height = S;
  const c = cv.getContext("2d")!;
  const [r, g, b] = color;
  // núcleo quente puxado para o branco → aparência neon.
  const core = [
    Math.round(r + (255 - r) * 0.6),
    Math.round(g + (255 - g) * 0.6),
    Math.round(b + (255 - b) * 0.6),
  ];
  const grad = c.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0.0, `rgba(${core[0]}, ${core[1]}, ${core[2]}, 0.95)`);
  grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, 0.55)`);
  grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, 0.12)`);
  grad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0)`);
  c.fillStyle = grad;
  c.fillRect(0, 0, S, S);
  return cv;
}

export function NodesBackground({
  className = "",
  density = 1,
  interactive = true,
}: {
  className?: string;
  density?: number;
  interactive?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canAttract = interactive && !reduce;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let near: Node[] = [];
    let far: Node[] = [];
    let raf = 0;
    let visible = true;

    const sprites = ACCENTS.map(makeGlowSprite);

    // Ponteiro (coords do viewport) + retângulo do container em cache.
    let rectLeft = 0;
    let rectTop = 0;
    let pointerActive = false;
    let pointerX = 0;
    let pointerY = 0;
    // Deslocamento de parallax suavizado, normalizado em ~[-0.5, 0.5].
    let smPX = 0;
    let smPY = 0;

    const rand = mulberry32(0x5c17);

    const build = () => {
      const rect = parent.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = width * height;
      const count = Math.max(40, Math.min(260, Math.round((area / 9000) * density)));
      const nearCount = Math.min(160, Math.round(count * 0.58));
      const farCount = count - nearCount;

      near = Array.from({ length: nearCount }, (): Node => ({
        x: rand() * width,
        y: rand() * height,
        vx: (rand() - 0.5) * 0.5,
        vy: (rand() - 0.5) * 0.5,
        r: 1.4 + rand() * 2.2,
        ci: Math.floor(rand() * ACCENTS.length),
      }));
      far = Array.from({ length: farCount }, (): Node => ({
        x: rand() * width,
        y: rand() * height,
        vx: (rand() - 0.5) * 0.22,
        vy: (rand() - 0.5) * 0.22,
        r: 0.7 + rand() * 1.1,
        ci: Math.floor(rand() * ACCENTS.length),
      }));
    };

    const LINK = 132;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark =
        document.documentElement.getAttribute("data-theme") !== "light";
      const palette = isDark ? ACCENTS : LIGHT_ACCENTS;

      // Deslocamentos de parallax (camada "perto" move mais que "longe").
      const nearDX = smPX * 26;
      const nearDY = smPY * 26;
      const farDX = smPX * 10;
      const farDY = smPY * 10;

      // ---- Camada LONGE (só pontos, mais sutil) ----
      ctx.save();
      ctx.translate(farDX, farDY);
      if (isDark) {
        ctx.globalCompositeOperation = "lighter";
        for (const n of far) {
          const s = n.r * 7;
          ctx.globalAlpha = 0.5;
          ctx.drawImage(sprites[n.ci], n.x - s / 2, n.y - s / 2, s, s);
        }
        ctx.globalAlpha = 1;
      } else {
        for (const n of far) {
          const c = palette[n.ci];
          ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0.4)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // ---- Camada PERTO (links + pontos) ----
      ctx.save();
      ctx.translate(nearDX, nearDY);
      if (isDark) ctx.globalCompositeOperation = "lighter";

      // Links (só na camada perto — O(n²) contido).
      ctx.lineWidth = 1;
      for (let i = 0; i < near.length; i++) {
        const a = near[i];
        const ca = palette[a.ci];
        for (let j = i + 1; j < near.length; j++) {
          const b = near[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK) {
            const cb = palette[b.ci];
            const t = 1 - dist / LINK;
            const alpha = t * (isDark ? 0.3 : 0.42);
            const rr = ((ca[0] + cb[0]) / 2) | 0;
            const gg = ((ca[1] + cb[1]) / 2) | 0;
            const bb = ((ca[2] + cb[2]) / 2) | 0;
            ctx.strokeStyle = `rgba(${rr}, ${gg}, ${bb}, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Pontos.
      if (isDark) {
        for (const n of near) {
          const s = n.r * 9;
          ctx.drawImage(sprites[n.ci], n.x - s / 2, n.y - s / 2, s, s);
        }
      } else {
        for (const n of near) {
          const c = palette[n.ci];
          ctx.fillStyle = `rgba(${c[0]}, ${c[1]}, ${c[2]}, 0.9)`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
      ctx.globalCompositeOperation = "source-over";
    };

    const R = 200; // raio de atração
    const R2 = R * R;

    const step = () => {
      // Suaviza o deslocamento de parallax rumo à posição do ponteiro.
      if (canAttract && pointerActive) {
        const nx = (pointerX - rectLeft) / width - 0.5;
        const ny = (pointerY - rectTop) / height - 0.5;
        smPX += (Math.max(-0.5, Math.min(0.5, nx)) - smPX) * 0.06;
        smPY += (Math.max(-0.5, Math.min(0.5, ny)) - smPY) * 0.06;
      } else {
        smPX += (0 - smPX) * 0.04;
        smPY += (0 - smPY) * 0.04;
      }

      const px = pointerX - rectLeft;
      const py = pointerY - rectTop;
      const attract = canAttract && pointerActive;

      for (const n of near) {
        if (attract) {
          const dx = px - n.x;
          const dy = py - n.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < R2 && d2 > 1) {
            const dist = Math.sqrt(d2);
            const f = (1 - dist / R) * 0.05;
            n.vx += (dx / dist) * f;
            n.vy += (dy / dist) * f;
            n.vx *= 0.99;
            n.vy *= 0.99;
            // teto de velocidade para conter picos.
            const sp = Math.hypot(n.vx, n.vy);
            if (sp > 1.4) {
              n.vx = (n.vx / sp) * 1.4;
              n.vy = (n.vy / sp) * 1.4;
            }
          }
        }
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }

      for (const n of far) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        n.x = Math.max(0, Math.min(width, n.x));
        n.y = Math.max(0, Math.min(height, n.y));
      }

      draw();
      raf = requestAnimationFrame(step);
    };

    build();
    draw();

    if (!reduce) {
      raf = requestAnimationFrame(step);
    }

    const onPointerMove = (e: PointerEvent) => {
      pointerActive = true;
      pointerX = e.clientX;
      pointerY = e.clientY;
    };
    const onScroll = () => {
      const rect = parent.getBoundingClientRect();
      rectLeft = rect.left;
      rectTop = rect.top;
    };
    if (canAttract) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(parent);

    const io = new IntersectionObserver(
      ([entry]) => {
        const nowVisible = entry.isIntersecting;
        if (nowVisible === visible) return;
        visible = nowVisible;
        if (visible && !reduce) {
          onScroll();
          raf = requestAnimationFrame(step);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0 },
    );
    io.observe(parent);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      if (canAttract) {
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("scroll", onScroll);
      }
    };
  }, [density, interactive]);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
