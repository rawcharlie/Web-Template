import type { ThemePreset, RadiusPreset } from "@/lib/theme-presets";

export function ThemePreview({
  theme,
  radius,
}: {
  theme: ThemePreset;
  radius: RadiusPreset;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2" aria-label="Theme preview">
      {(["light", "dark"] as const).map((mode) => (
        <div
          key={mode}
          className={
            mode +
            " flex flex-col justify-center gap-4 rounded-xl border border-border bg-surface p-5 text-foreground"
          }
        >
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="capitalize">{mode} theme</span>
            <code>{theme[mode].primary}</code>
          </div>
          <div
            className="border border-border bg-surface-elevated p-4"
            style={{ borderRadius: radius.tokens.lg }}
          >
            <p className="text-lg font-semibold">Book a visit</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose a day that works for you.
            </p>
            <span
              className="mt-4 inline-block px-4 py-2 text-sm font-medium text-primary-foreground"
              style={{
                backgroundColor: theme[mode].primary,
                borderRadius: radius.tokens.md,
              }}
            >
              Choose a date
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
