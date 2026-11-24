"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { PRODUCTS } from "../data/products";
import type { Product } from "../types";

type CatalogContextValue = {
  products: Product[];
  addProduct: (product: Product) => void;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  
  const addProduct = useCallback((product: Product) => {
    setProducts((current) => [product, ...current]);
  }, []);

  const value = useMemo(() => ({ products, addProduct }), [products, addProduct]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) throw new Error("useCatalog debe usarse dentro de <CatalogProvider>");
  return context;
}