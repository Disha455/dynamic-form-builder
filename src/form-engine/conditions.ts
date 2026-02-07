import type { FieldSchema } from "../schema/types";

export function shouldShowField(
  field: FieldSchema,
  values: Record<string, unknown>
): boolean {
  if (!field.showIf) {
    return true;
  }

  const dependentValue = values[field.showIf.field];
  return dependentValue === field.showIf.equals;
}
