"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

// Keep the last measured height when an animation leaves the viewport.
export function VisiblePreview({
  children,
  miniature = false,
}: {
  children: ReactNode;
  miniature?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current!;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting && node.childElementCount)
          node.style.minHeight = node.offsetHeight + "px";
        if (entry.isIntersecting) node.style.minHeight = "";
        setVisible(entry.isIntersecting);
      },
      { rootMargin: "100px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={
        miniature
          ? "absolute inset-0"
          : "grid min-h-56 w-full place-items-center empty:bg-muted/40"
      }
    >
      {visible ? children : null}
    </div>
  );
}
