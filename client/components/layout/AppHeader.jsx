import { Coffee } from "lucide-react";
import { BRAND } from "@/brand_manifest";
import ThemeModeToggle from "./ThemeModeToggle";
import UserAvatar from "./UserAvatar";

// Top bar of the content column. The brand shows only on mobile, where
// there is no sidebar; the theme switch and the user sit on the right.
export default function AppHeader() {
  return (
    <header className="sticky top-0 z-20 flex h-14 shrink-0 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:px-6 md:px-8">
      <Coffee className="size-5 text-primary md:hidden" aria-hidden="true" />
      <p className="font-heading md:hidden">{BRAND.name}</p>
      <div className="ml-auto flex items-center gap-4">
        <ThemeModeToggle />
        <UserAvatar />
      </div>
    </header>
  );
}
