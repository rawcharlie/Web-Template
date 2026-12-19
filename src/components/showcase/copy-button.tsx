"use client";

import { useEffect, useRef, useState } from "react";
import { AlertCircle, Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

type CopyStatus = "idle" | "copied" | "error";

interface CopyButtonProps {
  value: string;
  label?: string;
  copiedLabel?: string;
  className?: string;
}

export function CopyButton({
  value,
  label = "Copy code",
  copiedLabel = "Copied",
  className,
}: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopy = async () => {
    if (timerRef.current) clearTimeout(timerRef.current);

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = value;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const succeeded = document.execCommand("copy");
        document.body.removeChild(textarea);
        if (!succeeded) {
          throw new Error("Copy command failed");
        }
      }
      setStatus("copied");
    } catch {
      setStatus("error");
    }

    timerRef.current = setTimeout(() => {
      setStatus("idle");
    }, 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-live="polite"
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        status === "copied"
          ? "border-success/30 bg-success-muted text-success"
          : status === "error"
            ? "border-destructive/30 bg-destructive-muted text-destructive"
            : "border-border bg-surface-elevated text-foreground hover:bg-muted",
        className
      )}
    >
      {status === "copied" ? (
        <>
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{copiedLabel}</span>
        </>
      ) : status === "error" ? (
        <>
          <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Copy failed</span>
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
