import { Input } from "@/components/ui/input";
import FormField from "./FormField";

// The "Name" input every manage form starts with.
export default function NameField({ value, onChange, placeholder, error }) {
  return (
    <FormField id="name" label="Name" error={error}>
      <Input
        id="name"
        className="h-9"
        autoComplete="off"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? "name-error" : undefined}
      />
    </FormField>
  );
}
