export type BatchTone = "critical" | "rapid" | "fresh" | "long";

export type Batch = {
  id: string;
  apiId: string;
  productName: string;
  spec: string;
  tone: BatchTone;
  statusLabel: string;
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

export type Vigencia = "VENCIDO" | "ULTIMAS_HORAS" | "CONSUMO_RAPIDO" | "FRESCURA_OPTIMA" | "LARGA_VIDA";

/** Lote tal como lo devuelve GET /lotes. */
export type BatchApi = {
  id_stock: string;
  codigo_lote: string;
  producto: {
    id_producto: string;
    nombre: string;
    descripcion_producto: string | null;
    tamano: string | null;
    unidad_medida: string;
    codigo_generado: string;
  };
  stock: number;
  cantidad_inicial: number;
  porcentaje_disponible: number;
  caducidad: string;
  fecha_registro: string;
  vigencia: Vigencia;
  por_agotarse: boolean;
};

export type BatchCounts = { todos: number; critica: number; por_agotarse: number };

export type BatchesPageApi = {
  lotes: BatchApi[];
  conteos: BatchCounts;
  page: number;
  page_size: number;
  total: number;
  total_pages: number;
};
