export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;

/** Validación rápida en el navegador (el servidor y la API la repiten). */
export function validateImageFile(file: File): string | undefined {
  if (!IMAGE_TYPES.includes(file.type)) return "Usa una imagen JPG, PNG o WebP.";
  if (file.size > IMAGE_MAX_BYTES) return "La imagen pesa más de 5 MB.";
  return undefined;
}
