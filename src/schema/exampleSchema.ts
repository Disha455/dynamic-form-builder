import type { FormSchema } from "./types";

export const exampleSchema: FormSchema = {
  fields: [
    {
      type: "checkbox",
      name: "subscribe",
      label: "Subscribe to newsletter",
    },
    {
      type: "text",
      name: "email",
      label: "Email address",
      required: true,
      placeholder: "Enter your email",
      showIf: {
        field: "subscribe",
        equals: true,
      },
    },
  ],
};
