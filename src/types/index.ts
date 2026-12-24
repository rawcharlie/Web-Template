export type LibraryCategory =
  | "backgrounds"
  | "text"
  | "interactive"
  | "effects"
  | "galleries"
  | "motion"
  | "3d"
  | "ui"
  | "navigation"
  | "forms"
  | "feedback"
  | "sections"
  | "templates";

export type ThemeMode = "light" | "dark" | "system";

export type NavIconKey =
  | "layout-dashboard"
  | "component"
  | "compass"
  | "text-cursor-input"
  | "panels-top-left"
  | "layout-template"
  | "mouse-pointer-click"
  | "shapes"
  | "palette"
  | "book-open"
  | "sliders"
  | "sparkles"
  | "image"
  | "wand-2"
  | "box"
  | "bell";

export interface LibraryNavItem {
  title: string;
  href: string;
  icon: NavIconKey;
  description?: string;
  group: "Workspace" | "Components" | "Creative" | "Builder" | "Resources";
  category?: LibraryCategory;
}

export interface LibraryCategoryMeta {
  id: LibraryCategory;
  name: string;
  href: string;
  description: string;
  icon: NavIconKey;
  plannedPhase: string;
}

export interface LibraryItemMetadata {
  id: string;
  name: string;
  description: string;
  category: LibraryCategory;
  tags: string[];
  sourcePath: string;
  dependencies: string[];
  usageExample: string;
  setupSteps?: string[];
  addedAt: string;
  featured?: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
