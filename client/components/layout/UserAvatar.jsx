import { Avatar, AvatarFallback } from "@/components/ui/avatar";

// Placeholder until auth exists (out of scope): a fixed demo staff member.
const DEMO_USER = { name: "Demo staff", initials: "DS" };

export default function UserAvatar() {
  return (
    <Avatar title={DEMO_USER.name}>
      <AvatarFallback className="bg-secondary text-xs text-secondary-foreground">
        <span aria-hidden="true">{DEMO_USER.initials}</span>
        <span className="sr-only">Signed in as {DEMO_USER.name}</span>
      </AvatarFallback>
    </Avatar>
  );
}
