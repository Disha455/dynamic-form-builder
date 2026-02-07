import type { FormSchema } from "../schema/types";
import { FieldRenderer } from "./FieldRenderer";
import { useFormState } from "../hooks/useFormState";
import { validateField } from "./validate";
import { shouldShowField } from "./conditions";
import { useEffect } from "react";
import { loadFormState, saveFormState } from "./autosave";

interface Props {
  schema: FormSchema;
}

export function FormRenderer({ schema }: Props) {
  const saved = loadFormState();

const { values, errors, setValue, setError } = useFormState(
  saved?.values ?? {},
  saved?.errors ?? {}
);

useEffect(() => {
    saveFormState({ values, errors });
  }, [values, errors]);


  return (
    <form className="flex flex-col gap-4 max-w-md">
      {schema.fields.map((field) => {
        if (!shouldShowField(field, values)) {
          return null;
      }

        const value = values[field.name];
        const error = errors[field.name] ?? null;

        return (
          <FieldRenderer
            key={field.name}
            field={field}
            value={value}
            error={error}
            onChange={(val) => {
              setValue(field.name, val);
              const validationError = validateField(field, val);
              setError(field.name, validationError);
            }}
          />
        );
      })}

      <pre className="bg-gray-100 p-2 text-sm rounded">
        {JSON.stringify({ values, errors }, null, 2)}
      </pre>
    </form>
  );
}
