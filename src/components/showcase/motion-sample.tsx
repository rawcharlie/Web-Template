import type { CreativeNavId, MotionId } from "@/studio/playground";
import { example } from "@/studio/generate";
import {
  ScrollRevealBox,
  type RevealDirection,
} from "@/components/motion/scroll-reveal-box";
import { ScrollVelocityMarquee } from "@/components/motion/scroll-velocity-marquee";
import { StickyScrollReveal } from "@/components/motion/sticky-scroll-reveal";
import {
  PageTransition,
  type PageTransitionPreset,
} from "@/components/motion/page-transition";
import { ScrollStack } from "@/components/motion/scroll-stack";
import { MagneticDock } from "@/components/navigation/magnetic-dock";
import { GooeyNav } from "@/components/navigation/gooey-nav";
import { SpotlightTabs } from "@/components/navigation/spotlight-tabs";
import { RadialMenu } from "@/components/navigation/radial-menu";

export function MotionSample({
  id,
  values,
}: {
  id: MotionId | CreativeNavId;
  values?: Record<string, string>;
}) {
  const p =
    values ??
    example({
      id,
      uid: "sample",
      props: {},
      space: 0,
      anchor: "",
      hidden: false,
    }).fields;

  switch (id) {
    case "scroll-reveal-box":
      return (
        <ScrollRevealBox
          direction={(p.direction as RevealDirection) ?? "up"}
          duration={p.duration ? Number(p.duration) : undefined}
          distance={p.distance ? Number(p.distance) : undefined}
          title={p.title}
          description={p.description}
        />
      );
    case "scroll-velocity-marquee":
      return (
        <ScrollVelocityMarquee
          speed={p.speed ? Number(p.speed) : undefined}
          reverse={p.reverse === "true"}
        />
      );
    case "sticky-scroll-reveal":
      return <StickyScrollReveal />;
    case "page-transition":
      return (
        <PageTransition
          preset={(p.preset as PageTransitionPreset) ?? "slide-up"}
          duration={p.duration ? Number(p.duration) : undefined}
        />
      );
    case "scroll-stack":
      return <ScrollStack />;
    case "magnetic-dock":
      return <MagneticDock />;
    case "gooey-nav":
      return <GooeyNav />;
    case "spotlight-tabs":
      return <SpotlightTabs color={p.color} />;
    case "radial-menu":
      return <RadialMenu />;
  }
}
