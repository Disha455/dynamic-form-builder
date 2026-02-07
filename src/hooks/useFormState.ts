import { useState } from "react";

export function useFormState(
  initialValues: Record<string, unknown> = {},
  initialErrors: Record<string, string | null> = {}
) {
  const [values, setValues] = useState<Record<string, unknown>>(initialValues);
  const [errors, setErrors] = useState<Record<string, string | null>>(
    initialErrors
  );

  function setValue(name: string, value: unknown) {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function setError(name: string, error: string | null) {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  }

  return { values, errors, setValue, setError };
}
