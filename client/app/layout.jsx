import "./globals.css";
import Providers from "./providers";
import { BRAND } from "@/brand_manifest";

export const metadata = {
  title: BRAND.appName,
  description: BRAND.description,
};

// suppressHydrationWarning: next-themes sets the theme class on <html>
// before React hydrates, so server and client markup differ on purpose.
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
