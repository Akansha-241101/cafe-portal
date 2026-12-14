"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./themeContext";
import {
  isDarkTheme,
  resolveInitialThemePreference,
  setStoredThemePreference,
} from "../lib/themeStorage";

function applyDarkClass(dark) {
  document.documentElement.classList.toggle("dark", dark);
}

export default function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const initial = resolveInitialThemePreference();
    setTheme(initial);
    applyDarkClass(initial === "dark");
  }, []);

  const isDarkMode = isDarkTheme(theme);

  useEffect(() => {
    applyDarkClass(isDarkMode);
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
