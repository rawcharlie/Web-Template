"use client";

import { useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export interface KpiMetricGridProps {
  className?: string;
}

type RangeKey = "7d" | "30d" | "90d";

const METRICS: Record<
  RangeKey,
  Array<{ label: string; value: string; delta: string; up: boolean; points: string }>
> = {
  "7d": [
    { label: "Active Users", value: "14,820", delta: "+12.4%", up: true, points: "0,22 20,18 40,20 60,12 80,10 100,4" },
    { label: "Conversion", value: "4.68%", delta: "+0.8%", up: true, points: "0,24 20,22 40,16 60,18 80,9 100,6" },
    { label: "MRR", value: "$38,490", delta: "+6.2%", up: true, points: "0,26 20,20 40,19 60,14 80,11 100,5" },
    { label: "Bounce Rate", value: "27.1%", delta: "-2.1%", up: false, points: "0,6 20,9 40,12 60,15 80,18 100,22" },
  ],
  "30d": [
    { label: "Active Users", value: "58,410", delta: "+18.1%", up: true, points: "0,24 20,20 40,14 60,15 80,8 100,3" },
    { label: "Conversion", value: "4.92%", delta: "+1.3%", up: true, points: "0,22 20,18 40,19 60,11 80,9 100,4" },
    { label: "MRR", value: "$42,100", delta: "+9.5%", up: true, points: "0,25 20,21 40,17 60,12 80,8 100,3" },
    { label: "Bounce Rate", value: "24.8%", delta: "-3.4%", up: false, points: "0,5 20,10 40,14 60,17 80,21 100,24" },
  ],
  "90d": [
    { label: "Active Users", value: "164,900", delta: "+31.0%", up: true, points: "0,26 20,21 40,16 60,11 80,6 100,2" },
    { label: "Conversion", value: "5.14%", delta: "+1.9%", up: true, points: "0,25 20,20 40,15 60,13 80,7 100,3" },
    { label: "MRR", value: "$48,750", delta: "+22.4%", up: true, points: "0,27 20,23 40,18 60,12 80,7 100,2" },
    { label: "Bounce Rate", value: "22.9%", delta: "-5.0%", up: false, points: "0,4 20,9 40,13 60,18 80,22 100,25" },
  ],
};

export function KpiMetricGrid({ className = "" }: KpiMetricGridProps) {
  const [range, setRange] = useState<RangeKey>("30d");
  const cards = METRICS[range];

  return (
    <div className={`w-full space-y-4 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-foreground">
          Workspace Telemetry
        </h3>
        <div
          role="group"
          aria-label="Timeframe"
          className="inline-flex rounded-lg border border-border bg-surface p-0.5"
        >
          {(["7d", "30d", "90d"] as const).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={range === key}
              onClick={() => setRange(key)}
              className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors ${
                range === key
                  ? "bg-surface-elevated font-semibold text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.label}
            className="flex flex-col justify-between rounded-xl border border-border bg-surface-elevated p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">
                {card.label}
              </span>
              <span
                className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium ${
                  card.up
                    ? "bg-success-muted text-success"
                    : "bg-primary-muted text-primary"
                }`}
              >
                {card.up ? (
                  <ArrowUpRight className="size-3" aria-hidden="true" />
                ) : (
                  <ArrowDownRight className="size-3" aria-hidden="true" />
                )}
                {card.delta}
              </span>
            </div>
            <div className="mt-3 flex items-end justify-between gap-2">
              <span className="text-2xl font-semibold tracking-tight text-foreground">
                {card.value}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 100 28"
                className="h-7 w-20 text-primary"
                fill="none"
              >
                <polyline
                  points={card.points}
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
