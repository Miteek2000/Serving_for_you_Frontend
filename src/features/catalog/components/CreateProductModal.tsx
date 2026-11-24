"use client";

import { Label, ListBox, Select } from "@heroui/react";
import type { Key } from "@heroui/react";
import { CircleCheck, Croissant, ImagePlus, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Route } from "next";
import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, DragEvent, FormEvent } from "react";
import { ModalBackdrop } from "@/shared/components/ModalBackdrop";
import { validateWithYup } from "@/shared/lib/validation";
import type { FieldErrors } from "@/shared/lib/validation";
import { PRODUCT_CATEGORIES, PRODUCT_SIZES, PRODUCT_UNITS } from "../data/product-options";
import { createProductSchema } from "../schemas/product.schema";

const FORM_ID = "crear-producto";
const LABEL = "text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink";
const INVALID = "ring-2 ring-[#ba1a1a]/70";
const ACCEPTED_IMAGE_TYPES = ["image/jpeg", "image/png"];
const MAX_IMAGE_MB = 5;
const NO_SIZE = "ninguno";

type Option = { value: string; label: string };

const CATEGORY_OPTIONS: Option[] = PRODUCT_CATEGORIES.map((c) => ({ value: c, label: c }));
const UNIT_OPTIONS: Option[] = PRODUCT_UNITS.map((u) => ({ value: u.value, label: u.label }));
const SIZE_OPTIONS: Option[] = [
  { value: NO_SIZE, label: "Sin especificar" },
  ...PRODUCT_SIZES.map((s) => ({ value: s.value, label: s.label })),
];


function FieldMessage({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="w-full pt-1 text-[11px] font-semibold leading-[14px] text-[#ba1a1a]">
      {message}
    </p>
  );
}

type FormSelectProps = {
  label: string;
  required?: boolean;
  name: string;
  placeholder: string;
  options: Option[];
  value: Key | null;
  onChange: (value: Key | null) => void;
  triggerClassName: string;
  error?: string;
};

function FormSelect({
  label,
  required = false,
  name,
  placeholder,
  options,
  value,
  onChange,
  triggerClassName,
  error,
}: FormSelectProps) {
  return (
    <div className="flex w-full flex-col items-start">
      <Select
        className="w-full"
        fullWidth
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      >
        <Label className={LABEL}>
          {label}
          {required && <span className="text-[#ba1a1a]">{" *"}</span>}
        </Label>
        <Select.Trigger className={`${triggerClassName} ${error ? INVALID : ""}`}>
          <Select.Value />
          <Select.Indicator />
        </Select.Trigger>
        <Select.Popover className="z-[60]">
          <ListBox>
            {options.map((option) => (
              <ListBox.Item key={option.value} id={option.value} textValue={option.label}>
                <Label>{option.label}</Label>
                <ListBox.ItemIndicator />
              </ListBox.Item>
            ))}
          </ListBox>
        </Select.Popover>
      </Select>
      <FieldMessage message={error} />
    </div>
  );
}

type PhotoDropzoneProps = {
  onChange: (file: File | null) => void;
  error?: string;
};

