import FormField from "@/components/shared/FormField";
import { Input } from "@/components/ui/input";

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
