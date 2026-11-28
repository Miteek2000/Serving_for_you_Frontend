"use client";

import { useEffect, useState } from "react";
import { fetchMe } from "../services/auth.service";
import type { Perfil } from "../types/auth.types";

type State = { perfil: Perfil | null; loading: boolean };

/** Perfil de la sesión (GET /me) para los encabezados. Se pide una sola vez por montaje. */
export function useMe(): State {
  const [state, setState] = useState<State>({ perfil: null, loading: true });

  useEffect(() => {
    let active = true;
    fetchMe().then((result) => {
      if (active) setState({ perfil: result.ok ? result.data : null, loading: false });
    });
    return () => {
      active = false;
    };
  }, []);

  return state;
}
