"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "../providers/themeContext";
import { Button } from "@/components/ui/button";

export default function ThemeModeToggle({ className }) {
  const { isDarkMode, setDarkMode } = useTheme();
  const Icon = isDarkMode ? Sun : Moon;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      className={className}
      aria-label={isDarkMode ? "Switch to light theme" : "Switch to dark theme"}
      onClick={() => setDarkMode(!isDarkMode)}
    >
      <Icon aria-hidden="true" />
    </Button>
  );
}
