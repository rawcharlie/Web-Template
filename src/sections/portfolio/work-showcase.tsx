"use client";

import { useState } from "react";
import { ArrowDownRight } from "lucide-react";

export interface WorkShowcaseProps {
  title: string;
  projects: {
    title: string;
    category: string;
    description: string;
    image?: string;
    alt?: string;
  }[];
}

const covers = [
  ["#fbc67a", "#db4b29", "#401d33"],
  ["#bbd9ff", "#375cd4", "#192657"],
  ["#d0efa0", "#329886", "#143835"],
];

export function Poster({ index }: { index: number }) {
  const [paper, ink, shadow] = covers[index % covers.length];
  return (
    <svg
      viewBox="0 0 440 340"
      className="absolute inset-0 size-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <rect width="440" height="340" fill={paper} />
      {index % 3 === 0 ? (
        <>
          <circle cx="221" cy="165" r="135" fill={ink} />
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d={`M-20 ${165 + i * 15} Q120 ${60 + i * 18} 222 ${165 + i * 15} T460 ${165 + i * 15}`}
              stroke={shadow}
              strokeWidth="8"
              fill="none"
            />
          ))}
        </>
      ) : index % 3 === 1 ? (
        Array.from({ length: 14 }, (_, i) => (
          <rect
            key={i}
            x="120"
            y="54"
            width="200"
            height="232"
            rx="40"
            fill={i % 2 ? shadow : ink}
            stroke={paper}
            strokeWidth="2"
            transform={`rotate(${i * 8} 220 170) scale(${1 - i * 0.042}) translate(${i * 12} ${i * 9})`}
          />
        ))
      ) : (
        Array.from({ length: 18 }, (_, i) => (
          <ellipse
            key={i}
            cx="220"
            cy="96"
            rx="32"
            ry="85"
            fill={i % 2 ? ink : shadow}
            stroke={paper}
            transform={`rotate(${i * 20} 220 170)`}
          />
        ))
      )}
    </svg>
  );
}

export function WorkShowcase({ title, projects }: WorkShowcaseProps) {
  const [position, select] = useState(0);
  const index = projects[position] ? position : 0;
  const current = projects[index];
  if (!current) return null;
  return (
    <section className="@container w-full bg-[#171719] text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-7 p-5 @2xl:grid-cols-2 @2xl:gap-12 @2xl:p-12">
        <div className="min-w-0">
          <h2 className="mb-7 break-words text-3xl font-semibold tracking-tight @lg:text-5xl">
            {title}
          </h2>
          <div className="divide-y divide-white/20 border-y border-white/20">
            {projects.map((project, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={i === index}
                onClick={() => select(i)}
                className="group flex w-full items-center gap-4 py-4 text-left text-white/65 hover:text-white focus-visible:outline-offset-4 aria-pressed:text-white motion-safe:transition-colors"
              >
                <span className="font-mono text-xs" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1 break-words">
                  <span className="block text-xl font-medium">
                    {project.title}
                  </span>
                  <span className="block text-xs text-white/70">
                    {project.category}
                  </span>
                </span>
                <ArrowDownRight
                  aria-hidden="true"
                  className="shrink-0 -rotate-90 group-aria-pressed:rotate-0 motion-safe:transition-transform"
                />
              </button>
            ))}
          </div>
        </div>
        <figure className="min-w-0" aria-live="polite" aria-atomic="true">
          <div className="relative aspect-[22/17] overflow-hidden rounded-2xl">
            {projects.map((project, i) => (
              <div
                key={i}
                aria-hidden={index !== i}
                className={
                  "absolute inset-0 bg-cover bg-center motion-safe:transition-all motion-safe:duration-500 " +
                  (i === index
                    ? "scale-100 opacity-100"
                    : "scale-110 opacity-0")
                }
                style={
                  project.image
                    ? {
                        backgroundImage:
                          "url(" + JSON.stringify(project.image) + ")",
                      }
                    : undefined
                }
                role={project.image && project.alt ? "img" : undefined}
                aria-label={
                  project.image && project.alt ? project.alt : undefined
                }
              >
                {!project.image && <Poster index={i} />}
              </div>
            ))}
          </div>
          <figcaption className="mt-3 break-words text-sm leading-6 text-white/80">
            <span className="sr-only">{current.title}. </span>
            {current.description}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
