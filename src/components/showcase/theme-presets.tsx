"use client";

import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import { cn } from "@/lib/utils";

interface ThemePreset {
  id: string;
  name: string;
  swatch: string;
  light: {
    primary: string;
    hover: string;
    muted: string;
    ring: string;
  };
  dark: {
    primary: string;
    hover: string;
    muted: string;
    ring: string;
  };
}

const PRESETS: ThemePreset[] = [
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

function buildOverrideCss(preset: ThemePreset): string {
  return `/* src/app/globals.css — ${preset.name} client preset */
:root {
  --primary: ${preset.light.primary};
  --primary-hover: ${preset.light.hover};
  --primary-muted: ${preset.light.muted};
  --ring: ${preset.light.ring};
}

.dark {
  --primary: ${preset.dark.primary};
  --primary-hover: ${preset.dark.hover};
  --primary-muted: ${preset.dark.muted};
  --ring: ${preset.dark.ring};
}`;
}

export function ThemePresets({ globalsCss }: { globalsCss: string }) {
  const [activeId, setActiveId] = useState("blue");
  const activePreset = PRESETS.find((entry) => entry.id === activeId) ?? PRESETS[0];

  const applyPresetTokens = (preset: ThemePreset) => {
    const root = document.documentElement;
    if (preset.id === "blue") {
      root.style.removeProperty("--primary");
      root.style.removeProperty("--primary-hover");
      root.style.removeProperty("--primary-muted");
      root.style.removeProperty("--ring");
      return;
    }

    const isDark = root.classList.contains("dark");
    const tokens = isDark ? preset.dark : preset.light;
    root.style.setProperty("--primary", tokens.primary);
    root.style.setProperty("--primary-hover", tokens.hover);
    root.style.setProperty("--primary-muted", tokens.muted);
    root.style.setProperty("--ring", tokens.ring);
  };

  useEffect(() => {
    applyPresetTokens(activePreset);

    const observer = new MutationObserver(() => {
      applyPresetTokens(activePreset);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [activePreset]);

  const applyPreset = (preset: ThemePreset) => {
    setActiveId(preset.id);
    applyPresetTokens(preset);
  };

  const overrideSnippet = buildOverrideCss(activePreset);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Palette className="h-4 w-4 text-primary" aria-hidden="true" />
          <span className="text-sm font-medium text-foreground">
            Live brand preset:
          </span>
          {PRESETS.map((preset) => {
            const active = preset.id === activeId;
            return (
              <button
                key={preset.id}
                type="button"
                aria-pressed={active}
                onClick={() => applyPreset(preset)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border-primary bg-primary-muted text-primary"
                    : "border-border bg-surface text-foreground hover:bg-muted"
                )}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/10"
                  style={{ backgroundColor: preset.swatch }}
                  aria-hidden="true"
                />
                <span>{preset.name}</span>
                {active && <Check className="h-3 w-3" aria-hidden="true" />}
              </button>
            );
          })}
        </div>

        <CopyButton value={globalsCss} label="Copy full globals.css" />
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            Client override snippet for <strong>{activePreset.name}</strong>
          </span>
          <CopyButton value={overrideSnippet} label="Copy override" />
        </div>
        <pre className="overflow-x-auto rounded-lg border border-border bg-surface p-4 font-mono text-xs leading-6 text-foreground">
          <code>{overrideSnippet}</code>
        </pre>
      </div>
    </div>
  );
}
