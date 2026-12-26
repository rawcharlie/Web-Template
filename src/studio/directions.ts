import type { BrandSettings } from "./model";
import type { art } from "./patterns";

function direction(
  style: keyof typeof art,
  primary: string,
  secondary: string,
  heading: BrandSettings["font"],
  radius: number,
  dark: boolean,
  spacing: number,
  brief: string,
  ids: string,
) {
  const settings: BrandSettings = {
    style,
    primary,
    secondary,
    heading,
    font: style === "Swiss" ? "Arial" : "system-ui",
    radius,
    dark,
    spacing,
    typeScale: style === "Cinematic" ? 112 : style === "Bento" ? 96 : 103,
    elevation: radius > 16 ? "Soft" : "Flat",
    buttonShape: radius > 16 ? "Pill" : radius === 0 ? "Square" : "Rounded",
  };
  return { settings, brief, sections: ids.split(" ") };
}
export const directions = {
  Minimal: direction(
    "Swiss",
    "#262626",
    "#e8e8e8",
    "Arial",
    0,
    false,
    112,
    "Use a strict grid, short headings and generous whitespace.",
    "centered-hero studio-principles services-grid scope-matrix featured-testimonial faq-section email-clipboard",
  ),
  Luxury: direction(
    "Classic",
    "#94603e",
    "#f1dfcb",
    "Garamond",
    6,
    false,
    119,
    "Pair warm neutrals with restrained serif titles and spacious imagery.",
    "editorial-hero founder-letter project-spotlight restaurant-menu quote-carousel office-directory",
  ),
  Cinematic: direction(
    "Cinematic",
    "#5543b9",
    "#d4cbff",
    "system-ui",
    12,
    true,
    112,
    "Lead with a dark immersive hero and slow image reveals.",
    "portrait-hero orbit-about creative-showcase work-showcase grouped-projects skills-showcase career-showcase portfolio-contact",
  ),
  Glass: direction(
    "Glass",
    "#2563eb",
    "#d6edff",
    "system-ui",
    28,
    false,
    106,
    "Layer translucent surfaces with strong text contrast.",
    "gradient-hero bento-spotlight project-comparison pricing-tiers testimonials-grid newsletter-hero-cta",
  ),
  Bold: direction(
    "Bold",
    "#be123c",
    "#fef08a",
    "Arial",
    0,
    false,
    94,
    "Use hard edges, high contrast and emphatic type.",
    "launch-hero rotating-hero service-explorer event-schedule project-estimator review-breakdown availability-banner",
  ),
  Editorial: direction(
    "Editorial",
    "#a43b26",
    "#fbe4d2",
    "Georgia",
    2,
    false,
    117,
    "Alternate large serif headlines with concise captions and case studies.",
    "editorial-hero founder-letter company-milestones case-study-feature project-spotlight quote-carousel policy-guide brief-composer",
  ),
  SaaS: direction(
    "Bento",
    "#4f46e5",
    "#e0e7ff",
    "system-ui",
    22,
    false,
    98,
    "Group product benefits into cards and lead toward a trial.",
    "launch-hero features-bento logo-cloud-marquee retainer-selector comparison-pricing customer-outcomes help-search contact-banner",
  ),
  Corporate: direction(
    "Corporate",
    "#164e82",
    "#dbeafe",
    "Arial",
    8,
    false,
    103,
    "Use direct language, evidence and a clear enquiry path.",
    "split-hero team-section stats-section process-timeline services-grid featured-testimonial faq-section contact-section",
  ),
};
export const directionNames = Object.keys(
  directions,
) as (keyof typeof directions)[];
export function directionFor(style?: string) {
  return directionNames.find((n) => directions[n].settings.style === style);
}

export type DirectionName = keyof typeof directions;
export function readDirection(value: string | null) {
  return directionNames.find((name) => name === value);
}
export function directionQuery(name?: DirectionName) {
  return name ? "?style=" + name : "";
}
