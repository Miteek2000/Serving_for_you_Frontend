import { round2 } from "@/shared/lib/money";
import type { Cart, CartLine, DistributorRef } from "../types";

export const MAX_LINES = 50;
export const MAX_QTY = 10_000;

export const EMPTY_CART: Cart = { distributor: null, lines: [] };

export const clampQty = (value: number) =>
  Math.min(MAX_QTY, Math.max(1, Math.floor(Number.isFinite(value) ? value : 1)));

export const lineTotal = (line: CartLine) => round2(line.qty * line.unitPrice);

export const linesTotal = (lines: CartLine[]) => round2(lines.reduce((sum, line) => sum + lineTotal(line), 0));

export const linesUnits = (lines: CartLine[]) => lines.reduce((sum, line) => sum + line.qty, 0);

export function addToCart(cart: Cart, distributor: DistributorRef, line: CartLine): Cart {
  const base: Cart =
    cart.distributor && cart.distributor.id !== distributor.id
      ? { distributor, lines: [] }
      : { distributor, lines: cart.lines };

  if (base.lines.some((item) => item.productId === line.productId)) return base;
  if (base.lines.length >= MAX_LINES) return base;
  return { ...base, lines: [...base.lines, { ...line, qty: clampQty(line.qty) }] };
}

export const setLineQty = (cart: Cart, productId: string, qty: number): Cart => ({
  ...cart,
  lines: cart.lines.map((line) => (line.productId === productId ? { ...line, qty: clampQty(qty) } : line)),
});

export function removeLine(cart: Cart, productId: string): Cart {
  const lines = cart.lines.filter((line) => line.productId !== productId);
  return { distributor: lines.length ? cart.distributor : null, lines };
}
