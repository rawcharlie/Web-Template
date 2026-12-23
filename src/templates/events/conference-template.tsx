"use client";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { Button } from "@/components/ui/button";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { EventSchedule } from "@/sections/events/event-schedule";

const speakers = [
  ["Noor Ali", "Type designer", "A field guide to signs"],
  ["Eli Chen", "Creative technologist", "Making tools for play"],
  ["Rosa Bell", "Printmaker", "The collaborative poster"],
];

export interface ConferenceTemplateProps {
  brand?: string;
  title?: string;
  date?: string;
  address?: string;
  email?: string;
}

export function ConferenceTemplate({
  brand = "Paper Shift",
  title = "Ideas in print",
  date = "12 and 13 June",
  address = "Atlas Hall, Manchester",
  email = "passes@example.com",
}: ConferenceTemplateProps) {
  const [full, setFull] = useState(true);
  return (
    <div className="@container w-full bg-[#f9f7ec] text-[#201647]">
      <div id="conference-top">
        <MinimalNavbar
          brand={brand}
          brandHref="#conference-top"
          brandClassName="text-2xl font-black tracking-tighter"
          links={[
            { label: "Speakers", href: "#speakers" },
            { label: "Schedule", href: "#agenda" },
            { label: "Passes", href: "#passes" },
          ]}
          className="border-none bg-transparent [--surface-elevated:#f9f7ec] [--surface:#f9f7ec] [--foreground:#201647] [--muted-foreground:#201647] [&_a:hover]:underline"
        />
      </div>
      <section className="mx-auto grid max-w-7xl @2xl:grid-cols-[6fr_5fr]">
        <div className="flex min-w-0 flex-col items-start justify-center gap-6 bg-[#4024a5] p-7 text-white @2xl:p-12">
          <p className="font-mono text-sm uppercase tracking-wider">
            Independent design festival
          </p>
          <h1 className="break-words text-[clamp(3rem,8cqw,7rem)] font-semibold leading-[.95] tracking-tighter">
            {title}
          </h1>
          <p className="break-words text-lg">
            {date}
            <br />
            {address}
          </p>
          <a
            className="inline-flex items-center gap-4 rounded-full bg-[#e9ff65] px-6 py-3 font-medium text-[#201647]"
            href="#passes"
          >
            Choose a pass <ArrowUpRight size={18} />
          </a>
        </div>
        <div className="grid min-h-56 grid-cols-2 overflow-hidden bg-[#ff95be]">
          {["#ff95be", "#e9ff65", "#ff5a32", "#201647"].map((color, i) => (
            <div
              key={color}
              className="grid place-items-center overflow-hidden"
              style={{ background: color }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className="w-full max-w-72 motion-safe:transition-transform motion-safe:duration-700 motion-safe:hover:rotate-45"
              >
                {Array.from({ length: 12 }, (_, j) => (
                  <rect
                    key={j}
                    x="86"
                    y="4"
                    rx={i % 2 ? 0 : 14}
                    width="28"
                    height={i === 2 ? 65 : 96}
                    fill={["#4024a5", "#201647", "#f9f7ec", "#ff95be"][i]}
                    transform={`rotate(${30 * j} 100 100)`}
                  />
                ))}
                <circle
                  cx="100"
                  cy="100"
                  r={i === 2 ? 25 : 15}
                  fill={i === 2 ? "#201647" : color}
                />
              </svg>
            </div>
          ))}
        </div>
      </section>
      <section
        className="mx-auto max-w-7xl scroll-mt-16 px-6 py-12"
        id="speakers"
      >
        <h2 className="mb-7 text-4xl font-semibold tracking-tight">On stage</h2>
        <div className="grid gap-6 @2xl:grid-cols-3">
          {speakers.map(([name, role, talk], i) => (
            <div key={name} className="border-t border-current pt-4">
              <p className="font-mono text-xs">
                0{i + 1} / {role}
              </p>
              <h3 className="my-2 text-2xl font-bold">{name}</h3>
              <p>{talk}</p>
            </div>
          ))}
        </div>
      </section>
      <div className="scroll-mt-16" id="agenda">
        <EventSchedule
          title="Festival schedule"
          location={address}
          days={[
            {
              date: "Day one",
              events: [
                { time: "10:00", title: speakers[0][2], host: speakers[0][0] },
                { time: "14:00", title: speakers[1][2], host: speakers[1][0] },
              ],
            },
            {
              date: "Day two",
              events: [
                { time: "10:30", title: speakers[2][2], host: speakers[2][0] },
                { time: "15:00", title: "Print swap", host: "All attendees" },
              ],
            },
          ]}
        />
      </div>
      <section id="passes" className="scroll-mt-16 bg-[#e9ff65] px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6">
          <h2 className="text-3xl font-bold tracking-tight">Festival passes</h2>
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Pass duration"
          >
            {[false, true].map((both) => (
              <Button
                variant="ghost"
                key={String(both)}
                type="button"
                aria-pressed={full === both}
                onClick={() => setFull(both)}
                className="h-auto max-w-full shrink whitespace-normal text-inherit hover:bg-black/5 rounded-full border border-[#201647] px-4 py-3 aria-pressed:bg-[#201647] aria-pressed:text-white motion-safe:transition-colors"
              >
                {both ? "Both days / £95" : "Day one / £55"}
              </Button>
            ))}
          </div>
          {email && (
            <a
              className="font-bold underline underline-offset-4"
              href={`mailto:${email}?subject=${encodeURIComponent(full ? "Two-day festival pass" : "Day one festival pass")}`}
            >
              Request a pass
            </a>
          )}
        </div>
      </section>
      <MinimalFooter
        brand={brand}
        copyright={address}
        links={[{ label: "Back to top", href: "#conference-top" }]}
        className="border-0 bg-[#201647] [--foreground:#fff] [--muted-foreground:var(--foreground)]"
      />
    </div>
  );
}
