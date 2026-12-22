import { BarChart3, Layers, ShieldCheck, Zap } from "lucide-react";
import { NewsletterFooter } from "@/components/navigation/newsletter-footer";
import { ResponsiveMobileNavbar } from "@/components/navigation/responsive-mobile-navbar";
import { FaqSection } from "@/sections/faq/faq-section";
import { FeaturesBento } from "@/sections/features/features-bento";
import { CenteredHero } from "@/sections/hero/centered-hero";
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
        ctaLabel="Start Free"
        ctaHref="#cta"
      />

      <div id="top">
        <GradientHero
          eyebrow="Demo Template · SaaS Landing Page"
          title="Automate product workflows without engineering bottlenecks"
          description="Monitor metrics, orchestrate release checklists, and share live dashboards across every team from one unified workspace."
          primaryCta={{ label: "Start Free Trial", href: "#pricing" }}
          secondaryCta={{ label: "Explore Features", href: "#features" }}
          previewSlot={
            <div className="rounded-xl bg-slate-950/70 p-6 text-left">
              <div className="mb-4 flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Active Teams", value: "1,240" },
                  { label: "Weekly Deploys", value: "8,910" },
                  { label: "Uptime (Sample)", value: "99.98%" },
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
          description="Switch between Monthly and Yearly billing to compare sample tiers."
          tiers={[
            {
              name: "Starter",
              description: "For solo builders and early experiments.",
              monthlyPrice: "$0",
              yearlyPrice: "$0",
              features: ["Up to 3 projects", "Basic analytics", "Community support"],
              ctaLabel: "Get Started",
              ctaHref: "#cta",
            },
            {
              name: "Pro",
              description: "For growing product teams shipping weekly.",
              monthlyPrice: "$29",
              yearlyPrice: "$290",
              features: ["Unlimited projects", "Custom workflows", "Role permissions", "Priority support"],
              ctaLabel: "Start Trial",
              ctaHref: "#cta",
              highlighted: true,
              badge: "Popular",
            },
            {
              name: "Scale",
              description: "For organizations needing dedicated controls.",
              monthlyPrice: "$79",
              yearlyPrice: "$790",
              features: ["Everything in Pro", "Audit exports", "Dedicated onboarding"],
              ctaLabel: "Contact Sales",
              ctaHref: "#cta",
            },
          ]}
        />
      </div>

      <div id="reviews">
        <TestimonialsGrid
          title="Teams ship calmer with PulseFlow"
          items={[
            {
              quote: "Release Fridays stopped being stressful the week we rolled this out.",
              author: "Maya R.",
              role: "Engineering Manager",
              rating: 5,
            },
            {
              quote: "Every stakeholder sees the same live checklist with zero status meetings.",
              author: "Liam O.",
              role: "Product Lead",
              rating: 5,
            },
            {
              quote: "Fast, clean interface that our designers and engineers both enjoy using.",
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
              question: "Is there a credit card required for the demo trial?",
              answer: "This is a frontend demo template — no authentication or billing system is attached.",
            },
            {
              id: "theme",
              question: "Can I customize the brand colors?",
              answer: "Yes. Override --primary and surface tokens inside globals.css to match any SaaS brand.",
            },
          ]}
        />
      </div>

      <div id="cta">
        <CenteredHero
          badge="Demo CTA Section"
          title="Ready to launch your next SaaS website?"
          description="Replace the sample copy, connect your backend signup flow, and deploy anywhere Next.js runs."
          primaryCta={{ label: "Get Started", href: "#top" }}
          secondaryCta={{ label: "View Pricing", href: "#pricing" }}
        />
      </div>

      {/* TODO (Step 1 - Newsletter Backend): Pass an `onSubscribe` prop to <NewsletterFooter /> that POSTs subscriber emails to `/api/newsletter` or your Spring Boot endpoint to save subscribers in your database. */}
      <NewsletterFooter
        brand={productName}
        description="Demo SaaS landing template assembled from WebCraft UI."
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
        copyright={`© 2026 ${productName}. Demo template content.`}
      />
    </div>
  );
}
