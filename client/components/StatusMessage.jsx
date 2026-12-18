import { CircleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

// Empty or error message. `action` is an optional link or button.
// Passing `onRetry` marks it as an error and shows "Try again".
export default function StatusMessage({
  icon: Icon,
  title,
  text,
  action,
  onRetry,
}) {
  return (
    <div
      role={onRetry ? "alert" : "status"}
      className="flex flex-col items-center gap-4 rounded-xl border border-dashed px-6 py-12 text-center"
    >
      {onRetry ? (
        <CircleAlert className="size-8 text-destructive" aria-hidden="true" />
      ) : null}
      {Icon ? (
        <Icon className="size-8 text-muted-foreground" aria-hidden="true" />
      ) : null}
      <div className="max-w-sm space-y-1">
        <p className="font-medium">{title}</p>
        {text ? <p className="text-sm text-muted-foreground">{text}</p> : null}
      </div>
      {onRetry ? (
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={() => onRetry()}
        >
          Try again
        </Button>
      ) : null}
      {action}
    </div>
  );
}
