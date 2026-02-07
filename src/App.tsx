import { FormRenderer } from "./form-engine/FormRenderer";
import { exampleSchema } from "./schema/exampleSchema";

export default function App() {
  return (
    <div className="p-8">
      <h1 className="text-xl font-bold mb-4">
        Schema-Driven Form Builder
      </h1>

      <FormRenderer schema={exampleSchema} />
    </div>
  );
}
