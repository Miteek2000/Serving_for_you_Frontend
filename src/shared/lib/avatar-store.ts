import { useSyncExternalStore } from "react";

const KEY = "sfy:avatar";
const listeners = new Set<() => void>();

function read() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

const notify = () => listeners.forEach((listener) => listener());

/** Guarda la foto de perfil (data URL). Devuelve false si el navegador no pudo guardarla. */
export function setAvatar(dataUrl: string) {
  try {
    localStorage.setItem(KEY, dataUrl);
  } catch {
    return false;
  }
  notify();
  return true;
}

export function clearAvatar() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* sin almacenamiento disponible */
  }
  notify();
}

export function useAvatar() {
  return useSyncExternalStore(subscribe, read, () => null);
}
