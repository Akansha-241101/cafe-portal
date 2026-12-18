import { Merriweather, Young_Serif } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { BRAND } from "@/brand_manifest";

export const metadata = {
  title: BRAND.name,
  description: BRAND.description,
};

// Young Serif ships one weight only. Each font exposes a CSS variable
// that globals.css turns into the heading and body font tokens.
const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-merriweather",
});

// suppressHydrationWarning: next-themes sets the theme class on <html>
// before React hydrates, so server and client markup differ on purpose.
export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${merriweather.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
