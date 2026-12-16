import Link from "next/link";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function NewOrderButton() {
  return (
    <Button asChild size="lg">
      <Link href={ROUTES.ORDER_NEW}>
        <Plus aria-hidden="true" /> New order
      </Link>
    </Button>
  );
}
