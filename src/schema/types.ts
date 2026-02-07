export type FieldType = "text" | "checkbox";

export interface ShowIfCondition {
  field: string;
  equals: unknown;
}

export interface BaseField {
  name: string;
  label: string;
  required?: boolean;
  showIf?: ShowIfCondition;
}

export interface TextField extends BaseField {
  type: "text";
  placeholder?: string;
}

export interface CheckboxField extends BaseField {
  type: "checkbox";
}

export type FieldSchema = TextField | CheckboxField;

export interface FormSchema {
  fields: FieldSchema[];
}
