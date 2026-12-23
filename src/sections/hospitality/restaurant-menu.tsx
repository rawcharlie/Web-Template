"use client";

import { useState } from "react";
import { Utensils } from "lucide-react";

export interface RestaurantMenuProps {
  title: string;
  note?: string;
  courses: {
    label: string;
    dishes: { title: string; description: string; price: string }[];
  }[];
}

export function RestaurantMenu({ title, note, courses }: RestaurantMenuProps) {
  const [selected, select] = useState(0);
  const index = courses[selected] ? selected : 0;
  if (!courses.length) return null;
  return (
    <section className="@container w-full bg-[#fff9ed] text-[#273c2d]">
      <div className="mx-auto max-w-6xl px-5 py-10 @2xl:p-12">
        <div className="flex justify-center">
          <Utensils aria-hidden="true" size={22} />
        </div>
        <h2 className="mt-3 break-words text-center font-serif text-4xl tracking-tight @lg:text-5xl">
          {title}
        </h2>
        <div
          className="my-7 flex flex-wrap justify-center gap-x-6 gap-y-2"
          role="group"
          aria-label="Menu category"
        >
          {courses.map((course, i) => (
            <button
              type="button"
              key={i}
              aria-pressed={i === index}
              onClick={() => select(i)}
              className="group relative min-h-11 min-w-0 break-words py-2 text-sm font-medium text-[#596955] aria-pressed:text-[#963d1a]"
            >
              {course.label}
              <span className="absolute inset-x-0 bottom-0 h-0.5 scale-x-0 bg-current group-hover:scale-x-50 group-aria-pressed:scale-x-100 motion-safe:transition-transform" />
            </button>
          ))}
        </div>
        <div aria-live="polite">
          <ul
            key={index}
            className="grid gap-x-12 gap-y-6 @2xl:grid-cols-2 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-300"
          >
            {courses[index].dishes.map((dish, i) => (
              <li key={i} className="min-w-0 break-words">
                <div className="flex flex-wrap items-baseline gap-2">
                  <h3 className="min-w-0 font-serif text-xl font-semibold">
                    {dish.title}
                  </h3>
                  <span
                    className="min-w-4 flex-1 border-b border-dotted border-[#a59f87]"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 font-semibold tabular-nums text-[#963d1a]">
                    {dish.price}
                  </span>
                </div>
                <p className="mt-1 text-sm leading-6 text-[#596955]">
                  {dish.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
        {note && (
          <p className="mt-8 break-words border-t border-[#dad6c3] pt-4 text-center text-xs text-[#596955]">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}

/** Original overhead still life for dining pages without supplied photography. */
export function DiningIllustration({ evening = false }: { evening?: boolean }) {
  return (
    <svg
      className="block w-full rounded-[2rem]"
      viewBox="0 0 540 430"
      aria-hidden="true"
    >
      <rect width="540" height="430" fill={evening ? "#194037" : "#d59668"} />
      <path
        d="M-40 195L240 -50 510 330 218 505Z"
        fill={evening ? "#315c4b" : "#f6d5ab"}
      />
      {Array.from({ length: 36 }, (_, i) => (
        <path
          key={i}
          d={`M${i * 14 - 90} 0l270 430`}
          stroke="#fff5cd"
          opacity=".12"
          strokeWidth="3"
        />
      ))}
      <g transform="translate(243 216)">
        <circle r="184" cx="8" cy="10" fill="#27150c" opacity=".21" />
        <circle r="182" fill="#fff6df" />
        <circle r="166" fill="none" stroke="#28453e" strokeWidth="3" />
        <circle r="151" fill="#e0ae65" />
        <circle r="136" fill={evening ? "#be401f" : "#b96326"} />
        {Array.from({ length: 19 }, (_, i) => (
          <g
            key={i}
            transform={`rotate(${i * 137}) translate(0 ${-Math.sqrt(i) * 27})`}
          >
            <ellipse
              rx={evening ? 30 : 40}
              ry={evening ? 24 : 18}
              fill={evening ? "#ffe7af" : "#f7ba55"}
            />
            <circle
              cx="11"
              cy="8"
              r="11"
              fill={evening ? "#d44127" : "#b33d29"}
            />
            <path
              d="M-13 11Q-46 -23 -6 -24Q5 -3 -13 11"
              fill={i % 2 ? "#44753f" : "#25482c"}
            />
            <path d="M-12 10L-13 -14" stroke="#98af66" strokeWidth="2" />
          </g>
        ))}
        {Array.from({ length: 85 }, (_, i) => (
          <circle
            key={i}
            cx={Math.sin(i * 84) * Math.sqrt(i) * 16}
            cy={Math.cos(i * 84) * Math.sqrt(i) * 16}
            r={(i % 3) + 1}
            fill="#552709"
            opacity=".65"
          />
        ))}
      </g>
      <g transform="translate(464 60)">
        <circle r="67" fill="#2a180f" opacity=".23" />
        <circle r="60" fill="#f9ebcf" />
        <circle r="47" fill={evening ? "#882934" : "#543020"} />
        <circle
          r="40"
          fill="none"
          stroke="#ffd59d"
          strokeWidth="3"
          opacity=".7"
        />
      </g>
      <path
        d="M499 170V397M482 171V228Q499 246 516 228V171"
        fill="none"
        stroke="#f8ddad"
        strokeWidth="8"
        strokeLinecap="round"
      />
    </svg>
  );
}
