"use client";

import { useEffect, useState } from "react";
import { Check, Palette } from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import {
  THEME_PRESETS,
  buildOverrideCss,
  type ThemePreset,
} from "@/lib/theme-presets";
import { cn } from "@/lib/utils";

function applyPresetTokens(preset: ThemePreset) {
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
}

export function ThemePresets({ globalsCss }: { globalsCss: string }) {
  const [activeId, setActiveId] = useState("blue");
  const activePreset =
    THEME_PRESETS.find((entry) => entry.id === activeId) ?? THEME_PRESETS[0];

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
          {THEME_PRESETS.map((preset) => {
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
