"use client";
import { useId, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  directions,
  directionNames,
  type DirectionName,
} from "@/studio/directions";

const samples: Record<DirectionName, [string, string, string]> = {
  Cinematic: ["FIELD FILMS", "Last light", "in the valley."],
  Editorial: ["THE JOURNAL", "A study", "in form."],
  Bold: ["POSTER CLUB", "TURN", "IT UP."],
  Glass: ["PRISM LABS", "A clearer", "perspective."],
  Luxury: ["MAISON VALE", "The atelier", "collection."],
  Minimal: ["WORKS / 01", "Space to", "think."],
  SaaS: ["SIGNAL", "Every metric.", "One view."],
  Corporate: ["NORTH PARTNERS", "Strategy", "in practice."],
};

function Artwork({ name }: { name: DirectionName }) {
  const id = useId().replaceAll(":", "");
  const ink = directions[name].settings.primary;
  const steps = Array.from({ length: 12 }, (_, i) => i);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 260"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-y-0 right-0 h-full w-[48%]"
    >
      <defs>
        <linearGradient id={id} x2="1" y2="1">
          <stop stopColor={name === "Cinematic" ? "#f8ab94" : "#fff"} />
          <stop offset="1" stopColor={ink} />
        </linearGradient>
      </defs>
      {name === "Cinematic" ? (
        <>
          <circle cx="143" cy="97" r="66" fill={"url(#" + id + ")"} />
          {steps.map((i) => (
            <path
              key={i}
              fill={"hsl(" + (259 - i) + " 48% " + (60 - i * 4) + "%)"}
              d={
                "M0 " +
                (167 + i * 10) +
                " Q58 " +
                (68 + i * 23) +
                " 121 " +
                (139 + i * 10) +
                " T260 " +
                (89 + i * 13) +
                " V280 H0Z"
              }
            />
          ))}
          <path
            d="M95 64l7 3 5-6m-26 18 5 2 4-4"
            stroke="#27183d"
            strokeWidth="2"
            fill="none"
          />
        </>
      ) : name === "Glass" ? (
        steps
          .slice(0, 5)
          .map((i) => (
            <rect
              key={i}
              x={40 + 12 * i}
              y={35 + 14 * i}
              width="126"
              height="126"
              rx="28"
              fill={"url(#" + id + ")"}
              fillOpacity=".58"
              stroke="white"
              transform="rotate(-25 120 130)"
            />
          ))
      ) : name === "Luxury" ? (
        steps.map((i) => (
          <path
            key={i}
            fill="none"
            stroke={ink}
            strokeWidth="1.2"
            d={`M${30 + i * 6} 265 V100 a${94 - i * 6} ${94 - i * 6} 0 0 1 ${188 - i * 12} 0 V265`}
          />
        ))
      ) : name === "Editorial" ? (
        <>
          <rect x="42" y="28" width="155" height="205" fill={ink} />
          <circle cx="119" cy="110" r="62" fill="#f3c09c" />
          <path d="M18 234L112 79l106 155" fill="#292621" />
          <path d="M100 234l55-94 65 94" fill="#f5e6db" />
        </>
      ) : name === "SaaS" ? (
        <>
          <rect x="24" y="56" width="192" height="148" rx="20" fill="white" />
          {[32, 56, 28, 66, 52, 95, 113].map((v, i) => (
            <rect
              key={i}
              x={40 + 23 * i}
              y={185 - v}
              width="14"
              height={v}
              rx="5"
              fill={ink}
              opacity={0.3 + i * 0.11}
            />
          ))}
        </>
      ) : name === "Corporate" ? (
        steps.map((i) => (
          <path
            key={i}
            d={`M${16 + i * 19} 265v-${60 + i * 16}l15 -9V265Z`}
            fill={ink}
            opacity={0.35 + i * 0.054}
          />
        ))
      ) : name === "Bold" ? (
        <g className="origin-center motion-safe:animate-[spin_28s_linear_infinite]">
          {steps.map((i) => (
            <rect
              key={i}
              x="102"
              y="14"
              width="36"
              height="232"
              transform={`rotate(${i * 15} 120 130)`}
              fill={ink}
            />
          ))}
          <circle cx="120" cy="130" r="36" fill="#fef08a" />
        </g>
      ) : (
        <>
          {steps.map((i) => (
            <circle
              key={i}
              cx={115 + i * 4}
              cy={130 - i * 3}
              r={99 - i * 6}
              stroke={ink}
              fill="none"
              strokeWidth="1.7"
            />
          ))}
        </>
      )}
    </svg>
  );
}

export function StylePreview() {
  const [name, setName] = useState<DirectionName>("Cinematic");
  const s = directions[name].settings;
  const [label, first, last] = samples[name];
  const index = directionNames.indexOf(name);
  const move = (by: number) =>
    setName(
      directionNames[
        (index + by + directionNames.length) % directionNames.length
      ],
    );
  return (
    <div className="relative min-w-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs font-medium">
        <label htmlFor="demo-style">Live style preview</label>
        <div className="flex items-center gap-1">
          <button
            type="button"
            className="grid size-8 place-items-center rounded-lg hover:bg-muted"
            aria-label="Previous style"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={15} />
          </button>
          <select
            id="demo-style"
            value={name}
            onChange={(e) => setName(e.target.value as DirectionName)}
            className="rounded-lg border border-border bg-surface p-2"
          >
            {directionNames.map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
          <button
            type="button"
            className="grid size-8 place-items-center rounded-lg hover:bg-muted"
            aria-label="Next style"
            onClick={() => move(1)}
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>
      <div
        className="relative isolate flex min-h-64 flex-col items-start justify-between overflow-hidden p-5 transition-colors sm:p-6"
        style={{
          background: s.dark ? "#130e2a" : s.secondary,
          color: s.dark ? "white" : "#161618",
        }}
      >
        <Artwork name={name} />
        <span className="relative font-mono text-[10px] tracking-[.19em]">
          {label}
        </span>
        <p
          aria-live="polite"
          className="relative my-6 text-[clamp(1.6rem,3.3vw,3.2rem)] leading-none tracking-tight"
          style={{
            fontFamily: s.heading,
            fontWeight: name === "Luxury" || name === "Editorial" ? 400 : 800,
            fontStyle: name === "Editorial" ? "italic" : "normal",
          }}
        >
          {first}
          <br />
          {last}
        </p>
        <Link
          href={"/sections?style=" + name}
          className="relative px-4 py-2.5 text-xs font-semibold text-white shadow-sm"
          style={{ background: s.primary, borderRadius: s.radius }}
        >
          Explore {name} sections →
        </Link>
      </div>
    </div>
  );
}
