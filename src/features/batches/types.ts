export type BatchTone = "critical" | "rapid" | "fresh" | "long";

export type Batch = {
  id: string;
  productName: string;
  spec: string;
  tone: BatchTone;
  statusLabel: string;
  pillPaddingRight?: number;
  expiryText: string;
  availableText: string;
  ratioText: string;
  percent: number;
};

export type BatchFilter = "todos" | "critica" | "por_agotarse";

export type BatchFilterTab = {
  id: BatchFilter;
  label: string;
};
