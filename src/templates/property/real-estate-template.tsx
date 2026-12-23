"use client";
import { MinimalNavbar } from "@/components/navigation/minimal-navbar";
import { MinimalFooter } from "@/components/navigation/minimal-footer";
import { Button } from "@/components/ui/button";

import { useState } from "react";
import { ArrowUpRight, House } from "lucide-react";

const listings = [
  {
    name: "Juniper House",
    area: "East Ridge",
    beds: 3,
    size: "1,860",
    price: "$825,000",
    sky: "#b9d2da",
    wall: "#fff1db",
    wood: "#92573b",
    note: "A sheltered courtyard connects the kitchen to a private garden.",
  },
  {
    name: "The Lookout",
    area: "Lake District",
    beds: 2,
    size: "1,420",
    price: "$640,000",
    sky: "#ebbf9a",
    wall: "#f2d5aa",
    wood: "#67483c",
    note: "Floor-to-ceiling windows frame the lake from the upper living room.",
  },
  {
    name: "Slate Lodge",
    area: "Pine Valley",
    beds: 4,
    size: "2,320",
    price: "$975,000",
    sky: "#b1c2bd",
    wall: "#c9c8b6",
    wood: "#4a4439",
    note: "A cedar-lined studio and a long terrace look out over the hillside.",
  },
];

function Villa({ index }: { index: number }) {
  const home = listings[index];
  return (
    <svg
      aria-hidden="true"
      className="block size-full"
      viewBox="0 0 660 490"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width="660" height="490" fill={home.sky} />
      <circle cx={510 - 165 * index} cy="105" r="60" fill="#ffedbf" />
      <path d="M0 124L155 209 313 122 483 218 660 137V490H0" fill="#84998a" />
      <path d="M0 241L102 174 224 285 509 198 660 248V490H0" fill="#4a645a" />
      <path d="M0 355H660V490H0" fill="#83925c" />
      <g transform={index === 1 ? "translate(660 0) scale(-1 1)" : undefined}>
        <path d="M89 250L407 224 604 266V396H89" fill={home.wall} />
        <path d="M89 250L407 224V395H89" fill={home.wood} />
        <path d="M116 271L359 260V396H116Z" fill="#233d3b" />
        <path d="M116 271L359 260 116 367Z" fill="#49645d" />
        {[157, 198, 239, 280, 321].map((x) => (
          <path key={x} d={`M${x} 265V396`} stroke="#152c27" strokeWidth="6" />
        ))}
        <path
          d="M197 145L447 119 578 165V255L447 245 197 258Z"
          fill={home.wall}
        />
        <path d="M447 119L578 165V255L447 245Z" fill={home.wood} />
        <path d="M220 167L428 148V234L220 244Z" fill="#294340" />
        {[259, 299, 339, 379].map((x) => (
          <path
            key={x}
            d={`M${x} 155V246`}
            stroke={home.wall}
            strokeWidth="5"
          />
        ))}
        <path d="M68 250L449 228 621 260V276L449 247 68 269Z" fill="#172f2a" />
        <path d="M68 250L449 228V245L68 267Z" fill={home.wall} />
        <path d="M465 280L536 288V396H465Z" fill={home.wood} />
        <path d="M75 393H616L660 423H29Z" fill="#dbcab2" />
        <path d="M440 423H533L462 490H310Z" fill="#f4e4c7" />
      </g>
      {[27, 69, 615, 648].map((x, i) => (
        <g key={x}>
          <path d={`M${x} 399V176`} stroke="#493521" strokeWidth="7" />
          <ellipse
            cx={x}
            cy={193 + i * 25}
            rx={31 - i * 2}
            ry={151 - i * 13}
            fill={i % 2 ? "#29483d" : "#17382f"}
          />
        </g>
      ))}
      <path
        d="M0 390Q130 386 266 490H0ZM660 362Q587 385 550 490H660"
        fill="#29483d"
      />
    </svg>
  );
}

