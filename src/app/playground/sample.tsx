import { TextSample } from "@/components/showcase/text-sample";
import { BackgroundSample } from "@/components/showcase/background-sample";
import { InteractiveSample } from "@/components/showcase/interactive-sample";
import { CreativeSample } from "@/components/showcase/creative-sample";
import { MotionSample } from "@/components/showcase/motion-sample";
import { ThreeSample } from "@/components/showcase/three-sample";
import {
  isTextEffect,
  isBackground,
  isInteractiveCard,
  isInteractiveButton,
  isEffect,
  isGallery,
  isMotion,
  isCreativeNav,
  isThree,
} from "@/studio/playground";
import { Plus } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import {
  Button,
  type ButtonVariant,
  type ButtonSize,
} from "@/components/ui/button";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import {
  Progress,
  type ProgressVariant,
  type ProgressSize,
} from "@/components/ui/progress";
import { FadeIn, type FadeInDirection } from "@/components/ui/fade-in";
import { Card } from "@/components/ui/card";
import { StaggerItem, StaggerList } from "@/components/ui/stagger-list";
import { counterStyle, type PlaygroundId } from "@/studio/playground";

export function Sample({
  id,
  p,
}: {
  id: PlaygroundId;
  p: Record<string, string>;
}) {
  if (isBackground(id)) return <BackgroundSample id={id} values={p} />;
  if (isTextEffect(id)) return <TextSample id={id} values={p} />;
  if (isInteractiveCard(id) || isInteractiveButton(id))
    return <InteractiveSample id={id} values={p} />;
  if (isEffect(id) || isGallery(id))
    return <CreativeSample id={id} values={p} />;
  if (isMotion(id) || isCreativeNav(id))
    return <MotionSample id={id} values={p} />;
  if (isThree(id)) return <ThreeSample id={id} values={p} />;
  switch (id) {
    case "animated-counter":
      return (
        <div style={counterStyle(p)}>
          <AnimatedCounter
            prefix={p.prefix}
            suffix={p.suffix}
            value={Number(p.value)}
            duration={Number(p.duration)}
          />
        </div>
      );
    case "fade-in":
      return (
        <FadeIn
          delay={Number(p.delay)}
          distance={Number(p.distance)}
          duration={Number(p.duration)}
          direction={p.direction as FadeInDirection}
        >
          <Card>{p.Text}</Card>
        </FadeIn>
      );
    case "stagger-list":
      return (
        <StaggerList
          staggerDelay={Number(p.staggerDelay)}
          initialDelay={Number(p.initialDelay)}
          className="grid gap-3 sm:grid-cols-3"
        >
          <StaggerItem>{p.Text}</StaggerItem>
          <StaggerItem>{p["Text 2"]}</StaggerItem>
        </StaggerList>
      );
    case "progress":
      return (
        <Progress
          label={p.label}
          variant={p.variant as ProgressVariant}
          size={p.size as ProgressSize}
          value={Number(p.value)}
          showValue
        />
      );
    case "button":
      return (
        <Button
          variant={p.variant as ButtonVariant}
          size={p.size as ButtonSize}
          pill={p.square !== "true"}
          leftIcon={<Plus className="h-4 w-4" />}
        >
          {p.Text}
        </Button>
      );
    case "badge":
      return <Badge variant={p.variant as BadgeVariant}>{p.Text}</Badge>;
  }
}
