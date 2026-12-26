import { ScrollZoom } from "@/components/motion/scroll-zoom";
import { HorizontalChapters } from "@/components/motion/horizontal-chapters";
import { MaskReveal } from "@/components/motion/mask-reveal";
import { ProgressTimeline } from "@/components/motion/progress-timeline";
import { LayerParallax } from "@/components/motion/layer-parallax";
import { CurtainReveal } from "@/components/motion/curtain-reveal";
import { ScrollRotation } from "@/components/motion/scroll-rotation";
import { BubbleMenu } from "@/components/navigation/bubble-menu";
import { StaggeredMenu } from "@/components/navigation/staggered-menu";
import { CommandMenu } from "@/components/navigation/command-menu";
import { RailNavigation } from "@/components/navigation/rail-navigation";
import { CardNavigation } from "@/components/navigation/card-navigation";
import { ChapterNavigation } from "@/components/navigation/chapter-navigation";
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
    case "scroll-zoom":
      return <ScrollZoom title={p.title} color={p.color} />;
    case "horizontal-chapters":
      return <HorizontalChapters title={p.title} color={p.color} />;
    case "mask-reveal":
      return <MaskReveal title={p.title} color={p.color} />;
    case "progress-timeline":
      return <ProgressTimeline title={p.title} color={p.color} />;
    case "layer-parallax":
      return <LayerParallax title={p.title} color={p.color} />;
    case "curtain-reveal":
      return <CurtainReveal title={p.title} color={p.color} />;
    case "scroll-rotation":
      return <ScrollRotation title={p.title} color={p.color} />;
    case "bubble-menu":
      return (
        <BubbleMenu
          title={p.title}
          color={p.color}
          links={[
            { label: p.label, href: p.href },
            { label: p["label 2"], href: p["href 2"] },
            { label: p["label 3"], href: p["href 3"] },
          ]}
        />
      );
    case "staggered-menu":
      return (
        <StaggeredMenu
          title={p.title}
          color={p.color}
          links={[
            { label: p.label, href: p.href },
            { label: p["label 2"], href: p["href 2"] },
            { label: p["label 3"], href: p["href 3"] },
          ]}
        />
      );
    case "command-menu":
      return (
        <CommandMenu
          title={p.title}
          color={p.color}
          links={[
            { label: p.label, href: p.href },
            { label: p["label 2"], href: p["href 2"] },
            { label: p["label 3"], href: p["href 3"] },
          ]}
        />
      );
    case "rail-navigation":
      return (
        <RailNavigation
          title={p.title}
          color={p.color}
          links={[
            { label: p.label, href: p.href },
            { label: p["label 2"], href: p["href 2"] },
            { label: p["label 3"], href: p["href 3"] },
          ]}
        />
      );
    case "card-navigation":
      return (
        <CardNavigation
          title={p.title}
          color={p.color}
          links={[
            { label: p.label, href: p.href },
            { label: p["label 2"], href: p["href 2"] },
            { label: p["label 3"], href: p["href 3"] },
          ]}
        />
      );
    case "chapter-navigation":
      return (
        <ChapterNavigation
          title={p.title}
          color={p.color}
          links={[
            { label: p.label, href: p.href },
            { label: p["label 2"], href: p["href 2"] },
            { label: p["label 3"], href: p["href 3"] },
          ]}
        />
      );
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
