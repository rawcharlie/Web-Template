"use client";

import { LaunchHero } from "@/sections/hero/launch-hero";
import { EditorialHero } from "@/sections/hero/editorial-hero";
import { RotatingHero } from "@/sections/hero/rotating-hero";
import { StudioPrinciples } from "@/sections/about/studio-principles";
import { CompanyMilestones } from "@/sections/about/company-milestones";
import { FounderLetter } from "@/sections/about/founder-letter";
import { ProjectSpotlight } from "@/sections/portfolio/project-spotlight";
import { ProjectComparison } from "@/sections/portfolio/project-comparison";
import { CaseStudyFeature } from "@/sections/portfolio/case-study-feature";
import { ServiceExplorer } from "@/sections/services/service-explorer";
import { ScopeMatrix } from "@/sections/services/scope-matrix";
import { ProjectEstimator } from "@/sections/services/project-estimator";
import { RetainerSelector } from "@/sections/services/retainer-selector";
import { QuoteCarousel } from "@/sections/testimonials/quote-carousel";
import { ReviewBreakdown } from "@/sections/testimonials/review-breakdown";
import { CustomerOutcomes } from "@/sections/testimonials/customer-outcomes";
import { HelpSearch } from "@/sections/faq/help-search";
import { PolicyGuide } from "@/sections/faq/policy-guide";
import { EmailClipboard } from "@/sections/contact/email-clipboard";
import { BriefComposer } from "@/sections/contact/brief-composer";
import { OfficeDirectory } from "@/sections/contact/office-directory";
import { AvailabilityBanner } from "@/sections/contact/availability-banner";
import { TaskChecklist } from "@/components/app-ui/task-checklist";
import { MessageInbox } from "@/components/app-ui/message-inbox";
import { QuickNotes } from "@/components/app-ui/quick-notes";
import { MeetingPlanner } from "@/components/app-ui/meeting-planner";
import { WeeklyAgenda } from "@/components/app-ui/weekly-agenda";
import { FileExplorer } from "@/components/app-ui/file-explorer";
import { TransactionLedger } from "@/components/app-ui/transaction-ledger";
import { ExpenseReview } from "@/components/app-ui/expense-review";
import { BasketSummary } from "@/components/app-ui/basket-summary";
import { DiscountCalculator } from "@/components/app-ui/discount-calculator";
import { StockMonitor } from "@/components/app-ui/stock-monitor";
import { BookingManager } from "@/components/app-ui/booking-manager";
import { TrafficChart } from "@/components/app-ui/traffic-chart";
import { BudgetRing } from "@/components/app-ui/budget-ring";
import { WorkTimer } from "@/components/app-ui/work-timer";
import { AlertPreferences } from "@/components/app-ui/alert-preferences";
import { ProfileEditor } from "@/components/app-ui/profile-editor";
import { WorkspaceSwitcher } from "@/components/app-ui/workspace-switcher";
import { ReleaseLog } from "@/components/app-ui/release-log";
import { TicketQueue } from "@/components/app-ui/ticket-queue";
import { RolePermissions } from "@/components/app-ui/role-permissions";
import { StorageUsage } from "@/components/app-ui/storage-usage";
import { ReadingQueue } from "@/components/app-ui/reading-queue";
import { InvoiceBuilder } from "@/components/app-ui/invoice-builder";
import { useState, type ReactNode } from "react";
import Link from "next/link";
import {BackgroundSample} from "./background-sample";
import {TextSample} from "./text-sample";
import {InteractiveSample} from "./interactive-sample";
import {CreativeSample} from "./creative-sample";
import {MotionSample} from "./motion-sample";
import {ThreeSample} from "./three-sample";
import { ArrowRight, Code2, Copy, Download, Edit, ExternalLink, Home, Layers, LayoutTemplate, Mail, MessageCircle, Palette, Plus, Search, Settings, ShieldCheck, Sparkles, Trash2, Zap } from "lucide-react";
import { Alert } from "@/components/feedback/alert";
import { useToast } from "@/components/feedback/toast";
import { FloatingField } from "@/components/forms/floating-field";
import { PasswordField } from "@/components/forms/password-field";
import { CodeField } from "@/components/forms/code-field";
import { StarRating } from "@/components/forms/star-rating";
import { BudgetSlider } from "@/components/forms/budget-slider";
import { ChoiceChips } from "@/components/forms/choice-chips";
import { Checkbox } from "@/components/forms/checkbox";
import { Combobox } from "@/components/forms/combobox";
import { Input } from "@/components/forms/input";
import { RadioGroup } from "@/components/forms/radio-group";
import { Select } from "@/components/forms/select";
import { Switch } from "@/components/forms/switch";
import { Textarea } from "@/components/forms/textarea";
import { PillNavbar } from "@/components/navigation/pill-navbar";
import { FloatingDock } from "@/components/navigation/floating-dock";
import { MegaNavbar } from "@/components/navigation/mega-navbar";
import { PortfolioIndex } from "@/components/navigation/portfolio-index";
import { StepNavigation } from "@/components/navigation/step-navigation";
import { BreadcrumbNav } from "@/components/navigation/breadcrumb-nav";
import { CenteredLogoNavbar } from "@/components/navigation/centered-logo-navbar";
import { DropdownNavbar } from "@/components/navigation/dropdown-navbar";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { MultiColumnFooter } from "@/components/navigation/multi-column-footer";
import { NewsletterFooter } from "@/components/navigation/newsletter-footer";
import { Pagination } from "@/components/navigation/pagination";
import { ResponsiveMobileNavbar } from "@/components/navigation/responsive-mobile-navbar";
import { SidebarNav } from "@/components/navigation/sidebar-nav";
import { TransparentHeroNavbar } from "@/components/navigation/transparent-hero-navbar";
import { PortfolioNavbar } from "@/components/navigation/portfolio-navbar";
import { PortraitHero } from "@/sections/portfolio/portrait-hero";
import { OrbitAbout } from "@/sections/portfolio/orbit-about";
import { ProjectsShowcase } from "@/sections/portfolio/projects-showcase";
import { SkillsShowcase } from "@/sections/portfolio/skills-showcase";
import { ExperienceSection } from "@/sections/experience/experience-section";
import { CreativeShowcase } from "@/sections/showcase/creative-showcase";
import { PortfolioContact } from "@/sections/portfolio/portfolio-contact";
import { AppointmentBooking } from "@/sections/booking/appointment-booking";
import { AccordionGallery } from "@/components/ui/accordion-gallery";
import { CircularGallery } from "@/components/ui/circular-gallery";
import { SocialIcon } from "@/components/ui/social-icons";
import { ScrollCurtain } from "@/components/motion/scroll-curtain";
import { ProjectDeck } from "@/components/ui/project-deck";
import { ComparisonSlider } from "@/components/ui/comparison-slider";
import { PricingSwitch } from "@/components/ui/pricing-switch";
import { FavoriteBurst } from "@/components/ui/favorite-burst";
import { Accordion } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Dialog } from "@/components/ui/dialog";
import { DropdownMenu } from "@/components/ui/dropdown-menu";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs } from "@/components/ui/tabs";
import { Tooltip } from "@/components/ui/tooltip";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { AnimatedHamburger } from "@/components/ui/animated-hamburger";
import { DataTable } from "@/components/ui/data-table";
import { FadeIn } from "@/components/ui/fade-in";
import { Popover } from "@/components/ui/popover";
import { Sheet } from "@/components/ui/sheet";
import { StaggerItem, StaggerList } from "@/components/ui/stagger-list";
import { StatsSection } from "@/sections/about/stats-section";
import { TeamSection } from "@/sections/about/team-section";
import { ContactSection } from "@/sections/contact/contact-section";
import { FaqSection } from "@/sections/faq/faq-section";
import { FeaturesBento } from "@/sections/features/features-bento";
import { BentoSpotlightSection } from "@/sections/features/bento-spotlight-section";
import { LogoCloudMarquee } from "@/sections/logos/logo-cloud-marquee";
import { ComparisonPricing } from "@/sections/pricing/comparison-pricing";
import { NewsletterHeroCta } from "@/sections/cta/newsletter-hero-cta";
import { KpiMetricGrid } from "@/components/app-ui/kpi-metric-grid";
import { ActivityFeed } from "@/components/app-ui/activity-feed";
import { DashboardShellBlock } from "@/components/app-ui/dashboard-shell-block";
import { KanbanBoard } from "@/components/app-ui/kanban-board";
import { SettingsBillingPanel } from "@/components/app-ui/settings-billing-panel";
import { TeamMembersPanel } from "@/components/app-ui/team-members-panel";
import { WorkShowcase } from "@/sections/portfolio/work-showcase";
import { ProcessTimeline } from "@/sections/process/process-timeline";
import { RestaurantMenu } from "@/sections/hospitality/restaurant-menu";
import { EventSchedule } from "@/sections/events/event-schedule";
import { ContactBanner } from "@/sections/cta/contact-banner";
import { CenteredHero } from "@/sections/hero/centered-hero";
import { GradientHero } from "@/sections/hero/gradient-hero";
import { SplitHero } from "@/sections/hero/split-hero";
import { PricingTiers } from "@/sections/pricing/pricing-tiers";
import { ServicesGrid } from "@/sections/services/services-grid";
import { FeaturedTestimonial } from "@/sections/testimonials/featured-testimonial";
import { TestimonialsGrid } from "@/sections/testimonials/testimonials-grid";

