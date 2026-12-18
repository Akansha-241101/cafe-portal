"use client";

import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import AppShell from "@/components/layout/AppShell";
import { Toaster } from "@/components/ui/sonner";
import { STORAGE_KEYS } from "@/constants/storageKeys";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, refetchOnWindowFocus: false } },
});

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
        {/* pointer-events-auto keeps "Undo" tappable while a sheet is open */}
        <Toaster
          position="top-center"
          className="toaster group pointer-events-auto"
        />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
