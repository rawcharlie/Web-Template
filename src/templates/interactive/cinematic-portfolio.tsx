"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
const films = [
  {
    title: "Afterlight",
    type: "Short film",
    year: "2026",
    note: "Two sisters return to the salt flats for the last light of summer.",
    sky: "#c95c46",
    sun: "#ffdc93",
    ridge: "#79383b",
  },
  {
    title: "Low Water",
    type: "Documentary",
    year: "2025",
    note: "A field recording of the first ferry across the northern fjords.",
    sky: "#538599",
    sun: "#c1efe4",
    ridge: "#235066",
  },
  {
    title: "Blue Hour",
    type: "Music video",
    year: "2024",
    note: "A dancer traces the skyline in the minutes before dawn.",
    sky: "#655081",
    sun: "#ffb3ad",
    ridge: "#422f5d",
  },
];
export function CinematicPortfolio({
  brand = "Stillframe",
  email = "hello@example.com",
  projects = films,
}: {
  brand?: string;
  email?: string;
  projects?: typeof films;
}) {
  const [index, set] = useState(0),
    reduce = useReducedMotion();
  const list = projects.length ? projects : films,
    film = list[index % list.length];
  return (
    <div className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#10131e] p-[5vw] text-white">
      <motion.div
        key={film.title}
        initial={reduce ? false : { opacity: 0, scale: 1.12 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="absolute inset-0 -z-10"
        style={{ background: film.sky }}
      >
        <svg
          className="size-full"
          viewBox="0 0 1200 800"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <motion.circle
            initial={reduce ? false : { y: 85 }}
            animate={{ y: 0 }}
            transition={{ duration: 1.5 }}
            cx="690"
            cy="290"
            r="142"
            fill={film.sun}
          />
          <path
            fill={film.ridge}
            d="M0 350L146 230 309 344 390 316 500 398 655 361 695 376 913 231 1200 395V800H0Z"
          />
          <path
            fill="#1e1f2c"
            d="M0 214Q250 420 610 458L1000 315 1200 214V800H0Z"
          />
          <path fill="#10131e" d="M0 350Q420 541 705 464T1200 340V800H0Z" />
        </svg>
      </motion.div>
      <header className="flex items-center justify-between gap-3 font-medium">
        <strong className="text-xl tracking-tight">◩ {brand}</strong>
        <a href={"mailto:" + email} className="border-b">
          Contact ↗
        </a>
      </header>
      <section aria-live="polite" className="mt-[42svh]">
        <p className="font-mono text-xs uppercase tracking-widest">
          {film.type} / {film.year}
        </p>
        <h1 className="my-4 font-serif text-[clamp(3rem,11vw,11rem)] leading-none tracking-tighter">
          {film.title}
        </h1>
        <p className="max-w-md text-white/80">{film.note}</p>
      </section>
      <nav aria-label="Film selection" className="mt-10 flex gap-3">
        {list.map((p, i) => (
          <button
            key={p.title}
            aria-pressed={i === index % list.length}
            className="flex-1 border-t py-4 text-left text-sm opacity-60 hover:opacity-100 aria-pressed:border-t-4 aria-pressed:opacity-100"
            onClick={() => set(i)}
          >
            0{i + 1} <span className="block">{p.title}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