function ButtonPreview() {
  return (
    <div className="flex w-full flex-col gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="soft">Soft</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="success">Success</Button>
        <Button variant="warning">Warning</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="link">Link</Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button size="xs">Extra Small</Button>
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
        <Button size="xl">Extra Large</Button>
        <Button size="icon-sm" variant="outline" aria-label="Add compact">
          <Plus className="h-3.5 w-3.5" />
        </Button>
        <Button size="icon" variant="outline" aria-label="Add item">
          <Plus className="h-4 w-4" />
        </Button>
        <Button size="icon-lg" variant="soft" aria-label="AI Spark">
          <Sparkles className="h-5 w-5" />
        </Button>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        <Button pill variant="primary" leftIcon={<Sparkles className="h-4 w-4" />}>
          Pill CTA
        </Button>
        <Button pill variant="success" leftIcon={<MessageCircle className="h-4 w-4" />}>
          WhatsApp
        </Button>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
        <Button leftIcon={<Download className="h-4 w-4" />}>Download</Button>
        <Button variant="secondary" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Continue
        </Button>
      </div>
    </div>
  );
}

function DialogPreview() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col items-center gap-2">
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <p className="text-xs text-muted-foreground">
        Press Escape or click outside to close.
      </p>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title="Export Design Tokens"
        description="Copy the semantic CSS variable palette into your client project."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p className="text-muted-foreground">
          Includes light and dark mode definitions for surfaces, borders,
          primary actions, and semantic status colors.
        </p>
      </Dialog>
    </div>
  );
}

function DropdownPreview() {
  const [selected, setSelected] = useState("None");

  return (
    <div className="flex flex-col items-center gap-3">
      <DropdownMenu
        triggerLabel="Component Actions"
        items={[
          {
            id: "copy",
            label: "Copy Source",
            icon: <Copy className="h-4 w-4" />,
            onSelect: () => setSelected("Copy Source"),
          },
          {
            id: "edit",
            label: "Edit Props",
            icon: <Edit className="h-4 w-4" />,
            onSelect: () => setSelected("Edit Props"),
          },
          {
            id: "delete",
            label: "Remove Item",
            icon: <Trash2 className="h-4 w-4" />,
            danger: true,
            onSelect: () => setSelected("Remove Item"),
          },
        ]}
      />
      <p className="text-xs text-muted-foreground">
        Last selected: <span className="font-medium text-foreground">{selected}</span>
      </p>
    </div>
  );
}

function AlertPreview() {
  const [visible, setVisible] = useState(true);

  return (
    <div className="grid w-full gap-3 sm:grid-cols-2">
      {visible ? (
        <Alert variant="info" title="Info" onDismiss={() => setVisible(false)}>
          Click the close button to dismiss this alert.
        </Alert>
      ) : (
        <div className="flex items-center justify-between rounded-xl border border-dashed border-border p-4 text-xs text-muted-foreground">
          <span>Alert dismissed</span>
          <Button size="sm" variant="outline" onClick={() => setVisible(true)}>
            Restore
          </Button>
        </div>
      )}
      <Alert variant="success" title="Success">
        Source code loaded cleanly from disk.
      </Alert>
      <Alert variant="warning" title="Warning">
        Demo forms validate on the client only.
      </Alert>
      <Alert variant="danger" title="Error">
        Missing required semantic token.
      </Alert>
    </div>
  );
}

function ToastPreview() {
  const { toast } = useToast();

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          toast({ title: "Info", description: "Tokens synced.", variant: "info" })
        }
      >
        Info
      </Button>
      <Button
        size="sm"
        onClick={() =>
          toast({
            title: "Copied",
            description: "Source code copied to clipboard.",
            variant: "success",
          })
        }
      >
        Success
      </Button>
      <Button
        size="sm"
        variant="secondary"
        onClick={() =>
          toast({
            title: "Heads up",
            description: "Review your changes first.",
            variant: "warning",
          })
        }
      >
        Warning
      </Button>
      <Button
        size="sm"
        variant="danger"
        onClick={() =>
          toast({
            title: "Failed",
            description: "Clipboard access denied.",
            variant: "danger",
          })
        }
      >
        Danger
      </Button>
    </div>
  );
}

function SwitchPreview() {
  const [alerts, setAlerts] = useState(true);
  return (
    <div className="w-full max-w-sm space-y-4">
      <Switch
        label="Email notifications"
        description={alerts ? "Alerts are active." : "Alerts are paused."}
        checked={alerts}
        onCheckedChange={setAlerts}
      />
      <Switch
        label="Managed setting"
        description="Disabled toggle state."
        defaultChecked
        disabled
      />
    </div>
  );
}

function RadioPreview() {
  const [plan, setPlan] = useState("monthly");
  return (
    <RadioGroup
      name="registry-plan"
      legend={`Billing cycle (${plan})`}
      value={plan}
      onChange={setPlan}
      options={[
        { value: "monthly", label: "Monthly", description: "Flexible billing." },
        { value: "yearly", label: "Yearly", description: "Save 20% annually." },
      ]}
    />
  );
}

function PaginationPreview() {
  const [page, setPage] = useState(3);
  return (
    <div className="flex flex-col items-center gap-2">
      <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
      <p className="text-xs text-muted-foreground">Active page: {page}</p>
    </div>
  );
}

