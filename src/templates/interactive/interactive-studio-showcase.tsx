"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const CASE_STUDIES = [
  {
    id: "northstar",
    client: "Northstar Robotics",
    role: "WebGL Brand & Configurator",
    year: "2026",
    accent: "#38bdf8",
    summary: "Real-time interactive showcase driving 3.2× enterprise demo requests.",
  },
  {
    id: "solstice",
    client: "Solstice Editorial",
    role: "Motion Design System",
    year: "2026",
    accent: "#a855f7",
    summary: "Editorial typography engine with synchronized light/dark design tokens.",
  },
  {
    id: "meridian",
    client: "Meridian Cloud",
    role: "Application UI & Dashboard",
    year: "2026",
    accent: "#10b981",
    summary: "Modular telemetry workspace built for sub-50ms keyboard navigation.",
  },
];

export function InteractiveStudioShowcase({
  studioName = "Atelier Digital",
  email = "hello@example.com",
}: {
  studioName?: string;
  email?: string;
}) {
  const [selected, setSelected] = useState(0);
  const current = CASE_STUDIES[selected];

  return (
    <div className="min-h-screen bg-[#0c0d12] text-stone-100">
      <header className="mx-auto flex max-w-6xl items-center justify-between border-b border-white/10 px-6 py-6">
        <span className="text-lg font-semibold tracking-tight">{studioName}</span>
        <a
          href={`mailto:${email}`}
          className="inline-flex items-center gap-1 rounded-full border border-white/20 px-4 py-1.5 text-xs font-medium hover:bg-white hover:text-black"
        >
          Book a project
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-6 py-16">
        <section className="space-y-6">
          <p className="font-mono text-xs uppercase tracking-widest text-stone-400">
            Interactive Digital Practice
          </p>
          <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            We build expressive interfaces that feel effortless to use.
          </h1>
        </section>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-3">
            {CASE_STUDIES.map((study, idx) => (
              <button
                key={study.id}
                type="button"
                onClick={() => setSelected(idx)}
                className={`flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-all ${
                  selected === idx
                    ? "border-white/40 bg-white/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25"
                }`}
              >
                <div>
                  <p className="text-lg font-semibold">{study.client}</p>
                  <p className="text-xs text-stone-400">{study.role}</p>
                </div>
                <span className="font-mono text-xs text-stone-400">
                  {study.year}
                </span>
              </button>
            ))}
          </div>

          <div
            className="flex min-h-72 flex-col justify-between rounded-3xl border border-white/15 p-7 transition-colors duration-300"
            style={{
              background: `radial-gradient(circle at 25% 25%, ${current.accent}66, #11131c 75%)`,
            }}
          >
            <span className="w-fit rounded-full border border-white/20 bg-black/35 px-3 py-1 font-mono text-[11px]">
              Selected Case Study
            </span>
            <div className="space-y-2">
              <h2 className="text-2xl font-semibold">{current.client}</h2>
              <p className="text-sm leading-6 text-stone-200">
                {current.summary}
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
