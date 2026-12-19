# WebCraft UI

A reusable **Next.js component, website section, and template library** paired with an interactive showcase dashboard. Built as a personal engineering library for freelance projects, client websites, portfolios, and future web applications.

Every reusable component, section, and template stays decoupled from the showcase dashboard so you can copy source code directly into another Next.js project with minimal dependencies.

---

## Project Objectives

- Maintain a single, well-typed catalog of reusable UI primitives, forms, navigation elements, website sections, and complete page templates.
- Preview components interactively across **Desktop (100%)**, **Tablet (768px)**, and **Mobile (390px)** viewports without CSS scale transforms.
- Inspect and copy **actual `.tsx` source code** read safely on the server at build/render time (no stale duplicate snippets).
- Re-theme any component or template for a new client project by overriding semantic CSS custom properties.

---

## Technology Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router, Turbopack) | `16.5.3` |
| UI Runtime | React / React DOM | `19.3.1` |
| Language | TypeScript (`strict: true`) | `^5` |
| Styling | Tailwind CSS (`@tailwindcss/turbopack`) | `4.3.3` |
| Icons | Lucide React | `^1.94.0` |
| Class Utilities | `clsx` + `tailwind-merge` | `^2.1.1` / `^3.7.3` |
| Linting | ESLint (`eslint-config-next`) | `^10` / `16.5.3` |

*(No screenshots are included yet. Add screenshots under `public/images/` once captured locally.)*

---

## Library Inventory (49 Registered Items)

| Category | Count | Location |
|---|---|---|
| UI Components | 12 | `src/components/ui/` |
| Form Controls | 6 | `src/components/forms/` |
| Feedback | 2 | `src/components/feedback/` |
| Navigation | 11 | `src/components/navigation/` |
| Website Sections | 12 | `src/sections/` |
| Website Templates | 6 | `src/templates/` |

---

## Folder Structure

```text
webcraft-ui/
├── .devcontainer/
│   └── devcontainer.json
├── public/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── globals.css
│   │   ├── components/page.tsx
│   │   ├── navigation/page.tsx
│   │   ├── forms/page.tsx
│   │   ├── sections/page.tsx
│   │   ├── templates/
│   │   │   ├── page.tsx
│   │   │   └── preview/[slug]/page.tsx
│   │   ├── design-system/page.tsx
│   │   └── docs/page.tsx
│   ├── components/
│   │   ├── ui/           # 12 standalone UI primitives
│   │   ├── forms/        # 6 accessible form controls
│   │   ├── feedback/     # Alert & Toast
│   │   ├── navigation/   # 11 navbars, sidebar, breadcrumb, pagination, footers
│   │   └── showcase/     # Dashboard-only UI (never imported by reusable items)
│   ├── sections/
│   │   ├── hero/         # CenteredHero, SplitHero, GradientHero
│   │   ├── about/        # StatsSection, TeamSection
│   │   ├── services/     # ServicesGrid
│   │   ├── features/     # FeaturesBento
│   │   ├── pricing/      # PricingTiers
│   │   ├── testimonials/ # TestimonialsGrid, FeaturedTestimonial
│   │   ├── faq/          # FaqSection
│   │   └── contact/      # ContactSection
│   ├── templates/
│   │   ├── healthcare/   # DentalClinicTemplate
│   │   ├── hospitality/  # HomestayHotelTemplate
│   │   ├── portfolio/    # DeveloperPortfolioTemplate
│   │   ├── saas/         # SaasLandingTemplate
│   │   ├── business/     # BusinessWebsiteTemplate
│   │   └── ecommerce/    # EcommerceStorefrontTemplate (demo cart UI)
│   ├── registry/
│   │   ├── index.ts         # Single source of truth for metadata & search
│   │   └── source-loader.ts # Safe server-side reader for actual .tsx source
│   ├── lib/
│   │   └── utils.ts         # Shared cn() helper
│   └── types/
│       └── index.ts         # Shared TypeScript definitions
├── PROJECT_PROGRESS.md
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## Installation

```bash
git clone <your-repo-url>
cd webcraft-ui
npm install
```

### Windows Smart App Control Note

On Windows systems with **Smart App Control** enabled, the unsigned native SWC binary (`@next/swc-win32-x64-msvc`) may be blocked. To keep Smart App Control enabled while running native SWC/Turbopack:

- **Recommended:** Run inside **WSL2 (Ubuntu)** (keep the repo inside the Linux filesystem, e.g. `~/webcraft-ui`) or open the repository in a **VS Code Dev Container** using the included `.devcontainer/devcontainer.json`.
- **Alternative:** Install `@next/swc-wasm-nodejs` as a devDependency and run with `--webpack` if needed.

---

## Development Commands

```bash
npm run dev          # Start local development server (http://localhost:3000)
npm run build        # Create production build and prerender static routes
npm run start        # Run production build locally
npm run lint         # Run ESLint across the repository
npx tsc --noEmit     # Run strict TypeScript type checking
```

---

## Component Usage Examples

```tsx
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/forms/input";
import { Alert } from "@/components/feedback/alert";

