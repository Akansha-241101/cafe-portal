import { Check, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ORDER_STATUS } from "@/constants/orderStatus";

// Order status in words and an icon, never colour alone.
export default function StatusBadge({ status }) {
  const isActive = status === ORDER_STATUS.ACTIVE;
  const Icon = isActive ? Clock : Check;
  return (
    <Badge variant={isActive ? "secondary" : "outline"} className="capitalize">
      <Icon aria-hidden="true" /> {status}
    </Badge>
  );
}
