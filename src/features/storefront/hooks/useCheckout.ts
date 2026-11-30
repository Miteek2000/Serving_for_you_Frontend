"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useClientPortal } from "@/features/client-portal";
import { validateWithYup } from "@/shared/lib/validation";
import { checkoutSchema } from "../schemas/checkout.schema";

type Errors = Partial<Record<"direccion" | "lineas", string>>;

export function useCheckout() {
  const router = useRouter();
  const { cart, address, setAddress, placeOrder } = useClientPortal();
  const [errors, setErrors] = useState<Errors>({});
  const [pending, setPending] = useState(false);
  const [formError, setFormError] = useState<string>();

  const changeAddress = (value: string) => {
    setAddress(value);
    setErrors((current) => ({ ...current, direccion: undefined }));
  };

  const confirm = async () => {
    if (pending) return;
    const result = validateWithYup(checkoutSchema, { direccion: address, lineas: cart.lines.length });
    if (!result.ok) {
      setErrors(result.errors as Errors);
      return;
    }
    setErrors({});
    setFormError(undefined);
    setPending(true);
    const error = await placeOrder();
    setPending(false);
    if (error) {
      setFormError(error);
      return;
    }
    router.push("/mis-pedidos");
  };

  return {
    address,
    changeAddress,
    confirm,
    pending,
    formError,
    addressError: errors.direccion,
    linesError: cart.lines.length > 0 ? undefined : errors.lineas,
  };
}
