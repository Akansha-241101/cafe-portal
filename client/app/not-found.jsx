import Link from "next/link";
import { Coffee } from "lucide-react";
import StatusMessage from "@/components/shared/StatusMessage";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/constants/routes";

export default function NotFound() {
  return (
    <StatusMessage
      icon={Coffee}
      title="This page doesn't exist"
      text="The link may be old or mistyped."
      action={
        <Button asChild size="lg">
          <Link href={ROUTES.DASHBOARD}>Go to dashboard</Link>
        </Button>
      }
    />
  );
}
