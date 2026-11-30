import { useEffect, useRef, useState } from "react";

export const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_MB = 5;


export function useImageUpload(onChange: (file: File | null) => void) {
  const urlRef = useRef<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

  function setFile(next: File | null) {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = next ? URL.createObjectURL(next) : null;
    setPreviewUrl(urlRef.current);
    onChange(next);
  }

  function selectFiles(files: FileList | null) {
    const selected = files?.[0];
    if (!selected) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(selected.type)) {
      setError("Solo se permiten imágenes JPG, PNG o WebP.");
      return;
    }
    if (selected.size > MAX_IMAGE_MB * 1024 * 1024) {
      setError(`La imagen no debe pasar de ${MAX_IMAGE_MB} MB.`);
      return;
    }
    setError(null);
    setFile(selected);
  }

  return { previewUrl, error, selectFiles, removeFile: () => setFile(null) };
}