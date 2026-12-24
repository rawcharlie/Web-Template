"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { SocialIcon, type SocialLink } from "@/components/ui/social-icons";
import { useBooking } from "@/sections/booking/appointment-booking";

export interface RoleIntroProps {
  badge?: string;
  greeting?: string;
  title: string;
  description?: string;
  typingRoles?: string[];
  socials?: SocialLink[];
  primaryCta?: { label: string; href: string; newTab?: boolean };
  secondaryCta?: { label: string; href: string; newTab?: boolean };
  align?: "center" | "left" | "responsive";
  embedded?: boolean;
  variant?: "default" | "editorial";
  className?: string;
}

const ALIGN_CLASSES = {
  center: {
    container: "text-center",
    stack: "items-center",
    actions: "justify-center",
  },
  left: {
    container: "text-left",
    stack: "items-start",
    actions: "justify-start",
  },
  responsive: {
    container: "text-center @2xl:text-left",
    stack: "items-center @2xl:items-start",
    actions: "justify-center @2xl:justify-start",
  },
} as const;

function TypewriterRole({ roles }: { roles: string[] }) {
  const reduceMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduceMotion || roles.length === 0) return;
    const current = roles[roleIndex % roles.length] ?? "";

    const delay =
      !deleting && charCount === current.length
        ? 1800
        : deleting && charCount === 0
          ? 350
          : deleting
            ? 40
            : 75;

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((n) => n + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((n) => n - 1);
      } else {
        setDeleting(false);
        setRoleIndex((i) => (i + 1) % roles.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, reduceMotion, roleIndex, roles]);

  if (roles.length === 0) return null;

  const activeRole = roles[roleIndex % roles.length] ?? "";
  const visibleText = reduceMotion ? roles[0] : activeRole.slice(0, charCount);

  return (
    <p
      className="min-h-7 text-base font-semibold tracking-tight text-muted-foreground @lg:text-xl"
      aria-label={roles[0]}
    >
      <span>{visibleText}</span>
      {!reduceMotion && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[1.1em] w-[2px] translate-y-[2px] animate-pulse bg-primary"
        />
      )}
    </p>
  );
}

