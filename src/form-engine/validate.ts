import type { FieldSchema } from "../schema/types";

export function validateField(
  field: FieldSchema,
  value: unknown
): string | null {
  if (field.required) {
    if (
      value === undefined ||
      value === null ||
      value === "" ||
      value === false
    ) {
      return `${field.label} is required`;
    }
  }

  return null;
}
