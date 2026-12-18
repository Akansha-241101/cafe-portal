import { CircleAlert } from "lucide-react";
import { Label } from "@/components/ui/label";

// Label, control and error message. Give the control the same `id`, plus
// aria-invalid and aria-describedby={`${id}-error`} when there is an error.
export default function FormField({ id, label, error, children }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5">
          <CircleAlert
            className="size-4 shrink-0 text-destructive"
            aria-hidden="true"
          />
          {error}
        </p>
      ) : null}
    </div>
  );
}
