"use client";
import {
  DestinationMenu,
  type MenuProps,
} from "@/components/navigation/bubble-menu";
export function ChapterNavigation(props: MenuProps) {
  return <DestinationMenu kind="chapter" {...props} />;
}
