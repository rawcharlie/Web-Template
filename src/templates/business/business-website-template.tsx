import { Compass, Layers, TrendingUp } from "lucide-react";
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
    <div className="min-h-screen w-full bg-background text-foreground [--primary:#145850] [--primary-hover:#153837] [--primary-muted:color-mix(in_srgb,var(--primary)_9%,var(--background))] [--primary-foreground:#fff] [--ring:var(--primary)] dark:[--primary:#c4dfff] dark:[--primary-foreground:#131c2b] dark:[--primary-hover:#a2caff]">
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
          reverse
          badge="Operations advisory"
          className="bg-primary-muted/40 [&_h1]:font-serif [&_h1]:font-medium [&_h1]:leading-[1.06] [&_h1]:@4xl:text-6xl"
          title="Make growth easier to manage."
          description="We partner with founders and operations leaders to clarify direction, streamline systems, and execute high-impact launches."
          primaryCta={{ label: "Schedule Consultation", href: "#contact" }}
          secondaryCta={{ label: "Our Services", href: "#services" }}
          highlights={["Global clients", "Senior-led teams"]}
          media={
            <svg
              className="w-full rounded-tr-[5rem]"
              viewBox="0 0 520 420"
              aria-hidden="true"
            >
              <rect width="520" height="420" fill="#dfe8dd" />
              <circle cx="384" cy="91" r="58" fill="#efab58" />
              {Array.from({ length: 8 }, (_, i) => (
                <g key={i} transform={`translate(${i * 65} ${290 - i * 34})`}>
                  <path d="M0 0L54 -32 119 0 65 32Z" fill="#fff7dc" />
                  <path d="M0 0L65 32V440H0Z" fill="#23675e" />
                  <path d="M65 32L119 0V440H65Z" fill="#113e3d" />
                  {[10, 24, 38, 52].map((x) => (
                    <path
                      key={x}
                      d={`M${x} ${x / 2 + 14}V450`}
                      stroke="#123f3a"
                      strokeWidth="5"
                    />
                  ))}
                </g>
              ))}
              <path d="M0 379L520 125V420H0Z" fill="#082f33" opacity=".7" />
            </svg>
          }
        />
      </div>

      <div id="about">
        <StatsSection
          title="The practice in numbers"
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
              description:
                "Roadmaps aligned with revenue targets and realistic team capacity.",
              icon: <TrendingUp className="h-5 w-5" />,
            },
            {
              title: "Operations Design",
              description:
                "Repeatable processes that eliminate bottlenecks across departments.",
              icon: <Layers className="h-5 w-5" />,
            },
            {
              title: "Market Expansion",
              description:
                "Structured entry plans, partner evaluation, and launch readiness.",
              icon: <Compass className="h-5 w-5" />,
            },
          ]}
        />
      </div>

      <div id="team">
        <TeamSection
          title="Senior leadership"
          members={[
            {
              name: "Claire Bennett",
              role: "Managing Partner",
              bio: "Advises mid-market teams on sustainable expansion.",
            },
            {
              name: "Arjun Mehta",
              role: "Head of Operations",
              bio: "Specializes in workflow modernization and systems delivery.",
            },
            {
              name: "Thomas Lind",
              role: "Strategy Director",
              bio: "Leads market research and commercial positioning engagements.",
            },
          ]}
        />
      </div>

      <FeaturedTestimonial
        quote="Meridian helped us simplify three fragmented business units into one focused operating plan inside a single quarter."
        author="Rachel Nguyen"
        role="COO"
        company="Harbor Logistics"
      />

      <div id="contact">
        {/* TODO (Step 1 - Lead Inquiry Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs inquiries to `/api/contact` or your Spring Boot API to save client leads in your database. */}
        <ContactSection
          title="Connect with our team"
          description="Tell us about the decision you are facing and your preferred timeline."
          email="contact@example-advisory.test"
          phone="+1 (555) 812-3004"
          address="500 Commerce Plaza, Floor 12"
          hours={["Mon–Fri: 9:00 AM – 6:00 PM"]}
        />
      </div>

      <MultiColumnFooter
        brand={companyName}
        description="Practical advice on operations, growth and business planning."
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
            links: [{ label: "Schedule Call", href: "#contact" }],
          },
        ]}
        copyright={`© 2026 ${companyName}.`}
      />
    </div>
  );
}
