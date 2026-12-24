"use client";
import { useRef, useState } from "react";
const archive = [
  {
    title: "Offset",
    year: "2026",
    caption: "Risograph studies for the International Print Fair.",
    paper: "#e77a48",
    ink: "#321b16",
  },
  {
    title: "Resonance",
    year: "2025",
    caption: "A poster series for the Chamber Orchestra’s winter season.",
    paper: "#afb9ff",
    ink: "#201951",
  },
  {
    title: "Frequency",
    year: "2024",
    caption: "Experimental screen prints for the Signal Festival.",
    paper: "#d4db80",
    ink: "#1d392a",
  },
  {
    title: "Contour",
    year: "2023",
    caption: "A limited edition of topographic book covers.",
    paper: "#282723",
    ink: "#f3d7b6",
  },
];
export function HorizontalPortfolio({
  brand = "Forma",
  email = "hello@example.com",
  title = "Print archive",
  projects = archive,
}: {
  brand?: string;
  email?: string;
  title?: string;
  projects?: typeof archive;
}) {
  const track = useRef<HTMLDivElement>(null);
  const [current, set] = useState(0);
  const list = projects.length ? projects : archive;
  function go(i: number) {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth });
  }
  return (
    <div className="min-h-screen bg-[#f6f4ef] px-[5vw] py-8 text-[#27251f]">
      <header className="flex items-center justify-between border-b border-black pb-5">
        <strong className="font-serif text-3xl italic">{brand}</strong>
        <a href={"mailto:" + email}>Print inquiries ↗</a>
      </header>
      <div className="my-6 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-serif text-[clamp(3rem,7vw,7rem)] leading-none tracking-tighter">
          {title}
        </h1>
        <div className="flex items-center gap-4 font-mono">
          <span aria-live="polite">
            {current + 1} / {list.length}
          </span>
          {[-1, 1].map((d) => (
            <button
              key={d}
              aria-label={d === 1 ? "Next print" : "Previous print"}
              className="size-12 rounded-full border text-2xl hover:bg-black hover:text-white disabled:opacity-30"
              disabled={!list[current + d]}
              onClick={() => go(current + d)}
            >
              {d === 1 ? "→" : "←"}
            </button>
          ))}
        </div>
      </div>
      <div
        role="region"
        aria-label="Prints"
        tabIndex={0}
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          set(Math.round(el.scrollLeft / el.clientWidth));
        }}
        className="flex snap-x snap-mandatory overflow-x-auto motion-safe:scroll-smooth"
      >
        {list.map((p, i) => (
          <article
            key={p.title}
            className="grid w-full shrink-0 snap-start items-end gap-6 pb-5 md:grid-cols-[2.5fr_1fr]"
          >
            <svg
              viewBox="0 0 600 410"
              className="h-[54svh] w-full"
              style={{ background: p.paper }}
              aria-hidden="true"
              preserveAspectRatio="xMidYMid slice"
            >
              {Array.from({ length: 44 }, (_, j) => (
                <ellipse
                  key={j}
                  cx={300 + Math.sin(j / 7) * 70}
                  cy="205"
                  rx={194 - j * 2}
                  ry={58 + i * 10}
                  transform={"rotate(" + (j * (3 + i) + i * 30) + " 300 205)"}
                  stroke={p.ink}
                  strokeWidth="2.3"
                  fill="none"
                />
              ))}
            </svg>
            <div>
              <p className="font-mono text-sm">
                {p.year} / No. 0{i + 1}
              </p>
              <h2 className="my-3 font-serif text-[clamp(2.2rem,4vw,5rem)] tracking-tighter">
                {p.title}
              </h2>
              <p className="max-w-xs">{p.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
