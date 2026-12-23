"use client";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Flower2, ArrowDown } from "lucide-react";

const palettes = [
  {
    name: "Apricot",
    paper: "#f4cfb9",
    petals: ["#e4512f", "#f49a30", "#ffe8bf"],
    detail: "Warm coral, tangerine and soft cream.",
  },
  {
    name: "Peony",
    paper: "#ecd4df",
    petals: ["#a71c4e", "#ee7d9b", "#fff2ef"],
    detail: "Garden pinks with deep berry accents.",
  },
  {
    name: "Meadow",
    paper: "#d4e1c6",
    petals: ["#f9f4db", "#edb726", "#b090cc"],
    detail: "Butter yellow and lilac with white blooms.",
  },
];

function Bouquet({ palette }: { palette: (typeof palettes)[number] }) {
  return (
    <svg viewBox="0 0 460 480" aria-hidden="true" className="w-full">
      <ellipse
        cx="238"
        cy="441"
        rx="133"
        ry="16"
        fill="#243d28"
        opacity=".13"
      />
      {[
        [100, 160],
        [331, 87],
        [365, 222],
        [182, 82],
        [230, 176],
        [138, 235],
        [283, 214],
      ].map(([x, y], i) => (
        <g key={i}>
          <path
            d={`M230 390 Q${x} 256 ${x} ${y}`}
            stroke="#284c33"
            strokeWidth="6"
            fill="none"
          />
          <path
            d={`M212 316 Q${i % 2 ? 30 : 434} ${220 + i * 12} ${i % 2 ? 42 : 419} ${165 + i * 22} Q${i % 2 ? 157 : 328} 195 212 316`}
            fill={i % 2 ? "#446640" : "#243f2b"}
          />
        </g>
      ))}
      <path
        d="M169 294H291C273 348 349 377 287 441H173C111 377 187 348 169 294"
        fill="#1c493f"
      />
      <path
        d="M184 318H277M177 342H286M161 370H300M159 398H302M168 425H292"
        stroke="#b1cba6"
        strokeWidth="3"
      />
      {[
        [100, 160, 0.82],
        [331, 87, 0.75],
        [365, 222, 0.78],
        [182, 82, 0.91],
        [230, 166, 1.1],
        [138, 235, 0.79],
        [283, 226, 0.91],
      ].map(([x, y, s], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) scale(${s}) rotate(${i * 20})`}
        >
          {Array.from({ length: 10 }, (_, j) => (
            <ellipse
              key={j}
              cy="-33"
              rx={i % 2 ? 23 : 16}
              ry="36"
              fill={palette.petals[i % 3]}
              transform={`rotate(${36 * j})`}
            />
          ))}
          <circle r="20" fill={i % 2 ? "#eea327" : "#5c3524"} />
          <circle r="9" fill="#f4cf66" />
        </g>
      ))}
    </svg>
  );
}

export interface FloristTemplateProps {
  brand?: string;
  title?: string;
  email?: string;
  address?: string;
}
export function FloristTemplate({
  brand = "Stem & Story",
  title = "Flowers for the everyday.",
  email = "flowers@example.com",
  address = "46 Garden Street, Bath",
}: FloristTemplateProps) {
  const [color, pick] = useState(0);
  const [large, resize] = useState(false);
  const choice = palettes[color];
  const summary =
    choice.name + " / " + (large ? "Large (£65)" : "Classic (£42)");
  return (
    <div className="@container w-full bg-[#fffaf1] text-[#193f34]">
      <div id="florist-top">
        <MinimalNavbar
          brand={brand}
          brandHref="#florist-top"
          brandIcon={<Flower2 className="shrink-0" aria-hidden="true" />}
          brandClassName="font-serif text-3xl font-normal"
          links={[
            { label: "Bouquets", href: "#bouquet" },
            { label: "Visit us", href: "#visit" },
          ]}
          className="border-none bg-transparent [--surface-elevated:#fffaf1] [--surface:#fffaf1] [--foreground:#193f34] [--muted-foreground:#193f34] [&_a:hover]:underline"
        />
      </div>
      <section className="mx-auto grid max-w-6xl items-center gap-8 px-6 pb-10 pt-6 @2xl:grid-cols-2">
        <div className="min-w-0 break-words">
          <p className="font-mono text-xs uppercase tracking-[.18em]">
            Seasonal flower studio
          </p>
          <h1 className="my-6 font-serif text-[clamp(3rem,7cqw,6rem)] leading-[.98] tracking-tight">
            {title}
          </h1>
          <p className="mb-6 max-w-sm leading-7">
            Hand-tied bouquets made in small batches with the best stems from
            this week’s market.
          </p>
          <a
            href="#bouquet"
            className="inline-flex items-center gap-3 rounded-full bg-[#193f34] px-6 py-3 text-white"
          >
            Choose your flowers <ArrowDown size={16} />
          </a>
        </div>
        <div
          className="overflow-hidden rounded-t-full motion-safe:transition-colors motion-safe:duration-500"
          style={{ backgroundColor: choice.paper }}
        >
          <div
            key={color}
            className="motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-500"
          >
            <Bouquet palette={choice} />
          </div>
        </div>
      </section>
      <section id="bouquet" className="scroll-mt-16 bg-[#f0eddd]">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 @2xl:grid-cols-2">
          <div className="min-w-0">
            <h2 className="font-serif text-4xl">The market bunch</h2>
            <div
              className="my-5 flex flex-wrap gap-2"
              role="group"
              aria-label="Flower palette"
            >
              {palettes.map((palette, i) => (
                <Button
                  variant="ghost"
                  type="button"
                  key={palette.name}
                  aria-pressed={i === color}
                  onClick={() => pick(i)}
                  className="h-auto max-w-full shrink whitespace-normal text-inherit hover:bg-black/5 inline-flex items-center gap-2 rounded-full border border-[#193f34]/30 px-4 py-2.5 text-sm aria-pressed:bg-[#193f34] aria-pressed:text-white"
                >
                  <span className="flex -space-x-2">
                    {palette.petals.map((petal) => (
                      <span
                        key={petal}
                        className="size-4 rounded-full border border-white"
                        style={{ background: petal }}
                      />
                    ))}
                  </span>
                  {palette.name}
                </Button>
              ))}
            </div>
            <p>{choice.detail}</p>
            <div
              role="group"
              aria-label="Bouquet size"
              className="mt-5 flex flex-wrap gap-3"
            >
              {[false, true].map((big) => (
                <Button
                  variant="ghost"
                  type="button"
                  key={String(big)}
                  className="h-auto max-w-full shrink whitespace-normal text-inherit hover:bg-black/5 rounded-lg border border-[#193f34]/30 px-4 py-3 aria-pressed:border-[#193f34] aria-pressed:ring-1 aria-pressed:ring-[#193f34]"
                  aria-pressed={big === large}
                  onClick={() => resize(big)}
                >
                  {big ? "Large · £65" : "Classic · £42"}
                </Button>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-[#fffaf1] p-6">
            <h3 aria-live="polite" className="font-serif text-2xl">
              {summary}
            </h3>
            <p className="my-3 text-sm leading-6">
              Send us your preferred pickup day. We’ll confirm availability and
              the exact blooms by email.
            </p>
            {email && (
              <a
                className="inline-block rounded-full bg-[#193f34] px-5 py-3 text-white"
                href={`mailto:${email}?subject=${encodeURIComponent("Bouquet request: " + summary)}`}
              >
                Email a request
              </a>
            )}
          </div>
        </div>
      </section>
      <div id="visit">
        <MinimalFooter
          brand={brand}
          copyright={address + " | Tue to Sat, 10 am to 5 pm"}
          links={[{ label: "Back to top", href: "#florist-top" }]}
          className="border-0 bg-[#193f34] [--foreground:#fff] [--muted-foreground:var(--foreground)]"
        />
      </div>
    </div>
  );
}