function TransparentNavbarPreview() {
  const [scrolled, setScrolled] = useState(false);
  return (
    <div className="w-full space-y-3">
      <div className="flex justify-end">
        <Button
          size="sm"
          variant="outline"
          onClick={() => setScrolled((prev) => !prev)}
        >
          {scrolled ? "Simulate Top of Hero" : "Simulate Scrolled"}
        </Button>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-gradient-to-r from-slate-900 via-blue-900 to-slate-800 pb-12">
        <TransparentHeroNavbar
          brand="Horizon Stay"
          links={[
            { label: "Suites", href: "#suites" },
            { label: "Dining", href: "#dining" },
            { label: "Gallery", href: "#gallery" },
          ]}
          ctaLabel="Book Now"
          scrolled={scrolled}
        />
      </div>
    </div>
  );
}

function FadeInPreview() {
  const [replayKey, setReplayKey] = useState(0);
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="grid w-full max-w-lg gap-3 sm:grid-cols-3">
        <FadeIn key={`up-${replayKey}`} direction="up" delay={0}>
          <div className="rounded-lg border border-border bg-surface-elevated p-4 text-center text-xs font-medium shadow-sm">
            Up
          </div>
        </FadeIn>
        <FadeIn key={`left-${replayKey}`} direction="left" delay={0.1}>
          <div className="rounded-lg border border-border bg-surface-elevated p-4 text-center text-xs font-medium shadow-sm">
            Left
          </div>
        </FadeIn>
        <FadeIn key={`none-${replayKey}`} direction="none" delay={0.2}>
          <div className="rounded-lg border border-border bg-surface-elevated p-4 text-center text-xs font-medium shadow-sm">
            Fade
          </div>
        </FadeIn>
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setReplayKey((prev) => prev + 1)}
      >
        Replay Animation
      </Button>
    </div>
  );
}

function StaggerPreview() {
  const [replayKey, setReplayKey] = useState(0);
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <StaggerList
        key={replayKey}
        className="grid w-full max-w-lg grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {["Design", "Build", "Animate", "Ship"].map((label) => (
          <StaggerItem key={label}>
            <div className="rounded-lg border border-border bg-surface-elevated p-3 text-center text-xs font-medium shadow-sm">
              {label}
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setReplayKey((prev) => prev + 1)}
      >
        Replay Stagger
      </Button>
    </div>
  );
}

function CounterPreview() {
  const [replayKey, setReplayKey] = useState(0);
  return (
    <div className="flex w-full flex-col items-center gap-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-2xl font-semibold text-foreground">
            <AnimatedCounter key={`a-${replayKey}`} value={54} suffix="+" />
          </p>
          <p className="text-xs text-muted-foreground">Items</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-foreground">
            <AnimatedCounter key={`b-${replayKey}`} value={99.9} decimals={1} suffix="%" />
          </p>
          <p className="text-xs text-muted-foreground">Target Score</p>
        </div>
        <div>
          <p className="text-2xl font-semibold text-foreground">
            <AnimatedCounter key={`c-${replayKey}`} value={1200} />
          </p>
          <p className="text-xs text-muted-foreground">Downloads</p>
        </div>
      </div>
      <Button
        size="sm"
        variant="outline"
        onClick={() => setReplayKey((prev) => prev + 1)}
      >
        Replay Counter
      </Button>
    </div>
  );
}

function HamburgerPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex items-center gap-4">
      <AnimatedHamburger open={open} onClick={() => setOpen((prev) => !prev)} />
      <span className="text-xs text-muted-foreground">
        State: <strong className="text-foreground">{open ? "Open (X)" : "Closed (≡)"}</strong>
      </span>
      <div className="rounded-lg bg-slate-900 p-2">
        <AnimatedHamburger
          tone="light"
          open={open}
          onClick={() => setOpen((prev) => !prev)}
        />
      </div>
    </div>
  );
}

function SheetPreview() {
  const [open, setOpen] = useState(false);
  const [side, setSide] = useState<"right" | "left">("right");
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button
        variant="outline"
        onClick={() => {
          setSide("left");
          setOpen(true);
        }}
      >
        Open Left Sheet
      </Button>
      <Button
        onClick={() => {
          setSide("right");
          setOpen(true);
        }}
      >
        Open Right Sheet
      </Button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        side={side}
        title="Filter Results"
        description="Slide-over panel with focus trap and Escape dismissal."
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Apply Filters</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Checkbox label="Include dark theme tokens" defaultChecked />
          <Checkbox label="Zero external images" defaultChecked />
          <Checkbox label="Animated transitions" />
        </div>
      </Sheet>
    </div>
  );
}

function ComboboxPreview() {
  const [value, setValue] = useState("next");
  return (
    <div className="w-full max-w-sm space-y-2">
      <Combobox
        label="Framework"
        value={value}
        onValueChange={setValue}
        placeholder="Search frameworks..."
        helperText={`Selected value: ${value || "none"}`}
        options={[
          { value: "next", label: "Next.js", description: "App Router + RSC" },
          { value: "react", label: "React (Vite)", description: "SPA starter" },
          { value: "astro", label: "Astro", description: "Content-focused sites" },
          { value: "remix", label: "Remix", description: "Web standards router" },
          { value: "svelte", label: "SvelteKit", description: "Compiler-first UI" },
        ]}
      />
    </div>
  );
}

interface SampleClientRow {
  id: string;
  client: string;
  template: string;
  status: "Live" | "Review" | "Draft";
  value: number;
}

const SAMPLE_ROWS: SampleClientRow[] = [
  { id: "1", client: "BrightSmile Dental", template: "Dental Clinic", status: "Live", value: 3200 },
  { id: "2", client: "Cedarline Stay", template: "Homestay & Hotel", status: "Review", value: 2800 },
  { id: "3", client: "PulseFlow Inc.", template: "SaaS Landing", status: "Live", value: 4500 },
  { id: "4", client: "Meridian Advisory", template: "Business Site", status: "Draft", value: 3800 },
  { id: "5", client: "Atelier Goods", template: "E-commerce", status: "Review", value: 5100 },
  { id: "6", client: "Alex Rivera", template: "Portfolio", status: "Live", value: 1900 },
];

function DataTablePreview() {
  return (
    <div className="w-full">
      <DataTable
        data={SAMPLE_ROWS}
        pageSize={4}
        searchPlaceholder="Search sample clients..."
        columns={[
          { key: "client", header: "Client", sortable: true },
          { key: "template", header: "Template", sortable: true },
          {
            key: "status",
            header: "Status",
            sortable: true,
            render: (row) => (
              <Badge
                variant={
                  row.status === "Live"
                    ? "success"
                    : row.status === "Review"
                      ? "warning"
                      : "secondary"
                }
              >
                {row.status}
              </Badge>
            ),
          },
          {
            key: "value",
            header: "Budget",
            sortable: true,
            align: "right",
            render: (row) => (
              <span className="font-mono text-xs">${row.value.toLocaleString()}</span>
            ),
          },
        ]}
      />
    </div>
  );
}

const TEMPLATE_PREVIEW_SLUGS = new Set([
  "cinematic-portfolio",
  "bento-portfolio",
  "creative-agency",
  "horizontal-portfolio",
  "product-showcase",
  "motion-portfolio",
  "ai-saas-launch",
  "interactive-studio-showcase",
]);

function TemplatePreviewShortcut({ slug }: { slug: string }) {
  return (
    <div className="flex w-full max-w-md flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-surface-elevated p-6 text-center">
      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-primary-muted text-primary">
        <LayoutTemplate className="h-5 w-5" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <p className="text-sm font-semibold text-foreground">
          Full-page template preview
        </p>
        <p className="text-xs leading-5 text-muted-foreground">
          This template renders as a complete responsive page with its own
          viewport switcher and download kit.
        </p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
        <Link
          href={`/templates/preview/${slug}`}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          Open full preview
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
        <Link
          href="/templates"
          className="inline-flex h-9 items-center rounded-lg border border-border bg-surface px-4 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          All templates
        </Link>
      </div>
    </div>
  );
}

