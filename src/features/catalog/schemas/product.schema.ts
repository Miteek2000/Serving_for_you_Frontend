import { mixed, number, object, string } from "yup";
import type { InferType } from "yup";
import { PRODUCT_SIZES, PRODUCT_UNITS } from "../data/product-options";
import { SAFE_MULTILINE, SAFE_TEXT, SAFE_TEXT_MSG } from "@/shared/lib/safe-text";

const MAX_PRICE = 1_000_000;

export const createProductSchema = object({
  nombre: string()
    .trim()
    .required("Escribe el nombre del producto")
    .max(255, "Máximo 255 caracteres").matches(SAFE_TEXT, SAFE_TEXT_MSG),
  // Las categorías válidas las define la API (GET /categorias); aquí solo se exige elegir una.
  categoria: string().required("Selecciona una categoría"),
  unidad_medida: string()
    .required("Selecciona la unidad de medida")
    .oneOf(
      PRODUCT_UNITS.map((unit) => unit.value),
      "Selecciona una unidad válida",
    ),
  tamano: string()
    .oneOf(
      PRODUCT_SIZES.map((size) => size.value),
      "Selecciona un tamaño válido",
    )
    .optional(),
  precio_unitario: number()
    .transform((value, original) => (original === "" || original == null ? undefined : value))
    .typeError("Escribe un precio válido")
    .required("Escribe el precio")
    .moreThan(0, "El precio debe ser mayor a 0")
    .max(MAX_PRICE, "El precio máximo es $1,000,000"),
  descripcion_producto: string().trim().max(1000, "Máximo 1000 caracteres").matches(SAFE_MULTILINE, SAFE_TEXT_MSG).optional(),
  imagen: mixed<File>().required("Agrega una fotografía del producto"),
});

export type CreateProductValues = InferType<typeof createProductSchema>;

export const editProductSchema = createProductSchema.shape({
  imagen: mixed<File>().optional(),
});

export type EditProductValues = InferType<typeof editProductSchema>;
