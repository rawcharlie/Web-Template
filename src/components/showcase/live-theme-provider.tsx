"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Palette, RotateCcw } from "lucide-react";
import {
  RADIUS_PRESETS,
  THEME_PRESETS,
  buildOverrideCss,
  buildPresetFromHex,
  type RadiusPreset,
  type ThemePreset,
} from "@/lib/theme-presets";
import { CopyButton } from "@/components/showcase/copy-button";

const STORAGE_KEY = "webcraft-live-tokens";

interface LiveTokensState {
  presetId: string;
  customHex: string;
  radiusId: RadiusPreset["id"];
}

interface LiveThemeContextValue {
  preset: ThemePreset;
  radius: RadiusPreset;
  customHex: string;
  setPresetId: (id: string) => void;
  setCustomHex: (hex: string) => void;
  setRadiusId: (id: RadiusPreset["id"]) => void;
  resetTokens: () => void;
}

const DEFAULT_STATE: LiveTokensState = {
  presetId: "blue",
  customHex: "#2563eb",
  radiusId: "default",
};

const LiveThemeContext = createContext<LiveThemeContextValue | null>(null);

function applyTokensToRoot(preset: ThemePreset, radius: RadiusPreset) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const isDark = root.classList.contains("dark");
  const mode = isDark ? preset.dark : preset.light;
  root.style.setProperty("--primary", mode.primary);
  root.style.setProperty("--primary-hover", mode.hover);
  root.style.setProperty("--primary-muted", mode.muted);
  root.style.setProperty("--ring", mode.ring);
  root.style.setProperty("--radius-sm", radius.tokens.sm);
  root.style.setProperty("--radius-md", radius.tokens.md);
  root.style.setProperty("--radius-lg", radius.tokens.lg);
  root.style.setProperty("--radius-xl", radius.tokens.xl);
}

export function LiveThemeProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<LiveTokensState>(DEFAULT_STATE);
  const hydratedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<LiveTokensState>;
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setState({
          presetId: parsed.presetId ?? DEFAULT_STATE.presetId,
          customHex: parsed.customHex ?? DEFAULT_STATE.customHex,
          radiusId: parsed.radiusId ?? DEFAULT_STATE.radiusId,
        });
      }
    } catch {
      // Ignore invalid storage
    }
    hydratedRef.current = true;
  }, []);

  const preset = useMemo<ThemePreset>(() => {
    if (state.presetId === "custom") {
      return buildPresetFromHex(state.customHex) ?? THEME_PRESETS[0];
    }
    return (
      THEME_PRESETS.find((item) => item.id === state.presetId) ??
      THEME_PRESETS[0]
    );
  }, [state.presetId, state.customHex]);

  const radius = useMemo<RadiusPreset>(() => {
    return (
      RADIUS_PRESETS.find((item) => item.id === state.radiusId) ??
      RADIUS_PRESETS[1]
    );
  }, [state.radiusId]);

  useEffect(() => {
    applyTokensToRoot(preset, radius);
    if (hydratedRef.current) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {
        // Ignore storage quota errors
      }
    }
    const observer = new MutationObserver(() => {
      applyTokensToRoot(preset, radius);
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, [preset, radius, state]);

  const setPresetId = useCallback(
    (presetId: string) => setState((prev) => ({ ...prev, presetId })),
    [],
  );
  const setCustomHex = useCallback(
    (customHex: string) =>
      setState((prev) => ({ ...prev, presetId: "custom", customHex })),
    [],
  );
  const setRadiusId = useCallback(
    (radiusId: RadiusPreset["id"]) =>
      setState((prev) => ({ ...prev, radiusId })),
    [],
  );
  const resetTokens = useCallback(() => setState(DEFAULT_STATE), []);

  const value = useMemo(
    () => ({
      preset,
      radius,
      customHex: state.customHex,
      setPresetId,
      setCustomHex,
      setRadiusId,
      resetTokens,
    }),
    [
      preset,
      radius,
      state.customHex,
      setPresetId,
      setCustomHex,
      setRadiusId,
      resetTokens,
    ],
  );

  return (
    <LiveThemeContext.Provider value={value}>
      {children}
    </LiveThemeContext.Provider>
  );
}

export function useLiveTokens() {
  return useContext(LiveThemeContext);
}

export function LiveThemeSwitcher() {
  const ctx = useLiveTokens();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (!ctx) return null;

  const {
    preset,
    radius,
    customHex,
    setPresetId,
    setCustomHex,
    setRadiusId,
    resetTokens,
  } = ctx;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-label="Global live theme tokens"
        title="Live design tokens"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface px-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span
          className="size-3 rounded-full border border-black/15"
          style={{ backgroundColor: preset.swatch }}
          aria-hidden="true"
        />
        <Palette className="size-3.5 text-muted-foreground" aria-hidden="true" />
        <span className="hidden md:inline">Tokens</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Live global theme tokens"
          className="absolute right-0 top-11 z-50 w-72 space-y-4 rounded-2xl border border-border bg-surface-elevated p-4 shadow-lg"
        >
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <div>
              <p className="text-xs font-semibold text-foreground">
                Live Design Tokens
              </p>
              <p className="text-[11px] text-muted-foreground">
                Syncs across every preview &amp; page
              </p>
            </div>
            <button
              type="button"
              onClick={resetTokens}
              aria-label="Reset design tokens"
              className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <RotateCcw className="size-3" />
              Reset
            </button>
          </div>

          <div className="space-y-2">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Brand Accent
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {THEME_PRESETS.map((item) => {
                const active = preset.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.name}
                    aria-pressed={active}
                    title={item.name}
                    onClick={() => setPresetId(item.id)}
                    className={`size-7 rounded-full border-2 transition-transform ${
                      active
                        ? "scale-110 border-foreground ring-2 ring-ring"
                        : "border-transparent hover:scale-105"
                    }`}
                    style={{ backgroundColor: item.swatch }}
                  />
                );
              })}
              <label className="ml-auto flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2 py-1 text-[11px]">
                <input
                  type="color"
                  aria-label="Custom accent hex"
                  value={customHex}
                  onChange={(e) => setCustomHex(e.target.value)}
                  className="size-5 cursor-pointer bg-transparent"
                />
                <span className="font-mono uppercase">{preset.swatch}</span>
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              Corner Radius
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {RADIUS_PRESETS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={radius.id === item.id}
                  onClick={() => setRadiusId(item.id)}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-medium transition-colors ${
                    radius.id === item.id
                      ? "border-primary bg-primary-muted text-primary"
                      : "border-border bg-surface text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-3">
            <span className="font-mono text-[11px] text-muted-foreground">
              CSS variables
            </span>
            <CopyButton
              value={buildOverrideCss(preset, radius)}
              label="Copy CSS"
            />
          </div>
        </div>
      )}
    </div>
  );
}
