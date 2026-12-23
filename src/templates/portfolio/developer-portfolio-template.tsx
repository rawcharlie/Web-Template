import { Briefcase, GraduationCap } from "lucide-react";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { Badge } from "@/components/ui/badge";
import { StatsSection } from "@/sections/about/stats-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { CenteredHero } from "@/sections/hero/centered-hero";
import { WorkShowcase } from "@/sections/portfolio/work-showcase";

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
    summary:
      "Responsive multi-section healthcare site with accessible appointment request flow.",
    stack: ["Next.js", "Tailwind CSS", "TypeScript"],
  },
  {
    name: "Component Design Library",
    summary:
      "Reusable UI kit with semantic theme tokens, keyboard interactions, and code previews.",
    stack: ["React", "Tailwind v4", "Lucide"],
  },
  {
    name: "Hospitality Showcase",
    summary:
      "Room catalog, amenities overview, and mobile-friendly inquiry experience.",
    stack: ["App Router", "TypeScript"],
  },
];

const EXPERIENCE = [
  {
    role: "Senior Frontend Developer",
    company: "Northstar Digital",
    period: "2023 – Present",
    summary:
      "Led reusable component architecture and improved Core Web Vitals across client launches.",
  },
  {
    role: "Full-Stack Web Developer",
    company: "Harbor Labs",
    period: "2020 – 2023",
    summary:
      "Built marketing sites, SaaS dashboards, and accessible form workflows.",
  },
];

export function DeveloperPortfolioTemplate({
  ownerName = "Alex Rivera",
}: DeveloperPortfolioTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground [--primary:#643abc] [--primary-hover:#153837] [--primary-muted:color-mix(in_srgb,var(--primary)_9%,var(--background))] [--primary-foreground:#fff] [--ring:var(--primary)] dark:[--primary:#c4dfff] dark:[--primary-foreground:#131c2b] dark:[--primary-hover:#a2caff]">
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
        <CenteredHero
          badge="Available for freelance projects"
          title={`Hi, I am ${ownerName}.`}
          description="I build accessible web apps for small product teams, from the first prototype to the last keyboard shortcut."
          primaryCta={{ label: "View work", href: "#projects" }}
          secondaryCta={{ label: "Get in touch", href: "#contact" }}
        />
      </div>

      <section id="projects" className="scroll-mt-16">
        <WorkShowcase
          title="Selected projects"
          projects={PROJECTS.map((project) => ({
            title: project.name,
            category: project.stack.join(" / "),
            description: project.summary,
          }))}
        />
      </section>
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
            <Badge
              key={skill}
              variant="secondary"
              className="px-3.5 py-1.5 text-sm"
            >
              {skill}
            </Badge>
          ))}
        </div>
      </section>

      <section
        id="experience"
        className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-2"
      >
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 className="text-2xl font-semibold tracking-tight">
              Experience
            </h2>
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
            <GraduationCap
              className="h-5 w-5 text-primary"
              aria-hidden="true"
            />
            <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
          </div>
          <div className="rounded-xl border border-border bg-surface-elevated p-5 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-foreground">
                B.S. in Computer Science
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
          description="Tell me about your project and ideal launch date."
          email="hello@example-dev.test"
          address="Available remotely"
          submitLabel="Send Message"
        />
      </div>

      <MinimalFooter
        brand={ownerName}
        copyright={`© 2026 ${ownerName}.`}
        links={[
          { label: "Projects", href: "#projects" },
          { label: "Experience", href: "#experience" },
          { label: "Contact", href: "#contact" },
        ]}
      />
    </div>
  );
}
