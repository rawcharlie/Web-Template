import type { BackgroundId } from "@/studio/playground";
import { AuroraBackground } from "@/components/backgrounds/aurora-background";
import { GalaxyBackground } from "@/components/backgrounds/galaxy-background";
import { ParticlesBackground } from "@/components/backgrounds/particles-background";
import { SilkBackground } from "@/components/backgrounds/silk-background";
import { LiquidEtherBackground } from "@/components/backgrounds/liquid-ether-background";
import { LightRaysBackground } from "@/components/backgrounds/light-rays-background";
import { DarkVeilBackground } from "@/components/backgrounds/dark-veil-background";
import { WavesBackground } from "@/components/backgrounds/waves-background";
import { GridMotionBackground } from "@/components/backgrounds/grid-motion-background";
import { FloatingLinesBackground } from "@/components/backgrounds/floating-lines-background";
import { GradientMeshBackground } from "@/components/backgrounds/gradient-mesh-background";
import { InteractiveGridBackground } from "@/components/backgrounds/interactive-grid-background";
import { MeteorShowerBackground } from "@/components/backgrounds/meteor-shower-background";
import { BokehBackground } from "@/components/backgrounds/bokeh-background";
import { TopographyBackground } from "@/components/backgrounds/topography-background";
const effects = {
  "aurora-background": AuroraBackground,
  "galaxy-background": GalaxyBackground,
  "particles-background": ParticlesBackground,
  "silk-background": SilkBackground,
  "liquid-ether-background": LiquidEtherBackground,
  "light-rays-background": LightRaysBackground,
  "dark-veil-background": DarkVeilBackground,
  "waves-background": WavesBackground,
  "grid-motion-background": GridMotionBackground,
  "floating-lines-background": FloatingLinesBackground,
  "gradient-mesh-background": GradientMeshBackground,
  "interactive-grid-background": InteractiveGridBackground,
  "meteor-shower-background": MeteorShowerBackground,
  "bokeh-background": BokehBackground,
  "topography-background": TopographyBackground,
};
export function BackgroundSample({
  id,
  values,
  compact = false,
}: {
  id: BackgroundId;
  values?: Record<string, string>;
  compact?: boolean;
}) {
  const Component = effects[id];
  if (!values) return <Component height={compact ? 220 : undefined} />;
  return (
    <Component
      height={compact ? 220 : undefined}
      color={values?.color}
      accent={values?.accent}
      base={values?.base}
      speed={values ? Number(values.speed) : 1}
      intensity={values ? Number(values.intensity) : 85}
      pointer={values?.pointer === "off" ? "off" : "on"}
    />
  );
}
