import { notFound } from "next/navigation";
import { TemplatePreviewChrome } from "@/components/showcase/template-preview-chrome";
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
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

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
    <TemplatePreviewChrome slug={slug}>
      {renderTemplate(slug as TemplateSlug)}
    </TemplatePreviewChrome>
  );
}
