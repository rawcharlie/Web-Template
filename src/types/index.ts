export type LibraryCategory =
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
  | "bell";

export interface LibraryNavItem {
  title: string;
  href: string;
  icon: NavIconKey;
  description?: string;
  group: "library" | "resources";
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
