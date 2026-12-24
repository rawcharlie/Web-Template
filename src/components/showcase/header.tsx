"use client";

import { ProjectPicker } from "@/studio/store";
import { Search } from "lucide-react";
import { AnimatedHamburger } from "@/components/ui/animated-hamburger";
import { LiveThemeSwitcher } from "@/components/showcase/live-theme-provider";
import { ThemeToggle } from "@/components/showcase/theme-toggle";

interface HeaderProps {
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
  onOpenCommandPalette: () => void;
}

export function Header({
  mobileNavOpen,
  onToggleMobileNav,
  onOpenCommandPalette,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/85 px-3 backdrop-blur-md sm:gap-3 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
        <AnimatedHamburger
          open={mobileNavOpen}
          onClick={onToggleMobileNav}
          className="bg-surface-elevated lg:hidden"
        />
        <ProjectPicker />
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette"
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Quick jump</span>
          <kbd className="hidden rounded border border-border bg-surface-elevated px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline">
            Ctrl K
          </kbd>
        </button>
        <LiveThemeSwitcher />
        <ThemeToggle />
      </div>
    </header>
  );
}
