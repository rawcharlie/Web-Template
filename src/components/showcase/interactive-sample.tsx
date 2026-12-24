import type {
  InteractiveButtonId,
  InteractiveCardId,
} from "@/studio/playground";
import { isInteractiveCard } from "@/studio/playground";
import { example } from "@/studio/generate";
import { SpotlightCard } from "@/components/interactive/spotlight-card";
import { TiltCard } from "@/components/interactive/tilt-card";
import { HolographicCard } from "@/components/interactive/holographic-card";
import { BorderGlowCard } from "@/components/interactive/border-glow-card";
import { FlipCard } from "@/components/interactive/flip-card";
import { GlassCard } from "@/components/interactive/glass-card";
import { PixelCard } from "@/components/interactive/pixel-card";
import { StackCard } from "@/components/interactive/stack-card";
import { OrbitCard } from "@/components/interactive/orbit-card";
import { AccordionCard } from "@/components/interactive/accordion-card";
import { MagneticButton } from "@/components/interactive/magnetic-button";
import { ShimmerButton } from "@/components/interactive/shimmer-button";
import { BorderBeamButton } from "@/components/interactive/border-beam-button";
import { LiquidButton } from "@/components/interactive/liquid-button";
import { RippleButton } from "@/components/interactive/ripple-button";
import { SparkButton } from "@/components/interactive/spark-button";
import { SpringButton } from "@/components/interactive/spring-button";
import { MorphButton } from "@/components/interactive/morph-button";
import { SlideButton } from "@/components/interactive/slide-button";
import { SplitButton } from "@/components/interactive/split-button";

const cards = {
  "spotlight-card": SpotlightCard,
  "tilt-card": TiltCard,
  "holographic-card": HolographicCard,
  "border-glow-card": BorderGlowCard,
  "flip-card": FlipCard,
  "glass-card": GlassCard,
  "pixel-card": PixelCard,
  "stack-card": StackCard,
  "orbit-card": OrbitCard,
  "accordion-card": AccordionCard,
};

const buttons = {
  "magnetic-button": MagneticButton,
  "shimmer-button": ShimmerButton,
  "border-beam-button": BorderBeamButton,
  "liquid-button": LiquidButton,
  "ripple-button": RippleButton,
  "spark-button": SparkButton,
  "spring-button": SpringButton,
  "morph-button": MorphButton,
  "slide-button": SlideButton,
  "split-button": SplitButton,
};

export function InteractiveSample({
  id,
  values,
}: {
  id: InteractiveCardId | InteractiveButtonId;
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

  if (isInteractiveCard(id)) {
    const Card = cards[id];
    return (
      <Card
        kicker={p.kicker}
        title={p.title}
        detail={p.detail}
        color={p.color}
        duration={p.duration ? Number(p.duration) : undefined}
      />
    );
  }

  const Button = buttons[id];
  return (
    <Button
      label={p.label}
      color={p.color}
      duration={p.duration ? Number(p.duration) : undefined}
      href={p.href}
    />
  );
}
