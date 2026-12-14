"use client";

import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  isDarkMode: false,
  setDarkMode: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}
