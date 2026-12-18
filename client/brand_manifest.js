// Brand manifest: the single source of truth for brand values.
// Plain data only: no logic, no secrets. Unknown values are "TBD".
// app/globals.css mirrors `colors` and `fonts` as CSS tokens, because CSS
// cannot import this file. Change both files together.

export const BRAND = {
  name: "Cafe Portal",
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
      background: "#0a0a0a",
      foreground: "#eeeeee",
      primary: "#ffe0c2",
      primaryForeground: "#081a1b",
      secondary: "#393028",
      secondaryForeground: "#ffe0c2",
      destructive: "#e54d2e",
    },
  },

  // Google fonts loaded with next/font in app/layout.jsx: Young Serif for
  // headings (one weight only), Merriweather for body text.
  fonts: {
    heading: '"Young Serif", ui-serif, Georgia, serif',
    sans: "Merriweather, ui-serif, Georgia, serif",
    serif: "Merriweather, ui-serif, Georgia, serif",
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  },

  contact: {
    email: "TBD",
    phone: "TBD",
    address: "TBD",
  },

  socials: "TBD",
};
