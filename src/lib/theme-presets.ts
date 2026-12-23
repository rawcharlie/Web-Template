export interface ThemePresetTokens {
  primary: string;
  hover: string;
  muted: string;
  ring: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  swatch: string;
  light: ThemePresetTokens;
  dark: ThemePresetTokens;
}

export interface RadiusPreset {
  id: "sharp" | "default" | "soft";
  name: string;
  description: string;
  tokens: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: "blue",
    name: "Blue (Default)",
    swatch: "#2563eb",
    light: { primary: "#2563eb", hover: "#1d4ed8", muted: "#eff6ff", ring: "#2563eb" },
    dark: { primary: "#3b82f6", hover: "#60a5fa", muted: "#172554", ring: "#3b82f6" },
  },
  {
    id: "emerald",
    name: "Emerald",
    swatch: "#059669",
    light: { primary: "#059669", hover: "#047857", muted: "#ecfdf5", ring: "#059669" },
    dark: { primary: "#10b981", hover: "#34d399", muted: "#064e3b", ring: "#10b981" },
  },
  {
    id: "violet",
    name: "Violet",
    swatch: "#7c3aed",
    light: { primary: "#7c3aed", hover: "#6d28d9", muted: "#f5f3ff", ring: "#7c3aed" },
    dark: { primary: "#8b5cf6", hover: "#a78bfa", muted: "#2e1065", ring: "#8b5cf6" },
  },
  {
    id: "amber",
    name: "Amber",
    swatch: "#d97706",
    light: { primary: "#d97706", hover: "#b45309", muted: "#fffbeb", ring: "#d97706" },
    dark: { primary: "#f59e0b", hover: "#fbbf24", muted: "#451a03", ring: "#f59e0b" },
  },
  {
    id: "slate",
    name: "Monochrome",
    swatch: "#0f172a",
    light: { primary: "#0f172a", hover: "#1e293b", muted: "#f1f5f9", ring: "#334155" },
    dark: { primary: "#e2e8f0", hover: "#f8fafc", muted: "#1e293b", ring: "#cbd5e1" },
  },
];

export const RADIUS_PRESETS: RadiusPreset[] = [
  {
    id: "sharp",
    name: "Sharp",
    description: "Crisp architectural corners",
    tokens: {
      sm: "0.125rem",
      md: "0.25rem",
      lg: "0.375rem",
      xl: "0.5rem",
    },
  },
  {
    id: "default",
    name: "Default",
    description: "Balanced modern rounding",
    tokens: {
      sm: "0.375rem",
      md: "0.5rem",
      lg: "0.75rem",
      xl: "1rem",
    },
  },
  {
    id: "soft",
    name: "Soft",
    description: "Friendly rounded surfaces",
    tokens: {
      sm: "0.5rem",
      md: "0.75rem",
      lg: "1rem",
      xl: "1.5rem",
    },
  },
];

export function buildOverrideCss(preset: ThemePreset, radius: RadiusPreset): string {
  return `/* src/app/globals.css — ${preset.name} client preset */
:root,
.light {
  --primary: ${preset.light.primary};
  --primary-hover: ${preset.light.hover};
  --primary-muted: ${preset.light.muted};
  --ring: ${preset.light.ring};
  --radius-sm: ${radius.tokens.sm};
  --radius-md: ${radius.tokens.md};
  --radius-lg: ${radius.tokens.lg};
  --radius-xl: ${radius.tokens.xl};
}

.dark {
  --primary: ${preset.dark.primary};
  --primary-hover: ${preset.dark.hover};
  --primary-muted: ${preset.dark.muted};
  --ring: ${preset.dark.ring};
}`;
}

function replaceBlockTokens(
  block: string,
  tokens: Record<string, string>
): string {
  let updated = block;
  for (const [varName, value] of Object.entries(tokens)) {
    const pattern = new RegExp(`(${varName}:\\s*)[^;]+(;)`);
    updated = updated.replace(pattern, `$1${value}$2`);
  }
  return updated;
}

/**
 * Returns a complete globals.css string with the chosen brand palette and
 * border-radius scale baked directly into :root/.light and .dark.
 */
export function bakeThemeIntoGlobalsCss(
  baseCss: string,
  preset: ThemePreset,
  radius: RadiusPreset
): string {
  const lightTokens = {
    "--primary": preset.light.primary,
    "--primary-hover": preset.light.hover,
    "--primary-muted": preset.light.muted,
    "--ring": preset.light.ring,
    "--radius-sm": radius.tokens.sm,
    "--radius-md": radius.tokens.md,
    "--radius-lg": radius.tokens.lg,
    "--radius-xl": radius.tokens.xl,
  };

  const darkTokens = {
    "--primary": preset.dark.primary,
    "--primary-hover": preset.dark.hover,
    "--primary-muted": preset.dark.muted,
    "--ring": preset.dark.ring,
  };

  let result = baseCss.replace(
    /:root,\s*\.light\s*\{[\s\S]*?\n\}/,
    (match) => replaceBlockTokens(match, lightTokens)
  );

  result = result.replace(
    /\.dark\s*\{[\s\S]*?\n\}/,
    (match) => replaceBlockTokens(match, darkTokens)
  );

  return result;
}

export function normalizeHex(input: string): string | null {
  const cleaned = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split("")
      .map((ch) => ch + ch)
      .join("");
    return `#${expanded.toLowerCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }
  return null;
}

function hexToRgb(hex: string): [number, number, number] {
  const raw = hex.slice(1);
  return [
    parseInt(raw.slice(0, 2), 16),
    parseInt(raw.slice(2, 4), 16),
    parseInt(raw.slice(4, 6), 16),
  ];
}

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return `#${[clamp(r), clamp(g), clamp(b)]
    .map((v) => v.toString(16).padStart(2, "0"))
    .join("")}`;
}

function mixRgb(
  base: [number, number, number],
  target: [number, number, number],
  amount: number
): string {
  return rgbToHex(
    base[0] + (target[0] - base[0]) * amount,
    base[1] + (target[1] - base[1]) * amount,
    base[2] + (target[2] - base[2]) * amount
  );
}

/**
 * Generates balanced light and dark semantic primary tokens from any valid
 * #rrggbb (or #rgb) brand hex color using pure TypeScript RGB mixing.
 */
export function buildPresetFromHex(hexInput: string): ThemePreset | null {
  const normalized = normalizeHex(hexInput);
  if (!normalized) return null;

  const base = hexToRgb(normalized);
  const white: [number, number, number] = [255, 255, 255];
  const black: [number, number, number] = [0, 0, 0];
  const darkSurface: [number, number, number] = [11, 15, 25];

  return {
    id: `custom-${normalized.slice(1)}`,
    name: `Custom (${normalized.toUpperCase()})`,
    swatch: normalized,
    light: {
      primary: normalized,
      hover: mixRgb(base, black, 0.16),
      muted: mixRgb(base, white, 0.9),
      ring: normalized,
    },
    dark: {
      primary: mixRgb(base, white, 0.22),
      hover: mixRgb(base, white, 0.38),
      muted: mixRgb(base, darkSurface, 0.72),
      ring: mixRgb(base, white, 0.22),
    },
  };
}
