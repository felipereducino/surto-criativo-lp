"use client";

import { useEffect, useRef, useState } from "react";
import { GradientFlowFallback } from "./GradientFlowFallback";

const WGSL = /* wgsl */ `
struct U {
  time: f32,
  intensity: f32,
  res: vec2f,
  pointer: vec2f,
  reduced: f32,
  dark: f32,
};
@group(0) @binding(0) var<uniform> u: U;

@vertex
fn vs(@builtin(vertex_index) i: u32) -> @builtin(position) vec4f {
  var p = array<vec2f, 3>(vec2f(-1.0, -1.0), vec2f(3.0, -1.0), vec2f(-1.0, 3.0));
  return vec4f(p[i], 0.0, 1.0);
}

fn hash2(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453123);
}

fn noise(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let a = hash2(i + vec2f(0.0, 0.0));
  let b = hash2(i + vec2f(1.0, 0.0));
  let c = hash2(i + vec2f(0.0, 1.0));
  let d = hash2(i + vec2f(1.0, 1.0));
  let uu = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, uu.x), mix(c, d, uu.x), uu.y);
}

fn fbm(p0: vec2f) -> f32 {
  var p = p0;
  var v = 0.0;
  var amp = 0.5;
  for (var i: i32 = 0; i < 5; i = i + 1) {
    v = v + amp * noise(p);
    p = p * 2.0;
    amp = amp * 0.5;
  }
  return v;
}

// Rampa das 8 paradas do gradiente da marca.
fn ramp(t: f32) -> vec3f {
  let x = clamp(t, 0.0, 1.0);
  let c0 = vec3f(0.0, 0.9098, 0.7647);
  let c1 = vec3f(0.1529, 0.8431, 0.9765);
  let c2 = vec3f(0.3255, 0.5373, 1.0);
  let c3 = vec3f(0.4824, 0.3804, 1.0);
  let c4 = vec3f(0.7725, 0.3569, 1.0);
  let c5 = vec3f(1.0, 0.3725, 0.7804);
  let c6 = vec3f(1.0, 0.5412, 0.302);
  let c7 = vec3f(1.0, 0.8471, 0.2902);
  var col = c0;
  col = mix(col, c1, smoothstep(0.0, 0.18, x));
  col = mix(col, c2, smoothstep(0.18, 0.34, x));
  col = mix(col, c3, smoothstep(0.34, 0.48, x));
  col = mix(col, c4, smoothstep(0.48, 0.6, x));
  col = mix(col, c5, smoothstep(0.6, 0.72, x));
  col = mix(col, c6, smoothstep(0.72, 0.86, x));
  col = mix(col, c7, smoothstep(0.86, 1.0, x));
  return col;
}

@fragment
fn fs(@builtin(position) pos: vec4f) -> @location(0) vec4f {
  let uv = pos.xy / u.res;
  let aspect = u.res.x / max(u.res.y, 1.0);
  let centered = vec2f((uv.x - 0.5) * aspect, uv.y - 0.5);

  let t = u.time * 0.06;
  var p = centered * 2.3 + u.pointer * 0.18;

  // Domain warping em dois níveis.
  let q = vec2f(fbm(p + vec2f(0.0, t)), fbm(p + vec2f(5.2, 1.3 - t)));
  let r = vec2f(
    fbm(p + q * 1.8 + vec2f(1.7, 9.2) + t * 0.5),
    fbm(p + q * 1.8 + vec2f(8.3, 2.8) - t * 0.4)
  );
  var f = fbm(p + r * 2.2);
  f = clamp((f - 0.08) * 1.55, 0.0, 1.0);

  let color = ramp(f);

  // Máscara de brilho + vinheta para o gradiente brilhar sobre o fundo escuro.
  let d = length(centered);
  let vig = smoothstep(1.3, 0.1, d);
  let bright = pow(f, 1.3);
  let amt = bright * vig * u.intensity;

  var outc: vec3f;
  if (u.dark > 0.5) {
    // Escuro: gradiente aditivo brilhando sobre #09090B.
    outc = vec3f(0.035, 0.035, 0.043) + color * amt * 1.12;
  } else {
    // Claro: base clara com o gradiente como tint pastel (texto escuro legível).
    outc = mix(vec3f(0.98, 0.985, 0.992), color, clamp(amt * 0.36, 0.0, 0.62));
  }

  // Grão sutil.
  let gscale = select(0.012, 0.02, u.dark > 0.5);
  let g = (hash2(uv * u.res * 0.5 + vec2f(t, t)) - 0.5) * gscale;
  outc = outc + vec3f(g);

  return vec4f(outc, 1.0);
}
`;

