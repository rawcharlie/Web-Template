"use client";
import { useEffect, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import type { Block } from "./model";
import {
  motionRows,
  staggerEntries,
  entrances,
  interactions,
  type Playback,
  type Effect,
} from "./motion-plan";

export function Timeline({
  block,
  edit,
  send,
}: {
  block: Block;
  edit: (changes: Partial<Block>) => void;
  send: (value: Playback | undefined) => void;
}) {
  const rows = motionRows(block);
  const entries = rows.filter((row) => !row.interaction);
  const span = Math.max(100, ...rows.map((row) => row.duration + row.delay));
  const [gap, setGap] = useState(150);
  const [path, select] = useState("");
  const [cursor, seek] = useState<number | "play">();
  const row = rows.find((r) => r.path === path) ?? rows[0];
  const tooLong = (entries.length - 1) * gap > 5000;
  useEffect(() => () => send(undefined), [send, block.elements]);
  function preview(time?: number | "play") {
    seek(time);
    send(time === undefined ? undefined : { uid: block.uid, time, rows });
  }
  function change(patch: Partial<NonNullable<Block["elements"]>[string]>) {
    preview();
    edit({
      elements: {
        ...block.elements,
        [row.path]: { ...block.elements?.[row.path], ...patch },
      },
    });
  }
  return (
    <details
      onToggle={(e) => {
        if (!e.currentTarget.open) preview();
      }}
    >
      <summary>Element timeline · {rows.length}</summary>
      {!row ? (
        <p>
          Use Edit canvas to pick a heading, image or button and choose an
          animation.
        </p>
      ) : (
        <>
          <div className="wc-row">
            <button type="button" onClick={() => preview("play")}>
              <Play />
              Play section
            </button>
            <button
              type="button"
              onClick={() => preview()}
              aria-label="Reset timeline preview"
              title="Reset timeline preview"
            >
              <RotateCcw />
            </button>
          </div>
          <label>
            Scrub · {typeof cursor === "number" ? cursor : 0} / {span} ms
            <input
              type="range"
              min={0}
              max={span}
              step={10}
              value={typeof cursor === "number" ? cursor : 0}
              onChange={(e) => preview(+e.target.value)}
            />
          </label>
          <div className="wc-tracks">
            {rows.map((r) => (
              <button
                type="button"
                key={r.path}
                aria-pressed={row.path === r.path}
                onClick={() => select(r.path)}
              >
                <span>
                  {r.label} · {r.name}
                </span>
                <span className="wc-track">
                  <i
                    style={{
                      left: (r.delay * 100) / span + "%",
                      width: (r.duration * 100) / span + "%",
                      background: r.interaction ? "#0d9488" : "#7367f0",
                    }}
                  />
                  {typeof cursor === "number" && (
                    <b style={{ left: (cursor * 100) / span + "%" }} />
                  )}
                </span>
              </button>
            ))}
          </div>
          <label>
            Effect
            <select
              value={row.name}
              onChange={(e) => change({ animation: e.target.value as Effect })}
            >
              <optgroup label="On entering view">
                {entrances.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </optgroup>
              <optgroup label="On hover, focus or touch">
                {interactions.map((k) => (
                  <option key={k}>{k}</option>
                ))}
              </optgroup>
            </select>
          </label>
          <label>
            Delay · {row.delay} ms
            <input
              type="range"
              min={0}
              max={5000}
              step={50}
              value={row.delay}
              onChange={(e) => change({ animationDelay: +e.target.value })}
            />
          </label>
          <label>
            Duration · {row.duration} ms
            <input
              type="range"
              min={100}
              max={3000}
              step={50}
              value={row.duration}
              onChange={(e) => change({ animationMs: +e.target.value })}
            />
          </label>
          <label>
            Easing
            <select
              value={row.easing}
              onChange={(e) =>
                change({ easing: e.target.value as typeof row.easing })
              }
            >
              {["ease-out", "ease-in", "ease-in-out", "linear"].map((k) => (
                <option key={k}>{k}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() =>
              change({
                animation: undefined,
                animationDelay: undefined,
                animationMs: undefined,
                easing: undefined,
                animationLabel: undefined,
              })
            }
          >
            Remove animation
          </button>
          {entries.length > 1 && (
            <>
              <label>
                Stagger gap · {gap} ms
                <input
                  type="range"
                  min={0}
                  max={500}
                  step={25}
                  value={gap}
                  onChange={(e) => setGap(+e.target.value)}
                />
              </label>
              <button
                type="button"
                disabled={tooLong}
                onClick={() => {
                  preview();
                  edit({ elements: staggerEntries(block, gap) });
                }}
              >
                Stagger {entries.length} entrances
              </button>
              {tooLong && (
                <p>Reduce the gap to keep delays under five seconds.</p>
              )}
            </>
          )}
          <p>
            Play previews all effects together. On the site, entrances start in
            view and teal tracks wait for interaction. Reduced motion disables
            autoplay.
          </p>
        </>
      )}
    </details>
  );
}
