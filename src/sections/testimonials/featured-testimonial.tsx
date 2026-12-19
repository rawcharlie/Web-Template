import { Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export interface FeaturedTestimonialProps {
  quote: string;
  author: string;
  role: string;
  company?: string;
  avatarUrl?: string;
  className?: string;
}

export function FeaturedTestimonial({
  quote,
  author,
  role,
  company,
  avatarUrl,
  className,
}: FeaturedTestimonialProps) {
  return (
    <section
      className={cn("w-full bg-surface-elevated px-6 py-16 sm:py-24", className)}
    >
      <figure className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <Quote className="h-8 w-8 text-primary/60" aria-hidden="true" />
        <blockquote className="text-balance text-xl font-medium leading-9 text-foreground sm:text-2xl">
          &ldquo;{quote}&rdquo;
        </blockquote>
        <figcaption className="flex items-center gap-3.5">
          <Avatar src={avatarUrl} alt={author} size="md" />
          <div className="text-left">
            <p className="text-sm font-semibold text-foreground">{author}</p>
            <p className="text-xs text-muted-foreground">
              {role}
              {company ? `, ${company}` : ""}
            </p>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
