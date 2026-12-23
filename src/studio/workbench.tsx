import { useRef, useState, useEffect } from "react";
import { Maximize, Minimize, PanelLeft, PanelRight } from "lucide-react";

export function useWorkbench() {
  const [layers, setLayers] = useState(true);
  const [properties, setProperties] = useState(true);
  const [left, setLeft] = useState(220);
  const [right, setRight] = useState(292);
  const [editor, setEditor] = useState(440);
  const [expanded, expand] = useState(false);
  useEffect(() => {
    function sync() {
      expand(!!document.fullscreenElement?.classList.contains("wc-canvas"));
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") expand(false);
    }
    document.addEventListener("fullscreenchange", sync);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("fullscreenchange", sync);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  async function togglePreview(event: React.MouseEvent<HTMLButtonElement>) {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (expanded) expand(false);
    else {
      try {
        await event.currentTarget.closest("section")!.requestFullscreen();
      } catch {
        expand(true);
      }
    }
  }
  return {
    layers,
    properties,
    setProperties,
    left,
    right,
    editor,
    setLeft,
    setRight,
    setEditor,
    expanded,
    toggles: (
      <>
        <button
          aria-label="Layers panel"
          title="Layers panel"
          aria-expanded={layers}
          aria-controls="wc-layers"
          onClick={() => setLayers(!layers)}
        >
          <PanelLeft />
        </button>
        <button
          aria-label="Properties panel"
          title="Properties panel"
          aria-expanded={properties}
          aria-controls="wc-properties"
          onClick={() => setProperties(!properties)}
        >
          <PanelRight />
        </button>
      </>
    ),
    fullscreen: (
      <button
        title={expanded ? "Exit fullscreen" : "Fullscreen preview"}
        aria-label={expanded ? "Exit fullscreen" : "Fullscreen preview"}
        onClick={togglePreview}
      >
        {expanded ? <Minimize /> : <Maximize />}
      </button>
    ),
  };
}

export function Divider({
  side,
  value,
  resize,
  hidden,
  max,
}: {
  side: "left" | "right";
  value: number;
  resize: (width: number) => void;
  hidden: boolean;
  max: number;
}) {
  const start = useRef(0);
  const left = side === "left",
    min = left ? 184 : 250;
  const sign = left ? 1 : -1;
  const clamp = (v: number) =>
    resize(Math.min(max, Math.max(min, Math.round(v))));
  if (hidden) return null;
  return (
    <div
      className={"wc-divider wc-" + side}
      role="separator"
      tabIndex={0}
      aria-label={left ? "Resize layers" : "Resize properties"}
      aria-orientation="vertical"
      aria-valuemin={min}
      aria-valuemax={max}
      aria-valuenow={value}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        start.current = value - sign * e.clientX;
      }}
      onPointerMove={(e) => {
        if (e.currentTarget.hasPointerCapture(e.pointerId))
          clamp(start.current + sign * e.clientX);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault();
          clamp(value + sign * (e.key === "ArrowRight" ? 12 : -12));
        }
      }}
    />
  );
}
