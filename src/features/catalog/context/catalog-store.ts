"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useMe } from "@/features/auth";
import { fetchAllProducts } from "../services/product.api";
import { fromApi } from "../services/product.mapper";
import type { Product } from "../types";

type State = { products: Product[]; loading: boolean; error?: string; ownerId: string | null };

const INITIAL: State = { products: [], loading: true, ownerId: null };
const listeners = new Set<() => void>();
let state: State = INITIAL;
let loadingFor: string | null = null;

function set(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

async function load(ownerId: string) {
  loadingFor = ownerId;
  set({ products: [], loading: true, ownerId });
  const result = await fetchAllProducts();
  if (loadingFor !== ownerId) return; // otro usuario inició sesión mientras tanto
  set(
    result.ok
      ? { products: result.data.map(fromApi), loading: false, ownerId }
      : { products: [], loading: false, error: result.message, ownerId },
  );
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Vuelve a pedir el catálogo (por ejemplo, tras un error). */
export function reloadCatalog() {
  if (state.ownerId) void load(state.ownerId);
}

export function addProduct(product: Product) {
  set({ ...state, products: [product, ...state.products] });
}

export function updateProduct(product: Product) {
  set({ ...state, products: state.products.map((item) => (item.id === product.id ? product : item)) });
}

export function removeProduct(id: string) {
  set({ ...state, products: state.products.filter((item) => item.id !== id) });
}

/**
 * Catálogo del distribuidor con sesión (GET /mis-productos). Se carga una vez por usuario
 * y se comparte entre Catálogo, Lotes y Pedidos manuales.
 */
export function useCatalog() {
  const { perfil, loading: loadingProfile } = useMe();
  const snapshot = useSyncExternalStore(subscribe, () => state, () => INITIAL);
  const isOwner = perfil?.rol === "distribuidor";

  useEffect(() => {
    if (!isOwner || !perfil) return;
    if (state.ownerId !== perfil.id) void load(perfil.id);
  }, [isOwner, perfil]);

  const products = isOwner && snapshot.ownerId === perfil?.id ? snapshot.products : [];
  const loading = loadingProfile || (isOwner && snapshot.ownerId !== perfil?.id) || (isOwner && snapshot.loading);

  return {
    products,
    loading,
    error: isOwner ? snapshot.error : undefined,
    getProduct: (id: string) => products.find((product) => product.id === id),
  };
}
