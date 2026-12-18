import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

// Placeholder blocks shown while data loads. Pass the layout of the real
// content in `className` and the size of one block in `itemClassName`.
export default function LoadingSkeleton({
  count,
  className,
  itemClassName = "h-16",
}) {
  return (
    <div role="status" className={cn("grid gap-3", className)}>
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} className={cn("rounded-xl", itemClassName)} />
      ))}
    </div>
  );
}
