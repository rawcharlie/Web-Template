"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

export interface EventScheduleProps {
  title: string;
  location: string;
  days: {
    date: string;
    events: { time: string; title: string; host: string; href?: string }[];
  }[];
}

export function EventSchedule({ title, location, days }: EventScheduleProps) {
  const [selected, select] = useState(0);
  const index = days[selected] ? selected : 0;
  if (!days.length) return null;
  return (
    <section className="@container w-full bg-surface-elevated text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-10 @2xl:p-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-5">
          <div className="min-w-0 break-words">
            <h2 className="text-3xl font-semibold tracking-tight @lg:text-4xl">
              {title}
            </h2>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={16} aria-hidden="true" className="shrink-0" />
              <span className="min-w-0">{location}</span>
            </p>
          </div>
          {days.length > 1 && (
            <div
              role="group"
              aria-label="Schedule date"
              className="flex flex-wrap gap-2"
            >
              {days.map((day, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={i === index}
                  onClick={() => select(i)}
                  className="min-h-11 min-w-0 break-words rounded-full border border-border-strong px-4 py-2 text-sm font-medium hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground motion-safe:transition-colors"
                >
                  {day.date}
                </button>
              ))}
            </div>
          )}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3
            className={
              days.length > 1 ? "sr-only" : "mb-4 text-sm font-semibold"
            }
          >
            {days[index].date}
          </h3>
          <ul
            key={index}
            className="divide-y divide-border border-y border-border motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
          >
            {days[index].events.map((event, i) => (
              <li
                key={i}
                className="grid min-w-0 items-center gap-2 break-words py-5 @xl:grid-cols-[7rem_1fr_auto] @xl:gap-5"
              >
                <span className="text-sm font-medium tabular-nums text-primary">
                  {event.time}
                </span>
                <div className="min-w-0">
                  <h4 className="text-lg font-semibold">{event.title}</h4>
                  <p className="text-sm text-muted-foreground">{event.host}</p>
                </div>
                {event.href && (
                  <a
                    href={event.href}
                    className="group inline-flex min-h-10 items-center gap-2 text-sm font-semibold hover:underline"
                  >
                    Details<span className="sr-only"> for {event.title}</span>
                    <ArrowUpRight
                      size={17}
                      aria-hidden="true"
                      className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
                    />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
