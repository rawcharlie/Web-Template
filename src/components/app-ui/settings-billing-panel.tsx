"use client";

import { useState } from "react";
import { Check, CreditCard, Shield } from "lucide-react";

export interface SettingsBillingPanelProps {
  workspaceName?: string;
  className?: string;
}

export function SettingsBillingPanel({
  workspaceName = "Acme Cloud",
  className = "",
}: SettingsBillingPanelProps) {
  const [name, setName] = useState(workspaceName);
  const [digest, setDigest] = useState(true);
  const [alerts, setAlerts] = useState(true);
  const [saved, setSaved] = useState(false);

  function saveSettings() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div
      className={`grid w-full gap-4 rounded-2xl border border-border bg-surface-elevated p-5 md:grid-cols-[1.4fr_1fr] ${className}`}
    >
      <div className="space-y-4">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            Workspace Settings
          </h3>
          <p className="text-xs text-muted-foreground">
            Manage general workspace identity and notification preferences.
          </p>
        </div>

        <label className="grid gap-1.5 text-xs font-medium text-foreground">
          Workspace Name
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </label>

        <div className="space-y-2 border-t border-border pt-3">
          <label className="flex items-center justify-between gap-3 text-xs">
            <span className="font-medium text-foreground">
              Weekly deployment digest
            </span>
            <input
              type="checkbox"
              checked={digest}
              onChange={(e) => setDigest(e.target.checked)}
              className="size-4 accent-primary"
            />
          </label>
          <label className="flex items-center justify-between gap-3 text-xs">
            <span className="font-medium text-foreground">
              Security &amp; token alerts
            </span>
            <input
              type="checkbox"
              checked={alerts}
              onChange={(e) => setAlerts(e.target.checked)}
              className="size-4 accent-primary"
            />
          </label>
        </div>

        <button
          type="button"
          onClick={saveSettings}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          {saved && <Check className="size-3.5" aria-hidden="true" />}
          {saved ? "Preferences saved" : "Save changes"}
        </button>
      </div>

      <div className="flex flex-col justify-between rounded-xl border border-border bg-surface p-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground">
              <CreditCard className="size-3.5 text-primary" aria-hidden="true" />
              Team Plan
            </span>
            <span className="rounded-full bg-primary-muted px-2 py-0.5 text-[10px] font-semibold text-primary">
              Active
            </span>
          </div>
          <p className="text-2xl font-semibold text-foreground">
            $29<span className="text-xs font-normal text-muted-foreground">/mo</span>
          </p>
          <p className="text-xs text-muted-foreground">
            Next billing cycle on Jan 24 · Visa ending in 4242
          </p>
        </div>
        <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
          <Shield className="size-3.5 text-success" aria-hidden="true" />
          SSO &amp; audit retention enabled
        </p>
      </div>
    </div>
  );
}
