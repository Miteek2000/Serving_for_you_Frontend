"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { PRODUCTS } from "../data/products";
import type { Product } from "../types";

type CatalogContextValue = {
  products: Product[];
  getProduct: (id: string) => Product | undefined;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);

  const getProduct = useCallback(
    (id: string) => products.find((product) => product.id === id),
    [products],
  );

  const addProduct = useCallback((product: Product) => {
    setProducts((current) => [product, ...current]);
  }, []);

  const updateProduct = useCallback((updated: Product) => {
    setProducts((current) =>
      current.map((product) => (product.id === updated.id ? updated : product)),
    );
  }, []);

  const value = useMemo(
    () => ({ products, getProduct, addProduct, updateProduct }),
    [products, getProduct, addProduct, updateProduct],
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const context = useContext(CatalogContext);
  if (!context) throw new Error("useCatalog debe usarse dentro de <CatalogProvider>");
  return context;
}