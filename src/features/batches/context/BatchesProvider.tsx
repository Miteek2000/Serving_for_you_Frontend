"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { BATCHES } from "../data/batches";
import type { Batch } from "../types";

type BatchesContextValue = {
  batches: Batch[];
  addBatch: (batch: Batch) => void;
};

const BatchesContext = createContext<BatchesContextValue | null>(null);

export function BatchesProvider({ children }: { children: ReactNode }) {
  const [batches, setBatches] = useState<Batch[]>(BATCHES);


  const addBatch = useCallback((batch: Batch) => {
    setBatches((current) => [batch, ...current]);
  }, []);

  const value = useMemo(() => ({ batches, addBatch }), [batches, addBatch]);

  return <BatchesContext.Provider value={value}>{children}</BatchesContext.Provider>;
}

export function useBatches() {
  const context = useContext(BatchesContext);
  if (!context) throw new Error("useBatches debe usarse dentro de <BatchesProvider>");
  return context;
}