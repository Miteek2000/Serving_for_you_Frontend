export type BatchTone = "critical" | "rapid" | "fresh" | "long";

export type Batch = {
  id: string;
  /** Nombre del producto; los saltos de línea (\n) replican el diseño */
  productName: string;
  spec: string;
  tone: BatchTone;
  statusLabel: string;
  /** Relleno derecho de la píldora tomado del diseño */
  pillPaddingRight?: number;
  expiryText: string;
  availableText: string;
  ratioText: string;
  /** Porcentaje restante para la barra */
  percent: number;
};