export function QuickExample() {
  return (
    <div className="space-y-4">
      <Input label="Project Name" placeholder="Client Website" required />
      <Button variant="primary" leftIcon={<Plus className="h-4 w-4" />}>
        Create Project
      </Button>
      <Alert variant="success" title="Ready">
        Components share semantic CSS variables for light and dark themes.
      </Alert>
    </div>
  );
}
```

---

## How to Copy a Component Into Another Project

1. Install the minimal dependencies required by the component (listed on every preview card):
   ```bash
   npm install clsx tailwind-merge lucide-react
   ```
2. Copy `src/lib/utils.ts` (`cn()` helper) into your target project.
3. Copy the semantic CSS tokens from `src/app/globals.css` (`:root`, `.dark`, `@custom-variant dark`, and `@theme inline`).
4. Open the component's **Code** tab in WebCraft UI, click **Copy source**, and save it to the matching path (e.g. `src/components/ui/button.tsx`).
5. No dashboard/showcase imports are ever needed.

---

## How to Add a New Component

1. Create the standalone component in the appropriate folder (`src/components/ui/`, `forms/`, `feedback/`, or `navigation/`).
   - Use strict TypeScript props and accept `className`.
   - Use semantic Tailwind tokens (`bg-surface`, `text-foreground`, `border-border`, `bg-primary`).
   - Add `"use client"` only when hooks or browser events are required.
   - Never import from `src/components/showcase/` or `src/registry/`.
2. Export it from the folder's `index.ts` barrel file.
3. Add a metadata entry to `REGISTRY_ITEMS` in `src/registry/index.ts` (including `id`, `name`, `description`, `category`, `tags`, `sourcePath`, `dependencies`, `usageExample`, and `addedAt`).
4. Add its interactive preview JSX to `renderRegistryPreview()` in `src/components/showcase/registry-preview-map.tsx`.
5. Run `npx tsc --noEmit` and `npm run lint`.

---

## How to Register a New Section

1. Create the section file under `src/sections/<category>/` (e.g. `src/sections/pricing/comparison-table.tsx`).
2. Compose existing `ui/`, `forms/`, and `feedback/` primitives rather than duplicating markup.
3. Accept typed configurable props — avoid hardcoded client branding.
4. For any form, clearly distinguish client-side validation (demo mode) from a connected `onSubmit` handler.
5. Register it in `src/registry/index.ts` with `category: "sections"` and add its preview in `src/components/showcase/registry-preview-map.tsx`.

---

## How to Create a New Template

1. Create the layout under `src/templates/<domain>/` assembling existing navigation components and sections.
2. Add the template slug to `TEMPLATE_SLUGS` and the `switch` statement in `src/app/templates/preview/[slug]/page.tsx`.
3. Register the template in `src/registry/index.ts` with `category: "templates"` and `id` matching the preview slug.
4. Label any simulated booking, contact, or checkout UI clearly as demo-only.
5. It automatically appears on `/templates` with **Live Preview** (responsive iframe), **Full Preview**, **View Code**, and **Copy**.

---

## Customizing Design Tokens

Edit the CSS variables in `src/app/globals.css`. Overriding the brand tokens updates every component, section, and template automatically:

```css
:root {
  --primary: #059669;
  --primary-hover: #047857;
  --primary-muted: #ecfdf5;
  --ring: #059669;
}

.dark {
  --primary: #10b981;
  --primary-hover: #34d399;
  --primary-muted: #064e3b;
  --ring: #10b981;
}
```

---

## Deployment

Deploy as a standard Next.js application (e.g. Vercel or any Node.js host):

```bash
npm run build
npm run start
```

No database, environment secrets, or external backend services are required for the initial library showcase. Note that `src/registry/source-loader.ts` reads source files from `src/` at build/server render time (`generateStaticParams` prerenders all template preview routes).

---

## Development Roadmap

- [x] **Phase 1** — Project Foundation
- [x] **Phase 2** — Showcase Dashboard
- [x] **Phase 3** — 20 Reusable UI, Form & Feedback Components
- [x] **Phase 4** — Component Registry & Real Source Preview System
- [x] **Phase 5** — 11 Navigation Components
- [x] **Phase 6** — 12 Website Sections (all 8 categories)
- [x] **Phase 7** — 6 Complete Website Templates + Standalone Previews
- [x] **Phase 8** — Design System Documentation
- [x] **Phase 9** — Responsive Preview Controls (Desktop / Tablet / Mobile)
- [x] **Phase 10** — Documentation (`README.md` & `/docs`)
- [x] **Phase 11** — Testing and Quality Assurance
- [x] **Phase 12** — Git and GitHub commits (local history organized; ready to push on approval)

---

## Asset Attribution

- **Icons:** [Lucide Icons](https://lucide.dev/) (`lucide-react`, ISC License).
- **Fonts:** Geist & Geist Mono loaded via `next/font/google`.
- **Media:** Templates currently use pure CSS gradient placeholders with no external stock photographs. Replace placeholders with properly licensed assets for client deployments.
#   W e b - T e m p l a t e  
 