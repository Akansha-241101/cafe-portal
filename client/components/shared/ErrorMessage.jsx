import { CircleAlert } from "lucide-react";

export default function ErrorMessage({ title }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center"
    >
      <CircleAlert className="size-8 text-destructive" aria-hidden="true" />
      <div className="max-w-sm space-y-1">
        <p className="font-medium">{title}</p>
        <p className="text-sm text-muted-foreground">
          Refresh the page to try again.
        </p>
      </div>
    </div>
  );
}
