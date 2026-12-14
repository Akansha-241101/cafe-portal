"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./themeContext";
import {
  isDarkTheme,
  resolveInitialThemePreference,
  setStoredThemePreference,
} from "../lib/themeStorage";

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const initial = resolveInitialThemePreference();
    setTheme(initial);
    document.body.classList.toggle("dark", initial === "dark");
  }, []);

  const isDarkMode = isDarkTheme(theme);

  useEffect(() => {
    document.body.classList.toggle("dark", isDarkMode);
    setStoredThemePreference(theme);
  }, [isDarkMode, theme]);

  const setDarkMode = useCallback((enabled) => {
    setTheme(enabled ? "dark" : "light");
  }, []);

  const value = useMemo(
    () => ({ isDarkMode, setDarkMode }),
    [isDarkMode, setDarkMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
