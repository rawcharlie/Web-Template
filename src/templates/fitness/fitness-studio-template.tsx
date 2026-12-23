"use client";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { ArrowDown, Zap } from "lucide-react";

const sessions = [
  {
    day: "Monday",
    classes: [
      ["07:00", "Power", "Sam"],
      ["18:30", "Endurance", "Jay"],
    ],
  },
  {
    day: "Wednesday",
    classes: [
      ["08:30", "Foundations", "Jay"],
      ["17:00", "Power", "Nia"],
    ],
  },
  {
    day: "Friday",
    classes: [
      ["07:30", "Endurance", "Nia"],
      ["16:30", "Foundations", "Sam"],
    ],
  },
];
export interface FitnessStudioTemplateProps {
  brand?: string;
  title?: string;
  email?: string;
  address?: string;
}
export function FitnessStudioTemplate({
  brand = "Pace Club",
  title = "Ride together.",
  email = "ride@example.com",
  address = "18 Mill Lane, Bristol",
}: FitnessStudioTemplateProps) {
  const [day, setDay] = useState(0);
  const [slot, select] = useState(0);
  const selected = sessions[day];
  const [time, session] = selected.classes[slot];
  return (
    <div className="@container w-full bg-[#131316] text-[#faf8ee]">
      <div id="fitness-studio-top">
        <MinimalNavbar
          brand={brand}
          brandHref="#fitness-studio-top"
          brandIcon={
            <Zap
              className="shrink-0 fill-[#ff642d] text-[#ff642d]"
              aria-hidden="true"
            />
          }
          brandClassName="text-xl font-black uppercase italic"
          links={[
            { label: "Classes", href: "#rides" },
            { label: "Timetable", href: "#timetable" },
          ]}
          className="border-none bg-transparent [--surface-elevated:#131316] [--surface:#131316] [--foreground:#faf8ee] [--muted-foreground:#faf8ee] [&_a:hover]:underline"
        />
      </div>
      <section className="relative isolate grid min-h-[26rem] items-center overflow-hidden bg-[#ff642d] text-[#131316]">
        <svg
          aria-hidden="true"
          className="absolute right-0 -z-10 h-full w-[43%] opacity-20 @3xl:opacity-100"
          viewBox="0 0 640 440"
          preserveAspectRatio="xMidYMid slice"
        >
          {Array.from({ length: 20 }, (_, i) => (
            <ellipse
              key={i}
              cx={495 + i * 6}
              cy="220"
              rx={290 - i * 10}
              ry={260 - i * 10}
              fill="none"
              stroke="#151419"
              strokeWidth={3 + i * 0.38}
              transform="skewX(-12)"
            />
          ))}
          <path d="M512 0L300 243H418L336 440 580 180H464Z" fill="#fff0d5" />
        </svg>
        <div className="mx-auto w-full max-w-7xl p-6 @2xl:p-12">
          <p className="font-mono text-sm font-bold uppercase tracking-widest">
            Indoor cycling studio
          </p>
          <h1 className="my-6 max-w-[8em] break-words text-[clamp(3rem,7.8cqw,7rem)] font-black uppercase italic leading-[.9] tracking-tighter">
            {title}
          </h1>
          <a
            href="#timetable"
            className="inline-flex items-center gap-4 rounded-full bg-[#131316] px-6 py-3 font-semibold text-white"
          >
            Find a class <ArrowDown size={18} />
          </a>
        </div>
      </section>
      <section
        id="rides"
        className="mx-auto grid max-w-7xl scroll-mt-16 gap-6 px-6 py-10 @2xl:grid-cols-3"
      >
        {["Foundations", "Power", "Endurance"].map((name, i) => (
          <div key={name} className="border-t border-white/30 pt-4">
            <p className="font-mono text-sm text-[#ff895f]">
              {[30, 45, 60][i]} MIN
            </p>
            <h2 className="my-2 text-2xl font-bold">{name}</h2>
            <p className="text-sm text-white/75">
              {
                [
                  "Learn the bike setup and ride at your own pace.",
                  "Short sprints and climbs with recovery intervals.",
                  "Longer steady efforts in a group ride.",
                ][i]
              }
            </p>
          </div>
        ))}
      </section>
      <section
        id="timetable"
        className="scroll-mt-16 bg-[#f6f3ec] text-[#131316]"
      >
        <div className="mx-auto max-w-7xl px-6 py-10">
          <h2 className="text-3xl font-black uppercase italic">Weekly rides</h2>
          <div
            className="my-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Training day"
          >
            {sessions.map((s, i) => (
              <Button
                variant="ghost"
                type="button"
                key={s.day}
                aria-pressed={i === day}
                onClick={() => {
                  setDay(i);
                  select(0);
                }}
                className="h-auto max-w-full shrink whitespace-normal text-inherit hover:bg-black/5 rounded-full border border-black/30 px-4 py-2.5 text-sm font-semibold aria-pressed:bg-[#131316] aria-pressed:text-white motion-safe:transition-colors"
              >
                {s.day}
              </Button>
            ))}
          </div>
          <div className="grid gap-3 @lg:grid-cols-2">
            {selected.classes.map(([hour, name, coach], i) => (
              <Button
                variant="ghost"
                type="button"
                key={hour}
                aria-pressed={slot === i}
                onClick={() => select(i)}
                className="h-auto max-w-full shrink whitespace-normal text-inherit hover:bg-black/5 flex flex-wrap items-center justify-between gap-3 border-2 border-black/15 p-5 text-left aria-pressed:border-[#131316] aria-pressed:bg-[#ffcfb9] motion-safe:transition-colors"
              >
                <strong>
                  {hour} &middot; {name}
                </strong>
                <span>Coach {coach}</span>
              </Button>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p aria-live="polite">
              {selected.day} at {time} &middot; {session}
            </p>
            {email && (
              <a
                className="rounded-full bg-[#131316] px-5 py-3 text-white"
                href={`mailto:${email}?subject=${encodeURIComponent(selected.day + " " + time + " " + session + " ride")}`}
              >
                Ask about a spot
              </a>
            )}
          </div>
        </div>
      </section>
      <MinimalFooter
        brand={brand}
        copyright={address}
        links={[{ label: "Back to top", href: "#fitness-studio-top" }]}
        className="border-0 bg-[#131316] [--foreground:#fff] [--muted-foreground:var(--foreground)]"
      />
    </div>
  );
}
