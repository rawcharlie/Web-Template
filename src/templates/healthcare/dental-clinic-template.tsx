import { ShieldCheck, Sparkles, Stethoscope } from "lucide-react";
import { MultiColumnFooter } from "@/components/navigation/multi-column-footer";
import { ResponsiveMobileNavbar } from "@/components/navigation/responsive-mobile-navbar";
import { StatsSection } from "@/sections/about/stats-section";
import { TeamSection } from "@/sections/about/team-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { FaqSection } from "@/sections/faq/faq-section";
import { SplitHero } from "@/sections/hero/split-hero";
import { ServicesGrid } from "@/sections/services/services-grid";
import { TestimonialsGrid } from "@/sections/testimonials/testimonials-grid";

export interface DentalClinicTemplateProps {
  clinicName?: string;
}

export function DentalClinicTemplate({
  clinicName = "BrightSmile Dental Studio",
}: DentalClinicTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground [--primary:#00695e] [--primary-hover:#153837] [--primary-muted:color-mix(in_srgb,var(--primary)_9%,var(--background))] [--primary-foreground:#fff] [--ring:var(--primary)] dark:[--primary:#c4dfff] dark:[--primary-foreground:#131c2b] dark:[--primary-hover:#a2caff]">
      <ResponsiveMobileNavbar
        brand={clinicName}
        brandHref="#top"
        links={[
          { label: "Services", href: "#services" },
          { label: "Doctors", href: "#doctors" },
          { label: "Testimonials", href: "#testimonials" },
          { label: "FAQ", href: "#faq" },
        ]}
        ctaLabel="Book Visit"
        ctaHref="#appointment"
      />

      <div id="top">
        <SplitHero
          badge="Family dentistry"
          className="bg-primary-muted/40 [&_h1]:font-serif [&_h1]:font-medium [&_h1]:leading-[1.06] [&_h1]:@4xl:text-6xl"
          title="A gentler visit to the dentist."
          description="Preventive checkups, cosmetic dentistry, and restorative treatments delivered in a calm, welcoming studio with transparent care plans."
          primaryCta={{ label: "Request Appointment", href: "#appointment" }}
          secondaryCta={{ label: "Explore Services", href: "#services" }}
          highlights={["Same-week visits", "Digital X-rays", "Family friendly"]}
          media={
            <svg className="w-full" viewBox="0 0 510 410" aria-hidden="true">
              <path
                fill="#bfeee1"
                d="M0 255a255 255 0 0 1 510 0V380Q510 410 480 410H30Q0 410 0 380Z"
              />
              <circle cx="256" cy="222" r="157" fill="#8bdbcc" />
              <ellipse
                cx="245"
                cy="365"
                rx="142"
                ry="12"
                fill="#419f98"
                opacity=".45"
              />
              <g transform="rotate(9 250 210)">
                <path
                  d="M253 109C150 50 83 154 149 222C173 247 154 347 207 347C247 347 211 244 253 244C295 244 265 347 304 347C353 347 336 257 366 208C422 116 341 61 253 109"
                  fill="#3e9d98"
                  transform="translate(12 9)"
                />
                <path
                  d="M253 109C150 50 83 154 149 222C173 247 154 347 207 347C247 347 211 244 253 244C295 244 265 347 304 347C353 347 336 257 366 208C422 116 341 61 253 109"
                  fill="#fffefa"
                />
                <path
                  d="M193 173Q251 244 315 173"
                  stroke="#12675f"
                  strokeWidth="11"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              {[
                [106, 118, 1],
                [375, 78, 0.7],
                [401, 226, 1.3],
                [95, 287, 0.65],
              ].map(([x, y, k]) => (
                <path
                  key={x}
                  transform={`translate(${x} ${y}) scale(${k})`}
                  d="M0 -36Q3 -3 33 0Q3 3 0 36Q-3 3 -33 0Q-3 -3 0 -36"
                  fill="#fffdf1"
                />
              ))}
            </svg>
          }
        />
      </div>

      <div id="services">
        <ServicesGrid
          eyebrow="Treatments"
          title="Comprehensive dental services"
          description="Tailored preventive and cosmetic options for children, teens, and adults."
          services={[
            {
              title: "Routine Cleanings & Exams",
              description:
                "Thorough plaque removal, gum assessments, and early cavity screening.",
              icon: <Stethoscope className="h-5 w-5" />,
              meta: "Every 6 months",
            },
            {
              title: "Teeth Whitening",
              description:
                "Safe in-office brightening sessions designed to minimize sensitivity.",
              icon: <Sparkles className="h-5 w-5" />,
              meta: "Single visit",
            },
            {
              title: "Restorative Care",
              description:
                "Natural-looking crowns, fillings, and protective night guards.",
              icon: <ShieldCheck className="h-5 w-5" />,
              meta: "Custom fit",
            },
          ]}
        />
      </div>

      <StatsSection
        title="About our clinic"
        description="Committed to comfort-first dentistry and clear patient communication."
        stats={[
          {
            value: "12+",
            label: "Years serving",
            description: "Community-focused care.",
          },
          { value: "4,800+", label: "Happy patients" },
          { value: "4.9/5", label: "Average rating" },
          {
            value: "Mon–Sat",
            label: "Flexible hours",
            description: "Morning & evening slots.",
          },
        ]}
      />

      <div id="doctors">
        <TeamSection
          title="Meet our doctors"
          description="Meet the people who will explain your options and plan your care."
          members={[
            {
              name: "Dr. Ananya Rao",
              role: "Lead Dentist, DDS",
              bio: "Specializes in preventive care, gentle checkups, and restorative planning.",
            },
            {
              name: "Dr. Daniel Kim",
              role: "Cosmetic Dentist",
              bio: "Focused on whitening, veneers, and minimally invasive smile enhancements.",
            },
            {
              name: "Dr. Sofia Morales",
              role: "Pediatric Specialist",
              bio: "Creates calm, reassuring first visits for young children and families.",
            },
          ]}
        />
      </div>

      <div id="testimonials">
        <TestimonialsGrid
          title="Patient testimonials"
          description="What patients remember about their visit."
          items={[
            {
              quote:
                "Everyone explained each step clearly and made my checkup completely stress-free.",
              author: "Hannah W.",
              role: "Patient since 2022",
              rating: 5,
            },
            {
              quote:
                "Clean studio, friendly front desk, and right on schedule every time.",
              author: "Marcus T.",
              role: "Family Patient",
              rating: 5,
            },
            {
              quote:
                "My kids actually look forward to their six-month visits now.",
              author: "Priya S.",
              role: "Parent",
              rating: 5,
            },
          ]}
        />
      </div>

      <div id="faq">
        <FaqSection
          title="Frequently asked questions"
          items={[
            {
              id: "insurance",
              question: "Do you accept dental insurance?",
              answer:
                "Call with your plan details before your visit so we can check coverage and discuss costs.",
            },
            {
              id: "emergency",
              question: "Do you offer urgent dental visits?",
              answer:
                "Please call the front desk to ask about availability today.",
            },
            {
              id: "first-visit",
              question: "What happens during my first appointment?",
              answer:
                "Includes a comprehensive exam, digital imaging if needed, and a transparent care plan.",
            },
          ]}
        />
      </div>

      <div id="appointment">
        {/* TODO (Step 1 - Appointment Backend): Pass an `onSubmit` prop to <ContactSection /> that POSTs the form payload to `/api/contact` or your Spring Boot endpoint to save the appointment in your database and send a confirmation email. */}
        <ContactSection
          title="Request an appointment"
          description="Please use sample information and omit medical details."
          email="care@example-clinic.test"
          phone="+1 (555) 204-8890"
          address="240 Wellness Avenue, Suite 102"
          hours={[
            "Mon–Fri: 8:30 AM – 6:00 PM",
            "Saturday: 9:00 AM – 2:00 PM",
            "Sunday: Closed",
          ]}
          submitLabel="Request Appointment"
        />
      </div>

      <MultiColumnFooter
        brand={clinicName}
        description="Family dental care, preventive visits and restorative treatment."
        columns={[
          {
            title: "Clinic",
            links: [
              { label: "Services", href: "#services" },
              { label: "Doctors", href: "#doctors" },
              { label: "FAQ", href: "#faq" },
            ],
          },
          {
            title: "Patients",
            links: [
              { label: "Testimonials", href: "#testimonials" },
              { label: "Book Visit", href: "#appointment" },
            ],
          },
        ]}
        copyright={`© 2026 ${clinicName}.`}
      />
    </div>
  );
}
