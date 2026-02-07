import type { FieldSchema } from "../schema/types";

interface Props {
  field: FieldSchema;
  value: unknown;
  error: string | null;
  onChange: (value: unknown) => void;
}

export function FieldRenderer({
  field,
  value,
  error,
  onChange,
}: Props) {
  const inputId = `field-${field.name}`;
  const errorId = `error-${field.name}`;

  if (field.type === "text") {
    return (
      <div className="flex flex-col gap-1">
        <label htmlFor={inputId} className="font-medium">
          {field.label}
        </label>

        <input
          id={inputId}
          className={`border rounded p-2 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
            error ? "border-red-500" : "border-gray-300"
          }`}
          placeholder={field.placeholder}
          value={(value as string) ?? ""}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          onChange={(e) => onChange(e.target.value)}
        />

        {error && (
          <span
            id={errorId}
            role="alert"
            className="text-sm text-red-600"
          >
            {error}
          </span>
        )}
      </div>
    );
  }

  if (field.type === "checkbox") {
    return (
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <input
            id={inputId}
            type="checkbox"
            checked={Boolean(value)}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            onChange={(e) => onChange(e.target.checked)}
          />
          <label htmlFor={inputId}>{field.label}</label>
        </div>

        {error && (
          <span
            id={errorId}
            role="alert"
            className="text-sm text-red-600"
          >
            {error}
          </span>
        )}
      </div>
    );
  }

  return null;
}
