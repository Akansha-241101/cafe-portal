"use client";

import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppShell from "@/components/layout/AppShell";
import { Toaster } from "@/components/ui/sonner";
import { STORAGE_KEYS } from "@/constants/storageKeys";

// Settings for every query: try once more on failure, no refetch on tab focus
const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

// Wraps every page with the theme, the query cache, the layout and the toasts
export default function Providers({ children }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey={STORAGE_KEYS.THEME}
    >
      <QueryClientProvider client={queryClient}>
        <AppShell>{children}</AppShell>
        {/* An open sheet or dialog turns off taps on the rest of the page.
            pointer-events-auto keeps toast buttons such as "Undo" working. */}
        <Toaster
          position="top-center"
          className="toaster group pointer-events-auto"
        />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
