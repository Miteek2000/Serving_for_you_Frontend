"use client";

import { useEffect, useState } from "react";
import { fetchMe } from "../services/auth.service";
import type { Perfil, ServiceResult } from "../types/auth.types";

type State = { perfil: Perfil | null; loading: boolean };

/** Una sola petición a /me compartida por todos los componentes; se reinicia al entrar o salir. */
let inflight: Promise<ServiceResult<Perfil>> | null = null;

export function resetMe() {
  inflight = null;
}

/** Perfil de la sesión (GET /me). */
export function useMe(): State {
  const [state, setState] = useState<State>({ perfil: null, loading: true });

  useEffect(() => {
    let active = true;
    inflight ??= fetchMe();
    inflight.then((result) => {
      if (active) setState({ perfil: result.ok ? result.data : null, loading: false });
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
