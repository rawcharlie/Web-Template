import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  avatarUrl?: string;
}

export interface TeamSectionProps {
  title: string;
  description?: string;
  members: TeamMember[];
  className?: string;
}

export function TeamSection({
  title,
  description,
  members,
  className,
}: TeamSectionProps) {
  return (
    <section
      className={cn("@container w-full bg-surface-elevated px-5 py-12 @sm:px-6 @2xl:py-16", className)}
    >
      <div className="mx-auto max-w-6xl space-y-8 @2xl:space-y-10">
        <div className="max-w-2xl space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground @lg:text-3xl">
            {title}
          </h2>
          {description && (
            <p className="text-sm leading-6 text-muted-foreground @lg:text-base">
              {description}
            </p>
          )}
        </div>

        <div className="grid gap-5 @xl:grid-cols-2 @4xl:grid-cols-3">
          {members.map((member) => (
            <article
              key={member.name}
              className="flex flex-col gap-4 rounded-xl border border-border bg-surface p-6 shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <Avatar src={member.avatarUrl} alt={member.name} size="lg" />
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="truncate text-sm text-primary">{member.role}</p>
                </div>
              </div>
              {member.bio && (
                <p className="text-sm leading-6 text-muted-foreground">
                  {member.bio}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
