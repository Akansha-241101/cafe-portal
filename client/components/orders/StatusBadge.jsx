import { Check, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Order status in words and an icon, never colour alone.
export default function StatusBadge({ status }) {
  const isOpen = status === "open";
  const Icon = isOpen ? Clock : Check;
  return (
    <Badge variant={isOpen ? "secondary" : "outline"} className="capitalize">
      <Icon aria-hidden="true" /> {status}
    </Badge>
  );
}
