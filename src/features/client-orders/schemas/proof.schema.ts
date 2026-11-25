import { mixed, object } from "yup";
import { PROOF_MAX_BYTES, PROOF_TYPES } from "@/features/collections";

export const proofSchema = object({
  comprobante: mixed<File>()
    .required("Adjunta el comprobante de tu transferencia")
    .test("type", "Solo PDF, PNG o JPG", (file) => !file || PROOF_TYPES.includes(file.type))
    .test("size", "El archivo no debe pasar de 5 MB", (file) => !file || file.size <= PROOF_MAX_BYTES),
});

