"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";

function TopBar({ slug }: { slug: string }) {
  const searchParams = useSearchParams();
  if (searchParams.get("embed") === "1") {
    return null;
  }

  return (
    <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated/95 px-4 py-2 text-xs backdrop-blur-md">
      <Link
        href="/templates"
        className="inline-flex items-center gap-1.5 rounded-sm font-medium text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Back to Templates
      </Link>
      <span className="font-mono text-muted-foreground">
        Preview: {slug} (demo content)
      </span>
    </div>
  );
}

export function TemplatePreviewChrome({
  slug,
  children,
}: {
  slug: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <Suspense fallback={null}>
        <TopBar slug={slug} />
      </Suspense>
      {children}
    </div>
  );
}
