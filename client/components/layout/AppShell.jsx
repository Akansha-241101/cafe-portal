import AppHeader from "./AppHeader";
import AppSidebar from "./AppSidebar";
import MobileNav from "./MobileNav";

// Desktop: sidebar beside the page. Mobile: tabs at the bottom.
// The header sits above the page on every screen size.
export default function AppShell({ children }) {
  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main id="main" className="flex-1 p-4 pb-24 sm:p-6 sm:pb-24 md:p-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
      <MobileNav />
    </div>
  );
}
