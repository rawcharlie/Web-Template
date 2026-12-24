import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemplatePreviewChrome } from "@/components/showcase/template-preview-chrome";
import { CinematicPortfolio } from "@/templates/interactive/cinematic-portfolio";
import { BentoPortfolio } from "@/templates/interactive/bento-portfolio";
import { CreativeAgency } from "@/templates/interactive/creative-agency";
import { HorizontalPortfolio } from "@/templates/interactive/horizontal-portfolio";
import { ProductShowcase } from "@/templates/interactive/product-showcase";
import { MotionPortfolio } from "@/templates/portfolio/motion-portfolio";
import { AiSaasLaunch } from "@/templates/interactive/ai-saas-launch";
import { InteractiveStudioShowcase } from "@/templates/interactive/interactive-studio-showcase";
const TEMPLATE_SLUGS = [
  "cinematic-portfolio",
  "bento-portfolio",
  "creative-agency",
  "horizontal-portfolio",
  "product-showcase",
  "motion-portfolio",
  "ai-saas-launch",
  "interactive-studio-showcase",
] as const;
type TemplateSlug = (typeof TEMPLATE_SLUGS)[number];
const TEMPLATE_TITLES: Record<TemplateSlug, string> = {
  "cinematic-portfolio": "Cinematic Portfolio",
  "bento-portfolio": "Bento Portfolio",
  "creative-agency": "Creative Agency",
  "horizontal-portfolio": "Horizontal Portfolio",
  "product-showcase": "Product Showcase",
  "motion-portfolio": "Motion Portfolio",
  "ai-saas-launch": "AI SaaS Launch",
  "interactive-studio-showcase": "Interactive Studio Showcase",
};

export function generateStaticParams() {
  return TEMPLATE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const title = TEMPLATE_TITLES[slug as TemplateSlug];
  return {
    title: title ? `${title} Preview` : "Template Preview",
  };
}

export default async function TemplatePreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const renderTemplate = (templateSlug: TemplateSlug) => {
    switch (templateSlug) {
      case "cinematic-portfolio":
        return <CinematicPortfolio />;
      case "bento-portfolio":
        return <BentoPortfolio />;
      case "creative-agency":
        return <CreativeAgency />;
      case "horizontal-portfolio":
        return <HorizontalPortfolio />;
      case "product-showcase":
        return <ProductShowcase />;
      case "motion-portfolio":
        return <MotionPortfolio />;
      case "ai-saas-launch":
        return <AiSaasLaunch />;
      case "interactive-studio-showcase":
        return <InteractiveStudioShowcase />;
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
