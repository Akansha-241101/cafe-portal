import { CircleAlert } from "lucide-react";
import { Label } from "@/components/ui/label";

// The control inside needs the same id, and aria-describedby `${id}-error`
export default function FormField({ id, label, error, children }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5">
          <CircleAlert
            className="size-4 shrink-0 text-destructive"
            aria-hidden="true"
          />
          {error}
        </p>
      )}
    </div>
  );
}
