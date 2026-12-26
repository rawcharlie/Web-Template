"use client";
import {
  DestinationMenu,
  type MenuProps,
} from "@/components/navigation/bubble-menu";
export function CardNavigation(props: MenuProps) {
  return <DestinationMenu kind="card" {...props} />;
}
