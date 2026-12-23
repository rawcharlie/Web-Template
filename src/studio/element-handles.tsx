import { useRef, useState } from "react";
import type { CanvasActions } from "./canvas-tools";

export type Bounds = {
  left: number;
  top: number;
  width: number;
  height: number;
  base: number;
  uid: string;
  path: string;
};
export type Dimensions = { width?: number; height?: number };
type Axis = "width" | "height" | "both";

export function dimensions(
  box: Bounds,
  axis: Axis,
  dx: number,
  dy: number,
): Dimensions {
  const result: Dimensions = {};
  if (axis !== "height")
    result.width = Math.min(
      100,
      Math.max(5, Math.round((100 * (box.width + dx)) / box.base)),
    );
  if (axis !== "width")
    result.height = Math.min(4000, Math.max(12, Math.round(box.height + dy)));
  return result;
}

export function Handles({
  box,
  save,
}: {
  box: Bounds;
  save: CanvasActions["resize"];
}) {
  const source = useRef<{
    x: number;
    y: number;
    scale: number;
    box: Bounds;
  } | null>(null);
  const [draft, set] = useState<Dimensions>();
  const { left, top } = box;
  const width = draft?.width ? (box.base * draft.width) / 100 : box.width;
  const height = draft?.height ?? box.height;
  return (
    <div className="wc-selection" style={{ left, top, width, height }}>
      {draft && (
        <span>
          {Math.round(width)} × {Math.round(height)}
        </span>
      )}
      {(["width", "height", "both"] as const).map((axis) => (
        <button
          key={axis}
          aria-label={"Resize element " + axis}
          className={"wc-handle wc-handle-" + axis}
          onPointerDown={(e) => {
            if (e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            const parent = e.currentTarget.parentElement!.parentElement!;
            source.current = {
              x: e.clientX,
              y: e.clientY,
              scale: parent.clientWidth / parent.getBoundingClientRect().width,
              box,
            };
          }}
          onPointerMove={(e) => {
            const from = source.current;
            if (!from || !e.currentTarget.hasPointerCapture(e.pointerId))
              return;
            set(
              dimensions(
                from.box,
                axis,
                (e.clientX - from.x) * from.scale,
                (e.clientY - from.y) * from.scale,
              ),
            );
          }}
          onPointerUp={(e) => {
            const from = source.current;
            source.current = null;
            set(undefined);
            if (from && (e.clientX !== from.x || e.clientY !== from.y))
              save(
                from.box,
                dimensions(
                  from.box,
                  axis,
                  (e.clientX - from.x) * from.scale,
                  (e.clientY - from.y) * from.scale,
                ),
              );
          }}
          onPointerCancel={() => {
            source.current = null;
            set(undefined);
          }}
          onKeyDown={(e) => {
            if (
              !["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(
                e.key,
              )
            )
              return;
            e.preventDefault();
            const change =
              (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1) *
              (e.shiftKey ? 5 : 1);
            save(
              box,
              dimensions(
                box,
                axis === "both"
                  ? ["ArrowRight", "ArrowLeft"].includes(e.key)
                    ? "width"
                    : "height"
                  : axis,
                (box.base * change) / 100,
                change,
              ),
            );
          }}
        />
      ))}
    </div>
  );
}

export function SectionMenu({
  point,
  locked,
  tools,
  close,
}: {
  point: { uid: string; x: number; y: number };
  locked: boolean;
  tools: CanvasActions;
  close: () => void;
}) {
  const { uid, x, y } = point;
  return (
    <div
      className="wc-overlay wc-menu-backdrop"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        close();
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
        if (["ArrowUp", "ArrowDown"].includes(e.key)) {
          e.preventDefault();
          const items = Array.from(
            e.currentTarget.querySelectorAll("button:not(:disabled)"),
          ) as HTMLButtonElement[];
          items[
            (items.indexOf(document.activeElement as HTMLButtonElement) +
              (e.key === "ArrowDown" ? 1 : -1) +
              items.length) %
              items.length
          ]?.focus();
        }
      }}
    >
      <div
        className="wc-section-menu"
        role="menu"
        aria-label="Section actions"
        style={{
          left: "clamp(0px, " + x + "px, 100% - 172px)",
          top: "clamp(0px, " + y + "px, 100% - 292px)",
        }}
        onClick={close}
      >
        <button
          role="menuitem"
          autoFocus
          onClick={() => tools.action(uid, "select")}
        >
          Select layer
        </button>
        <button
          role="menuitem"
          onClick={() => tools.add({ uid, after: false })}
        >
          Insert before
        </button>
        <button role="menuitem" onClick={() => tools.add({ uid, after: true })}>
          Insert after
        </button>
        {(
          [
            ["up", "Move up"],
            ["down", "Move down"],
            ["copy", "Duplicate"],
            ["hide", "Hide"],
            ["remove", "Remove"],
          ] as const
        ).map(([key, label]) => (
          <button
            role="menuitem"
            key={key}
            disabled={locked}
            onClick={() => tools.action(uid, key)}
          >
            {label}
          </button>
        ))}
        <button role="menuitem" onClick={() => tools.action(uid, "lock")}>
          {locked ? "Unlock" : "Lock"}
        </button>
      </div>
    </div>
  );
}