function PhotoDropzone({ onChange, error }: PhotoDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const urlRef = useRef<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState<string | null>(null);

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

  function handleFiles(files: FileList | null) {
    const selected = files?.[0];
    if (!selected) return;
    if (!ACCEPTED_IMAGE_TYPES.includes(selected.type)) {
      setFileError("Solo se permiten imágenes JPG o PNG.");
      return;
    }
    if (selected.size > MAX_IMAGE_MB * 1024 * 1024) {
      setFileError(`La imagen no debe pasar de ${MAX_IMAGE_MB} MB.`);
      return;
    }
    setFileError(null);
    setFile(selected);
  }

  function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
    handleFiles(event.target.files);
    event.target.value = "";
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    handleFiles(event.dataTransfer.files);
  }

  const message = fileError ?? error;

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
          } ${message && !previewUrl ? INVALID : ""}`}
        >
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt="Vista previa de la fotografía"
              fill
              unoptimized
              sizes="310px"
              className="object-cover"
            />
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
            onClick={() => setFile(null)}
            className="absolute right-2 top-2 flex size-[28px] items-center justify-center rounded-full bg-white/90 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.15)]"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </button>
        )}

        <input
          ref={inputRef}
          type="file"
          name="imagen"
          accept="image/png,image/jpeg"
          className="hidden"
          onChange={handleInputChange}
        />
      </div>

      <FieldMessage message={message ?? undefined} />
    </div>
  );
}


function ProductForm() {
  const [categoria, setCategoria] = useState<Key | null>(null);
  const [unidad, setUnidad] = useState<Key | null>(null);
  const [tamano, setTamano] = useState<Key | null>(null);
  const [imagen, setImagen] = useState<File | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  function clearError(field: string) {
    setErrors((current) => {
      if (!(field in current)) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    const result = validateWithYup(createProductSchema, {
      nombre: data.get("nombre"),
      categoria: categoria !== null ? String(categoria) : undefined,
      unidad_medida: unidad !== null ? String(unidad) : undefined,
      tamano: tamano !== null && tamano !== NO_SIZE ? String(tamano) : undefined,
      precio_unitario: data.get("precio_unitario"),
      descripcion_producto: data.get("descripcion_producto") || undefined,
      imagen: imagen ?? undefined,
    });

    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    console.info("Producto válido:", result.values);
  }

  return (
    <form
      id={FORM_ID}
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full flex-col items-start gap-6 overflow-auto p-6"
    >
      <div className="grid w-full grid-cols-12 gap-4">
        <PhotoDropzone
          error={errors.imagen}
          onChange={(file) => {
            setImagen(file);
            if (file) clearError("imagen");
          }}
        />

        <div className="col-span-7 flex flex-col items-start gap-[11px] self-start">
          <div className="flex w-full flex-col items-start">
            <label htmlFor="nombre" className={`w-full pb-1 ${LABEL}`}>
              {"Nombre Comercial del Producto "}
              <span className="text-[#ba1a1a]">*</span>
            </label>
            <input
              id="nombre"
              name="nombre"
              maxLength={255}
              placeholder="Ej. Croissant Mantequilla Especial"
              onChange={() => clearError("nombre")}
              className={`h-[44px] w-full rounded-lg bg-white px-4 py-[13px] text-[14px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] outline-none placeholder:text-placeholder ${
                errors.nombre ? INVALID : ""
              }`}
            />
            <FieldMessage message={errors.nombre} />
          </div>

          <FormSelect
            label="Categoría"
            required
            name="categoria"
            placeholder="Selecciona una categoría"
            options={CATEGORY_OPTIONS}
            value={categoria}
            onChange={(value) => {
              setCategoria(value);
              clearError("categoria");
            }}
            triggerClassName="h-[44px] px-4 text-[14px]"
            error={errors.categoria}
          />

          <div className="flex w-full items-start justify-center gap-2">
            <div className="min-w-px flex-1">
              <FormSelect
                label="Unidad de Medida"
                required
                name="unidad_medida"
                placeholder="Selecciona"
                options={UNIT_OPTIONS}
                value={unidad}
                onChange={(value) => {
                  setUnidad(value);
                  clearError("unidad_medida");
                }}
                triggerClassName="h-[40px] px-2 text-[12px]"
                error={errors.unidad_medida}
              />
            </div>
            <div className="min-w-px flex-1">
              <FormSelect
                label="Tamaño"
                name="tamano"
                placeholder="Opcional"
                options={SIZE_OPTIONS}
                value={tamano}
                onChange={(value) => {
                  setTamano(value);
                  clearError("tamano");
                }}
                triggerClassName="h-[40px] px-2 text-[12px]"
                error={errors.tamano}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="flex w-full items-start justify-center">
        <div className="flex min-w-px flex-1 flex-col items-start gap-[6px] pb-[2px]">
          <div className="flex w-full items-center justify-between">
            <label htmlFor="precio" className={`whitespace-nowrap ${LABEL}`}>
              {"Precio Base Mayoreo (MXN) "}
              <span className="text-[#ba1a1a]">*</span>
            </label>
            <span className="whitespace-nowrap text-[11px] font-bold leading-[14px] tracking-[0.22px] text-brand">
              Por Pieza
            </span>
          </div>
          <div className="w-full">
            <div className="relative w-full">
              <span className="pointer-events-none absolute left-[14px] top-1/2 -translate-y-1/2 text-[14px] font-semibold leading-[20px] text-ink-muted">
                $
              </span>
              <input
                id="precio"
                name="precio_unitario"
                type="number"
                step="0.01"
                inputMode="decimal"
                placeholder="0.00"
                onChange={() => clearError("precio_unitario")}
                className={`h-[40px] w-full rounded-lg bg-surface-low py-[11px] pl-8 pr-4 text-[14px] font-semibold text-ink shadow-[inset_0px_2px_4px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none ${
                  errors.precio_unitario ? INVALID : ""
                }`}
              />
            </div>
            <FieldMessage message={errors.precio_unitario} />
          </div>
        </div>
      </div>

      <div className="flex w-full flex-col items-start">
        <div className="flex h-[15px] w-full items-center justify-between pb-1">
          <label htmlFor="descripcion" className={`whitespace-pre ${LABEL}`}>
            {"Descripción Técnica "}
          </label>
          <span className="whitespace-nowrap text-[11px] font-semibold leading-[14px] tracking-[0.22px] text-ink-muted">
            Visible en ficha del barista
          </span>
        </div>
        <div className="mt-1 flex w-full flex-col items-start overflow-auto rounded-lg bg-white py-2 shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]">
          <textarea
            id="descripcion"
            name="descripcion_producto"
            rows={3}
            placeholder="Ej. Hojaldre de 36 capas con mantequilla. Para servicio: reactivar en horno a 165°C por 3 minutos."
            onChange={() => clearError("descripcion_producto")}
            className={`w-full resize-none rounded-lg border border-solid border-[rgba(221,193,179,0.6)] bg-white p-[17px] text-[12px] leading-[19.5px] text-ink shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] outline-none placeholder:text-placeholder ${
              errors.descripcion_producto ? INVALID : ""
            }`}
          />
        </div>
        <FieldMessage message={errors.descripcion_producto} />
      </div>
    </form>
  );
}


export function CreateProductModal() {
  const [formKey, setFormKey] = useState(0);
  const resetForm = () => setFormKey((key) => key + 1);
  useEffect(() => () => setFormKey((key) => key + 1), []);

  return (
    <ModalBackdrop className="bg-[rgba(31,22,20,0.48)] p-4 backdrop-blur-[3px]">
      <div className="flex max-h-[942px] min-w-px max-w-[768px] flex-1 flex-col items-start overflow-clip rounded-2xl bg-white shadow-[0px_20px_50px_0px_rgba(41,21,14,0.18)]">
        {/* 1. Cabecera */}
        <div className="flex w-full shrink-0 items-start justify-between bg-[rgba(255,240,237,0.7)] px-6 pb-4 pt-6">
          <div className="flex items-start gap-4">
            <div className="flex size-[48px] shrink-0 items-center justify-center rounded-2xl bg-[#fed7cb] drop-shadow-[0px_1px_1px_rgba(0,0,0,0.05)]">
              <Croissant className="size-[21px] text-brand" strokeWidth={2} aria-hidden />
            </div>
            <div className="flex flex-col items-start">
              <div className="flex w-full items-center gap-1 pb-1">
                <span className="rounded-xl bg-[#ffdbca] px-2 py-[2px] text-[11px] font-bold leading-[14px] tracking-[0.275px] text-[#331200]">
                  NUEVO PRODUCTO
                </span>
                <span className="h-[14px] w-[79px]" />
              </div>
              <h2 className="whitespace-nowrap text-[24px] font-bold leading-[32px] tracking-[-0.6px] text-ink">
                Nuevo Producto de Mayoreo
              </h2>
            </div>
          </div>
          <Link
            href={"/catalogo" as Route}
            aria-label="Cerrar"
            onClick={resetForm}
            className="flex flex-col items-center justify-center rounded-lg px-2 pb-[10px] pt-2"
          >
            <X className="size-[14px] text-ink" strokeWidth={2} aria-hidden />
          </Link>
        </div>

        <ProductForm key={formKey} />

        <div className="flex w-full shrink-0 items-center justify-between bg-[rgba(255,240,237,0.9)] px-6 py-4 shadow-[0px_-2px_10px_0px_rgba(0,0,0,0.03)] backdrop-blur-[2px]">
          <div className="h-[14px] w-0" />
          <div className="flex items-center gap-2">
            <Link
              href={"/catalogo" as Route}
              onClick={resetForm}
              className="flex items-center justify-center rounded-lg px-4 py-[10px] text-[12px] font-semibold leading-[16px] tracking-[0.12px] text-ink-muted"
            >
              Cancelar
            </Link>
            <button
              type="submit"
              form={FORM_ID}
              className="relative flex items-center gap-2 rounded-lg bg-brand-accent px-6 py-[10px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]"
            >
              <CircleCheck className="size-[16.667px] text-white" strokeWidth={1.75} aria-hidden />
              <span className="whitespace-nowrap text-center text-[12px] font-bold leading-[16px] tracking-[0.12px] text-white">
                Crear Producto
              </span>
            </button>
          </div>
        </div>
      </div>
    </ModalBackdrop>
  );
}