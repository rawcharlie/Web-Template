"use client";

import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "motion/react";
import { CommandPalette } from "@/components/showcase/command-palette";
import { Header } from "@/components/showcase/header";
import { LiveThemeProvider } from "@/components/showcase/live-theme-provider";
import { MobileNav } from "@/components/showcase/mobile-nav";
import { Sidebar } from "@/components/showcase/sidebar";

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (pathname.startsWith("/review/")||pathname==="/studio" || pathname.startsWith("/templates/preview")) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen w-full bg-background text-foreground">
          {children}
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <LiveThemeProvider>
        <div className="flex min-h-screen w-full overflow-x-hidden bg-background text-foreground">
          <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-64 lg:flex-col">
            <Sidebar />
          </div>

          <MobileNav open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
          <CommandPalette
            key={paletteOpen ? "open" : "closed"}
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
          />

          <div className="flex min-w-0 flex-1 flex-col lg:pl-64">
            <Header
              mobileNavOpen={mobileNavOpen}
              onToggleMobileNav={() => setMobileNavOpen((prev) => !prev)}
              onOpenCommandPalette={() => setPaletteOpen(true)}
            />
            <main className="flex w-full min-w-0 flex-1 flex-col gap-8 px-4 py-8 sm:px-6 lg:px-8">
              {children}
            </main>
          </div>
        </div>
      </LiveThemeProvider>
    </MotionConfig>
  );
}
