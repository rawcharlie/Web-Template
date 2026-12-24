"use client";
import { useState, useId } from "react";
const finishes = [
  { name: "Cobalt", color: "#304dc6" },
  { name: "Clay", color: "#c35232" },
  { name: "Graphite", color: "#353638" },
];
export function ProductShowcase({
  brand = "Mono",
  email = "hello@example.com",
  title = "Pocket One",
  description = "A compact wireless speaker with a woven grille, aluminum controls and 16 hours of playback.",
  colors = finishes,
}: {
  brand?: string;
  email?: string;
  title?: string;
  description?: string;
  colors?: typeof finishes;
}) {
  const [selected, set] = useState(0),
    [angle, rotate] = useState(18),
    id = useId();
  const list = colors.length ? colors : finishes,
    finish = list[selected % list.length];
  return (
    <div className="min-h-screen bg-[#edece8] p-[4vw] text-[#22221f]">
      <header className="flex items-center justify-between border-b border-black/20 pb-5">
        <strong className="text-3xl font-black tracking-tighter">
          {brand}•
        </strong>
        <span className="text-sm">Portable audio</span>
      </header>
      <div className="mx-auto grid max-w-7xl items-center gap-10 py-10 md:grid-cols-[1.2fr_1fr]">
        <div className="text-center">
          <svg
            viewBox="0 0 500 460"
            className="mx-auto w-full max-w-xl"
            role="img"
            aria-label={finish.name + " speaker"}
          >
            <defs>
              <pattern
                id={id + "dots"}
                width="7"
                height="7"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="3" cy="3" r="2.1" fill="#000" opacity=".55" />
              </pattern>
              <linearGradient id={id + "shade"}>
                <stop stopColor="#fff" stopOpacity=".32" />
                <stop offset=".35" stopOpacity="0" />
                <stop offset="1" stopOpacity=".46" />
              </linearGradient>
            </defs>
            <ellipse
              cx="250"
              cy="398"
              rx="149"
              ry="15"
              fill="black"
              opacity=".17"
              style={{ filter: "blur(9px)" }}
            />
            <g
              transform={"rotate(" + angle + " 250 230)"}
              fill={finish.color}
              className="motion-safe:transition-colors"
            >
              <rect x="93" y="65" width="330" height="330" rx="90" />
              <rect
                x="93"
                y="65"
                width="330"
                height="330"
                rx="90"
                fill={"url(#" + id + "shade)"}
              />
              <rect
                x="78"
                y="62"
                width="322"
                height="322"
                rx="87"
                stroke="white"
                strokeOpacity=".3"
                strokeWidth="3"
              />
              <rect
                x="87"
                y="71"
                width="304"
                height="304"
                rx="80"
                fill={"url(#" + id + "dots)"}
              />
              <rect
                x="214"
                y="110"
                width="50"
                height="225"
                rx="25"
                fill="#222"
              />
              <path
                d="M227 145H251M239 133V157M227 299H251M232 210L250 222 232 234Z"
                stroke="white"
                strokeWidth="3"
                strokeLinejoin="round"
                fill="white"
              />
              <circle cx="239" cy="184" r="3" fill="#bcff95" />
            </g>
          </svg>
          <label className="inline-flex items-center gap-4 text-sm">
            Rotate{" "}
            <input
              className="accent-black"
              type="range"
              min="-90"
              max="90"
              value={angle}
              onChange={(e) => rotate(Number(e.target.value))}
            />
            {angle}°
          </label>
        </div>
        <section>
          <h1 className="text-[clamp(3.6rem,7vw,8rem)] font-semibold leading-[.92] tracking-[-.07em]">
            {title}
          </h1>
          <p className="my-7 max-w-sm text-lg">{description}</p>
          <fieldset>
            <legend>Finish · {finish.name}</legend>
            <div className="my-5 flex gap-4">
              {list.map((c, i) => (
                <button
                  key={c.name}
                  className="size-11 rounded-full outline-offset-4 aria-pressed:outline-2"
                  style={{ background: c.color }}
                  aria-label={c.name}
                  aria-pressed={selected === i}
                  onClick={() => set(i)}
                />
              ))}
            </div>
          </fieldset>
          <a
            className="mt-5 inline-block rounded-full bg-black px-8 py-4 text-white"
            href={
              "mailto:" +
              email +
              "?subject=" +
              encodeURIComponent(title + " in " + finish.name)
            }
          >
            Ask about availability ↗
          </a>
        </section>
      </div>
    </div>
  );
}
