import type { TextId } from "@/studio/playground";
import { example } from "@/studio/generate";
import { SplitText } from "@/components/text/split-text";
import { BlurText } from "@/components/text/blur-text";
import { GradientText } from "@/components/text/gradient-text";
import { ShinyText } from "@/components/text/shiny-text";
import { DecryptedText } from "@/components/text/decrypted-text";
import { RotatingText } from "@/components/text/rotating-text";
import { GlitchText } from "@/components/text/glitch-text";
import { CircularText } from "@/components/text/circular-text";
import { ScrollReveal } from "@/components/text/scroll-reveal";
import { TextPressure } from "@/components/text/text-pressure";
import { ParticleText } from "@/components/text/particle-text";
import { TrueFocus } from "@/components/text/true-focus";
import { TypewriterText } from "@/components/text/typewriter-text";
import { WaveText } from "@/components/text/wave-text";
import { HighlightText } from "@/components/text/highlight-text";
const effects = {
  "split-text": SplitText,
  "blur-text": BlurText,
  "gradient-text": GradientText,
  "shiny-text": ShinyText,
  "decrypted-text": DecryptedText,
  "rotating-text": RotatingText,
  "glitch-text": GlitchText,
  "circular-text": CircularText,
  "scroll-reveal": ScrollReveal,
  "text-pressure": TextPressure,
  "particle-text": ParticleText,
  "true-focus": TrueFocus,
  "typewriter-text": TypewriterText,
  "wave-text": WaveText,
  "highlight-text": HighlightText,
};
export function TextSample({
  id,
  values,
  compact = false,
}: {
  id: TextId;
  values?: Record<string, string>;
  compact?: boolean;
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
  const Component = effects[id];
  return (
    <Component
      text={p.text}
      fontSize={compact ? 32 : Number(p.fontSize)}
      color={p.color}
      duration={p.duration ? Number(p.duration) : undefined}
    />
  );
}