export function renderRegistryPreview(id: string): ReactNode {
  if (TEMPLATE_PREVIEW_SLUGS.has(id)) {
    return <TemplatePreviewShortcut slug={id} />;
  }

  switch (id) {
    case "task-checklist":
      return <TaskChecklist title="Launch tasks" description="Track completion of release checks." />;
    case "message-inbox":
      return <MessageInbox title="Inbox" description="Open a conversation to read the latest message." />;
    case "quick-notes":
      return <QuickNotes title="Scratchpad" description="Write a temporary note for this session." />;
    case "meeting-planner":
      return <MeetingPlanner title="Team sync" description="Pick a time for the meeting." />;
    case "weekly-agenda":
      return <WeeklyAgenda title="Weekly agenda" description="Review upcoming appointments by day." />;
    case "file-explorer":
      return <FileExplorer title="Workspace files" description="Filter assets by file name." />;
    case "transaction-ledger":
      return <TransactionLedger title="Cash flow" description="Review incoming and outgoing payments." />;
    case "expense-review":
      return <ExpenseReview title="Expense request" description="Review a pending travel reimbursement." />;
    case "basket-summary":
      return <BasketSummary title="Shopping bag" description="Adjust quantities and review your subtotal." />;
    case "discount-calculator":
      return <DiscountCalculator title="Order discount" description="Try the demo code SAVE20 on a $100 order." />;
    case "stock-monitor":
      return <StockMonitor title="Inventory" description="Highlight items below five units." />;
    case "booking-manager":
      return <BookingManager title="Reservations" description="Manage upcoming bookings in this preview." />;
    case "traffic-chart":
      return <TrafficChart title="Daily visitors" description="Compare visits across two weeks." />;
    case "budget-ring":
      return <BudgetRing title="Budget usage" description="Explore spend by category." />;
    case "work-timer":
      return <WorkTimer title="Focus session" description="Measure elapsed time on your current task." />;
    case "alert-preferences":
      return <AlertPreferences title="Notifications" description="Choose which alerts to receive." />;
    case "profile-editor":
      return <ProfileEditor title="Public profile" description="Preview your display name and bio." />;
    case "workspace-switcher":
      return <WorkspaceSwitcher title="Your spaces" description="Switch between teams and personal projects." />;
    case "release-log":
      return <ReleaseLog title="Product updates" description="Browse release notes by version." />;
    case "ticket-queue":
      return <TicketQueue title="Support queue" description="Update the status of each request." />;
    case "role-permissions":
      return <RolePermissions title="Access levels" description="Compare permissions by workspace role." />;
    case "storage-usage":
      return <StorageUsage title="Storage" description="Inspect usage across file types." />;
    case "reading-queue":
      return <ReadingQueue title="Reading list" description="Bookmark articles to revisit later." />;
    case "invoice-builder":
      return <InvoiceBuilder title="Invoice estimate" description="Calculate a project total from hours and rate." />;
    case "launch-hero":
      return <LaunchHero title="Build beyond the brief" description="A design sprint for teams with a product to launch." ctaLabel="Get in touch" href="#contact" />;
    case "editorial-hero":
      return <EditorialHero title="Objects of interest" description="A journal about architecture and everyday materials." ctaLabel="Get in touch" href="#contact" />;
    case "rotating-hero":
      return <RotatingHero title="We build for" description="Independent design and engineering for growing companies." ctaLabel="Get in touch" href="#contact" />;
    case "studio-principles":
      return <StudioPrinciples title="What we stand for" description="Our working agreement with every client." />;
    case "company-milestones":
      return <CompanyMilestones title="Our story" description="Explore the turning points that shaped the studio." />;
    case "founder-letter":
      return <FounderLetter title="A note from the founder" description="This studio began with one question. How can we make products that respect the people who use them?" />;
    case "project-spotlight":
      return <ProjectSpotlight title="Selected commissions" description="Browse our recent work by discipline." />;
    case "project-comparison":
      return <ProjectComparison title="See the redesign" description="Drag the divider to compare the two editions." />;
    case "case-study-feature":
      return <CaseStudyFeature title="Reimagining checkout" description="A shorter path from discovery to purchase." ctaLabel="View project" href="#work" />;
    case "service-explorer":
      return <ServiceExplorer title="Find your discipline" description="Choose an area to see typical deliverables." />;
    case "scope-matrix":
      return <ScopeMatrix title="Compare deliverables" description="Choose the right level of support." ctaLabel="Get in touch" href="#contact" />;
    case "project-estimator":
      return <ProjectEstimator title="Estimate your website" description="Set the number of pages for an indicative quote." ctaLabel="Get in touch" href="#contact" />;
    case "retainer-selector":
      return <RetainerSelector title="Your monthly team" description="Reserve design time in monthly blocks." ctaLabel="Get in touch" href="#contact" />;
    case "quote-carousel":
      return <QuoteCarousel title="From our partners" description="Client reflections on working together." />;
    case "review-breakdown":
      return <ReviewBreakdown title="Customer ratings" description="Based on the latest 100 reviews." />;
    case "customer-outcomes":
      return <CustomerOutcomes title="Client results" description="Select a partner to see their impact." />;
    case "help-search":
      return <HelpSearch title="How can we help?" description="Search by topic or keyword." />;
    case "policy-guide":
      return <PolicyGuide title="Before we begin" description="Choose a topic for more details." />;
    case "email-clipboard":
      return <EmailClipboard title="Start a conversation" description="hello@example.com" />;
    case "brief-composer":
      return <BriefComposer title="Send a brief" description="Draft your message and open it in your email app." email="hello@example.com" />;
    case "office-directory":
      return <OfficeDirectory title="Visit the studio" description="Select your nearest office." />;
    case "availability-banner":
      return <AvailabilityBanner title="Taking new projects" description="Two openings for the next quarter." ctaLabel="Get in touch" href="#contact" />;
    case "aurora-background":
    case "galaxy-background":
    case "particles-background":
    case "silk-background":
    case "liquid-ether-background":
    case "light-rays-background":
    case "dark-veil-background":
    case "waves-background":
    case "grid-motion-background":
    case "floating-lines-background":
    case "gradient-mesh-background":
    case "interactive-grid-background":
    case "meteor-shower-background":
    case "bokeh-background":
    case "topography-background":
      return <BackgroundSample id={id} compact/>;
    case "split-text":
    case "blur-text":
    case "gradient-text":
    case "shiny-text":
    case "decrypted-text":
    case "rotating-text":
    case "glitch-text":
    case "circular-text":
    case "scroll-reveal":
    case "text-pressure":
    case "particle-text":
    case "true-focus":
    case "typewriter-text":
    case "wave-text":
    case "highlight-text":
      return <TextSample id={id} compact/>;
    case "spotlight-card":
    case "tilt-card":
    case "holographic-card":
    case "border-glow-card":
    case "flip-card":
    case "glass-card":
    case "pixel-card":
    case "stack-card":
    case "orbit-card":
    case "accordion-card":
    case "magnetic-button":
    case "shimmer-button":
    case "border-beam-button":
    case "liquid-button":
    case "ripple-button":
    case "spark-button":
    case "spring-button":
    case "morph-button":
    case "slide-button":
    case "split-button":
      return <InteractiveSample id={id} />;
    case "click-sparks":
    case "pixel-trail":
    case "orbit-cursor":
    case "ink-ripple":
    case "cover-flow":
    case "expanding-strip":
    case "lightbox-grid":
    case "film-reel":
    case "fold-gallery":
    case "zoom-canvas":
    case "blob-cursor":
    case "splash-cursor":
    case "ribbon-trail":
    case "spotlight-cursor":
    case "crosshair-cursor":
    case "magnet-lines":
    case "masonry-gallery":
    case "dome-gallery":
    case "image-trail":
    case "parallax-gallery":
    case "lens-zoom":
    case "pixel-transition":
      return <CreativeSample id={id} />;
    case "scroll-zoom":
    case "horizontal-chapters":
    case "mask-reveal":
    case "progress-timeline":
    case "layer-parallax":
    case "curtain-reveal":
    case "scroll-rotation":
    case "bubble-menu":
    case "staggered-menu":
    case "command-menu":
    case "rail-navigation":
    case "card-navigation":
    case "chapter-navigation":
    case "scroll-reveal-box":
    case "scroll-velocity-marquee":
    case "sticky-scroll-reveal":
    case "page-transition":
    case "scroll-stack":
    case "magnetic-dock":
    case "gooey-nav":
    case "spotlight-tabs":
    case "radial-menu":
      return <MotionSample id={id} />;
    case "portfolio-navbar":return <PortfolioNavbar brand="Alex Rivera" brandHref="#home" links={[{label:"About",href:"#about"},{label:"Projects",href:"#projects"},{label:"Skills",href:"#skills"},{label:"Experience",href:"#experience"},{label:"Showcase",href:"#showcase"}]} ctaLabel="Let’s connect" ctaHref="#contact" />;
    case "portrait-hero":return <PortraitHero title="Alex Rivera" greeting="Hello, I’m" typingRoles={["Developer","Designer","Film editor"]} description="I build web applications and make short films." primaryCta={{label:"Get in touch",href:"#contact"}} />;
    case "orbit-about":return <OrbitAbout greetingName="Alex" roleTitle="Building tools for creative teams." intro="I design and develop software for people who work with images, sound and stories." quote="I start each project with a conversation and a sketch." email="hello@example.com" />;
    case "grouped-projects":return <ProjectsShowcase title="Projects" eyebrow="Selected work" />;
    case "skills-showcase":return <SkillsShowcase title="Skills" eyebrow="Core focus" />;
    case "career-showcase":return <ExperienceSection title="Experience" subtitle="Selected roles and independent research." />;
    case "creative-showcase":return <CreativeShowcase title="Creative Showcase" eyebrow="Clips & posts" />;
    case "portfolio-contact":return <PortfolioContact heading="Get in touch" email="hello@example.com" address="Bristol, UK" />;
    case "appointment-booking":return <AppointmentBooking ownerName="Alex Rivera" contactEmail="hello@example.com" />;
    case "accordion-gallery":return <AccordionGallery  />;
    case "circular-gallery":return <CircularGallery  />;
    case "social-icons":return <SocialIcon platform="github" />;
    case "scroll-curtain":
      return (
        <ScrollCurtain zIndex={10} trackHeightClass="h-[150svh]">
          <div className="grid min-h-screen place-items-center bg-gradient-to-br from-primary/20 to-surface px-6 text-center text-2xl font-bold">
            Scroll to reveal the next section
          </div>
        </ScrollCurtain>
      );
    case "project-deck":
      return <ProjectDeck label="Selected work" projects={[
        { title: "Orbit", category: "Art direction", image: "" },
        { title: "Tidal", category: "Product design", image: "" },
        { title: "Solstice", category: "Brand identity", image: "" }
      ]} />;
    case "comparison-slider":
      return <ComparisonSlider before="" after="" beforeLabel="Sunset" afterLabel="Night" label="Compare sunset and night" />;
    case "pricing-switch":
      return <PricingSwitch plan="Studio plan" currency="$" monthly="24" yearly="240" />;
    case "favorite-burst":
      return <FavoriteBurst label="Save to favorites" />;
    case "button":
      return <ButtonPreview />;
    case "card":
      return (
        <Card className="w-full max-w-sm">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle>Design Tokens</CardTitle>
              <Badge variant="primary">v1.0</Badge>
            </div>
            <CardDescription>
              Semantic CSS variables for light and dark themes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Override <code className="font-mono text-foreground">--primary</code>{" "}
              once to rebrand any component.
            </p>
          </CardContent>
          <CardFooter className="justify-end">
            <Button variant="outline" size="sm">
              Cancel
            </Button>
            <Button size="sm">Apply</Button>
          </CardFooter>
        </Card>
      );
    case "badge":
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge>Default</Badge>
          <Badge variant="primary">Primary</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
          <Badge variant="outline">Outline</Badge>
        </div>
      );
    case "avatar":
      return (
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Avatar alt="Maya Lin" size="sm" status="online" />
          <Avatar alt="Jordan Patel" size="md" status="busy" />
          <Avatar alt="Elena Brooks" size="lg" status="offline" />
          <Avatar alt="Sam Kim" size="xl" />
        </div>
      );
    case "separator":
      return (
        <div className="w-full max-w-sm space-y-4">
          <div>
            <p className="text-sm font-medium text-foreground">WebCraft UI</p>
            <p className="text-xs text-muted-foreground">
              Reusable Next.js &amp; Tailwind components.
            </p>
          </div>
          <Separator />
          <div className="flex h-5 items-center gap-4 text-xs text-muted-foreground">
            <span>Components</span>
            <Separator orientation="vertical" />
            <span>Sections</span>
            <Separator orientation="vertical" />
            <span>Templates</span>
          </div>
        </div>
      );
    case "progress":
      return (
        <div className="w-full max-w-sm space-y-3.5">
          <Progress value={40} label="Design system" showValue size="sm" />
          <Progress value={78} label="Registry coverage" showValue variant="success" />
          <Progress value={55} label="Accessibility audit" showValue variant="warning" />
        </div>
      );
    case "skeleton":
      return (
        <div className="flex w-full max-w-sm items-center gap-4 rounded-xl border border-border bg-surface-elevated p-4">
          <Skeleton className="h-12 w-12 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      );
    case "floating-field":
      return <FloatingField label="Work email" name="email" type="email" autoComplete="email" />;
    case "password-field":
      return <PasswordField label="Password" name="password" placeholder="Enter a password" />;
    case "code-field":
      return <CodeField label="Verification code" name="code" required />;
    case "star-rating":
      return <StarRating legend="How was your experience?" name="rating" />;
    case "budget-slider":
      return <BudgetSlider label="Project budget" name="budget" currency="$" min={500} max={10000} step={100} defaultValue={3500} />;
    case "choice-chips":
      return <ChoiceChips legend="Which services do you need?" name="services" options={[
        {label:"Branding",value:"brand"},
        {label:"Web design",value:"web"},
        {label:"Development",value:"dev"},
        {label:"SEO",value:"seo"}
      ]} />;
    case "input":
      return (
        <div className="w-full max-w-sm space-y-3.5">
          <Input
            label="Email address"
            type="email"
            leftIcon={<Mail className="h-4 w-4" />}
            placeholder="alex@example.com"
            required
          />
          <Input
            label="Search"
            type="search"
            rightIcon={<Search className="h-4 w-4" />}
            placeholder="Filter components..."
          />
          <Input
            label="Subdomain"
            defaultValue="my studio"
            error="Only letters, numbers, and hyphens are allowed."
          />
        </div>
      );
    case "textarea":
      return (
        <div className="w-full max-w-sm space-y-3.5">
          <Textarea
            label="Project brief"
            placeholder="Describe goals, sections, and target audience..."
            helperText="Up to 500 characters."
            rows={3}
          />
          <Textarea
            label="Notes"
            defaultValue="Locked for review."
            disabled
            rows={2}
          />
        </div>
      );
    case "select":
      return (
        <div className="w-full max-w-sm space-y-3.5">
          <Select
            label="Template category"
            defaultValue=""
            placeholder="Choose a template..."
            options={[
              { value: "dental", label: "Dental Clinic" },
              { value: "portfolio", label: "Developer Portfolio" },
              { value: "saas", label: "SaaS Landing Page" },
            ]}
          />
        </div>
      );
    case "checkbox":
      return (
        <div className="w-full max-w-sm space-y-3.5">
          <Checkbox
            label="Include dark mode tokens"
            description="Copies CSS variables for light and dark themes."
            defaultChecked
          />
          <Checkbox label="Accept terms" error="Required before proceeding." />
        </div>
      );
    case "radio-group":
      return <RadioPreview />;
    case "switch":
      return <SwitchPreview />;
    case "tooltip":
      return (
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Tooltip content="Top tooltip" side="top">
            <Button size="sm" variant="outline">Top</Button>
          </Tooltip>
          <Tooltip content="Bottom tooltip" side="bottom">
            <Button size="sm" variant="outline">Bottom</Button>
          </Tooltip>
          <Tooltip content="Right tooltip" side="right">
            <Button size="sm" variant="outline">Right</Button>
          </Tooltip>
        </div>
      );
    case "tabs":
      return (
        <Tabs
          className="max-w-md"
          items={[
            {
              value: "preview",
              label: "Preview",
              content: "Interactive live preview using semantic design tokens.",
            },
            {
              value: "code",
              label: "Code",
              content: "Switch to the Code tab above to inspect real source files.",
            },
            {
              value: "a11y",
              label: "A11y",
              content: "Supports ArrowLeft, ArrowRight, Home, and End navigation.",
            },
          ]}
        />
      );
    case "accordion":
      return (
        <Accordion
          className="max-w-md"
          defaultOpenIds={["one"]}
          items={[
            {
              id: "one",
              title: "Can I copy these into another project?",
              content: "Yes. Every component is completely decoupled from the showcase dashboard.",
            },
            {
              id: "two",
              title: "How is source code loaded?",
              content: "Read safely on the server via node:fs from the allowlisted registry paths.",
            },
          ]}
        />
      );
    case "dialog":
      return <DialogPreview />;
    case "dropdown-menu":
      return <DropdownPreview />;
    case "alert":
      return <AlertPreview />;
    case "toast":
      return <ToastPreview />;
    case "pill-navbar":
      return <PillNavbar brand="Forma" brandHref="#home" links={[{label:"Home",href:"#home"},{label:"Services",href:"#services"},{label:"Work",href:"#work"},{label:"About",href:"#about"}]} ctaLabel="Get in touch" ctaHref="#contact" />;
    case "floating-dock":
      return <FloatingDock label="Quick links" links={[{label:"Home",href:"#home",icon:"home"},{label:"Explore",href:"#explore",icon:"discover"},{label:"Saved",href:"#saved",icon:"saved"},{label:"Shop",href:"#shop",icon:"shop"},{label:"Profile",href:"#profile",icon:"profile"}]} />;
    case "mega-navbar":
      return <MegaNavbar brand="Northline" brandHref="#home" menuLabel="Explore" ctaLabel="Contact" ctaHref="#contact" groups={[
        {heading:"Services",links:[{label:"Identity",href:"#identity",description:"Names, logos and visual systems"},{label:"Digital",href:"#digital",description:"Websites and product design"}]},
        {heading:"Studio",links:[{label:"Work",href:"#work",description:"Selected client projects"},{label:"People",href:"#people",description:"Meet the team"}]},
        {heading:"Resources",links:[{label:"Journal",href:"#journal",description:"Notes from the studio"},{label:"FAQ",href:"#faq",description:"Timelines, pricing and process"}]}
      ]} />;
    case "portfolio-index":
      return <PortfolioIndex label="Selected work" links={[{label:"Fig & Field",href:"#field",category:"Brand identity"},{label:"Offset",href:"#offset",category:"Digital design"},{label:"Common Ground",href:"#ground",category:"Architecture"}]} />;
    case "step-navigation":
      return <StepNavigation label="Order steps" steps={[{label:"Cart",href:"#cart"},{label:"Delivery",href:"#delivery"},{label:"Payment",href:"#payment"},{label:"Review",href:"#review"}]} />;
    case "minimal-navbar":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <MinimalNavbar
            brand="Northstar"
            links={[
              { label: "Features", href: "#features", active: true },
              { label: "Pricing", href: "#pricing" },
              { label: "About", href: "#about" },
            ]}
            ctaLabel="Get Started"
          />
        </div>
      );
    case "centered-logo-navbar":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <CenteredLogoNavbar
            brand="ATELIER"
            leftLinks={[
              { label: "Work", href: "#work", active: true },
              { label: "Studio", href: "#studio" },
            ]}
            rightLinks={[
              { label: "Journal", href: "#journal" },
              { label: "Contact", href: "#contact" },
            ]}
          />
        </div>
      );
    case "transparent-hero-navbar":
      return <TransparentNavbarPreview />;
    case "responsive-mobile-navbar":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <ResponsiveMobileNavbar
            brand="CraftSite"
            links={[
              { label: "Home", href: "#home", active: true },
              { label: "Services", href: "#services" },
              { label: "About", href: "#about" },
              { label: "Contact", href: "#contact" },
            ]}
            ctaLabel="Book Call"
          />
        </div>
      );
    case "dropdown-navbar":
      return (
        <div className="min-h-48 w-full rounded-xl border border-border">
          <DropdownNavbar
            brand="Launchpad"
            items={[
              {
                label: "Products",
                children: [
                  {
                    label: "Components",
                    href: "#components",
                    description: "Reusable React building blocks.",
                  },
                  {
                    label: "Templates",
                    href: "#templates",
                    description: "Full multi-section layouts.",
                  },
                ],
              },
              {
                label: "Resources",
                children: [
                  { label: "Documentation", href: "#docs" },
                  { label: "Design Tokens", href: "#tokens" },
                ],
              },
              { label: "Pricing", href: "#pricing" },
            ]}
            ctaLabel="Sign Up"
          />
        </div>
      );
    case "sidebar-nav":
      return (
        <SidebarNav
          header={<span className="text-sm font-semibold text-foreground">Workspace</span>}
          groups={[
            {
              label: "Main",
              items: [
                { label: "Overview", href: "#overview", icon: <Home className="h-4 w-4" />, active: true },
                { label: "Library", href: "#library", icon: <Layers className="h-4 w-4" />, badge: 31 },
              ],
            },
            {
              label: "System",
              items: [
                { label: "Settings", href: "#settings", icon: <Settings className="h-4 w-4" /> },
              ],
            },
          ]}
        />
      );
    case "breadcrumb-nav":
      return (
        <div className="flex flex-col items-center gap-4">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "#home" },
              { label: "Navigation", href: "#navigation" },
              { label: "Breadcrumbs" },
            ]}
          />
          <BreadcrumbNav
            separator="/"
            items={[
              { label: "Docs", href: "#docs" },
              { label: "Components", href: "#components" },
              { label: "Pagination" },
            ]}
          />
        </div>
      );
    case "pagination":
      return <PaginationPreview />;
    case "multi-column-footer":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <MultiColumnFooter
            brand="Northstar Studio"
            description="Reusable Next.js layouts crafted for client websites."
            columns={[
              {
                title: "Product",
                links: [
                  { label: "Components", href: "#components" },
                  { label: "Sections", href: "#sections" },
                  { label: "Templates", href: "#templates" },
                ],
              },
              {
                title: "Company",
                links: [
                  { label: "About", href: "#about" },
                  { label: "Blog", href: "#blog" },
                ],
              },
              {
                title: "Support",
                links: [
                  { label: "Docs", href: "#docs" },
                  { label: "Contact", href: "#contact" },
                ],
              },
            ]}
            copyright="© 2026 Northstar Studio. All rights reserved."
            bottomLinks={[
              { label: "Privacy", href: "#privacy" },
              { label: "Terms", href: "#terms" },
            ]}
          />
        </div>
      );
    case "minimal-footer":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <MinimalFooter
            brand="DevPortfolio"
            copyright="© 2026 Sample Author"
            links={[
              { label: "GitHub", href: "#github" },
              { label: "LinkedIn", href: "#linkedin" },
              { label: "Contact", href: "#contact" },
            ]}
          />
        </div>
      );
    case "newsletter-footer":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <NewsletterFooter
            brand="Signal Weekly"
            description="Design systems and reusable frontend architecture."
            columns={[
              {
                title: "Explore",
                links: [
                  { label: "Components", href: "#components" },
                  { label: "Guides", href: "#guides" },
                ],
              },
              {
                title: "Legal",
                links: [
                  { label: "Privacy", href: "#privacy" },
                  { label: "License", href: "#license" },
                ],
              },
            ]}
            copyright="© 2026 Signal Weekly."
          />
        </div>
      );
    case "work-showcase":
      return <WorkShowcase title="Selected work" projects={[
        { title:"Orilla", category:"Packaging", description:"A coastal color palette for a small-batch coffee roaster.", image:"", alt:"" },
        { title:"Index Press", category:"Editorial design", description:"A modular identity for an independent publisher.", image:"", alt:"" },
        { title:"Fern House", category:"Visual identity", description:"A botanical mark inspired by the garden at a neighborhood hotel.", image:"", alt:"" }
      ]} />;
    case "process-timeline":
      return <ProcessTimeline title="How we work" description="From the first conversation to launch, you review the work at each stage." steps={[
       {title:"Discovery",duration:"Week 1",description:"We map your audience, goals and content into a brief you can approve."},
       {title:"Design",duration:"Weeks 2 and 3",description:"Try a clickable prototype and give feedback before development starts."},
       {title:"Build and test",duration:"Weeks 4 and 5",description:"We build the pages, connect your forms and test on phones and desktops."},
       {title:"Launch",duration:"Week 6",description:"We publish the site and walk you through updating it."}
      ]} />;
    case "restaurant-menu":
      return <RestaurantMenu title="At the table" note="Please tell your server about any allergies before ordering." courses={[
       {label:"Brunch",dishes:[
       {title:"Garden toast",description:"Whipped ricotta, peas, mint and lemon",price:"$12"},
       {title:"Brown butter pancakes",description:"Roasted plums, maple syrup and pecans",price:"$14"},
       {title:"Turkish eggs",description:"Garlic yogurt, chili butter and flatbread",price:"$13"},
       {title:"Market bowl",description:"Crispy potatoes, kale and poached eggs",price:"$15"}]},
       {label:"Desserts",dishes:[{title:"Citrus tart",description:"Lemon curd and toasted meringue",price:"$8"},{title:"Olive oil cake",description:"Orange zest and vanilla cream",price:"$7"}]},
       {label:"Drinks",dishes:[{title:"Cold brew",description:"House blend, steeped overnight",price:"$5"},{title:"Ginger fizz",description:"Fresh lime, ginger and soda",price:"$6"}]}
      ]} />;
    case "event-schedule":
      return <EventSchedule title="Design weekend" location="The Print Hall, London" days={[
       {date:"Saturday",events:[{time:"10:00 AM",title:"Opening conversation",host:"Maya Ellis"},{time:"11:30 AM",title:"Type in the city",host:"Leo Park"},{time:"2:00 PM",title:"Poster workshop",host:"Field Studio"}]},
       {date:"Sunday",events:[{time:"10:30 AM",title:"Independent publishing",host:"Iris Lane"},{time:"1:00 PM",title:"The print exchange",host:"Open studio"}]}
      ]} />;
    case "contact-banner":
      return <ContactBanner title="Have a project in mind?" description="Tell us what you want to build and when you need it." ctaLabel="Start a conversation" ctaHref="#contact" />;
    case "centered-hero":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <CenteredHero
            badge="WebCraft Sections"
            title="Ship polished client websites faster"
            description="Reusable hero, pricing, FAQ, and contact blocks styled with semantic design tokens and accessible markup."
            primaryCta={{ label: "Browse Templates", href: "#templates" }}
            secondaryCta={{ label: "View Docs", href: "#docs" }}
          />
        </div>
      );
    case "split-hero":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <SplitHero
            badge="Featured Layout"
            title="Modern websites tailored to every business"
            description="Pair compelling value propositions with product previews, photography, or interactive demos."
            primaryCta={{ label: "Start Building", href: "#start" }}
            secondaryCta={{ label: "Learn More", href: "#learn" }}
            highlights={["Responsive", "Dark mode", "WCAG contrast"]}
            media={
              <div className="flex aspect-4/3 w-full items-center justify-center rounded-2xl border border-border bg-gradient-to-br from-primary-muted via-surface to-muted p-6">
                <div className="w-full max-w-xs space-y-3 rounded-xl border border-border bg-surface-elevated p-5 shadow-md">
                  <div className="h-3 w-20 rounded bg-primary/30" />
                  <div className="h-5 w-3/4 rounded bg-muted" />
                  <div className="h-3 w-full rounded bg-muted" />
                  <div className="h-3 w-5/6 rounded bg-muted" />
                </div>
              </div>
            }
          />
        </div>
      );
    case "gradient-hero":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <GradientHero
            eyebrow="Now Available"
            title="Design systems built for real client delivery"
            description="Skip repetitive boilerplate with clean, configurable Next.js sections that adapt to any brand palette."
            primaryCta={{ label: "Explore Library", href: "#explore" }}
            secondaryCta={{ label: "View Pricing", href: "#pricing" }}
          />
        </div>
      );
    case "stats-section":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <StatsSection
            title="Built for reliability"
            description="Sample metrics illustrating the responsive four-column band."
            stats={[
              { value: "43+", label: "Reusable blocks", description: "UI, forms, nav, and sections." },
              { value: "100%", label: "TypeScript strict", description: "Typed props across every file." },
              { value: "2", label: "Color themes", description: "Light and dark tokens included." },
              { value: "0", label: "Dashboard lock-in", description: "Copy directly to any app." },
            ]}
          />
        </div>
      );
    case "team-section":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <TeamSection
            title="Leadership team"
            description="Sample profile cards demonstrating Avatar and role layout."
            members={[
              { name: "Maya Lin", role: "Creative Director", bio: "Leads visual direction and accessible design systems." },
              { name: "Jordan Patel", role: "Principal Engineer", bio: "Architects scalable Next.js and TypeScript platforms." },
              { name: "Elena Brooks", role: "Product Strategist", bio: "Aligns user journeys with measurable business goals." },
            ]}
          />
        </div>
      );
    case "services-grid":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <ServicesGrid
            eyebrow="Capabilities"
            title="Services tailored to your launch"
            services={[
              {
                title: "UI Engineering",
                description: "Accessible React components styled with semantic Tailwind tokens.",
                icon: <Code2 className="h-5 w-5" />,
                meta: "Next.js & React",
              },
              {
                title: "Brand Theming",
                description: "Custom color, typography, and elevation tokens for every client.",
                icon: <Palette className="h-5 w-5" />,
                meta: "CSS Variables",
              },
              {
                title: "Performance Audits",
                description: "Fast server-rendered pages with minimal client JavaScript.",
                icon: <Zap className="h-5 w-5" />,
                meta: "Core Web Vitals",
              },
            ]}
          />
        </div>
      );
    case "features-bento":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <FeaturesBento
            title="Everything you need to ship"
            items={[
              {
                title: "Composable Architecture",
                description: "Mix UI primitives, sections, and templates seamlessly without circular dependencies.",
                icon: <Layers className="h-5 w-5" />,
                span: "wide",
              },
              {
                title: "Accessible Defaults",
                description: "Keyboard navigation and ARIA attributes built in from the start.",
                icon: <ShieldCheck className="h-5 w-5" />,
              },
              {
                title: "Instant Theming",
                description: "Override root variables to match any client palette.",
                icon: <Palette className="h-5 w-5" />,
              },
              {
                title: "Copy-Ready Source",
                description: "Inspect actual files directly from disk and copy into your target project in seconds.",
                icon: <Code2 className="h-5 w-5" />,
                span: "wide",
              },
            ]}
          />
        </div>
      );
    case "pricing-tiers":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <PricingTiers
            title="Transparent pricing"
            description="Sample tiers with an interactive Monthly / Yearly toggle."
            tiers={[
              {
                name: "Starter",
                description: "For personal sites and small launches.",
                monthlyPrice: "$19",
                yearlyPrice: "$190",
                features: ["Core UI components", "Responsive layouts", "Light & dark tokens"],
                ctaLabel: "Choose Starter",
                ctaHref: "#starter",
              },
              {
                name: "Studio",
                description: "For freelancers shipping client projects.",
                monthlyPrice: "$49",
                yearlyPrice: "$490",
                features: ["Everything in Starter", "Full website sections", "All website templates", "Priority updates"],
                ctaLabel: "Choose Studio",
                ctaHref: "#studio",
                highlighted: true,
                badge: "Popular",
              },
              {
                name: "Agency",
                description: "For teams delivering multi-brand systems.",
                monthlyPrice: "$99",
                yearlyPrice: "$990",
                features: ["Unlimited client projects", "Custom design tokens", "Team documentation"],
                ctaLabel: "Contact Sales",
                ctaHref: "#agency",
              },
            ]}
          />
        </div>
      );
    case "testimonials-grid":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <TestimonialsGrid
            title="Trusted by independent builders"
            items={[
              {
                quote: "Cut our client website turnaround time in half while improving accessibility.",
                author: "Samira Rao",
                role: "Frontend Lead",
                rating: 5,
              },
              {
                quote: "Clean CSS tokens made rebranding for three industries effortless.",
                author: "Noah Alvarez",
                role: "Studio Founder",
                rating: 5,
              },
              {
                quote: "Zero lock-in. We copied only the sections we needed and shipped the same day.",
                author: "Claire Martin",
                role: "Product Engineer",
                rating: 5,
              },
            ]}
          />
        </div>
      );
    case "featured-testimonial":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <FeaturedTestimonial
            quote="Having a clean, reusable library of sections and design tokens lets our team focus on craft instead of rebuilding the same navbar and FAQ every week."
            author="David Chen"
            role="VP of Design"
            company="Harbor Studio"
          />
        </div>
      );
    case "faq-section":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <FaqSection
            title="Frequently asked questions"
            items={[
              {
                id: "reuse",
                question: "Can I use these sections in commercial client projects?",
                answer: "Yes. Every section accepts configurable props and avoids hardcoded client branding.",
              },
              {
                id: "layout",
                question: "Does it support non-accordion layouts?",
                answer: "Yes. Pass variant=\"two-column\" to render a static scannable FAQ grid.",
              },
            ]}
          />
        </div>
      );
    case "contact-section":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <ContactSection
            title="Get in touch"
            description="Sample contact block with client-side validation (demo mode)."
            email="hello@example.com"
            phone="+1 (555) 012-3456"
            address="120 Market Street, Suite 400"
            hours={["Mon–Fri: 9:00 AM – 6:00 PM", "Sat–Sun: Closed"]}
          />
        </div>
      );
    case "fade-in":
      return <FadeInPreview />;
    case "stagger-list":
      return <StaggerPreview />;
    case "animated-counter":
      return <CounterPreview />;
    case "scroll-progress":
      return (
        <div className="w-full max-w-md space-y-3">
          <div className="overflow-hidden rounded-full bg-muted">
            <div className="h-1.5 w-2/3 rounded-full bg-primary" />
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Fixed top reading bar powered by{" "}
            <code className="font-mono text-foreground">useScroll</code> +{" "}
            <code className="font-mono text-foreground">useSpring</code>. Drop{" "}
            <code className="font-mono text-foreground">&lt;ScrollProgress /&gt;</code>{" "}
            into any page layout to track vertical scroll.
          </p>
        </div>
      );
    case "animated-hamburger":
      return <HamburgerPreview />;
    case "sheet":
      return <SheetPreview />;
    case "popover":
      return (
        <div className="flex flex-wrap items-center justify-center gap-4 pb-20">
          <Popover triggerLabel="Open Popover">
            <div className="space-y-2">
              <p className="font-semibold text-foreground">Quick settings</p>
              <p className="text-xs leading-5 text-muted-foreground">
                Click outside or press Escape to dismiss and restore focus.
              </p>
              <Switch label="Auto-save drafts" defaultChecked />
            </div>
          </Popover>
        </div>
      );
    case "combobox":
      return <ComboboxPreview />;
    case "data-table":
      return <DataTablePreview />;
    case "bento-spotlight":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <BentoSpotlightSection />
        </div>
      );
    case "logo-cloud-marquee":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <LogoCloudMarquee />
        </div>
      );
    case "comparison-pricing":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <ComparisonPricing />
        </div>
      );
    case "newsletter-hero-cta":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border">
          <NewsletterHeroCta />
        </div>
      );
    case "kpi-metric-grid":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border bg-background p-6">
          <KpiMetricGrid />
        </div>
      );
    case "activity-feed":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border bg-background p-6">
          <ActivityFeed />
        </div>
      );
    case "dashboard-shell-block":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border bg-background p-6">
          <DashboardShellBlock />
        </div>
      );
    case "kanban-board":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border bg-background p-6">
          <KanbanBoard />
        </div>
      );
    case "settings-billing-panel":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border bg-background p-6">
          <SettingsBillingPanel />
        </div>
      );
    case "team-members-panel":
      return (
        <div className="w-full overflow-hidden rounded-xl border border-border bg-background p-6">
          <TeamMembersPanel />
        </div>
      );
    case "webgl-shader-orb":
    case "particle-globe-3d":
    case "cube-matrix-3d":
    case "terrain-mesh-3d":
      return <ThreeSample id={id} />;
    default:
      return (
        <p className="text-sm text-muted-foreground">
          Preview not registered for <code className="font-mono">{id}</code>.
        </p>
      );
  }
}
