"use client";
import {
  DestinationMenu,
  type MenuProps,
} from "@/components/navigation/bubble-menu";
export function CommandMenu(props: MenuProps) {
  return <DestinationMenu kind="command" {...props} />;
}
