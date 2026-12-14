"use client";

import { Suspense, useState } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import ThemeProvider from "../providers/ThemeProvider";
import AppShell from "@/components/AppShell";

export default function Providers({ children }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  return (
    <ThemeProvider>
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
