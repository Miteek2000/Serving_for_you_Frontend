"use client";

import { createContext, useCallback, useContext, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { nowStamp } from "@/shared/lib/stamp";
import { BRANCH, PROFILE } from "../data/profile";
import { SEED_ORDERS } from "../data/orders";
import { EMPTY_CART, addToCart, removeLine, setLineQty } from "../services/cart.rules";
import { nextFolio } from "../services/order.rules";
import { attachProof, cancelByClient, createOrder } from "../services/order.transitions";
import type { Cart, CartLine, ClientOrder, DistributorRef, Profile } from "../types";

type ClientPortalValue = {
  profile: Profile;
  orders: ClientOrder[];
  cart: Cart;
  address: string;
  setAddress: (value: string) => void;
  addLine: (distributor: DistributorRef, line: CartLine) => void;
  changeQty: (productId: string, qty: number) => void;
  dropLine: (productId: string) => void;
  clearCart: () => void;
  placeOrder: () => ClientOrder | null;
  sendProof: (orderId: string, fileName: string) => void;
  cancelOrder: (orderId: string, motivo?: string) => void;
};

const ClientPortalContext = createContext<ClientPortalValue | null>(null);

export function ClientPortalProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<ClientOrder[]>(SEED_ORDERS);
  const [cart, setCart] = useState<Cart>(EMPTY_CART);
  const [address, setAddress] = useState(BRANCH.address);

  const update = useCallback((id: string, change: (order: ClientOrder) => ClientOrder) => {
    setOrders((current) => current.map((order) => (order.id === id ? change(order) : order)));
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

  const placeOrder = useCallback(() => {
    if (!cart.distributor || cart.lines.length === 0) return null;
    const order = createOrder({ id: nextFolio(orders), cart, address, placedAt: nowStamp() });
    setOrders((current) => [order, ...current]);
    setCart(EMPTY_CART);
    return order;
  }, [cart, address, orders]);

  const sendProof = useCallback(
    (orderId: string, fileName: string) => update(orderId, (order) => attachProof(order, fileName)),
    [update],
  );
  const cancelOrder = useCallback(
    (orderId: string, motivo?: string) => update(orderId, (order) => cancelByClient(order, motivo)),
    [update],
  );

  const value = useMemo(
    () => ({
      profile: PROFILE,
      orders,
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
    [orders, cart, address, addLine, changeQty, dropLine, clearCart, placeOrder, sendProof, cancelOrder],
  );

  return <ClientPortalContext.Provider value={value}>{children}</ClientPortalContext.Provider>;
}

export function useClientPortal() {
  const context = useContext(ClientPortalContext);
  if (!context) throw new Error("useClientPortal debe usarse dentro de ClientPortalProvider");
  return context;
}
