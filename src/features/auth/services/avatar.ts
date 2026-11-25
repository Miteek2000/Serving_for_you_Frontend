export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
export const AVATAR_TYPES = ["image/jpeg", "image/png", "image/webp"];
const SIZE = 256;

export function validateAvatarFile(file: File): string | undefined {
  if (!AVATAR_TYPES.includes(file.type)) return "Usa una imagen JPG, PNG o WebP.";
  if (file.size > AVATAR_MAX_BYTES) return "La imagen pesa más de 2 MB.";
  return undefined;
}

/** Recorta al centro en cuadrado y reduce a 256 px para que la foto sea ligera. */
export async function toAvatarDataUrl(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = SIZE;
  canvas.height = SIZE;
  const context = canvas.getContext("2d");
  if (!context) throw new Error("canvas");
  context.drawImage(
    bitmap,
    (bitmap.width - side) / 2,
    (bitmap.height - side) / 2,
    side,
    side,
    0,
    0,
    SIZE,
    SIZE,
  );
  bitmap.close();
  return canvas.toDataURL("image/jpeg", 0.85);
}
