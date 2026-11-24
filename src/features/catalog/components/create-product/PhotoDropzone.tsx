import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import { FieldMessage } from "@/shared/components/FieldMessage";
import { INVALID, LABEL } from "@/shared/components/form-styles";
import { ACCEPTED_IMAGE_TYPES, useImageUpload } from "../../hooks/useImageUpload";

type PhotoDropzoneProps = {
  onChange: (file: File | null) => void;
  error?: string;
  initialImage?: string;
};

export function PhotoDropzone({ onChange, error, initialImage }: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const { previewUrl, error: fileError, selectFiles, removeFile } = useImageUpload(onChange);

  const shownImage = previewUrl ?? initialImage;
  const message = fileError ?? error;

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    selectFiles(event.target.files);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    selectFiles(event.dataTransfer.files);
  }

  return (
    <div className="col-span-5 flex flex-col items-start self-start">
      <p className={`w-full pb-1 ${LABEL}`}>
        {"Fotografía del Producto "}
        <span className="text-[#ba1a1a]">*</span>
      </p>

      <div className="relative w-full">
        <div
          role="button"
          tabIndex={0}
          aria-label="Cargar fotografía del producto"
          onClick={() => inputRef.current?.click()}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault();
              inputRef.current?.click();
            }
          }}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`relative flex min-h-[190px] w-full cursor-pointer flex-col items-center justify-center overflow-clip rounded-lg px-4 py-[41px] outline-none transition-colors focus-visible:ring-2 focus-visible:ring-brand-accent ${
            dragging ? "bg-[#fed7cb]" : "bg-surface-low"
          } ${message && !shownImage ? INVALID : ""}`}
        >
          {shownImage ? (
            <>
              <Image
                src={shownImage}
                alt="Fotografía del producto"
                fill
                unoptimized={shownImage.startsWith("blob:")}
                sizes="310px"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-[rgba(35,25,23,0.55)] py-1 text-center text-[11px] font-semibold leading-[14px] text-white">
                Haz clic para cambiar
              </span>
            </>
          ) : (
            <>
              <div className="flex h-[52px] w-[48px] flex-col items-start pb-1">
                <div className="flex size-[48px] items-center justify-center rounded-xl bg-white drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
                  <ImagePlus className="size-[18px] text-brand-accent" strokeWidth={1.75} aria-hidden />
                </div>
              </div>
              <p className="whitespace-nowrap text-center text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-brand">
                Cargar Fotografía
              </p>
              <p className="whitespace-nowrap pt-1 text-center text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                Arrastra o haz clic para subir
              </p>
              <div className="pt-1">
                <span className="whitespace-pre rounded-[2px] bg-[rgba(241,223,219,0.6)] px-2 py-[2px] text-center text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
                  {"JPG, PNG "}
                </span>
              </div>
            </>
          )}
        </div>

        {previewUrl && (
          <button
            type="button"
            aria-label="Quitar fotografía"
            onClick={removeFile}
            className="absolute right-2 top-2 flex size-[28px] items-center justify-center rounded-full bg-white/90 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.15)]"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          name="imagen"
          accept={ACCEPTED_IMAGE_TYPES.join(",")}
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      <FieldMessage message={message ?? undefined} />
    </div>
  );
}