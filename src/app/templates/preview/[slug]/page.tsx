import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TemplatePreviewChrome } from "@/components/showcase/template-preview-chrome";
import { RealEstateTemplate } from "@/templates/property/real-estate-template";
import { FitnessStudioTemplate } from "@/templates/fitness/fitness-studio-template";
import { FloristTemplate } from "@/templates/retail/florist-template";
import { ConferenceTemplate } from "@/templates/events/conference-template";
import { SignInTemplate } from "@/templates/auth/sign-in-template";
import { SignUpTemplate } from "@/templates/auth/sign-up-template";
import { BusinessWebsiteTemplate } from "@/templates/business/business-website-template";
import { AdminDashboardTemplate } from "@/templates/dashboard/admin-dashboard-template";
import { EcommerceStorefrontTemplate } from "@/templates/ecommerce/ecommerce-storefront-template";
import { DentalClinicTemplate } from "@/templates/healthcare/dental-clinic-template";
import { HomestayHotelTemplate } from "@/templates/hospitality/homestay-hotel-template";
import { RestaurantCafeTemplate } from "@/templates/hospitality/restaurant-cafe-template";
import { RestaurantWhatsappTemplate } from "@/templates/hospitality/restaurant-whatsapp-template";
import { DeveloperPortfolioTemplate } from "@/templates/portfolio/developer-portfolio-template";
import { SaasLandingTemplate } from "@/templates/saas/saas-landing-template";

const TEMPLATE_SLUGS = [
  "real-estate",
  "fitness-studio",
  "florist",
  "conference",
  "dental-clinic",
  "homestay-hotel",
  "developer-portfolio",
  "saas-landing",
  "business-website",
  "ecommerce-storefront",
  "sign-in",
  "sign-up",
  "admin-dashboard",
  "restaurant-cafe",
  "restaurant-whatsapp",
] as const;

type TemplateSlug = (typeof TEMPLATE_SLUGS)[number];

const TEMPLATE_TITLES: Record<TemplateSlug, string> = {
  "real-estate": "Real Estate Agency",
  "fitness-studio": "Fitness Studio",
  "florist": "Flower Shop",
  "conference": "Design Conference",
  "dental-clinic": "Dental Clinic Website",
  "homestay-hotel": "Homestay & Hotel Website",
  "developer-portfolio": "Developer Portfolio",
  "saas-landing": "SaaS Landing Page",
  "business-website": "Business Website",
  "ecommerce-storefront": "E-commerce Storefront",
  "sign-in": "Sign In / Login Page",
  "sign-up": "Sign Up / Registration Page",
  "admin-dashboard": "Admin Dashboard",
  "restaurant-cafe": "Restaurant & Café Website",
  "restaurant-whatsapp": "Restaurant + WhatsApp Navbar",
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
      case "real-estate":
        return <RealEstateTemplate />;
      case "fitness-studio":
        return <FitnessStudioTemplate />;
      case "florist":
        return <FloristTemplate />;
      case "conference":
        return <ConferenceTemplate />;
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
      case "sign-in":
        return <SignInTemplate signUpHref="/templates/preview/sign-up" />;
      case "sign-up":
        return <SignUpTemplate signInHref="/templates/preview/sign-in" />;
      case "admin-dashboard":
        return <AdminDashboardTemplate />;
      case "restaurant-cafe":
        return <RestaurantCafeTemplate />;
      case "restaurant-whatsapp":
        return <RestaurantWhatsappTemplate />;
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
