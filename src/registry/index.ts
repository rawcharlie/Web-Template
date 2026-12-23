import type {
  LibraryCategory,
  LibraryCategoryMeta,
  LibraryItemMetadata,
  LibraryNavItem,
} from "@/types";

export const LIBRARY_NAVIGATION: LibraryNavItem[] = [
  { title: "Freelance Studio", href: "/studio", icon: "panels-top-left", description: "Build pages, edit code and export client projects.", group: "library" },
  {
    title: "Overview",
    href: "/",
    icon: "layout-dashboard",
    description: "Library summary, search, and quick navigation.",
    group: "library",
  },
  {
    title: "UI Components",
    href: "/components",
    icon: "component",
    description: "Core building blocks like buttons, cards, badges, and overlays.",
    group: "library",
    category: "ui",
  },
  {
    title: "Buttons",
    href: "/buttons",
    icon: "mouse-pointer-click",
    description: "Interactive button variants, sizes, pill CTAs, loading states, and source code.",
    group: "library",
  },
  {
    title: "Icons",
    href: "/icons",
    icon: "shapes",
    description: "Searchable Lucide React icon gallery with one-click JSX copy.",
    group: "library",
  },
  {
    title: "Navigation",
    href: "/navigation",
    icon: "compass",
    description: "Navbars, drawers, breadcrumbs, pagination, and footers.",
    group: "library",
    category: "navigation",
  },
  {
    title: "Forms",
    href: "/forms",
    icon: "text-cursor-input",
    description: "Inputs, textareas, selects, toggles, and accessible form controls.",
    group: "library",
    category: "forms",
  },
  {
    title: "Website Sections",
    href: "/sections",
    icon: "panels-top-left",
    description: "Reusable hero, about, services, pricing, FAQ, and contact blocks.",
    group: "library",
    category: "sections",
  },
  {
    title: "Page Templates",
    href: "/pages",
    icon: "layout-template",
    description: "Editable pages for your website or a standalone ZIP.",
    group: "library",
  },
  {
    title: "Website Templates",
    href: "/templates",
    icon: "layout-template",
    description: "Complete responsive multi-section layouts ready for client projects.",
    group: "library",
    category: "templates",
  },
  {
    title: "Design System",
    href: "/design-system",
    icon: "palette",
    description: "Compare styles, copy CSS or download a Next.js starter.",
    group: "resources",
  },
  {
    title: "Documentation",
    href: "/docs",
    icon: "book-open",
    description: "Build, check and export your first Studio site.",
    group: "resources",
  },
];

export const LIBRARY_CATEGORIES: LibraryCategoryMeta[] = [
  {
    id: "ui",
    name: "UI Components",
    href: "/components",
    description: "Foundational primitives including buttons, cards, badges, tabs, and dialogs.",
    icon: "component",
    plannedPhase: "Phase 3",
  },
  {
    id: "forms",
    name: "Forms",
    href: "/forms",
    description: "Accessible inputs, selects, checkboxes, radios, switches, and field layouts.",
    icon: "text-cursor-input",
    plannedPhase: "Phase 3",
  },
  {
    id: "feedback",
    name: "Feedback",
    href: "/components",
    description: "Alerts, toasts, progress indicators, tooltips, and skeleton loaders.",
    icon: "bell",
    plannedPhase: "Phase 3",
  },
  {
    id: "navigation",
    name: "Navigation",
    href: "/navigation",
    description: "Responsive navbars, sidebars, breadcrumbs, pagination, and footers.",
    icon: "compass",
    plannedPhase: "Phase 5",
  },
  {
    id: "sections",
    name: "Website Sections",
    href: "/sections",
    description: "Hero, about, services, features, pricing, testimonials, FAQ, and contact blocks.",
    icon: "panels-top-left",
    plannedPhase: "Phase 6",
  },
  {
    id: "templates",
    name: "Website Templates",
    href: "/templates",
    description: "Full multi-section layouts for dental, hospitality, portfolio, SaaS, and more.",
    icon: "layout-template",
    plannedPhase: "Phase 7",
  },
];

/**
 * Single source of truth for registered library items.
 * Populated incrementally starting in Phase 3.
 */
