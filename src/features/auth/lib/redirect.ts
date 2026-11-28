/** Solo rutas internas ("/algo"); evita redirecciones abiertas como "//sitio-malo.com". */
export function safeNext(value: string | null): string | null {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return null;
  return value;
}
