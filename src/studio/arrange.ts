import type { Block } from "./model";

export type Edge = { uid: string; after: boolean };
export type Box = { uid: string; top: number; bottom: number };
export type DragItem = { source: "library" | "page"; id: string };

// Native dragover can pause while the pointer stays still near an edge.
export function edgeScroller(pan: (delta: number) => void) {
  let timer: ReturnType<typeof setInterval> | undefined;
  let direction = 0;
  function stop() {
    clearInterval(timer);
    direction = 0;
  }
  return {
    stop,
    move(y: number, height: number) {
      const zone = Math.min(48, height / 3);
      const next = y < zone ? -18 : y > height - zone ? 18 : 0;
      if (direction === next) return;
      stop();
      if (!next) return;
      direction = next;
      pan(next);
      timer = setInterval(() => pan(next), 32);
    },
  };
}

export function nearestEdge(boxes: Box[], y: number) {
  let best: (Edge & { y: number }) | undefined;
  for (const box of boxes) {
    for (const after of [false, true]) {
      const edge = after ? box.bottom : box.top;
      if (!best || Math.abs(edge - y) < Math.abs(best.y - y))
        best = { uid: box.uid, after, y: edge };
    }
  }
  return best;
}

export function slot(blocks: Block[], edge: Edge) {
  const i = blocks.findIndex((b) => b.uid === edge.uid);
  return i < 0 ? -1 : i + Number(edge.after);
}

export function reorder(blocks: Block[], uid: string, edge: Edge) {
  const from = blocks.findIndex((b) => b.uid === uid);
  const at = slot(blocks, edge);
  if (from < 0 || at < 0) return blocks;
  const to = at - Number(from < at);
  if (
    from === to ||
    blocks
      .slice(Math.min(from, to), Math.max(from, to) + 1)
      .some((b) => b.locked)
  )
    return blocks;
  const next = [...blocks];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}

export function updateText(
  blocks: Block[],
  uid: string,
  path: string,
  text: string,
) {
  if (!/^\d+(\.\d+)*$/.test(path)) return blocks;
  const block = blocks.find((b) => b.uid === uid);
  if (!block || block.locked || block.elements?.[path]?.text === text)
    return blocks;
  return blocks.map((b) =>
    b === block
      ? {
          ...b,
          elements: { ...b.elements, [path]: { ...b.elements?.[path], text } },
        }
      : b,
  );
}
