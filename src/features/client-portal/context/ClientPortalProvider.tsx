"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
  cancelPedido,
  createPedido,
  fetchMisPedidos,
  sendAnticipoProof,
} from "@/features/order-api";
import type { PedidoApi } from "@/features/order-api";
import { PROFILE } from "../data/profile";
import { EMPTY_CART, addToCart, removeLine, setLineQty } from "../services/cart.rules";
import { clientOrderFromApi } from "../services/order.mapper";
import type { Cart, CartLine, ClientOrder, DistributorRef, Profile } from "../types";

type ClientPortalValue = {
  profile: Profile;
  orders: ClientOrder[];
  ordersLoading: boolean;
  ordersError?: string;
  reloadOrders: () => void;
  cart: Cart;
  address: string;
  setAddress: (value: string) => void;
  addLine: (distributor: DistributorRef, line: CartLine) => void;
  changeQty: (productId: string, qty: number) => void;
  dropLine: (productId: string) => void;
  clearCart: () => void;
  placeOrder: () => Promise<string | null>;
  sendProof: (folio: string, file: File) => Promise<string | null>;
  cancelOrder: (folio: string, motivo?: string, acceptRetention?: boolean) => Promise<string | null>;
};

const ClientPortalContext = createContext<ClientPortalValue | null>(null);

export function ClientPortalProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<ClientOrder[]>([]);
  const [settled, setSettled] = useState(-1);
  const [ordersError, setOrdersError] = useState<string>();
  const [attempt, setAttempt] = useState(0);
  const ordersLoading = settled !== attempt;
  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [address, setAddress] = useState("");

  useEffect(() => {
    let active = true;
    void fetchMisPedidos().then((result) => {
      if (!active) return;
      if (result.ok) {
        setOrders(result.data.map(clientOrderFromApi));
        setOrdersError(undefined);
      } else {
        setOrdersError(result.message);
      }
      setSettled(attempt);
    });
    return () => {
      active = false;
    };
  }, [attempt]);

  const reloadOrders = useCallback(() => setAttempt((value) => value + 1), []);

  const upsert = useCallback((pedido: PedidoApi) => {
    const next = clientOrderFromApi(pedido);
    setOrders((current) =>
      current.some((order) => order.apiId === next.apiId)
        ? current.map((order) => (order.apiId === next.apiId ? next : order))
        : [next, ...current],
    );
  }, []);

  const addLine = useCallback(
    (distributor: DistributorRef, line: CartLine) => setCart((current) => addToCart(current, distributor, line)),
    [],
  );
  const changeQty = useCallback(
    (productId: string, qty: number) => setCart((current) => setLineQty(current, productId, qty)),
    [],
  );
  const dropLine = useCallback((productId: string) => setCart((current) => removeLine(current, productId)), []);
  const clearCart = useCallback(() => setCart(EMPTY_CART), []);

  const placeOrder = useCallback(async () => {
    if (!cart.distributor || cart.lines.length === 0) return "Agrega al menos un producto a tu orden.";
    const result = await createPedido({
      id_distribuidor: cart.distributor.id,
      direccion_entrega: address.trim(),
      items: cart.lines.map((line) => ({ id_producto: line.productId, cantidad: line.qty })),
    });
    if (!result.ok) return result.message;
    upsert(result.data);
    setCart(EMPTY_CART);
    return null;
  }, [cart, address, upsert]);

  const apiIdOf = useCallback((folio: string) => orders.find((order) => order.id === folio)?.apiId, [orders]);

  const sendProof = useCallback(
    async (folio: string, file: File) => {
      const id = apiIdOf(folio);
      if (!id) return "No encontramos el pedido.";
      const result = await sendAnticipoProof(id, file);
      if (!result.ok) return result.message;
      upsert(result.data);
      return null;
    },
    [apiIdOf, upsert],
  );

  const cancelOrder = useCallback(
    async (folio: string, motivo?: string, acceptRetention = false) => {
      const id = apiIdOf(folio);
      if (!id) return "No encontramos el pedido.";
      const result = await cancelPedido(id, motivo, acceptRetention);
      if (!result.ok) return result.message;
      upsert(result.data);
      return null;
    },
    [apiIdOf, upsert],
  );

  const value = useMemo(
    () => ({
      profile: PROFILE,
      orders,
      ordersLoading,
      ordersError,
      reloadOrders,
      cart,
      address,
      setAddress,
      addLine,
      changeQty,
      dropLine,
      clearCart,
      placeOrder,
      sendProof,
      cancelOrder,
    }),
    [orders, ordersLoading, ordersError, reloadOrders, cart, address, addLine, changeQty, dropLine, clearCart, placeOrder, sendProof, cancelOrder],
  );

  return <ClientPortalContext.Provider value={value}>{children}</ClientPortalContext.Provider>;
}

export function useClientPortal() {
  const context = useContext(ClientPortalContext);
  if (!context) throw new Error("useClientPortal debe usarse dentro de ClientPortalProvider");
  return context;
}
