import {
  Bell,
  BookOpen,
  Box,
  Compass,
  Component,
  Image as ImageIcon,
  LayoutDashboard,
  LayoutTemplate,
  MousePointerClick,
  Palette,
  PanelsTopLeft,
  Shapes,
  SlidersHorizontal,
  Sparkles,
  TextCursorInput,
  Wand2,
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
  sliders: SlidersHorizontal,
  palette: Palette,
  "book-open": BookOpen,
  sparkles: Sparkles,
  image: ImageIcon,
  "wand-2": Wand2,
  box: Box,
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
