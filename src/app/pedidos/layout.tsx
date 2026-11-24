import type { ReactNode } from "react";
import { OrdersProvider } from "@/features/orders";

export default function PedidosLayout({ children }: { children: ReactNode }) {
  return <OrdersProvider>{children}</OrdersProvider>;
}