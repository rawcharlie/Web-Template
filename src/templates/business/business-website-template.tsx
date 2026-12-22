import { Briefcase, Compass, Layers, TrendingUp } from "lucide-react";
import { DropdownNavbar } from "@/components/navigation/dropdown-navbar";
import { MultiColumnFooter } from "@/components/navigation/multi-column-footer";
import { StatsSection } from "@/sections/about/stats-section";
import { TeamSection } from "@/sections/about/team-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { SplitHero } from "@/sections/hero/split-hero";
import { ServicesGrid } from "@/sections/services/services-grid";
import { FeaturedTestimonial } from "@/sections/testimonials/featured-testimonial";

export interface BusinessWebsiteTemplateProps {
  companyName?: string;
}

export function BusinessWebsiteTemplate({
  companyName = "Meridian Advisory",
}: BusinessWebsiteTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <DropdownNavbar
        brand={companyName}
        brandHref="#top"
        items={[
          {
            label: "Services",
            children: [
              {
                label: "Strategy & Growth",
                href: "#services",
                description: "Market positioning and operational scaling.",
              },
              {
                label: "Digital Transformation",
                href: "#services",
                description: "Modern platforms built for reliability.",
              },
            ],
          },
          { label: "About", href: "#about" },
          { label: "Team", href: "#team" },
          { label: "Contact", href: "#contact" },
        ]}
        ctaLabel="Consult Us"
        ctaHref="#contact"
      />

      <div id="top">
        <SplitHero
          badge="Demo Template · Business Website"
          title="Strategic consulting for resilient, growing companies"
          description="We partner with founders and operations leaders to clarify direction, streamline systems, and execute high-impact launches."
          primaryCta={{ label: "Schedule Consultation", href: "#contact" }}
          secondaryCta={{ label: "Our Services", href: "#services" }}
          highlights={["Global clients", "Senior-led teams"]}
          media={
            <div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-slate-100 via-primary-muted to-slate-200 p-8 dark:from-slate-900 dark:via-blue-950 dark:to-slate-800">
              <div className="space-y-2 text-center">
                <Briefcase className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
                <p className="text-sm font-semibold text-foreground">
                  Executive Clarity
                </p>
                <p className="text-xs text-muted-foreground">
                  Replace with licensed studio or office imagery
                </p>
              </div>
            </div>
          }
        />
      </div>

      <div id="about">
        <StatsSection
          title="Proven track record (sample metrics)"
          description="Easily swap these numbers with real client outcomes."
          stats={[
            { value: "140+", label: "Clients advised" },
            { value: "15 yrs", label: "Industry experience" },
            { value: "94%", label: "Retention rate" },
            { value: "4", label: "Regional offices" },
          ]}
        />
      </div>

      <div id="services">
        <ServicesGrid
          eyebrow="Expertise"
          title="Core advisory services"
          services={[
            {
              title: "Growth Strategy",
              description: "Roadmaps aligned with revenue targets and realistic team capacity.",
              icon: <TrendingUp className="h-5 w-5" />,
            },
            {
              title: "Operations Design",
              description: "Repeatable processes that eliminate bottlenecks across departments.",
              icon: <Layers className="h-5 w-5" />,
            },
            {
              title: "Market Expansion",
              description: "Structured entry plans, partner evaluation, and launch readiness.",
              icon: <Compass className="h-5 w-5" />,
            },
          ]}
        />
      </div>

      <div id="team">
        <TeamSection
          title="Senior leadership"
          members={[
            { name: "Claire Bennett", role: "Managing Partner", bio: "Advises mid-market teams on sustainable expansion." },
            { name: "Arjun Mehta", role: "Head of Operations", bio: "Specializes in workflow modernization and systems delivery." },
            { name: "Thomas Lind", role: "Strategy Director", bio: "Leads market research and commercial positioning engagements." },
          ]}
        />
      </div>

      <FeaturedTestimonial
        quote="Meridian helped us simplify three fragmented business units into one focused operating plan inside a single quarter."
        author="Rachel Nguyen"
        role="COO"
        company="Harbor Logistics (Sample)"
      />

      <div id="contact">
        {/* TODO (Step 1 - Lead Inquiry Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs inquiries to `/api/contact` or your Spring Boot API to save client leads in your database. */}
        <ContactSection
          title="Connect with our team"
          description="Demo inquiry form with client-side validation only."
          email="contact@example-advisory.test"
          phone="+1 (555) 812-3004"
          address="500 Commerce Plaza, Floor 12"
          hours={["Mon–Fri: 9:00 AM – 6:00 PM"]}
        />
      </div>

      <MultiColumnFooter
        brand={companyName}
        description="Demo corporate website template built with WebCraft UI."
        columns={[
          {
            title: "Company",
            links: [
              { label: "About", href: "#about" },
              { label: "Services", href: "#services" },
              { label: "Team", href: "#team" },
            ],
          },
          {
            title: "Contact",
            links: [
              { label: "Schedule Call", href: "#contact" },
            ],
          },
        ]}
        copyright={`© 2026 ${companyName}. Demo template content.`}
      />
    </div>
  );
}
