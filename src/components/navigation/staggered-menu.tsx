"use client";
import {
  DestinationMenu,
  type MenuProps,
} from "@/components/navigation/bubble-menu";
export function StaggeredMenu(props: MenuProps) {
  return <DestinationMenu kind="stagger" {...props} />;
}
