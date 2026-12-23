"use client";

import { useState } from "react";
import { ChevronsLeftRight } from "lucide-react";

export interface ComparisonSliderProps {
  before?: string;
  after?: string;
  beforeLabel?: string;
  afterLabel?: string;
  label?: string;
}

function Landscape({ night }: { night: boolean }) {
  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      viewBox="0 0 480 256"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="480" height="256" fill={night ? "#1d2355" : "#ffbe92"} />
      <circle
        cx="315"
        cy="91"
        r="67"
        fill={night ? "#a6acff" : "#ffdc96"}
        opacity=".24"
      />
      <circle cx="315" cy="91" r="42" fill={night ? "#dbeafe" : "#fff3bf"} />
      {night &&
        Array.from({ length: 42 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 83) % 480}
            cy={(i * i * 13) % 114}
            r={i % 3 === 0 ? 1.4 : 0.75}
            fill="#fff"
          />
        ))}
      <path
        d="M0 98L65 128 176 34 275 139 354 88 480 144V256H0Z"
        fill={night ? "#5655a4" : "#ee8965"}
      />
      <path
        d="M176 34L149 126 187 104 218 156 275 139Z"
        fill={night ? "#979ce7" : "#ffe2b1"}
      />
      <path
        d="M0 118L88 157 135 129 250 171 391 110 480 151V256H0Z"
        fill={night ? "#313b80" : "#b45251"}
      />
      <path d="M0 159H480V256H0Z" fill={night ? "#555da8" : "#ffbc86"} />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          d={`M${260 + i * 3} ${163 + i * 6}h${85 - i * 5}`}
          stroke={night ? "#b1c9ff" : "#ffeac2"}
          strokeWidth="2"
          opacity=".75"
        />
      ))}
      <path
        d="M0 113Q39 182 212 209L91 224 0 220ZM480 132L442 175 340 196 480 215Z"
        fill={night ? "#162451" : "#76394a"}
      />
      <path
        d="M0 194L163 230 248 237 480 201V256H0Z"
        fill={night ? "#0d1638" : "#41263d"}
      />
    </svg>
  );
}

export function ComparisonSlider({
  before,
  after,
  beforeLabel = "Before",
  afterLabel = "After",
  label = "Compare images",
}: ComparisonSliderProps) {
  const [split, setSplit] = useState(50);
  return (
    <div className="group relative mx-auto aspect-[15/8] w-full max-w-lg overflow-hidden rounded-2xl bg-surface focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
      {[after, before].map((image, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{
            clipPath: i === 1 ? `inset(0 ${100 - split}% 0 0)` : undefined,
            backgroundImage: image
              ? "url(" + JSON.stringify(image) + ")"
              : undefined,
          }}
        >
          {!image && <Landscape night={i === 0} />}
          <span
            className={
              "absolute top-3 rounded-full bg-black/55 px-3 py-1 text-xs font-medium text-white " +
              (i === 1 ? "left-3" : "right-3")
            }
          >
            {i === 1 ? beforeLabel : afterLabel}
          </span>
        </div>
      ))}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 grid w-0.5 -translate-x-1/2 place-items-center bg-white"
        style={{ left: split + "%" }}
      >
        <span className="absolute grid size-10 place-items-center rounded-full bg-white text-slate-900 shadow-lg motion-safe:transition-transform motion-safe:group-hover:scale-110 motion-safe:group-active:scale-90">
          <ChevronsLeftRight size={20} />
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={split}
        dir="ltr"
        aria-label={label}
        aria-valuetext={`${beforeLabel} ${split}%, ${afterLabel} ${100 - split}%`}
        onChange={(event) => setSplit(event.target.valueAsNumber)}
        className="absolute inset-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0"
      />
    </div>
  );
}
