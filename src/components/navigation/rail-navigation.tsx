"use client";
import {
  DestinationMenu,
  type MenuProps,
} from "@/components/navigation/bubble-menu";
export function RailNavigation(props: MenuProps) {
  return <DestinationMenu kind="rail" {...props} />;
}
