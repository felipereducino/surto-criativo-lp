import Image from "next/image";

export function Logo({
  className = "",
  height = 26,
  priority = false,
}: {
  className?: string;
  height?: number;
  priority?: boolean;
}) {
  const width = Math.round((92 / 24) * height);
  return (
    <Image
      src="/logo-surtocriativo.svg"
      alt="Surto Criativo"
      width={width}
      height={height}
      unoptimized
      priority={priority}
      className={className}
      style={{
        height,
        width: "auto",
        filter: "drop-shadow(0 1px 2px rgba(0, 0, 0, 0.18))",
      }}
    />
  );
}
