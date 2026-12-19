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
      className={cn("@container w-full bg-surface-elevated px-5 py-12 @sm:px-6 @2xl:py-20", className)}
    >
      <figure className="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
        <Quote className="h-8 w-8 text-primary/60" aria-hidden="true" />
        <blockquote className="text-balance text-lg font-medium leading-8 text-foreground @lg:text-2xl @lg:leading-9">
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
