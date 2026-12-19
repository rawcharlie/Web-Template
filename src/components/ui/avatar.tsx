"use client";

import { useState, type ComponentPropsWithRef } from "react";
import { cn } from "@/lib/utils";

export type AvatarSize = "sm" | "md" | "lg" | "xl";
export type AvatarStatus = "online" | "offline" | "busy";

export interface AvatarProps extends ComponentPropsWithRef<"div"> {
  src?: string;
  alt: string;
  fallback?: string;
  size?: AvatarSize;
  status?: AvatarStatus;
}

const SIZE_CLASSES: Record<AvatarSize, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
  xl: "h-16 w-16 text-lg",
};

const STATUS_CLASSES: Record<AvatarStatus, string> = {
  online: "bg-success",
  offline: "bg-muted-foreground",
  busy: "bg-destructive",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function Avatar({
  src,
  alt,
  fallback,
  size = "md",
  status,
  className,
  ...props
}: AvatarProps) {
  const [imageError, setImageError] = useState(false);
  const showImage = Boolean(src) && !imageError;

  return (
    <div
      className={cn("relative inline-flex shrink-0", SIZE_CLASSES[size], className)}
      {...props}
    >
      <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-border bg-primary-muted font-semibold text-primary">
        {showImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={alt}
            onError={() => setImageError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-label={alt}>{fallback ?? getInitials(alt)}</span>
        )}
      </div>
      {status && (
        <span
          aria-label={`Status: ${status}`}
          className={cn(
            "absolute bottom-0 right-0 block rounded-full ring-2 ring-background",
            size === "sm" ? "h-2 w-2" : "h-2.5 w-2.5",
            STATUS_CLASSES[status]
          )}
        />
      )}
    </div>
  );
}
