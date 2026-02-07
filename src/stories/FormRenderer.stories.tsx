import type { Meta, StoryObj } from "@storybook/react";
import { FormRenderer } from "../form-engine/FormRenderer";
import { exampleSchema } from "../schema/exampleSchema";

const meta: Meta<typeof FormRenderer> = {
  title: "Form Builder/FormRenderer",
  component: FormRenderer,
};

export default meta;

type Story = StoryObj<typeof FormRenderer>;

export const Basic: Story = {
  args: {
    schema: exampleSchema,
  },
};