export const REGISTRY_ITEMS: LibraryItemMetadata[] = [
  {
    id: "project-deck",
    name: "Project Deck",
    description: "Swipe or use the arrows to browse a stack of project covers.",
    category: "ui",
    tags: ["animated", "motion", "portfolio", "carousel", "swipe", "cards"],
    sourcePath: "src/components/ui/project-deck.tsx",
    dependencies: ["motion", "lucide-react"],
    usageExample: `<ProjectDeck label="Selected work" projects={[
  { title: "Orbit", category: "Art direction", image: "" },
  { title: "Tidal", category: "Product design", image: "" },
  { title: "Solstice", category: "Brand identity", image: "" }
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "comparison-slider",
    name: "Comparison Slider",
    description: "Drag the divider or use arrow keys to compare two images.",
    category: "ui",
    tags: ["animated", "motion", "before", "after", "slider", "image", "reveal"],
    sourcePath: "src/components/ui/comparison-slider.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<ComparisonSlider before="" after="" beforeLabel="Sunset" afterLabel="Night" label="Compare sunset and night" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "pricing-switch",
    name: "Pricing Switch",
    description: "Switch between monthly and yearly totals with a sliding highlight.",
    category: "ui",
    tags: ["animated", "motion", "billing", "pricing", "toggle", "plan"],
    sourcePath: "src/components/ui/pricing-switch.tsx",
    dependencies: ["motion"],
    usageExample: `<PricingSwitch plan="Studio plan" currency="$" monthly="24" yearly="240" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "favorite-burst",
    name: "Favorite Burst",
    description: "Toggle a favorite with a spring animation and a burst of color.",
    category: "ui",
    tags: ["animated", "motion", "heart", "button", "like", "save", "particles"],
    sourcePath: "src/components/ui/favorite-burst.tsx",
    dependencies: ["motion", "lucide-react"],
    usageExample: `<FavoriteBurst label="Save to favorites" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "button",
    name: "Button",
    description:
      "Accessible action button with 9 variants (including soft, success, warning), 8 sizes (xs to xl + icon sizes), pill & fullWidth modifiers, loading spinner, disabled state, and optional icons.",
    category: "ui",
    tags: ["button", "action", "cta", "loading", "icon", "pill"],
    sourcePath: "src/components/ui/button.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Button variant="primary" size="md" pill leftIcon={<Plus className="h-4 w-4" />}>
  Create Project
</Button>`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "card",
    name: "Card",
    description:
      "Composable surface container with header, title, description, content, and footer slots.",
    category: "ui",
    tags: ["card", "surface", "container", "layout"],
    sourcePath: "src/components/ui/card.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Card>
  <CardHeader>
    <CardTitle>Starter Plan</CardTitle>
    <CardDescription>For personal websites and prototypes.</CardDescription>
  </CardHeader>
  <CardContent>Includes reusable UI blocks.</CardContent>
  <CardFooter><Button>Choose Plan</Button></CardFooter>
</Card>`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "badge",
    name: "Badge",
    description:
      "Compact semantic pill label for status indicators, tags, and category markers.",
    category: "ui",
    tags: ["badge", "pill", "status", "tag"],
    sourcePath: "src/components/ui/badge.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Badge variant="success">Published</Badge>`,
    addedAt: "2026-12-19",
  },
  {
    id: "avatar",
    name: "Avatar",
    description:
      "Circular user avatar with graceful image error fallback to initials and optional status indicator.",
    category: "ui",
    tags: ["avatar", "user", "profile", "status"],
    sourcePath: "src/components/ui/avatar.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Avatar alt="Aryan Mehta" size="md" status="online" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "separator",
    name: "Separator",
    description:
      "Horizontal or vertical divider with optional semantic separator ARIA role.",
    category: "ui",
    tags: ["separator", "divider", "layout"],
    sourcePath: "src/components/ui/separator.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Separator orientation="horizontal" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "progress",
    name: "Progress",
    description:
      "Accessible linear progress bar with value clamping, semantic variants, sizes, and optional label.",
    category: "ui",
    tags: ["progress", "meter", "status", "indicator"],
    sourcePath: "src/components/ui/progress.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Progress value={68} label="Upload progress" showValue />`,
    addedAt: "2026-12-19",
  },
  {
    id: "skeleton",
    name: "Skeleton",
    description:
      "Lightweight animated placeholder block for loading states across cards, lists, and text.",
    category: "ui",
    tags: ["skeleton", "loading", "placeholder"],
    sourcePath: "src/components/ui/skeleton.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Skeleton className="h-4 w-48" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "floating-field",
    name: "Floating Label Field",
    description: "A label that lifts on focus and stays visible while typing.",
    category: "forms",
    tags: ["animated", "form", "email", "input", "label"],
    sourcePath: "src/components/forms/floating-field.tsx",
    dependencies: [],
    usageExample: `<FloatingField label="Work email" name="email" type="email" autoComplete="email" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "password-field",
    name: "Password Field",
    description: "A masked input with a keyboard-accessible visibility toggle.",
    category: "forms",
    tags: ["animated", "form", "password", "sign-in", "show", "hide"],
    sourcePath: "src/components/forms/password-field.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<PasswordField label="Password" name="password" placeholder="Enter a password" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "code-field",
    name: "One-Time Code",
    description: "A six-digit field with paste support and a segmented progress indicator.",
    category: "forms",
    tags: ["animated", "form", "otp", "verification", "passcode", "login"],
    sourcePath: "src/components/forms/code-field.tsx",
    dependencies: [],
    usageExample: `<CodeField label="Verification code" name="code" required />`,
    addedAt: "2026-12-23",
  },
  {
    id: "star-rating",
    name: "Star Rating",
    description: "A five-star feedback control with keyboard selection and animated stars.",
    category: "forms",
    tags: ["animated", "form", "feedback", "stars", "review", "rating"],
    sourcePath: "src/components/forms/star-rating.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<StarRating legend="How was your experience?" name="rating" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "budget-slider",
    name: "Budget Slider",
    description: "Drag or use arrow keys to set an amount with live currency formatting.",
    category: "forms",
    tags: ["animated", "form", "range", "slider", "price", "budget"],
    sourcePath: "src/components/forms/budget-slider.tsx",
    dependencies: [],
    usageExample: `<BudgetSlider label="Project budget" name="budget" currency="$" min={500} max={10000} step={100} defaultValue={3500} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "choice-chips",
    name: "Multi-Select Chips",
    description: "Pick several options using pill-shaped checkboxes with animated checkmarks.",
    category: "forms",
    tags: ["animated", "form", "checks", "tags", "multi-select", "chips"],
    sourcePath: "src/components/forms/choice-chips.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<ChoiceChips legend="Which services do you need?" name="services" options={[
  {label:"Branding",value:"brand"},
  {label:"Web design",value:"web"},
  {label:"Development",value:"dev"},
  {label:"SEO",value:"seo"}
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "input",
    name: "Input",
    description:
      "Accessible text input with label, helper text, error feedback, required indicator, and optional icon slots.",
    category: "forms",
    tags: ["input", "text", "field", "form", "validation"],
    sourcePath: "src/components/forms/input.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Input label="Email" type="email" placeholder="you@example.com" />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "textarea",
    name: "Textarea",
    description:
      "Multi-line text input with label, helper text, error state, and accessible ARIA associations.",
    category: "forms",
    tags: ["textarea", "multiline", "field", "form"],
    sourcePath: "src/components/forms/textarea.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Textarea label="Project Brief" rows={4} placeholder="Tell us about your project..." />`,
    addedAt: "2026-12-19",
  },
  {
    id: "select",
    name: "Select",
    description:
      "Styled native select dropdown with typed options, placeholder, helper text, and error handling.",
    category: "forms",
    tags: ["select", "dropdown", "options", "form"],
    sourcePath: "src/components/forms/select.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Select
  label="Project Type"
  placeholder="Choose a type"
  options={[{ value: "saas", label: "SaaS Landing Page" }]}
/>`,
    addedAt: "2026-12-19",
  },
  {
    id: "checkbox",
    name: "Checkbox",
    description:
      "Custom-styled native checkbox with accessible label, optional description, and validation error state.",
    category: "forms",
    tags: ["checkbox", "toggle", "boolean", "form"],
    sourcePath: "src/components/forms/checkbox.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Checkbox label="Subscribe to updates" description="Monthly library releases." />`,
    addedAt: "2026-12-19",
  },
  {
    id: "radio-group",
    name: "Radio Group",
    description:
      "Native fieldset-based radio group with keyboard arrow navigation, vertical or horizontal layout, and descriptions.",
    category: "forms",
    tags: ["radio", "choice", "fieldset", "form"],
    sourcePath: "src/components/forms/radio-group.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<RadioGroup
  name="plan"
  legend="Billing Cycle"
  defaultValue="monthly"
  options={[
    { value: "monthly", label: "Monthly" },
    { value: "yearly", label: "Yearly" },
  ]}
/>`,
    addedAt: "2026-12-19",
  },
  {
    id: "switch",
    name: "Switch",
    description:
      "Accessible toggle switch supporting controlled and uncontrolled modes with label and description.",
    category: "forms",
    tags: ["switch", "toggle", "boolean", "settings"],
    sourcePath: "src/components/forms/switch.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Switch label="Email Notifications" defaultChecked />`,
    addedAt: "2026-12-19",
  },
  {
    id: "tooltip",
    name: "Tooltip",
    description:
      "Hover and focus tooltip with four placements, ARIA description wiring, and Escape dismissal.",
    category: "ui",
    tags: ["tooltip", "hint", "overlay", "hover"],
    sourcePath: "src/components/ui/tooltip.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Tooltip content="Copy component source" side="top">
  <Button size="sm" variant="outline">Hover me</Button>
</Tooltip>`,
    addedAt: "2026-12-19",
  },
  {
    id: "tabs",
    name: "Tabs",
    description:
      "Accessible tabbed interface with ArrowLeft, ArrowRight, Home, and End keyboard navigation.",
    category: "ui",
    tags: ["tabs", "navigation", "panel", "interactive"],
    sourcePath: "src/components/ui/tabs.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<Tabs
  items={[
    { value: "preview", label: "Preview", content: <div>Live preview</div> },
    { value: "code", label: "Code", content: <pre>Source code</pre> },
  ]}
/>`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "accordion",
    name: "Accordion",
    description:
      "Expandable content panels supporting single or multiple open items with accessible ARIA controls.",
    category: "ui",
    tags: ["accordion", "faq", "collapse", "interactive"],
    sourcePath: "src/components/ui/accordion.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Accordion
  items={[{ id: "a", title: "Is it reusable?", content: "Yes, copy directly." }]}
/>`,
    addedAt: "2026-12-19",
  },
  {
    id: "dialog",
    name: "Dialog",
    description:
      "Modal dialog with backdrop click and Escape dismissal, scroll lock, and focus restoration.",
    category: "ui",
    tags: ["dialog", "modal", "overlay", "interactive"],
    sourcePath: "src/components/ui/dialog.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Dialog open={open} onClose={() => setOpen(false)} title="Confirm Action">
  Proceed with updating design tokens?
</Dialog>`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "dropdown-menu",
    name: "Dropdown Menu",
    description:
      "Accessible popup action menu with click-outside closing, Escape dismiss, and arrow-key navigation.",
    category: "ui",
    tags: ["dropdown", "menu", "actions", "overlay"],
    sourcePath: "src/components/ui/dropdown-menu.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<DropdownMenu
  triggerLabel="Actions"
  items={[{ id: "edit", label: "Edit" }, { id: "delete", label: "Delete", danger: true }]}
/>`,
    addedAt: "2026-12-19",
  },
  {
    id: "alert",
    name: "Alert",
    description:
      "Semantic callout banner for info, success, warning, and danger messages with optional dismiss button.",
    category: "feedback",
    tags: ["alert", "banner", "callout", "status"],
    sourcePath: "src/components/feedback/alert.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Alert variant="success" title="Saved">Your changes are stored.</Alert>`,
    addedAt: "2026-12-19",
  },
  {
    id: "toast",
    name: "Toast",
    description:
      "Context-based toast notification provider and hook with auto-dismiss and semantic status styles.",
    category: "feedback",
    tags: ["toast", "notification", "snackbar", "feedback"],
    sourcePath: "src/components/feedback/toast.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `const { toast } = useToast();
toast({ title: "Copied", description: "Source copied to clipboard.", variant: "success" });`,
    addedAt: "2026-12-19",
  },
  {
    id: "pill-navbar",
    name: "Sliding Pill Navbar",
    description: "A responsive brand bar with a spring highlight and a call to action.",
    category: "navigation",
    tags: ["animated", "navigation", "navbar", "pill", "header"],
    sourcePath: "src/components/navigation/pill-navbar.tsx",
    dependencies: ["motion", "lucide-react"],
    usageExample: `<PillNavbar brand="Forma" brandHref="#home" links={[{label:"Home",href:"#home"},{label:"Services",href:"#services"},{label:"Work",href:"#work"},{label:"About",href:"#about"}]} ctaLabel="Get in touch" ctaHref="#contact" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "floating-dock",
    name: "Floating Dock",
    description: "Compact icon links that expand to reveal the selected label.",
    category: "navigation",
    tags: ["animated", "navigation", "mobile", "dock", "bottom", "icons"],
    sourcePath: "src/components/navigation/floating-dock.tsx",
    dependencies: ["motion", "lucide-react"],
    usageExample: `<FloatingDock label="Quick links" links={[{label:"Home",href:"#home",icon:"home"},{label:"Explore",href:"#explore",icon:"discover"},{label:"Saved",href:"#saved",icon:"saved"},{label:"Shop",href:"#shop",icon:"shop"},{label:"Profile",href:"#profile",icon:"profile"}]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "mega-navbar",
    name: "Mega Menu Navbar",
    description: "Expandable columns of grouped links with descriptions and Escape to close.",
    category: "navigation",
    tags: ["animated", "navigation", "mega", "menu", "navbar", "dropdown"],
    sourcePath: "src/components/navigation/mega-navbar.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<MegaNavbar brand="Northline" brandHref="#home" menuLabel="Explore" ctaLabel="Contact" ctaHref="#contact" groups={[
  {heading:"Services",links:[{label:"Identity",href:"#identity",description:"Names, logos and visual systems"},{label:"Digital",href:"#digital",description:"Websites and product design"}]},
  {heading:"Studio",links:[{label:"Work",href:"#work",description:"Selected client projects"},{label:"People",href:"#people",description:"Meet the team"}]},
  {heading:"Resources",links:[{label:"Journal",href:"#journal",description:"Notes from the studio"},{label:"FAQ",href:"#faq",description:"Timelines, pricing and process"}]}
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "portfolio-index",
    name: "Portfolio Index",
    description: "Numbered project links with a sweeping highlight on hover or keyboard focus.",
    category: "navigation",
    tags: ["animated", "navigation", "portfolio", "index", "editorial", "menu"],
    sourcePath: "src/components/navigation/portfolio-index.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<PortfolioIndex label="Selected work" links={[{label:"Fig & Field",href:"#field",category:"Brand identity"},{label:"Offset",href:"#offset",category:"Digital design"},{label:"Common Ground",href:"#ground",category:"Architecture"}]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "step-navigation",
    name: "Step Navigation",
    description: "A responsive progress trail for linked steps in an ordering or booking flow.",
    category: "navigation",
    tags: ["animated", "navigation", "steps", "progress", "stepper", "checkout"],
    sourcePath: "src/components/navigation/step-navigation.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<StepNavigation label="Order steps" steps={[{label:"Cart",href:"#cart"},{label:"Delivery",href:"#delivery"},{label:"Payment",href:"#payment"},{label:"Review",href:"#review"}]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "minimal-navbar",
    name: "Minimal Navbar",
    description:
      "Clean single-row navigation bar with brand link, configurable nav links, and optional CTA button.",
    category: "navigation",
    tags: ["navbar", "header", "minimal", "navigation"],
    sourcePath: "src/components/navigation/minimal-navbar.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<MinimalNavbar brand="Acme Studio" links={[{ label: "Services", href: "/services" }]} ctaLabel="Contact" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "centered-logo-navbar",
    name: "Centered-Logo Navbar",
    description:
      "Balanced three-column navigation header with links flanking a centered brand mark.",
    category: "navigation",
    tags: ["navbar", "centered", "logo", "header"],
    sourcePath: "src/components/navigation/centered-logo-navbar.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<CenteredLogoNavbar brand="Northwind" leftLinks={[{ label: "Work", href: "/work" }]} rightLinks={[{ label: "Contact", href: "/contact" }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "transparent-hero-navbar",
    name: "Transparent Hero Navbar",
    description:
      "Overlay navbar for dark hero backgrounds that smoothly transitions to a solid surface when scrolled.",
    category: "navigation",
    tags: ["navbar", "transparent", "hero", "overlay"],
    sourcePath: "src/components/navigation/transparent-hero-navbar.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<TransparentHeroNavbar brand="Alpine Stay" links={[{ label: "Rooms", href: "#rooms" }]} ctaLabel="Book" scrolled={false} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "responsive-mobile-navbar",
    name: "Responsive Mobile Navbar",
    description:
      "Navbar with an accessible collapsible mobile drawer supporting Escape dismissal and ARIA state.",
    category: "navigation",
    tags: ["navbar", "mobile", "drawer", "responsive"],
    sourcePath: "src/components/navigation/responsive-mobile-navbar.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<ResponsiveMobileNavbar brand="Studio" links={[{ label: "Home", href: "/", active: true }]} ctaLabel="Get Started" />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "dropdown-navbar",
    name: "Dropdown Navigation",
    description:
      "Header navigation with configurable dropdown submenus, click-outside closing, and Escape dismissal.",
    category: "navigation",
    tags: ["navbar", "dropdown", "submenu", "navigation"],
    sourcePath: "src/components/navigation/dropdown-navbar.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<DropdownNavbar brand="CloudKit" items={[{ label: "Products", children: [{ label: "Analytics", href: "#analytics" }] }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "sidebar-nav",
    name: "Sidebar Navigation",
    description:
      "Configurable grouped vertical sidebar with icons, badges, active indicator, and header/footer slots.",
    category: "navigation",
    tags: ["sidebar", "vertical", "dashboard", "navigation"],
    sourcePath: "src/components/navigation/sidebar-nav.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<SidebarNav groups={[{ label: "General", items: [{ label: "Overview", href: "/", active: true }] }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "breadcrumb-nav",
    name: "Breadcrumb Navigation",
    description:
      "Accessible breadcrumb trail with customizable separator and aria-current active item.",
    category: "navigation",
    tags: ["breadcrumb", "path", "navigation", "a11y"],
    sourcePath: "src/components/navigation/breadcrumb-nav.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<BreadcrumbNav items={[{ label: "Home", href: "/" }, { label: "Components" }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "pagination",
    name: "Pagination",
    description:
      "Accessible page navigator with previous/next controls, boundary disabling, and smart ellipsis truncation.",
    category: "navigation",
    tags: ["pagination", "pages", "list", "interactive"],
    sourcePath: "src/components/navigation/pagination.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<Pagination currentPage={page} totalPages={10} onPageChange={setPage} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "multi-column-footer",
    name: "Multi-Column Footer",
    description:
      "Structured footer with brand summary, multi-column link groups, copyright, and bottom legal links.",
    category: "navigation",
    tags: ["footer", "columns", "links", "layout"],
    sourcePath: "src/components/navigation/multi-column-footer.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<MultiColumnFooter brand="Acme" columns={[{ title: "Company", links: [{ label: "About", href: "#about" }] }]} copyright="© 2026 Acme" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "minimal-footer",
    name: "Minimal Footer",
    description:
      "Compact single-row footer displaying brand name, copyright notice, and essential links.",
    category: "navigation",
    tags: ["footer", "minimal", "compact"],
    sourcePath: "src/components/navigation/minimal-footer.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<MinimalFooter brand="Portfolio" links={[{ label: "GitHub", href: "#github" }]} copyright="© 2026" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "newsletter-footer",
    name: "Newsletter Footer",
    description:
      "Multi-column footer with client-validated email subscription form that clearly distinguishes demo mode from a connected handler.",
    category: "navigation",
    tags: ["footer", "newsletter", "form", "validation"],
    sourcePath: "src/components/navigation/newsletter-footer.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<NewsletterFooter brand="Pulse" columns={[]} copyright="© 2026 Pulse" />`,
    setupSteps: [
      "Pass an onSubscribe handler (or update handleSubmit) to POST the email to /api/newsletter or your Spring Boot endpoint.",
      "Validate and save the subscriber email in your database or email marketing provider (Resend, Mailchimp, ConvertKit).",
      "Handle duplicate email responses (HTTP 409) and server errors before showing confirmation.",
    ],
    addedAt: "2026-12-19",
  },
  {
    id: "work-showcase",
    name: "Portfolio Showcase",
    description: "Select a project to reveal its artwork and caption.",
    category: "sections",
    tags: ["animated","gallery","portfolio","projects","work"],
    sourcePath: "src/sections/portfolio/work-showcase.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<WorkShowcase title="Selected work" projects={[
  { title:"Orilla", category:"Packaging", description:"A coastal color palette for a small-batch coffee roaster.", image:"", alt:"" },
  { title:"Index Press", category:"Editorial design", description:"A modular identity for an independent publisher.", image:"", alt:"" },
  { title:"Fern House", category:"Visual identity", description:"A botanical mark inspired by the garden at a neighborhood hotel.", image:"", alt:"" }
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "process-timeline",
    name: "Process Timeline",
    description: "An expandable sequence of project stages, durations and deliverables.",
    category: "sections",
    tags: ["animated","steps","timeline","process","accordion"],
    sourcePath: "src/sections/process/process-timeline.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<ProcessTimeline title="How we work" description="From the first conversation to launch, you review the work at each stage." steps={[
 {title:"Discovery",duration:"Week 1",description:"We map your audience, goals and content into a brief you can approve."},
 {title:"Design",duration:"Weeks 2 and 3",description:"Try a clickable prototype and give feedback before development starts."},
 {title:"Build and test",duration:"Weeks 4 and 5",description:"We build the pages, connect your forms and test on phones and desktops."},
 {title:"Launch",duration:"Week 6",description:"We publish the site and walk you through updating it."}
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "restaurant-menu",
    name: "Restaurant Menu",
    description: "Switch between menu categories with editable dishes, prices and notes.",
    category: "sections",
    tags: ["animated","cafe","food","menu","restaurant"],
    sourcePath: "src/sections/hospitality/restaurant-menu.tsx",
    dependencies: ["lucide-react","tw-animate-css"],
    usageExample: `<RestaurantMenu title="At the table" note="Please tell your server about any allergies before ordering." courses={[
 {label:"Brunch",dishes:[
 {title:"Garden toast",description:"Whipped ricotta, peas, mint and lemon",price:"$12"},
 {title:"Brown butter pancakes",description:"Roasted plums, maple syrup and pecans",price:"$14"},
 {title:"Turkish eggs",description:"Garlic yogurt, chili butter and flatbread",price:"$13"},
 {title:"Market bowl",description:"Crispy potatoes, kale and poached eggs",price:"$15"}]},
 {label:"Desserts",dishes:[{title:"Citrus tart",description:"Lemon curd and toasted meringue",price:"$8"},{title:"Olive oil cake",description:"Orange zest and vanilla cream",price:"$7"}]},
 {label:"Drinks",dishes:[{title:"Cold brew",description:"House blend, steeped overnight",price:"$5"},{title:"Ginger fizz",description:"Fresh lime, ginger and soda",price:"$6"}]}
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "event-schedule",
    name: "Event Schedule",
    description: "Filter a multi-day program by date with editable session times and hosts.",
    category: "sections",
    tags: ["animated","agenda","schedule","events","conference"],
    sourcePath: "src/sections/events/event-schedule.tsx",
    dependencies: ["lucide-react","tw-animate-css"],
    usageExample: `<EventSchedule title="Design weekend" location="The Print Hall, London" days={[
 {date:"Saturday",events:[{time:"10:00 AM",title:"Opening conversation",host:"Maya Ellis"},{time:"11:30 AM",title:"Type in the city",host:"Leo Park"},{time:"2:00 PM",title:"Poster workshop",host:"Field Studio"}]},
 {date:"Sunday",events:[{time:"10:30 AM",title:"Independent publishing",host:"Iris Lane"},{time:"1:00 PM",title:"The print exchange",host:"Open studio"}]}
]} />`,
    addedAt: "2026-12-23",
  },
  {
    id: "contact-banner",
    name: "Contact Banner",
    description: "A closing call to action with an animated geometric illustration.",
    category: "sections",
    tags: ["animated","cta","contact","banner","call to action"],
    sourcePath: "src/sections/cta/contact-banner.tsx",
    dependencies: ["lucide-react"],
    usageExample: `<ContactBanner title="Have a project in mind?" description="Tell us what you want to build and when you need it." ctaLabel="Start a conversation" ctaHref="#contact" />`,
    addedAt: "2026-12-23",
  },
  {
    id: "centered-hero",
    name: "Centered Hero",
    description:
      "Centered landing page hero with optional badge, display headline, summary copy, and primary/secondary CTAs.",
    category: "sections",
    tags: ["hero", "landing", "centered", "cta"],
    sourcePath: "src/sections/hero/centered-hero.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<CenteredHero badge="New" title="Build faster" description="Reusable sections." primaryCta={{ label: "Start", href: "#" }} />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "split-hero",
    name: "Split-Screen Hero",
    description:
      "Two-column hero pairing copy, highlights, and CTAs with a flexible media slot and optional reverse ordering.",
    category: "sections",
    tags: ["hero", "split", "media", "landing"],
    sourcePath: "src/sections/hero/split-hero.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<SplitHero title="Launch with confidence" description="..." media={<img src="..." alt="..." />} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "gradient-hero",
    name: "Gradient Hero",
    description:
      "Dark atmospheric gradient hero with subtle glow, eyebrow badge, CTAs, and optional product preview slot.",
    category: "sections",
    tags: ["hero", "gradient", "dark", "showcase"],
    sourcePath: "src/sections/hero/gradient-hero.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<GradientHero eyebrow="Release 2.0" title="Modern web architecture" description="..." />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "stats-section",
    name: "Statistics Section",
    description:
      "Responsive four-column metrics and achievements band built with semantic definition lists.",
    category: "sections",
    tags: ["about", "stats", "metrics", "numbers"],
    sourcePath: "src/sections/about/stats-section.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<StatsSection title="Results" stats={[{ value: "98%", label: "Satisfaction" }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "team-section",
    name: "Team Introduction",
    description:
      "Responsive team directory cards using reusable Avatar components, roles, and concise bios.",
    category: "sections",
    tags: ["about", "team", "people", "cards"],
    sourcePath: "src/sections/about/team-section.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<TeamSection title="Meet the Team" members={[{ name: "Maya Lin", role: "Lead Designer" }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "services-grid",
    name: "Services Card Grid",
    description:
      "Configurable 2-, 3-, or 4-column service grid with icon badges, descriptions, and optional metadata labels.",
    category: "sections",
    tags: ["services", "grid", "cards", "icons"],
    sourcePath: "src/sections/services/services-grid.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<ServicesGrid title="Our Services" services={[{ title: "Design", description: "..." }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "features-bento",
    name: "Features Bento Grid",
    description:
      "Asymmetric bento grid supporting normal and wide spanning feature cards with icon headers.",
    category: "sections",
    tags: ["features", "bento", "grid", "product"],
    sourcePath: "src/sections/features/features-bento.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<FeaturesBento title="Platform Highlights" items={[{ title: "Fast", description: "...", span: "wide" }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "pricing-tiers",
    name: "Three-Tier Pricing",
    description:
      "Interactive pricing comparison section with Monthly/Yearly toggle, highlighted recommended tier, and feature lists.",
    category: "sections",
    tags: ["pricing", "toggle", "plans", "saas"],
    sourcePath: "src/sections/pricing/pricing-tiers.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<PricingTiers title="Simple Pricing" tiers={[{name:"Basic",description:"For individuals",monthlyPrice:"₹499",yearlyPrice:"₹4999",features:["Email support"],ctaLabel:"Choose plan",ctaHref:"#contact"}]} showBillingToggle />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "testimonials-grid",
    name: "Testimonial Cards",
    description:
      "Responsive customer review cards with star ratings, blockquotes, and reusable Avatar attributions.",
    category: "sections",
    tags: ["testimonials", "reviews", "quotes", "ratings"],
    sourcePath: "src/sections/testimonials/testimonials-grid.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<TestimonialsGrid title="Client Feedback" items={[{ quote: "...", author: "Sam", role: "Founder", rating: 5 }]} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "featured-testimonial",
    name: "Featured Testimonial",
    description:
      "Editorial centered pull-quote highlight with author attribution for landing pages.",
    category: "sections",
    tags: ["testimonial", "featured", "quote"],
    sourcePath: "src/sections/testimonials/featured-testimonial.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<FeaturedTestimonial quote="..." author="Jordan Patel" role="CTO" company="Northstar" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "faq-section",
    name: "FAQ Section",
    description:
      "Supports both expandable Accordion and two-column grid layouts with typed Q&A entries.",
    category: "sections",
    tags: ["faq", "accordion", "questions", "support"],
    sourcePath: "src/sections/faq/faq-section.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<FaqSection title="FAQ" items={[{ id: "1", question: "How does it work?", answer: "..." }]} variant="accordion" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "contact-section",
    name: "Contact Section",
    description:
      "Contact info, business hours, and client-validated form clearly distinguishing demo mode from a connected submit handler.",
    category: "sections",
    tags: ["contact", "form", "hours", "validation"],
    sourcePath: "src/sections/contact/contact-section.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<ContactSection title="Get in touch" email="hello@example.com" />`,
    setupSteps: [
      "Pass an onSubmit handler to POST { name, email, message } to src/app/api/contact/route.ts or your Spring Boot /api/contact endpoint.",
      "Validate inputs on the server, then save the inquiry/feedback in PostgreSQL/MySQL and send an email notification.",
      "Show a real error message if !res.ok before clearing the form fields.",
    ],
    addedAt: "2026-12-19",
  },
  {
    id: "real-estate",
    name: "Real Estate Agency",
    description: "Property selector with illustrated homes, listing details and viewing inquiries.",
    category: "templates",
    tags: ["illustrated", "property", "homes", "listings", "realty"],
    sourcePath: "src/templates/property/real-estate-template.tsx",
    dependencies: ["lucide-react", "tw-animate-css"],
    usageExample: `<RealEstateTemplate brand="Grove & Co." title="Find room to breathe." email="viewings@example.com" />`,
    setupSteps: [
      "Replace the listings, artwork and property details with your own.",
      "Set your contact email before publishing. Requests open an email draft. No booking or payment is processed.",
    ],
    addedAt: "2026-12-23",
  },
  {
    id: "fitness-studio",
    name: "Fitness Studio",
    description: "Cycling classes, interactive weekly timetable and email inquiries for each ride.",
    category: "templates",
    tags: ["illustrated", "gym", "cycling", "fitness", "classes"],
    sourcePath: "src/templates/fitness/fitness-studio-template.tsx",
    dependencies: ["lucide-react", "tw-animate-css"],
    usageExample: `<FitnessStudioTemplate brand="Pace Club" title="Ride together." email="ride@example.com" address="18 Mill Lane, Bristol" />`,
    setupSteps: [
      "Edit the sessions, coaches, studio address and class descriptions.",
      "Set your contact email before publishing. Requests open an email draft. No booking or payment is processed.",
    ],
    addedAt: "2026-12-23",
  },
  {
    id: "florist",
    name: "Flower Shop",
    description: "Interactive bouquet designer with illustrated palettes, size selection and prices.",
    category: "templates",
    tags: ["illustrated", "florist", "retail", "flowers", "boutique"],
    sourcePath: "src/templates/retail/florist-template.tsx",
    dependencies: ["lucide-react", "tw-animate-css"],
    usageExample: `<FloristTemplate brand="Stem & Story" title="Flowers for the everyday." email="flowers@example.com" address="46 Garden Street, Bath" />`,
    setupSteps: [
      "Adjust the bouquet choices, prices, opening hours and pickup address.",
      "Set your contact email before publishing. Requests open an email draft. No booking or payment is processed.",
    ],
    addedAt: "2026-12-23",
  },
  {
    id: "conference",
    name: "Design Conference",
    description: "Festival landing page with speaker lineup, two-day schedule and pass selector.",
    category: "templates",
    tags: ["illustrated", "events", "conference", "festival", "schedule"],
    sourcePath: "src/templates/events/conference-template.tsx",
    dependencies: ["lucide-react", "tw-animate-css"],
    usageExample: `<ConferenceTemplate brand="Paper Shift" title="Ideas in print" date="12 and 13 June" address="Atlas Hall, Manchester" email="passes@example.com" />`,
    setupSteps: [
      "Set the event dates, venue, speakers, sessions and pass prices.",
      "Set your contact email before publishing. Requests open an email draft. No booking or payment is processed.",
    ],
    addedAt: "2026-12-23",
  },
  {
    id: "dental-clinic",
    name: "Dental Clinic Website",
    description:
      "Complete healthcare landing template with services, clinic stats, doctors, testimonials, FAQ, and demo appointment form.",
    category: "templates",
    tags: ["healthcare", "dental", "clinic", "booking"],
    sourcePath: "src/templates/healthcare/dental-clinic-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<DentalClinicTemplate clinicName="BrightSmile Dental Studio" />`,
    setupSteps: [
      "Connect the Request an Appointment <ContactSection /> to /api/contact or your Spring Boot booking endpoint.",
      "Save patient appointment requests to your clinic database and email confirmation to front-desk staff.",
      "Replace demo doctor profiles, insurance FAQ copy, and placeholder clinic media with verified client assets.",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "homestay-hotel",
    name: "Homestay & Hotel Website",
    description:
      "Hospitality template with transparent hero navbar, overview, room cards, amenities, gallery, attractions, and demo booking inquiry.",
    category: "templates",
    tags: ["hospitality", "hotel", "homestay", "rooms"],
    sourcePath: "src/templates/hospitality/homestay-hotel-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<HomestayHotelTemplate propertyName="Cedarline Homestay" />`,
    setupSteps: [
      "Connect the Booking Inquiry <ContactSection /> to /api/contact or your Spring Boot inquiry/booking API.",
      "Store guest inquiries in your database, notify the property host, and add date/room availability checks if needed.",
      "Replace room placeholder blocks with licensed property photography.",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "developer-portfolio",
    name: "Developer Portfolio",
    description:
      "Personal portfolio layout featuring hero, stats, skills, projects, experience, education, and contact form.",
    category: "templates",
    tags: ["portfolio", "developer", "resume", "projects"],
    sourcePath: "src/templates/portfolio/developer-portfolio-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<DeveloperPortfolioTemplate ownerName="Alex Rivera" />`,
    setupSteps: [
      "Connect the Contact form <ContactSection /> to /api/contact or your backend to receive and store client messages.",
      "Update project links, experience timeline, and social URLs with your own details.",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "saas-landing",
    name: "SaaS Landing Page",
    description:
      "High-conversion SaaS template with gradient hero, bento features, interactive pricing toggle, testimonials, FAQ, and newsletter footer.",
    category: "templates",
    tags: ["saas", "landing", "pricing", "product"],
    sourcePath: "src/templates/saas/saas-landing-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<SaasLandingTemplate productName="PulseFlow" />`,
    setupSteps: [
      "Connect <NewsletterFooter /> via onSubscribe to save newsletter signups in your database or email list.",
      "Point Hero and Pricing CTAs (/pricing, Get Started) to your real signup flow or checkout links.",
    ],
    addedAt: "2026-12-19",
  },
  {
    id: "business-website",
    name: "Business Website",
    description:
      "Corporate consulting website with dropdown navbar, split hero, stats, services, leadership team, featured quote, and contact.",
    category: "templates",
    tags: ["business", "corporate", "agency", "services"],
    sourcePath: "src/templates/business/business-website-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<BusinessWebsiteTemplate companyName="Meridian Advisory" />`,
    setupSteps: [
      "Pass an onSubmit handler to <ContactSection /> to save client consultation requests in your CRM or database.",
      "Replace sample leadership profiles, stats, and company contact details with real client data.",
    ],
    addedAt: "2026-12-19",
  },
  {
    id: "ecommerce-storefront",
    name: "E-commerce Storefront",
    description:
      "Interactive demo storefront with category filters, search, product details modal, shopping cart UI, and simulated checkout (no real payments).",
    category: "templates",
    tags: ["ecommerce", "shop", "cart", "storefront"],
    sourcePath: "src/templates/ecommerce/ecommerce-storefront-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<EcommerceStorefrontTemplate storeName="Atelier Goods" />`,
    setupSteps: [
      "Replace the static PRODUCTS array with a fetch from your database or Spring Boot GET /api/products endpoint.",
      "Replace the Simulate Checkout button handler with a POST to /api/checkout or /api/orders that persists the order in your DB.",
      "Integrate Stripe or Razorpay on the server and clear the cart only after confirmed payment.",
    ],
    addedAt: "2026-12-19",
  },
  {
    id: "fade-in",
    name: "Fade In",
    description:
      "Viewport-triggered entrance animation powered by motion/react with directional offset, delay, and reduced-motion support.",
    category: "ui",
    tags: ["animation", "motion", "reveal", "scroll"],
    sourcePath: "src/components/ui/fade-in.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    usageExample: `<FadeIn direction="up" delay={0.1}>
  <Card>Smoothly revealed content</Card>
</FadeIn>`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "stagger-list",
    name: "Stagger List",
    description:
      "Sequenced parent/child reveal wrapper using motion/react staggerChildren with reduced-motion fallback.",
    category: "ui",
    tags: ["animation", "motion", "stagger", "list"],
    sourcePath: "src/components/ui/stagger-list.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    usageExample: `<StaggerList className="grid gap-3 sm:grid-cols-3">
  <StaggerItem>Item 1</StaggerItem>
  <StaggerItem>Item 2</StaggerItem>
</StaggerList>`,
    addedAt: "2026-12-19",
  },
  {
    id: "animated-counter",
    name: "Animated Counter",
    description:
      "Scroll-triggered number tween built with motion/react useInView and animate, supporting prefix, suffix, and decimals.",
    category: "ui",
    tags: ["animation", "counter", "stats", "motion"],
    sourcePath: "src/components/ui/animated-counter.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    usageExample: `<AnimatedCounter value={1250} suffix="+" duration={1.2} />`,
    addedAt: "2026-12-19",
  },
  {
    id: "scroll-progress",
    name: "Scroll Progress",
    description:
      "Smooth spring-damped top reading progress bar driven by motion/react useScroll and useSpring.",
    category: "ui",
    tags: ["animation", "scroll", "progress", "motion"],
    sourcePath: "src/components/ui/scroll-progress.tsx",
    dependencies: ["motion", "clsx", "tailwind-merge"],
    usageExample: `<ScrollProgress className="bg-primary" />`,
    addedAt: "2026-12-19",
  },
  {
    id: "animated-hamburger",
    name: "Animated Hamburger",
    description:
      "Accessible 3-bar-to-X morphing mobile menu button using pure CSS transforms with reduced-motion support.",
    category: "ui",
    tags: ["animation", "hamburger", "menu", "mobile"],
    sourcePath: "src/components/ui/animated-hamburger.tsx",
    dependencies: ["clsx", "tailwind-merge"],
    usageExample: `<AnimatedHamburger open={open} onClick={() => setOpen((v) => !v)} />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "sheet",
    name: "Sheet",
    description:
      "Slide-over drawer panel (left, right, top, bottom) with focus trapping, Escape dismiss, scroll lock, and smooth animations.",
    category: "ui",
    tags: ["sheet", "drawer", "panel", "overlay", "mobile"],
    sourcePath: "src/components/ui/sheet.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge", "tw-animate-css"],
    usageExample: `<Sheet open={open} onClose={() => setOpen(false)} title="Filters" side="right">
  Filter controls go here.
</Sheet>`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "popover",
    name: "Popover",
    description:
      "Floating anchored panel with click-outside closing, Escape dismissal, focus restoration, and smooth entrance transition.",
    category: "ui",
    tags: ["popover", "floating", "overlay", "menu"],
    sourcePath: "src/components/ui/popover.tsx",
    dependencies: ["clsx", "tailwind-merge", "tw-animate-css"],
    usageExample: `<Popover triggerLabel="Options" align="left">
  Quick settings content.
</Popover>`,
    addedAt: "2026-12-19",
  },
  {
    id: "combobox",
    name: "Combobox",
    description:
      "Searchable autocomplete select control with keyboard navigation, clear button, descriptions, empty state, and error handling.",
    category: "forms",
    tags: ["combobox", "autocomplete", "search", "select", "form"],
    sourcePath: "src/components/forms/combobox.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge", "tw-animate-css"],
    usageExample: `<Combobox label="Framework" options={[{ value: "next", label: "Next.js" }]} />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "data-table",
    name: "Data Table",
    description:
      "Typed sortable, searchable, paginated table reusing Pagination with responsive horizontal scroll and accessible aria-sort headers.",
    category: "ui",
    tags: ["table", "data", "sort", "search", "pagination"],
    sourcePath: "src/components/ui/data-table.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<DataTable data={[{id:"1",name:"Alex"}]} columns={[{ key: "name", header: "Name", sortable: true }]} pageSize={5} />`,
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "sign-in",
    name: "Sign In / Login Page",
    description:
      "Split-screen login page with email/password validation, show/hide toggle, remember me, and demo mode ready for Spring Boot or NextAuth.",
    category: "templates",
    tags: ["auth", "login", "sign-in", "form", "split"],
    sourcePath: "src/templates/auth/sign-in-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<SignInTemplate brandName="Workspace" />`,
    setupSteps: [
      "Pass an onSubmit handler (or edit handleSubmit) to POST { email, password, rememberMe } to /api/auth/login or Spring Boot /api/auth/login.",
      "Verify the password hash on the server and issue an HttpOnly session cookie or JWT.",
      "Display server invalid-credential errors cleanly and redirect authenticated users via router.push('/dashboard').",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "sign-up",
    name: "Sign Up / Registration Page",
    description:
      "Split-screen registration page with live password strength meter, confirm password check, terms checkbox, and demo-mode validation.",
    category: "templates",
    tags: ["auth", "register", "sign-up", "form", "onboarding"],
    sourcePath: "src/templates/auth/sign-up-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<SignUpTemplate brandName="Workspace" />`,
    setupSteps: [
      "Connect handleSubmit / onSubmit to POST { fullName, email, password } to /api/auth/register or Spring Boot /api/auth/register.",
      "Re-validate password strength on the server, hash with BCrypt/Argon2, check for existing accounts (HTTP 409), and save to your database.",
      "Send an email verification link or create the initial session cookie before redirecting.",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "admin-dashboard",
    name: "Admin Dashboard",
    description:
      "Responsive SaaS/admin console with collapsible Sheet mobile sidebar, KPI stat cards, and sortable searchable DataTable.",
    category: "templates",
    tags: ["dashboard", "admin", "analytics", "table", "saas"],
    sourcePath: "src/templates/dashboard/admin-dashboard-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge", "tw-animate-css"],
    usageExample: `<AdminDashboardTemplate workspaceName="Ops Console" />`,
    setupSteps: [
      "Protect this route behind server-side session and admin role verification before rendering.",
      "Replace KPI_CARDS and SAMPLE_ORDERS with live queries from your database or Spring Boot GET /api/admin/overview.",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
  {
    id: "restaurant-cafe",
    name: "Restaurant & Café Website",
    description:
      "Hospitality landing page featuring tabbed food & drink menu, stats, guest reviews, and demo table reservation inquiry form.",
    category: "templates",
    tags: ["restaurant", "cafe", "menu", "hospitality", "booking"],
    sourcePath: "src/templates/hospitality/restaurant-cafe-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<RestaurantCafeTemplate restaurantName="Hearth & Table" />`,
    setupSteps: [
      "Connect the Table Reservation <ContactSection /> to /api/contact or your Spring Boot reservations endpoint.",
      "Store booking requests in your database and send SMS/email confirmations.",
      "Replace the sample MENU_CATEGORIES items, prices, and dish placeholders with the restaurant's live menu.",
    ],
    addedAt: "2026-12-19",
  },
  {
    id: "restaurant-whatsapp",
    name: "Restaurant + WhatsApp Navbar",
    description:
      "Restaurant template with a WhatsApp contact button in the navbar (desktop & mobile drawer) plus an interactive WhatsApp table/order composer.",
    category: "templates",
    tags: ["restaurant", "whatsapp", "booking", "menu", "hospitality"],
    sourcePath: "src/templates/hospitality/restaurant-whatsapp-template.tsx",
    dependencies: ["lucide-react", "clsx", "tailwind-merge"],
    usageExample: `<RestaurantWhatsappTemplate restaurantName="Saffron & Stone Kitchen" whatsappNumber="919876543210" />`,
    setupSteps: [
      "Replace DEFAULT_WHATSAPP_NUMBER (or pass the whatsappNumber prop) with the restaurant's real digits-only WhatsApp number including country code.",
      "Replace sample MENU_TABS dishes, prices, address, and opening hours with the restaurant's real details.",
      "Optionally pass an onSubmit handler to <ContactSection /> or log WhatsApp inquiries to /api/contact or your Spring Boot backend.",
    ],
    addedAt: "2026-12-19",
    featured: true,
  },
];

export function getItemsByCategory(
  category: LibraryCategory
): LibraryItemMetadata[] {
  return REGISTRY_ITEMS.filter((item) => item.category === category);
}

export function getCategoryCount(category: LibraryCategory): number {
  return getItemsByCategory(category).length;
}

export function getTotalItemCount(): number {
  return REGISTRY_ITEMS.length;
}

export function getRecentItems(limit = 6): LibraryItemMetadata[] {
  return [...REGISTRY_ITEMS]
    .sort((a, b) => b.addedAt.localeCompare(a.addedAt))
    .slice(0, limit);
}

export function getFeaturedItemsByCategory(
  category: LibraryCategory,
  limit = 3
): LibraryItemMetadata[] {
  const categoryItems = getItemsByCategory(category);
  const featured = categoryItems.filter((item) => item.featured);
  return (featured.length > 0 ? featured : categoryItems).slice(0, limit);
}

const CATEGORY_ROUTE_MAP: Record<LibraryCategory, string> = {
  ui: "/components",
  forms: "/forms",
  feedback: "/components",
  navigation: "/navigation",
  sections: "/sections",
  templates: "/templates",
};

export function getItemHref(item: LibraryItemMetadata): string {
  if (item.category === "templates") {
    return `/templates/preview/${item.id}`;
  }
  return `${CATEGORY_ROUTE_MAP[item.category]}?q=${encodeURIComponent(item.name)}`;
}

function scoreSearchMatch(item: LibraryItemMetadata, normalized: string): number {
  const name = item.name.toLowerCase();
  const id = item.id.toLowerCase();
  if (name === normalized || id === normalized) return 4;
  if (name.startsWith(normalized) || id.startsWith(normalized)) return 3;
  if (name.includes(normalized)) return 2;
  if (item.tags.some((tag) => tag.toLowerCase().includes(normalized))) return 1;
  return 0;
}

export function filterAndRankItems(
  items: LibraryItemMetadata[],
  query: string,
  category?: LibraryCategory | "all"
): LibraryItemMetadata[] {
  const normalized = query.trim().toLowerCase();
  const tokens = normalized.split(/\s+/).filter(Boolean);

  const matched = items.filter((item) => {
    if (category && category !== "all" && item.category !== category) {
      return false;
    }
    if (tokens.length === 0) return true;

    const haystack = [
      item.id,
      item.name,
      item.description,
      item.category,
      item.sourcePath,
      ...item.tags,
    ]
      .join(" ")
      .toLowerCase();

    return tokens.every((token) => haystack.includes(token));
  });

  if (tokens.length === 0) return matched;

  return [...matched].sort(
    (a, b) => scoreSearchMatch(b, normalized) - scoreSearchMatch(a, normalized)
  );
}

export function searchLibraryItems(
  query: string,
  category?: LibraryCategory | "all"
): LibraryItemMetadata[] {
  return filterAndRankItems(REGISTRY_ITEMS, query, category);
}

export function getCategoryMeta(
  category: LibraryCategory
): LibraryCategoryMeta | undefined {
  return LIBRARY_CATEGORIES.find((entry) => entry.id === category);
}
