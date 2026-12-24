import type { ThreeId } from "@/studio/playground";
import { example } from "@/studio/generate";
import { WebglShaderOrb } from "@/components/three/webgl-shader-orb";
import { ParticleGlobe3d } from "@/components/three/particle-globe-3d";
import { CubeMatrix3d } from "@/components/three/cube-matrix-3d";
import { TerrainMesh3d } from "@/components/three/terrain-mesh-3d";

export function ThreeSample({
  id,
  values,
}: {
  id: ThreeId;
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
    case "webgl-shader-orb":
      return (
        <WebglShaderOrb
          color={p.color}
          accent={p.accent}
          speed={p.speed ? Number(p.speed) : undefined}
          label={p.label}
        />
      );
    case "particle-globe-3d":
      return (
        <ParticleGlobe3d
          color={p.color}
          count={p.count ? Number(p.count) : undefined}
          speed={p.speed ? Number(p.speed) : undefined}
        />
      );
    case "cube-matrix-3d":
      return (
        <CubeMatrix3d
          color={p.color}
          speed={p.speed ? Number(p.speed) : undefined}
        />
      );
    case "terrain-mesh-3d":
      return (
        <TerrainMesh3d
          color={p.color}
          speed={p.speed ? Number(p.speed) : undefined}
        />
      );
  }
}
