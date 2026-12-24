"use client";

import { useState } from "react";
import { ArrowRight, Check, Sparkles, Terminal } from "lucide-react";

const PLANS = [
  { name: "Builder", monthly: 0, annual: 0, summary: "Unlimited open components & exports." },
  { name: "Team", monthly: 39, annual: 29, summary: "Shared kits, live tokens & MCP automation." },
];

export function AiSaasLaunch({
  brand = "PulseAI",
  headline = "Ship intelligence into every workflow",
}: {
  brand?: string;
  headline?: string;
}) {
  const [annual, setAnnual] = useState(true);
  const [tab, setTab] = useState<"sdk" | "api" | "mcp">("sdk");

  const snippets = {
    sdk: `import { createAgent } from "@pulseai/sdk";\nconst agent = createAgent({ model: "pulse-fast" });`,
    api: `POST /v1/workflows/run\n{ "workflow": "triage-inbox", "stream": true }`,
    mcp: `npx @pulseai/mcp-server --project webcraft-ui`,
  };

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <span className="inline-flex items-center gap-2 text-lg font-semibold tracking-tight">
          <Sparkles className="size-4 text-sky-400" aria-hidden="true" />
          {brand}
        </span>
        <nav className="flex items-center gap-6 text-sm text-slate-300">
          <a href="#features" className="hover:text-white">Platform</a>
          <a href="#pricing" className="hover:text-white">Pricing</a>
          <a
            href="#pricing"
            className="rounded-full bg-sky-500 px-4 py-1.5 font-semibold text-slate-950 hover:bg-sky-400"
          >
            Start Free
          </a>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl space-y-20 px-6 py-16">
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900 via-[#0c1428] to-[#070b14] p-8 sm:p-12">
          <div className="max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 font-mono text-xs text-sky-300">
              v3.2 Release · MCP Native
            </span>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              {headline}
            </h1>
            <p className="text-base leading-7 text-slate-300">
              Orchestrate tool-using agents, stream structured UI, and export
              production Next.js workspaces without vendor lock-in.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-sky-300"
              >
                Explore SDK
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                View Pricing
              </a>
            </div>
          </div>
        </section>

        <section id="features" className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-sm font-semibold">
                <Terminal className="size-4 text-sky-400" aria-hidden="true" />
                Developer Quickstart
              </span>
              <div className="flex gap-1">
                {(["sdk", "api", "mcp"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTab(k)}
                    className={`rounded-md px-2.5 py-1 font-mono text-xs uppercase ${
                      tab === k ? "bg-sky-500 text-slate-950" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
            <pre className="overflow-x-auto rounded-xl bg-black/50 p-4 font-mono text-xs leading-6 text-sky-200">
              <code>{snippets[tab]}</code>
            </pre>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { metric: "99.99%", label: "Edge Uptime" },
              { metric: "<45ms", label: "Token Sync" },
              { metric: "100%", label: "Owned TSX Export" },
              { metric: "0", label: "Paywall Gates" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-slate-900/60 p-5"
              >
                <span className="text-3xl font-semibold text-white">
                  {item.metric}
                </span>
                <span className="text-xs text-slate-400">{item.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">Simple licensing</h2>
            <button
              type="button"
              onClick={() => setAnnual((v) => !v)}
              className="rounded-full border border-white/15 bg-slate-900 px-4 py-1.5 text-xs font-medium"
            >
              Billing: {annual ? "Annual (Save 25%)" : "Monthly"}
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className="rounded-2xl border border-white/10 bg-slate-900/70 p-6"
              >
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <p className="mt-1 text-sm text-slate-400">{plan.summary}</p>
                <p className="mt-4 text-4xl font-semibold">
                  ${annual ? plan.annual : plan.monthly}
                  <span className="text-sm font-normal text-slate-400">/mo</span>
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-xs text-sky-300">
                  <Check className="size-3.5" aria-hidden="true" />
                  Includes full source &amp; Studio integration
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
