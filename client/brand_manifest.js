// Brand manifest: the single source of truth for brand values.
// Plain data only: no logic, no secrets. Unknown values are "TBD".
// app/globals.css mirrors `colors` and `fonts` as CSS tokens, because CSS
// cannot import this file. Change both files together.

export const BRAND = {
  name: "Coffee Mustache",
  appName: "Coffee Mustache Admin",
  tagline: "TBD",
  description: "Minimal cafe admin learning app",
  audience: "Cafe waiters managing menu, seating, tables and orders",
  voice: "TBD",
  domain: "TBD",

  // No logo files exist yet; the UI uses the Lucide "Coffee" icon instead.
  logo: {
    light: "TBD",
    dark: "TBD",
    favicon: "TBD",
  },

  colors: {
    light: {
      background: "#f9f9f9",
      foreground: "#202020",
      primary: "#644a40",
      primaryForeground: "#ffffff",
      secondary: "#ffdfb5",
      secondaryForeground: "#582d1d",
      destructive: "#e54d2e",
    },
    dark: {
      background: "#111111",
      foreground: "#eeeeee",
      primary: "#ffe0c2",
      primaryForeground: "#081a1b",
      secondary: "#393028",
      secondaryForeground: "#ffe0c2",
      destructive: "#e54d2e",
    },
  },

  // System font stacks (no web fonts are loaded).
  fonts: {
    sans: 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
    serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },

  contact: {
    email: "TBD",
    phone: "TBD",
    address: "TBD",
  },

  socials: "TBD",
};
