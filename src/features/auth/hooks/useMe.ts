"use client";

import { useEffect, useSyncExternalStore } from "react";
import { fetchMe } from "../services/auth.service";
import type { Perfil } from "../types/auth.types";

type State = { perfil: Perfil | null; loading: boolean };

const SERVER: State = { perfil: null, loading: true };
const listeners = new Set<() => void>();
let state: State = SERVER;
let started = false;

function set(next: State) {
  state = next;
  listeners.forEach((listener) => listener());
}

function load() {
  started = true;
  void fetchMe().then((result) => set({ perfil: result.ok ? result.data : null, loading: false }));
}

export function setMe(perfil: Perfil) {
  started = true;
  set({ perfil, loading: false });
}

export function resetMe() {
  started = false;
  set({ perfil: null, loading: true });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useMe(): State {
  const snapshot = useSyncExternalStore(subscribe, () => state, () => SERVER);
  useEffect(() => {
    if (!started) load();
  }, [snapshot]);
  return snapshot;
}
