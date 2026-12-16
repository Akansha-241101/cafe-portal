import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Loading, empty or error message. `action` is an optional link or button.
// Passing `onRetry` marks it as an error and shows "Try again".
export default function StatusMessage({ text, action, onRetry }) {
  return (
    <div
      role={onRetry ? "alert" : "status"}
      className="flex flex-col items-center gap-3 px-4 py-10 text-center text-sm"
    >
      <p className={cn(onRetry ? "text-destructive" : "text-muted-foreground")}>
        {text}
      </p>
      {onRetry ? (
        <Button type="button" variant="outline" onClick={() => onRetry()}>
          Try again
        </Button>
      ) : null}
      {action}
    </div>
  );
}
