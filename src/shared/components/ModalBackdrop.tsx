import type { ReactNode } from "react";

type ModalBackdropProps = {
  /** Clases del fondo oscurecido (color, blur y padding) tomadas del diseño */
  className: string;
  children: ReactNode;
};

/** Capa a pantalla completa que centra un modal sobre la vista de fondo. */
export function ModalBackdrop({ className, children }: ModalBackdropProps) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      className={`fixed inset-0 z-50 flex items-center justify-center animate-modal-backdrop motion-reduce:animate-none ${className}`}
    >
      {children}
    </div>
  );
}
