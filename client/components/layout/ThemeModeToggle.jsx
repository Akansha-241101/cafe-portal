"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Switch } from "@/components/ui/switch";

const subscribe = () => () => {};

// Light/dark switch. The theme is only known in the browser, so the switch
// renders unchecked on the server and picks up the real theme after hydration.
export default function ThemeModeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  // False on the server, true in the browser
  const isMounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const isDark = isMounted && resolvedTheme === "dark";

  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <Sun className="size-4" aria-hidden="true" />
      <Switch
        checked={isDark}
        onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
        aria-label="Dark mode"
      />
      <Moon className="size-4" aria-hidden="true" />
    </div>
  );
}
