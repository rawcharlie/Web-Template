import { ShieldCheck, Smile, Sparkles, Stethoscope } from "lucide-react";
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
    <div className="min-h-screen w-full bg-background text-foreground">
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
          badge="Demo Template · Dental Clinic"
          title="Gentle, modern dental care for your whole family"
          description="Preventive checkups, cosmetic dentistry, and restorative treatments delivered in a calm, welcoming studio with transparent care plans."
          primaryCta={{ label: "Request Appointment", href: "#appointment" }}
          secondaryCta={{ label: "Explore Services", href: "#services" }}
          highlights={["Same-week visits", "Digital X-rays", "Family friendly"]}
          media={
            <div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-primary-muted via-surface to-muted p-8">
              <div className="flex flex-col items-center gap-3 text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-md">
                  <Smile className="h-8 w-8" aria-hidden="true" />
                </span>
                <p className="text-sm font-medium text-foreground">
                  Modern Care Environment
                </p>
                <p className="max-w-xs text-xs text-muted-foreground">
                  Replace this placeholder with licensed clinic photography.
                </p>
              </div>
            </div>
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
          { value: "12+", label: "Years serving", description: "Community-focused care." },
          { value: "4,800+", label: "Happy patients", description: "Sample clinic metric." },
          { value: "4.9/5", label: "Average rating", description: "Verified demo reviews." },
          { value: "Mon–Sat", label: "Flexible hours", description: "Morning & evening slots." },
        ]}
      />

      <div id="doctors">
        <TeamSection
          title="Meet our doctors"
          description="Sample dental team profiles — replace with your client's practitioners."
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
          description="Sample reviews illustrating trust-building social proof."
          items={[
            {
              quote: "Everyone explained each step clearly and made my checkup completely stress-free.",
              author: "Hannah W.",
              role: "Patient since 2022",
              rating: 5,
            },
            {
              quote: "Clean studio, friendly front desk, and right on schedule every time.",
              author: "Marcus T.",
              role: "Family Patient",
              rating: 5,
            },
            {
              quote: "My kids actually look forward to their six-month visits now.",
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
                "Replace with accepted providers, billing details, and payment plan policies.",
            },
            {
              id: "emergency",
              question: "Do you offer urgent dental visits?",
              answer:
                "Most clinics hold same-day emergency slots. Confirm availability by phone.",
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
          description="Demo booking form with client-side validation only. Connect a backend handler before launching."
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
        description="Demo website template assembled from WebCraft UI sections."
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
        copyright={`© 2026 ${clinicName}. Demo template content.`}
      />
    </div>
  );
}