export function RoleIntro({
  badge,
  greeting,
  title,
  description,
  typingRoles,
  socials,
  primaryCta,
  secondaryCta,
  align = "center",
  embedded = false,
  variant = "default",
  className,
}: RoleIntroProps) {
  const alignment = ALIGN_CLASSES[align];
  const Wrapper = embedded ? "div" : "section";
  const isEditorial = variant === "editorial";
  const booking = useBooking();

  function handleCtaClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (booking && (href === "#book" || href === "/book")) {
      event.preventDefault();
      booking.openBooking();
    }
  }

  return (
    <Wrapper
      className={cn(
        embedded
          ? "w-full"
          : "@container w-full bg-surface-elevated px-5 py-16 @sm:px-6 @2xl:py-24",
        alignment.container,
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-3xl flex-col",
          isEditorial ? "gap-4 @2xl:gap-5" : "gap-6",
          alignment.stack,
        )}
      >
        {isEditorial && (greeting || badge) ? (
          <p className="text-sm font-semibold tracking-wide text-muted-foreground @lg:text-lg">
            {greeting || badge}
          </p>
        ) : (
          badge && <Badge variant="primary">{badge}</Badge>
        )}

        <h1
          className={cn(
            "text-balance tracking-tight text-foreground",
            isEditorial
              ? "text-3xl font-bold leading-[1.08] @sm:text-4xl @2xl:text-6xl"
              : "text-3xl font-semibold @lg:text-5xl @4xl:text-6xl",
          )}
        >
          {title}
        </h1>

        {typingRoles && typingRoles.length > 0 && (
          <TypewriterRole roles={typingRoles} />
        )}

        {description && (
          <p
            className={cn(
              "max-w-xl text-sm text-muted-foreground @lg:text-base",
              isEditorial ? "leading-6" : "leading-7 @lg:text-lg",
            )}
          >
            {description}
          </p>
        )}

        {socials && socials.length > 0 && (
          <ul
            aria-label="Social links"
            className={cn(
              "flex flex-wrap items-center gap-2.5 pt-1",
              alignment.actions,
            )}
          >
            {socials.map((item) => {
              const isExternal = item.href.startsWith("http");
              return (
                <li key={`${item.platform}-${item.label}`}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noreferrer noopener" : undefined}
                    className={cn(
                      "grid size-9 place-items-center rounded-full transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring @lg:size-10",
                      isEditorial
                        ? "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover"
                        : "border border-border bg-surface text-foreground hover:bg-muted",
                    )}
                  >
                    <SocialIcon platform={item.platform} />
                  </a>
                </li>
              );
            })}
          </ul>
        )}

        {(primaryCta || secondaryCta) && (
          <div
            className={cn(
              "flex flex-wrap items-center gap-3 pt-1",
              alignment.actions,
            )}
          >
            {primaryCta && (
              <Link
                href={primaryCta.href}
                target={primaryCta.newTab ? "_blank" : undefined}
                rel={primaryCta.newTab ? "noopener noreferrer" : undefined}
                onClick={(e) => handleCtaClick(e, primaryCta.href)}
                className={cn(
                  "inline-flex h-11 items-center justify-center gap-2 bg-primary text-sm text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isEditorial
                    ? "rounded-full px-7 font-semibold"
                    : "rounded-lg px-6 font-medium",
                )}
              >
                {primaryCta.label}
                {!isEditorial && (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                )}
              </Link>
            )}
            {secondaryCta && (
              <Link
                href={secondaryCta.href}
                target={secondaryCta.newTab ? "_blank" : undefined}
                rel={secondaryCta.newTab ? "noopener noreferrer" : undefined}
                onClick={(e) => handleCtaClick(e, secondaryCta.href)}
                className={cn(
                  "inline-flex h-11 items-center justify-center border border-border bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isEditorial ? "rounded-full" : "rounded-lg",
                )}
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </Wrapper>
  );
}

export interface PortraitHeroProps extends Omit<
  RoleIntroProps,
  "embedded" | "align" | "variant"
> {
  id?: string;
  image?: {
    src?: string;
    alt?: string;
    caption?: string;
    cutout?: boolean;
  };
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "AA";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function PortraitHero({
  id,
  image,
  className,
  ...heroProps
}: PortraitHeroProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = image?.src?.trim() ?? "";
  const showImage = Boolean(src && failedSrc !== src);
  const isCutout = Boolean(image?.cutout);
  const initials = getInitials(heroProps.title);

  return (
    <section
      id={id}
      className={cn(
        "@container relative flex h-full min-h-[100svh] w-full flex-col justify-center overflow-hidden bg-muted",
        className,
      )}
    >
      {/* Desktop sweeping elevated organic backdrop on the left half */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 760"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 hidden size-full @2xl:block"
      >
        <path
          d="M0 0H615C735 160 778 395 726 595C690 732 455 760 220 742C115 734 42 710 0 676V0Z"
          fill="var(--surface-elevated)"
        />
      </svg>

      <div className="relative mx-auto grid w-full max-w-6xl flex-1 items-center px-4 pt-12 pb-4 @2xl:grid-cols-[minmax(0,0.98fr)_minmax(0,1.02fr)] @2xl:gap-10 @2xl:px-8 @2xl:py-0">
        {/* Left section: Professional portrait (top centerpiece on mobile employer card) */}
        <div className="relative z-0 mx-auto flex h-[270px] w-full max-w-[300px] items-end justify-center @sm:h-[340px] @2xl:h-full @2xl:min-h-[100svh] @2xl:max-w-[460px] @2xl:self-end @2xl:pt-14">
          {showImage ? (
            <div
              className={cn(
                "relative h-full w-full overflow-hidden",
                !isCutout && "rounded-t-[2rem] @2xl:rounded-t-[2.5rem]",
              )}
            >
              <img
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                }}
                src={src}
                alt={image?.alt || `${heroProps.title} portrait`}

                loading="eager"

                sizes="(max-width: 768px) 360px, 460px"
                className={cn(
                  isCutout
                    ? "object-contain object-bottom"
                    : "object-cover object-top",
                )}
                onError={() => setFailedSrc(src)}
              />
            </div>
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-start overflow-hidden rounded-t-[2rem] border border-b-0 border-border bg-gradient-to-b from-surface-elevated via-surface to-muted px-6 pt-10 text-center shadow-sm @2xl:my-10 @2xl:h-[min(520px,72svh)] @2xl:justify-center @2xl:rounded-3xl @2xl:border-b @2xl:pt-0">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-45 [background-image:radial-gradient(var(--border-strong)_1px,transparent_1px)] [background-size:18px_18px]"
              />
              <div className="relative flex flex-col items-center gap-3">
                <div className="grid size-28 place-items-center rounded-full border-4 border-surface-elevated bg-muted shadow-md @2xl:size-32">
                  <span className="text-4xl font-bold tracking-tighter">
                    {initials}
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="inline-block rounded-full border border-border bg-surface-elevated px-3 py-0.5 font-mono text-xs font-semibold text-foreground">
                    {heroProps.title}
                  </span>
                  <p className="hidden text-xs font-medium text-muted-foreground @2xl:block">
                    {image?.caption || "Available for collaborations"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right section on desktop / Overlapping frosted employer card on mobile */}
        <div className="relative z-10 mx-auto -mt-20 w-full max-w-md rounded-2xl border border-border/80 bg-surface-elevated/88 px-5 py-5 shadow-lg backdrop-blur-md @sm:-mt-28 @sm:px-6 @sm:py-7 @2xl:mt-0 @2xl:max-w-none @2xl:rounded-none @2xl:border-0 @2xl:bg-transparent @2xl:px-0 @2xl:py-16 @2xl:pl-6 @2xl:shadow-none @2xl:backdrop-blur-none">
          <RoleIntro
            {...heroProps}
            embedded
            align="responsive"
            variant="editorial"
          />
        </div>
      </div>
    </section>
  );
}
