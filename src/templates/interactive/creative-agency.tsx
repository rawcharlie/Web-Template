"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
const offerings = [
  {
    label: "Brand strategy",
    headline: "Find your voice.",
    detail:
      "Positioning workshops, naming and a voice guide for teams bringing a new idea to market.",
  },
  {
    label: "Visual identity",
    headline: "Make it yours.",
    detail:
      "A recognizable mark, type system and art direction that carry across physical and digital spaces.",
  },
  {
    label: "Digital design",
    headline: "Bring it online.",
    detail:
      "From the first wireframe to a working website, with responsive layouts and custom interactions.",
  },
];
export function CreativeAgency({
  brand = "Relay",
  email = "hello@example.com",
  services = offerings,
}: {
  brand?: string;
  email?: string;
  services?: typeof offerings;
}) {
  const [active, set] = useState(0),
    reduce = useReducedMotion();
  const list = services.length ? services : offerings,
    service = list[active % list.length];
  return (
    <div className="flex min-h-screen flex-col justify-between gap-12 overflow-hidden bg-[#171717] p-[5vw] text-[#f4f2e9]">
      <header className="flex items-center justify-between border-b border-white/30 pb-5">
        <b className="text-3xl tracking-tighter">{brand}®</b>
        <a href={"mailto:" + email}>Contact ↗</a>
      </header>
      <div className="grid items-center gap-8 md:grid-cols-[1.5fr_1fr]">
        <section aria-live="polite">
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-[#cefc45]">
            Independent design studio
          </p>
          <motion.h1
            key={service.label}
            initial={reduce ? false : { y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-[clamp(3.75rem,11vw,12rem)] font-semibold leading-[.86] tracking-[-.08em]"
          >
            {service.headline}
          </motion.h1>
          <p className="my-8 max-w-md text-lg text-white/75">
            {service.detail}
          </p>
          <a
            className="inline-block rounded-full bg-[#cefc45] px-7 py-4 font-semibold text-black hover:bg-white"
            href={
              "mailto:" +
              email +
              "?subject=" +
              encodeURIComponent(service.label + " inquiry")
            }
          >
            Start a project ↗
          </a>
        </section>
        <motion.svg
          aria-hidden="true"
          className="mx-auto w-2/3 md:w-full"
          viewBox="-160 -160 320 320"
          animate={{ rotate: active * 75 }}
          transition={{ duration: reduce ? 0 : 0.75 }}
        >
          {Array.from({ length: 12 }, (_, i) => (
            <g key={i} transform={"rotate(" + i * 30 + ")"}>
              <motion.rect
                x="-26"
                y="-150"
                width="52"
                height="124"
                animate={{
                  rx: [26, 0, 14][active % 3],
                  y: [-150, -126, -135][active % 3],
                }}
                transition={{ duration: reduce ? 0 : 0.5 }}
                fill={["#cefc45", "#ff835b", "#a79afe"][active % 3]}
              />
            </g>
          ))}
        </motion.svg>
      </div>
      <nav aria-label="Services" className="grid gap-4 md:grid-cols-3">
        {list.map((p, i) => (
          <button
            key={p.label}
            aria-pressed={active === i}
            onClick={() => set(i)}
            className="border-t border-white/30 py-4 text-left text-lg hover:text-white aria-pressed:border-[#cefc45] aria-pressed:text-[#cefc45]"
          >
            0{i + 1}　{p.label}
          </button>
        ))}
      </nav>
    </div>
  );
}
