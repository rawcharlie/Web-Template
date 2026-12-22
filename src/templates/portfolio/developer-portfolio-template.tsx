import { Briefcase, Code2, GraduationCap } from "lucide-react";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { Badge } from "@/components/ui/badge";
import { StatsSection } from "@/sections/about/stats-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { SplitHero } from "@/sections/hero/split-hero";

export interface DeveloperPortfolioTemplateProps {
  ownerName?: string;
}

const SKILLS = [
  "TypeScript",
  "Next.js",
  "React",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "Accessibility",
  "Design Systems",
];

const PROJECTS = [
  {
    name: "Clinic Booking Interface",
    summary: "Responsive multi-section healthcare site with accessible appointment request flow.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    name: "Component Design Library",
    summary: "Reusable UI kit with semantic theme tokens, keyboard interactions, and code previews.",
    stack: ["React", "Tailwind v4", "Lucide"],
  },
  {
    name: "Hospitality Showcase",
    summary: "Room catalog, amenities overview, and mobile-friendly inquiry experience.",
    stack: ["App Router", "TypeScript"],
  },
];

const EXPERIENCE = [
  {
    role: "Senior Frontend Developer",
    company: "Northstar Digital (Sample)",
    period: "2023 – Present",
    summary: "Led reusable component architecture and improved Core Web Vitals across client launches.",
  },
  {
    role: "Full-Stack Web Developer",
    company: "Harbor Labs (Sample)",
    period: "2020 – 2023",
    summary: "Built marketing sites, SaaS dashboards, and accessible form workflows.",
  },
];

export function DeveloperPortfolioTemplate({
  ownerName = "Alex Rivera",
}: DeveloperPortfolioTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <MinimalNavbar
        brand={ownerName}
        brandHref="#top"
        links={[
          { label: "Skills", href: "#skills" },
          { label: "Projects", href: "#projects" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ]}
        ctaLabel="Hire Me"
        ctaHref="#contact"
      />

      <div id="top">
        <SplitHero
          badge="Demo Template · Developer Portfolio"
          title={`Hi, I'm ${ownerName} — crafting fast, accessible web apps.`}
          description="Independent frontend engineer specializing in Next.js, TypeScript, and scalable Tailwind design systems for startups and client studios."
          primaryCta={{ label: "View Projects", href: "#projects" }}
          secondaryCta={{ label: "Get in Touch", href: "#contact" }}
          highlights={["Available for freelance", "Remote worldwide"]}
          media={
            <div className="flex aspect-square max-h-80 w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-primary-muted via-surface to-muted p-8">
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
                  <Code2 className="h-8 w-8" aria-hidden="true" />
                </span>
                <p className="font-mono text-sm text-foreground">
                  &lt;Developer /&gt;
                </p>
                <p className="text-xs text-muted-foreground">
                  Replace with portrait photo
                </p>
              </div>
            </div>
          }
        />
      </div>

      <StatsSection
        stats={[
          { value: "5+", label: "Years experience" },
          { value: "30+", label: "Shipped websites" },
          { value: "99", label: "Avg Lighthouse score" },
          { value: "100%", label: "TypeScript strict" },
        ]}
      />

      <section id="skills" className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Skills &amp; stack
        </h2>
        <div className="mt-6 flex flex-wrap gap-2.5">
          {SKILLS.map((skill) => (
            <Badge key={skill} variant="secondary" className="px-3.5 py-1.5 text-sm">
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-surface px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-8">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Selected projects
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.name}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface-elevated p-6 shadow-sm"
              >
                <div className="space-y-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {project.name}
                  </h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {project.summary}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
          </div>
          <div className="space-y-4">
            {EXPERIENCE.map((item) => (
              <div
                key={item.role}
                className="rounded-xl border border-border bg-surface-elevated p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-semibold text-foreground">
                    {item.role}
                  </h3>
                  <span className="font-mono text-xs text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-primary">{item.company}</p>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
          </div>
          <div className="rounded-xl border border-border bg-surface-elevated p-5 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-foreground">
                B.S. in Computer Science (Sample)
              </h3>
              <span className="font-mono text-xs text-muted-foreground">
                2016 – 2020
              </span>
            </div>
            <p className="mt-0.5 text-sm text-primary">State University</p>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Focus on human-computer interaction, software engineering, and web
              performance.
            </p>
          </div>
        </div>
      </section>

      <div id="contact">
        {/* TODO (Step 1 - Contact Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs messages to `/api/contact` or your Spring Boot API to store leads in your database and email you. */}
        <ContactSection
          title="Let's build something together"
          description="Demo contact form with client-side validation only."
          email="hello@example-dev.test"
          address="Available remotely"
          submitLabel="Send Message"
        />
      </div>

      <MinimalFooter
        brand={ownerName}
        copyright={`© 2026 ${ownerName}. Demo portfolio template.`}
        links={[
          { label: "Projects", href: "#projects" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ]}
      />
    </div>
  );
}
