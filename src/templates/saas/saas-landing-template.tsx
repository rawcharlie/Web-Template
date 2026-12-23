import { BarChart3, Layers, ShieldCheck, Zap } from "lucide-react";
import { NewsletterFooter } from "@/components/navigation/newsletter-footer";
import { ResponsiveMobileNavbar } from "@/components/navigation/responsive-mobile-navbar";
import { FaqSection } from "@/sections/faq/faq-section";
import { FeaturesBento } from "@/sections/features/features-bento";
import { ContactBanner } from "@/sections/cta/contact-banner";
import { GradientHero } from "@/sections/hero/gradient-hero";
import { PricingTiers } from "@/sections/pricing/pricing-tiers";
import { TestimonialsGrid } from "@/sections/testimonials/testimonials-grid";

export interface SaasLandingTemplateProps {
  productName?: string;
}

export function SaasLandingTemplate({
  productName = "PulseFlow",
}: SaasLandingTemplateProps) {
  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      <ResponsiveMobileNavbar
        brand={productName}
        brandHref="#top"
        links={[
          { label: "Features", href: "#features" },
          { label: "Pricing", href: "#pricing" },
          { label: "Reviews", href: "#reviews" },
          { label: "FAQ", href: "#faq" },
        ]}
        ctaLabel="Talk to us"
        ctaHref="#cta"
      />

      <div id="top">
        <GradientHero
          eyebrow="Release management"
          title="One place to plan every release."
          description="Monitor metrics, orchestrate release checklists, and share live dashboards across every team from one unified workspace."
          primaryCta={{ label: "Compare plans", href: "#pricing" }}
          secondaryCta={{ label: "Explore Features", href: "#features" }}
          previewSlot={
            <div className="rounded-xl bg-slate-950/70 p-6 text-left">
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                <span>Deployment activity</span>
                <span>Last 12 weeks</span>
              </div>
              <svg
                viewBox="0 0 640 110"
                className="mb-5 w-full"
                aria-hidden="true"
              >
                {[15, 55, 95].map((y) => (
                  <path
                    key={y}
                    d={`M0 ${y}H640`}
                    stroke="#303c58"
                    strokeDasharray="4 6"
                  />
                ))}
                <path
                  d="M0 90L58 80 116 85 175 51 232 65 290 43 349 57 406 34 464 49 525 23 580 34 636 8V110H0Z"
                  fill="#818cf8"
                  opacity=".18"
                />
                <path
                  d="M0 90L58 80 116 85 175 51 232 65 290 43 349 57 406 34 464 49 525 23 580 34 636 8"
                  fill="none"
                  stroke="#8ca7ff"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
              </svg>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Active Teams", value: "1,240" },
                  { label: "Weekly Deploys", value: "8,910" },
                  { label: "Uptime", value: "99.98%" },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-lg border border-white/10 bg-white/5 p-4"
                  >
                    <p className="text-xs text-slate-400">{metric.label}</p>
                    <p className="mt-1 text-2xl font-semibold text-white">
                      {metric.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          }
        />
      </div>

      <div id="features">
        <FeaturesBento
          title="Designed for modern product teams"
          description="Replace spreadsheets and ad-hoc pings with clear operational visibility."
          items={[
            {
              title: "Unified Workflow Canvas",
              description:
                "Connect deployments, design approvals, and release notes in a single timeline visible to everyone.",
              icon: <Layers className="h-5 w-5" />,
              span: "wide",
            },
            {
              title: "Real-Time Metrics",
              description:
                "Track adoption trends and alert thresholds without writing manual queries.",
              icon: <BarChart3 className="h-5 w-5" />,
            },
            {
              title: "Enterprise Security",
              description:
                "Granular roles, audit history, and strict access controls out of the box.",
              icon: <ShieldCheck className="h-5 w-5" />,
            },
            {
              title: "Instant Integrations",
              description:
                "Pair smoothly with Git repositories, issue trackers, and webhook pipelines in minutes.",
              icon: <Zap className="h-5 w-5" />,
              span: "wide",
            },
          ]}
        />
      </div>

      <div id="pricing">
        <PricingTiers
          title="Predictable pricing for every stage"
          description="Compare monthly and annual costs for your team."
          tiers={[
            {
              name: "Starter",
              description: "For solo builders and early experiments.",
              monthlyPrice: "$0",
              yearlyPrice: "$0",
              features: [
                "Up to 3 projects",
                "Basic analytics",
                "Community support",
              ],
              ctaLabel: "Get Started",
              ctaHref: "#cta",
            },
            {
              name: "Pro",
              description: "For growing product teams shipping weekly.",
              monthlyPrice: "$29",
              yearlyPrice: "$290",
              features: [
                "Unlimited projects",
                "Custom workflows",
                "Role permissions",
                "Priority support",
              ],
              ctaLabel: "Request a trial",
              ctaHref: "#cta",
              highlighted: true,
              badge: "Popular",
            },
            {
              name: "Scale",
              description: "For organizations needing dedicated controls.",
              monthlyPrice: "$79",
              yearlyPrice: "$790",
              features: [
                "Everything in Pro",
                "Audit exports",
                "Dedicated onboarding",
              ],
              ctaLabel: "Contact Sales",
              ctaHref: "#cta",
            },
          ]}
        />
      </div>

      <div id="reviews">
        <TestimonialsGrid
          title="What release teams say"
          items={[
            {
              quote:
                "Release Fridays stopped being stressful the week we rolled this out.",
              author: "Maya R.",
              role: "Engineering Manager",
              rating: 5,
            },
            {
              quote:
                "Every stakeholder sees the same live checklist with zero status meetings.",
              author: "Liam O.",
              role: "Product Lead",
              rating: 5,
            },
            {
              quote:
                "Fast, clean interface that our designers and engineers both enjoy using.",
              author: "Elena K.",
              role: "VP Product",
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
              id: "trial",
              question: "How do I choose a plan?",
              answer:
                "Compare team size and reporting needs, then contact us for a walkthrough.",
            },
            {
              id: "theme",
              question: "What can I track?",
              answer:
                "Track weekly deployments, uptime and the teams working on each release.",
            },
          ]}
        />
      </div>

      <div id="cta">
        <ContactBanner
          title="Plan your next release"
          description="Tell us how your team ships. We can walk through your first release checklist together."
          ctaLabel="Talk to the team"
          ctaHref="mailto:hello@example.com"
        />
      </div>

      {/* TODO (Step 1 - Newsletter Backend): Pass an `onSubscribe` prop to <NewsletterFooter /> that POSTs subscriber emails to `/api/newsletter` or your Spring Boot endpoint to save subscribers in your database. */}
      <NewsletterFooter
        brand={productName}
        description="Release planning, checklists and reporting for product teams."
        columns={[
          {
            title: "Product",
            links: [
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ],
          },
          {
            title: "Company",
            links: [
              { label: "Reviews", href: "#reviews" },
              { label: "Contact", href: "#cta" },
            ],
          },
        ]}
        copyright={`© 2026 ${productName}.`}
      />
    </div>
  );
}
