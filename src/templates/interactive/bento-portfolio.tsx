"use client";
import { useRef, useState } from "react";
import { Poster } from "@/sections/portfolio/work-showcase";
const work = [
  {
    title: "Solar Radio",
    category: "Identity",
    note: "A sunrise drawn as a waveform anchors the station’s new identity across record sleeves, studio signage and show artwork.",
  },
  {
    title: "Fold",
    category: "Digital product",
    note: "A modular layout for an independent architecture journal. Readers can fold related plans into a single reading view.",
  },
  {
    title: "Tender",
    category: "Packaging",
    note: "A family of seed packets that uses overlapping leaves to mark the ideal planting season.",
  },
];
export function BentoPortfolio({
  brand = "June Park",
  email = "hello@example.com",
  title = "I design identities and digital products.",
  projects = work,
}: {
  brand?: string;
  email?: string;
  title?: string;
  projects?: typeof work;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, set] = useState(0);
  const list = projects.length ? projects : work,
    item = list[active % list.length];
  return (
    <div className="min-h-screen bg-[#eeede8] p-[4vw] text-[#1b201e]">
      <header className="mx-auto mb-6 flex max-w-6xl items-center justify-between gap-4">
        <strong className="text-2xl tracking-tighter">✳ {brand}</strong>
        <a
          className="rounded-full bg-black px-5 py-3 text-sm text-white"
          href={"mailto:" + email}
        >
          Say hello ↗
        </a>
      </header>
      <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-2 lg:grid-cols-3">
        <section className="flex flex-col justify-between gap-10 rounded-[2rem] bg-white p-8 md:col-span-2">
          <span className="font-mono text-sm">
            ● Available for freelance work
          </span>
          <h1 className="max-w-xl text-[clamp(2.4rem,5vw,5rem)] font-medium leading-[.98] tracking-tighter">
            {title}
          </h1>
        </section>
        {list.map((p, i) => (
          <button
            key={p.title}
            onClick={() => {
              set(i);
              dialog.current?.showModal();
            }}
            className={
              "group relative min-h-72 overflow-hidden rounded-[2rem] text-left " +
              (i === 2 ? "lg:col-span-2" : "")
            }
          >
            <span className="absolute inset-0 motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-110">
              <Poster index={i} />
            </span>
            <span className="absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl bg-white p-4 font-semibold">
              {p.title} <span aria-hidden="true">↗</span>
            </span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label={item.title}
        className="m-auto w-[92%] max-w-xl rounded-3xl bg-white text-black backdrop:bg-black/65"
      >
        <div className="relative h-64">
          <Poster index={active} />
        </div>
        <div className="p-7">
          <p>{item.category}</p>
          <h2 className="my-3 text-4xl font-semibold tracking-tight">
            {item.title}
          </h2>
          <p>{item.note}</p>
          <button
            className="mt-6 rounded-full bg-black px-6 py-3 text-white"
            onClick={() => dialog.current?.close()}
          >
            Close project
          </button>
        </div>
      </dialog>
    </div>
  );
}
