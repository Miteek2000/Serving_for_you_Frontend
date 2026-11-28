import type { ReactNode } from "react";

/** Bloque gris que pulsa mientras llega el contenido. */
export function Skeleton({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-md bg-[#f1dfdb] motion-reduce:animate-none ${className}`} />;
}

/** Tarjeta blanca de esqueleto, con el mismo borde y sombra que las reales. */
export function SkeletonCard({ className = "", children }: { className?: string; children?: ReactNode }) {
  return <div className={`rounded-lg bg-white card-soft ${className}`}>{children}</div>;
}

/** Región accesible: avisa a lectores de pantalla que el contenido está cargando. */
export function LoadingRegion({
  label = "Cargando contenido",
  className = "",
  children,
}: {
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div role="status" aria-busy="true" aria-live="polite" className={className}>
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
