import {
  ChevronUp,
  ChevronDown,
  Copy,
  EyeOff,
  GripVertical,
  Plus,
  Trash2,
  LockKeyhole,
} from "lucide-react";
import { useEffect, useRef, useState, type RefObject } from "react";
import {
  edgeScroller,
  nearestEdge,
  type Box,
  type Edge,
  type DragItem,
} from "./arrange";
import { library, type Block } from "./model";
import {
  Handles,
  SectionMenu,
  type Bounds,
  type Dimensions,
} from "./element-handles";

export type CanvasActions = {
  selection?: { uid: string; path: string };
  resize: (box: Bounds, size: Dimensions) => void;
  selected?: string;
  drag?: DragItem;
  start: (item?: DragItem) => void;
  drop: (edge: Edge) => void;
  add: (edge: Edge) => void;
  action: (
    uid: string,
    command: "up" | "down" | "copy" | "hide" | "remove" | "select" | "lock",
  ) => void;
  text: (uid: string, path: string, value: string) => void;
};
type Inline = {
  uid: string;
  path: string;
  text: string;
  left: number;
  top: number;
  width: number;
  height: number;
};
export function CanvasTools({
  frame,
  blocks,
  tools,
}: {
  frame: RefObject<HTMLIFrameElement | null>;
  blocks: Block[];
  tools: CanvasActions;
}) {
  const [bounds, setBounds] = useState<{
    boxes: Box[];
    hover: string;
    height: number;
    rect?: Bounds;
  }>({ boxes: [], hover: "", height: 0 });
  const [menu, setMenu] = useState<{ uid: string; x: number; y: number }>();
  const [inline, edit] = useState<Inline>();
  const [y, setY] = useState<number>();
  const boxRef = useRef<HTMLDivElement>(null);
  const scroller = useRef<ReturnType<typeof edgeScroller> | null>(null);
  const { drag, start } = tools;
  useEffect(() => {
    function receive(e: MessageEvent) {
      const v = e.data;
      if (!frame.current || e.source !== frame.current.contentWindow || !v)
        return;
      if (
        v.kind === "bounds" &&
        Array.isArray(v.boxes) &&
        v.boxes.length <= blocks.length &&
        Number.isFinite(v.height) &&
        v.boxes.every(
          (b: Box) =>
            b &&
            Number.isFinite(b.top) &&
            Number.isFinite(b.bottom) &&
            blocks.some((x) => x.uid === b.uid),
        )
      ) {
        const r = v.rect;
        const rect =
          r &&
          [r.top, r.left, r.width, r.height, r.base].every(Number.isFinite) &&
          r.width > 0 &&
          r.height > 0 &&
          r.base > 0
            ? r
            : undefined;
        setBounds({ boxes: v.boxes, hover: v.hover, height: v.height, rect });
      }
      if (
        v.kind === "context" &&
        Number.isFinite(v.x) &&
        Number.isFinite(v.y) &&
        blocks.some((b) => b.uid === v.uid)
      )
        setMenu({ uid: v.uid, x: v.x, y: v.y });
      if (
        v.kind === "inline" &&
        typeof v.text === "string" &&
        typeof v.path === "string" &&
        /^\d+(\.\d+)*$/.test(v.path) &&
        [v.top, v.left, v.width, v.height].every(Number.isFinite) &&
        blocks.some((b) => b.uid === v.uid && !b.locked)
      )
        edit(v);
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, [frame, blocks]);
  useEffect(() => {
    if (!drag) return;
    const active = edgeScroller((delta) =>
      frame.current?.contentWindow?.postMessage({ kind: "pan", delta }, "*"),
    );
    scroller.current = active;
    return () => {
      active.stop();
      scroller.current = null;
    };
  }, [drag, frame]);
  const { boxes, height, hover } = bounds;
  const visible = boxes.filter((b) => b.bottom > 0 && b.top < height);
  const box =
    visible.find((b) => b.uid === hover) ??
    visible.find((b) => b.uid === tools.selected) ??
    visible[0];
  const block = blocks.find((b) => b.uid === box?.uid);
  function position(clientY: number) {
    const el = boxRef.current!;
    const rect = el.getBoundingClientRect();
    return ((clientY - rect.top) * el.clientHeight) / rect.height;
  }
  const target = y === undefined ? undefined : nearestEdge(boxes, y);
  const zone = drag && (
    <div
      className="wc-overlay dropping"
      ref={boxRef}
      onDragOver={(e) => {
        e.preventDefault();
        const point = position(e.clientY);
        setY(point);
        scroller.current?.move(point, e.currentTarget.clientHeight);
      }}
      onDragLeave={(e) => {
        if (e.target === e.currentTarget) {
          scroller.current?.stop();
          setY(undefined);
        }
      }}
      onDrop={(e) => {
        scroller.current?.stop();
        e.preventDefault();
        const edge = nearestEdge(boxes, position(e.clientY));
        if (edge) tools.drop(edge);
        start(undefined);
        setY(undefined);
      }}
    >
      {target && (
        <div
          className="wc-drop-line"
          style={{ top: Math.min(height - 4, Math.max(0, target.y)) }}
        />
      )}
    </div>
  );
  if (inline)
    return (
      <div className="wc-overlay">
        <textarea
          autoFocus
          aria-label="Edit canvas text"
          className="wc-inline"
          style={{
            left: Math.max(0, inline.left),
            top: Math.max(0, Math.min(height - 60, inline.top)),
            width: Math.max(150, inline.width),
            height: Math.max(54, inline.height + 20),
            maxWidth: "calc(100% - " + Math.max(0, inline.left) + "px)",
          }}
          defaultValue={inline.text}
          onFocus={(e) => e.target.select()}
          onBlur={(e) => {
            edit(undefined);
            if (e.target.value !== inline.text)
              tools.text(inline.uid, inline.path, e.target.value);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape") {
              e.preventDefault();
              e.currentTarget.value = inline.text;
              e.currentTarget.blur();
            }
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.blur();
            }
          }}
        />
      </div>
    );
  if (!box || !block) return zone;
  const { rect } = bounds;
  const targetBlock = blocks.find((b) => b.uid === menu?.uid);
  if (menu && targetBlock)
    return (
      <SectionMenu
        point={menu}
        locked={!!targetBlock.locked}
        tools={tools}
        close={() => setMenu(undefined)}
      />
    );
  const title = block.label || library[block.id].name;
  const short = box.bottom - box.top < 84;
  const toolbarTop = short
    ? box.top >= 34
      ? box.top - 32
      : box.bottom - 1
    : box.top + 5;
  return (
    <>
      <div className="wc-overlay" style={{ opacity: drag ? 0 : 1 }}>
        <div
          className="wc-outline"
          style={{ top: box.top, height: box.bottom - box.top }}
        />
        {rect &&
          tools.selection?.uid === rect.uid &&
          tools.selection?.path === rect.path &&
          blocks.some((b) => b.uid === rect.uid && !b.locked) && (
            <Handles
              key={rect.uid + ":" + rect.path}
              box={rect}
              save={tools.resize}
            />
          )}
        <div
          className="wc-float"
          style={{ top: Math.max(2, Math.min(height - 34, toolbarTop)) }}
        >
          {block.locked ? (
            <LockKeyhole />
          ) : (
            <button
              draggable
              title={"Drag " + title}
              aria-label={"Drag " + title}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", title);
                start({ source: "page", id: block.uid });
              }}
              onDragEnd={() => start(undefined)}
            >
              <GripVertical />
            </button>
          )}
          <span>{title}</span>
          {!block.locked &&
            (
              [
                ["up", ChevronUp],
                ["down", ChevronDown],
                ["copy", Copy],
                ["hide", EyeOff],
                ["remove", Trash2],
              ] as const
            ).map(([name, Icon]) => (
              <button
                key={name}
                aria-label={name + " " + title}
                title={name + " " + title}
                onClick={() => tools.action(block.uid, name)}
              >
                <Icon />
              </button>
            ))}
        </div>
        {[false, true].map((after) => {
          const top = after ? box.bottom : box.top;
          return top >= -2 && top <= height + 2 ? (
            <button
              key={String(after)}
              className="wc-insert"
              style={{
                top: Math.max(0, Math.min(height - 26, top - 13)),
                right: short && !after ? 46 : 15,
              }}
              aria-label={"Insert " + (after ? "after " : "before ") + title}
              onClick={() => tools.add({ uid: block.uid, after })}
            >
              <Plus />
            </button>
          ) : null;
        })}
      </div>
      {zone}
    </>
  );
}