export interface RealEstateTemplateProps {
  brand?: string;
  title?: string;
  email?: string;
}
export function RealEstateTemplate({
  brand = "Grove & Co.",
  title = "Find room to breathe.",
  email = "viewings@example.com",
}: RealEstateTemplateProps) {
  const [index, choose] = useState(0);
  const home = listings[index];
  return (
    <div className="@container w-full bg-[#f6f4ed] text-[#193b31]">
      <div id="real-estate-top">
        <MinimalNavbar
          brand={brand}
          brandHref="#real-estate-top"
          brandIcon={<House className="shrink-0" aria-hidden="true" />}
          brandClassName="font-serif text-2xl font-normal"
          links={[
            { label: "Homes", href: "#properties" },
            { label: "Book a viewing", href: "#viewing" },
          ]}
          className="border-none bg-transparent [--surface-elevated:#f6f4ed] [--surface:#f6f4ed] [--foreground:#193b31] [--muted-foreground:#193b31] [&_a:hover]:underline"
        />
      </div>
      <section className="mx-auto grid max-w-7xl items-center gap-6 px-6 pb-10 pt-6 @3xl:grid-cols-[2fr_3fr] @3xl:py-14">
        <div className="min-w-0 break-words">
          <p className="text-xs font-semibold uppercase tracking-[.2em]">
            Independent property advisors
          </p>
          <h1 className="my-6 font-serif text-[clamp(3rem,7cqw,6.5rem)] leading-[.98] tracking-tight">
            {title}
          </h1>
          <p className="max-w-sm leading-7">
            A small collection of homes selected for natural light, thoughtful
            layouts and a connection to the outdoors.
          </p>
          <a
            href="#properties"
            className="mt-7 inline-flex items-center gap-4 rounded-full bg-[#193b31] px-6 py-3 text-white"
          >
            Browse homes <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="aspect-[660/490] overflow-hidden rounded-t-[36%]">
          <Villa index={0} />
        </div>
      </section>
      <section
        id="properties"
        className="mx-auto max-w-7xl scroll-mt-16 border-t border-[#193b31]/25 px-6 py-10"
      >
        <h2 className="mb-5 font-serif text-4xl">Available homes</h2>
        <div className="grid gap-4 @2xl:grid-cols-3">
          {listings.map((item, i) => (
            <Button
              variant="ghost"
              type="button"
              key={item.name}
              aria-pressed={index === i}
              onClick={() => choose(i)}
              className="h-auto max-w-full shrink whitespace-normal text-inherit hover:bg-black/5 block p-0 group min-w-0 overflow-hidden rounded-xl border border-[#193b31]/20 text-left aria-pressed:ring-2 aria-pressed:ring-[#193b31]"
            >
              <div className="aspect-[2/1] overflow-hidden">
                <div className="size-full motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105">
                  <Villa index={i} />
                </div>
              </div>
              <span className="block p-4">
                <span className="block font-serif text-2xl">{item.name}</span>
                <span className="text-sm">
                  {item.area} &middot; {item.price}
                </span>
              </span>
            </Button>
          ))}
        </div>
        <div
          id="viewing"
          className="mt-6 flex scroll-mt-16 flex-wrap items-center justify-between gap-5 rounded-xl bg-[#193b31] p-6 text-white"
        >
          <div aria-live="polite" className="min-w-0">
            <h3 className="font-semibold">
              {home.name} &middot; {home.beds} bedrooms &middot; {home.size} sq
              ft
            </h3>
            <p className="mt-2 text-sm text-white/80">{home.note}</p>
          </div>
          {email ? (
            <a
              className="rounded-full bg-[#efdfa9] px-5 py-3 text-[#193b31]"
              href={`mailto:${email}?subject=${encodeURIComponent("Viewing: " + home.name)}`}
            >
              Request a viewing
            </a>
          ) : (
            <p>Viewing requests are closed.</p>
          )}
        </div>
      </section>
      <MinimalFooter
        brand={brand}
        copyright={email}
        links={[{ label: "Back to top", href: "#real-estate-top" }]}
        className="border-0 bg-[#e6e7dc] [--foreground:#193b31] [--muted-foreground:var(--foreground)]"
      />
    </div>
  );
}
