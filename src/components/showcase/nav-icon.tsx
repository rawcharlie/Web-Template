import {
  Bell,
  BookOpen,
  Compass,
  Component,
  LayoutDashboard,
  LayoutTemplate,
  MousePointerClick,
  Palette,
  PanelsTopLeft,
  Shapes,
  TextCursorInput,
  type LucideIcon,
} from "lucide-react";
import type { NavIconKey } from "@/types";

const ICON_MAP: Record<NavIconKey, LucideIcon> = {
  "layout-dashboard": LayoutDashboard,
  component: Component,
  compass: Compass,
  "text-cursor-input": TextCursorInput,
  "panels-top-left": PanelsTopLeft,
  "layout-template": LayoutTemplate,
  "mouse-pointer-click": MousePointerClick,
  shapes: Shapes,
  palette: Palette,
  "book-open": BookOpen,
  bell: Bell,
};

export function NavIcon({
  icon,
  className,
}: {
  icon: NavIconKey;
  className?: string;
}) {
  const Icon = ICON_MAP[icon];
  return <Icon className={className} aria-hidden="true" />;
}
