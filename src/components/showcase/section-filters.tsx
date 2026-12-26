import type { LibraryItemMetadata } from "@/types";

const groups: Record<string, string[]> = {
  Hero: [
    "launch-hero",
    "editorial-hero",
    "rotating-hero",
    "centered-hero",
    "split-hero",
    "gradient-hero",
    "portrait-hero",
  ],
  About: [
    "studio-principles",
    "company-milestones",
    "founder-letter",

    "orbit-about",
    "team-section",
    "stats-section",
    "skills-showcase",
    "career-showcase",
  ],
  Portfolio: [
    "project-spotlight",
    "project-comparison",
    "case-study-feature",
    "work-showcase",
    "grouped-projects",
    "creative-showcase",
  ],
  Services: [
    "service-explorer",
    "scope-matrix",
    "project-estimator",
    "retainer-selector",

    "services-grid",
    "features-bento",
    "bento-spotlight",
    "logo-cloud-marquee",
    "process-timeline",
    "pricing-tiers",
    "comparison-pricing",
    "restaurant-menu",
    "event-schedule",
  ],
  Testimonials: [
    "quote-carousel",
    "review-breakdown",
    "customer-outcomes",
    "featured-testimonial",
    "testimonials-grid",
  ],
  FAQ: ["help-search", "policy-guide", "faq-section"],
  Contact: [
    "email-clipboard",
    "brief-composer",
    "office-directory",
    "availability-banner",

    "contact-section",
    "contact-banner",
    "newsletter-hero-cta",
    "portfolio-contact",
  ],
  "Application UI": [
    "task-checklist",
    "message-inbox",
    "quick-notes",
    "meeting-planner",
    "weekly-agenda",
    "file-explorer",
    "transaction-ledger",
    "expense-review",
    "basket-summary",
    "discount-calculator",
    "stock-monitor",
    "booking-manager",
    "traffic-chart",
    "budget-ring",
    "work-timer",
    "alert-preferences",
    "profile-editor",
    "workspace-switcher",
    "release-log",
    "ticket-queue",
    "role-permissions",
    "storage-usage",
    "reading-queue",
    "invoice-builder",

    "kpi-metric-grid",
    "activity-feed",
    "dashboard-shell-block",
    "kanban-board",
    "settings-billing-panel",
    "team-members-panel",
  ],
};

export function sectionType(id: string) {
  return Object.keys(groups).find((key) => groups[key].includes(id)) ?? "Other";
}

export function SectionFilters({
  items,
  value,
  onChange,
}: {
  items: LibraryItemMetadata[];
  value: string;
  onChange: (value: string) => void;
}) {
  const types = items.map((item) => sectionType(item.id));
  return (
    <div
      role="group"
      aria-label="Section type"
      className="flex flex-wrap items-center gap-1.5"
    >
      {["All", ...Object.keys(groups), "Other"].map((type) => {
        const count =
          type === "All"
            ? items.length
            : types.filter((t) => t === type).length;
        if (!count && type !== value && type !== "All") return null;
        return (
          <button
            type="button"
            key={type}
            aria-pressed={value === type}
            data-active={value === type}
            onClick={() => onChange(type)}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground aria-pressed:bg-primary aria-pressed:text-primary-foreground"
          >
            {type}
            <span className="text-xs tabular-nums opacity-80">{count}</span>
          </button>
        );
      })}
    </div>
  );
}
