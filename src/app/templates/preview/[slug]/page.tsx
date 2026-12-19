import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BusinessWebsiteTemplate } from "@/templates/business/business-website-template";
import { EcommerceStorefrontTemplate } from "@/templates/ecommerce/ecommerce-storefront-template";
import { DentalClinicTemplate } from "@/templates/healthcare/dental-clinic-template";
import { HomestayHotelTemplate } from "@/templates/hospitality/homestay-hotel-template";
import { DeveloperPortfolioTemplate } from "@/templates/portfolio/developer-portfolio-template";
import { SaasLandingTemplate } from "@/templates/saas/saas-landing-template";

const TEMPLATE_SLUGS = [
  "dental-clinic",
  "homestay-hotel",
  "developer-portfolio",
  "saas-landing",
  "business-website",
  "ecommerce-storefront",
] as const;

type TemplateSlug = (typeof TEMPLATE_SLUGS)[number];

export function generateStaticParams() {
  return TEMPLATE_SLUGS.map((slug) => ({ slug }));
}

export default async function TemplatePreviewPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ embed?: string }>;
}) {
  const { slug } = await params;
  const { embed } = await searchParams;
  const isEmbed = embed === "1";

  const renderTemplate = (templateSlug: TemplateSlug) => {
    switch (templateSlug) {
      case "dental-clinic":
        return <DentalClinicTemplate />;
      case "homestay-hotel":
        return <HomestayHotelTemplate />;
      case "developer-portfolio":
        return <DeveloperPortfolioTemplate />;
      case "saas-landing":
        return <SaasLandingTemplate />;
      case "business-website":
        return <BusinessWebsiteTemplate />;
      case "ecommerce-storefront":
        return <EcommerceStorefrontTemplate />;
    }
  };

  if (!TEMPLATE_SLUGS.includes(slug as TemplateSlug)) {
    notFound();
  }

  return (
    <div className="min-h-screen w-full bg-background text-foreground">
      {!isEmbed && (
        <div className="sticky top-0 z-50 flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated/95 px-4 py-2 text-xs backdrop-blur-md">
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 font-medium text-foreground hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Templates
          </Link>
          <span className="font-mono text-muted-foreground">
            Preview: {slug} (demo content)
          </span>
        </div>
      )}
      {renderTemplate(slug as TemplateSlug)}
    </div>
  );
}