export function GradientFlowCanvas({
  className = "",
  intensity = 1,
}: {
  className?: string;
  intensity?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let disposed = false;
    let raf = 0;
    let device: GPUDevice | null = null;
    let running = false;
    const start = performance.now();

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };

    const fail = () => {
      if (!disposed) setUseFallback(true);
    };

    const cleanupRef: { current: null | (() => void) } = { current: null };
    let signaledReady = false;

    (async () => {
      if (typeof navigator === "undefined" || !navigator.gpu) {
        setUseFallback(true);
        return;
      }
      try {
        const adapter = await navigator.gpu.requestAdapter({
          powerPreference: "low-power",
        });
        if (!adapter) return fail();
        device = await adapter.requestDevice();
        if (disposed) {
          device.destroy();
          return;
        }

        device.lost.then((info) => {
          if (!disposed && info.reason !== "destroyed") setUseFallback(true);
        });

        const canvas = canvasRef.current;
        if (!canvas) return;
        const context = canvas.getContext("webgpu");
        if (!context) return fail();

        const format = navigator.gpu.getPreferredCanvasFormat();
        context.configure({ device, format, alphaMode: "opaque" });

        const uniformBuffer = device.createBuffer({
          size: 32,
          usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST,
        });

        const shader = device.createShaderModule({ code: WGSL });
        const pipeline = device.createRenderPipeline({
          layout: "auto",
          vertex: { module: shader, entryPoint: "vs" },
          fragment: { module: shader, entryPoint: "fs", targets: [{ format }] },
          primitive: { topology: "triangle-list" },
        });
        const bindGroup = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(0),
          entries: [{ binding: 0, resource: { buffer: uniformBuffer } }],
        });

        const uniforms = new Float32Array(8);

        const resize = () => {
          const dpr = Math.min(2, window.devicePixelRatio || 1);
          const w = Math.max(1, Math.floor(canvas.clientWidth * dpr));
          const h = Math.max(1, Math.floor(canvas.clientHeight * dpr));
          if (canvas.width !== w || canvas.height !== h) {
            canvas.width = w;
            canvas.height = h;
          }
        };
        resize();

        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        const frame = (time: number) => {
          if (!device) return;
          pointer.x += (pointer.tx - pointer.x) * 0.05;
          pointer.y += (pointer.ty - pointer.y) * 0.05;

          uniforms[0] = reduce ? 8.0 : (time - start) / 1000;
          uniforms[1] = intensity;
          uniforms[2] = canvas.width;
          uniforms[3] = canvas.height;
          uniforms[4] = pointer.x;
          uniforms[5] = pointer.y;
          uniforms[6] = reduce ? 1 : 0;
          uniforms[7] =
            document.documentElement.getAttribute("data-theme") === "light" ? 0 : 1;
          device.queue.writeBuffer(uniformBuffer, 0, uniforms);

          const encoder = device.createCommandEncoder();
          const pass = encoder.beginRenderPass({
            colorAttachments: [
              {
                view: context.getCurrentTexture().createView(),
                clearValue: { r: 0.035, g: 0.035, b: 0.043, a: 1 },
                loadOp: "clear",
                storeOp: "store",
              },
            ],
          });
          pass.setPipeline(pipeline);
          pass.setBindGroup(0, bindGroup);
          pass.draw(3);
          pass.end();
          device.queue.submit([encoder.finish()]);

          if (!signaledReady && !disposed) {
            signaledReady = true;
            setReady(true);
          }

          if (!reduce && running) raf = requestAnimationFrame(frame);
        };

        const startLoop = () => {
          if (running || disposed) return;
          running = true;
          raf = requestAnimationFrame(frame);
        };
        const stopLoop = () => {
          running = false;
          cancelAnimationFrame(raf);
        };

        const ro = new ResizeObserver(() => {
          resize();
          if (reduce) frame(performance.now());
        });
        ro.observe(canvas);

        const io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              if (reduce) frame(performance.now());
              else startLoop();
            } else {
              stopLoop();
            }
          },
          { threshold: 0 },
        );
        io.observe(canvas);

        // Repinta um frame ao trocar o tema (relevante no modo reduced-motion;
        // no modo animado o loop já relê o data-theme a cada frame).
        const themeObserver = new MutationObserver(() => {
          if (reduce) frame(performance.now());
        });
        themeObserver.observe(document.documentElement, {
          attributes: true,
          attributeFilter: ["data-theme"],
        });

        if (!reduce) {
          window.addEventListener("pointermove", onPointerMove, { passive: true });
          startLoop();
        } else {
          frame(performance.now());
        }

        // cleanup registrado no ref para o retorno do effect
        cleanupRef.current = () => {
          stopLoop();
          ro.disconnect();
          io.disconnect();
          themeObserver.disconnect();
          window.removeEventListener("pointermove", onPointerMove);
          try {
            device?.destroy();
          } catch {
            /* noop */
          }
          device = null;
        };
      } catch {
        fail();
      }
    })();

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanupRef.current?.();
    };
  }, [intensity]);

  return (
    <div aria-hidden className={`absolute inset-0 ${className}`}>
      {(!ready || useFallback) && (
        <GradientFlowFallback className="absolute inset-0" intensity={intensity} />
      )}
      {!useFallback && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ opacity: ready ? 1 : 0, transition: "opacity 0.7s ease" }}
        />
      )}
    </div>
  );
}
