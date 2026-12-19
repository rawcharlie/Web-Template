"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { AnimatedHamburger } from "@/components/ui/animated-hamburger";
import { ThemeToggle } from "@/components/showcase/theme-toggle";

interface HeaderProps {
  mobileNavOpen: boolean;
  onToggleMobileNav: () => void;
}

export function Header({ mobileNavOpen, onToggleMobileNav }: HeaderProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/");
      return;
    }
    router.push(`/?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between gap-2 border-b border-border bg-background/85 px-3 backdrop-blur-md sm:gap-3 sm:px-6 lg:px-8">
      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
        <AnimatedHamburger
          open={mobileNavOpen}
          onClick={onToggleMobileNav}
          className="bg-surface-elevated lg:hidden"
        />

        <form
          onSubmit={handleSubmit}
          role="search"
          className="relative hidden w-full max-w-sm sm:block"
        >
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search library..."
            aria-label="Search library from header"
            className="h-9 w-full rounded-lg border border-border bg-surface pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:bg-surface-elevated focus:outline-none focus:ring-2 focus:ring-ring/20"
          />
        </form>
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <span className="hidden rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted-foreground md:inline-flex">
          v0.1.0
        </span>
        <ThemeToggle />
      </div>
    </header>
  );
}
