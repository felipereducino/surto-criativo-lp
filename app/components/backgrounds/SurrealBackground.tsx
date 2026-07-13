import { GradientFlowCanvas } from "../webgpu/GradientFlowCanvas";
// import { NodesBackground } from "./NodesBackground";

// Fundo surreal: base opaca de fluxo de gradiente (WebGPU, theme-aware, com
// fallback CSS) + rede de partículas neon por cima (canvas transparente).
// A base opaca do GradientFlowCanvas dispensa qualquer blur atrás.
export function SurrealBackground({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      <GradientFlowCanvas intensity={0.4} />
      {/* <NodesBackground density={1.4} /> */}
    </div>
  );
}
