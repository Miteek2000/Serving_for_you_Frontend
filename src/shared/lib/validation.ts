import { ValidationError } from "yup";
import type { InferType, Schema } from "yup";

export type FieldErrors = Record<string, string>;

export type ValidationResult<T> =
  | { ok: true; values: T; errors: null }
  | { ok: false; values: null; errors: FieldErrors };

export function validateWithYup<S extends Schema>(
  schema: S,
  input: unknown,
): ValidationResult<InferType<S>> {
  try {
    const values = schema.validateSync(input, {
      abortEarly: false,
      stripUnknown: true,
    }) as InferType<S>;
    return { ok: true, values, errors: null };
  } catch (error) {
    if (!(error instanceof ValidationError)) throw error;

    const errors: FieldErrors = {};
    for (const issue of error.inner) {
      if (issue.path && !(issue.path in errors)) errors[issue.path] = issue.message;
    }
    return { ok: false, values: null, errors };
  }
}