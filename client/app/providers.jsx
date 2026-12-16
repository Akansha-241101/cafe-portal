"use client";

import { Suspense, useState } from "react";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import AppShell from "@/components/AppShell";
import { STORAGE_KEYS } from "@/constants/storageKeys";

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: 1,
        refetchOnWindowFocus: false,
      },
    },
  });
}

export default function Providers({ children }) {
  const [queryClient] = useState(createQueryClient);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      storageKey={STORAGE_KEYS.THEME}
    >
      <QueryClientProvider client={queryClient}>
        <Suspense
          fallback={
            <div className="p-6 text-sm text-muted-foreground">Loading…</div>
          }
        >
          <AppShell>{children}</AppShell>
        </Suspense>
        <Toaster position="top-center" />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
