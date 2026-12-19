import { cn } from "@/lib/utils";
import { Accordion } from "@/components/ui/accordion";

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  title: string;
  description?: string;
  items: FaqEntry[];
  variant?: "accordion" | "two-column";
  className?: string;
}

export function FaqSection({
  title,
  description,
  items,
  variant = "accordion",
  className,
}: FaqSectionProps) {
  return (
    <section className={cn("@container w-full bg-surface px-5 py-12 @sm:px-6 @2xl:py-16", className)}>
      <div className="mx-auto max-w-5xl space-y-8 @2xl:space-y-10">
        <div className="mx-auto max-w-2xl space-y-2 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
              {description}
            </p>
          )}
        </div>

        {variant === "two-column" ? (
          <dl className="grid gap-5 @2xl:grid-cols-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-border bg-surface-elevated p-6 shadow-sm"
              >
                <dt className="text-base font-semibold text-foreground">
                  {item.question}
                </dt>
                <dd className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        ) : (
          <div className="mx-auto max-w-3xl">
            <Accordion
              items={items.map((item) => ({
                id: item.id,
                title: item.question,
                content: item.answer,
              }))}
            />
          </div>
        )}
      </div>
    </section>
  );
}
