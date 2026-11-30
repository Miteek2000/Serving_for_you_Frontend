"use client";

import { useEffect } from "react";
import { fetchMe } from "../services/auth.service";
import type { Rol } from "../types/auth.types";

export function useRoleGuard(expected: Rol) {
  useEffect(() => {
    let checking = false;

    async function verify() {
      if (checking || document.visibilityState !== "visible") return;
      checking = true;
      const result = await fetchMe();
      checking = false;
      if (result.ok ? result.data.rol !== expected : result.status === 401) window.location.reload();
    }

    window.addEventListener("focus", verify);
    document.addEventListener("visibilitychange", verify);
    return () => {
      window.removeEventListener("focus", verify);
      document.removeEventListener("visibilitychange", verify);
    };
  }, [expected]);
}
