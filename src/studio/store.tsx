"use client";
import { useEffect, useSyncExternalStore } from "react";
import { track, uniqueAnchors } from "./identity";
import { get, set } from "idb-keyval";
import Link from "next/link";
import { schema, initial, type Workspace, type Project } from "./model";
const key = "webcraft.studio.v1";
let state: Workspace | undefined,
  loading = false;
let channel: BroadcastChannel | undefined;
let status = "Opening local workspace…";
const subscribers = new Set<() => void>();
function notify() {
  subscribers.forEach((fn) => fn());
}
function subscribe(fn: () => void) {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}
const empty = () => undefined;
export function update(w: Workspace) {
  state = w;
  status = "Saving…";
  notify();
  set(key, w).then(
    () => {
      if (w === state) {
        channel?.postMessage("update");
        status = "Saved on device";
        notify();
      }
    },
    () => {
      status = "Save failed — download a backup";
      notify();
    },
  );
}
export function current(w: Workspace) {
  return w.projects.find((p) => p.uid === w.active) ?? w.projects[0];
}
const logs = new Map<string, { undo: Project[]; redo: Project[] }>();
function log(p: Project) {
  if (!logs.has(p.uid)) logs.set(p.uid, { undo: [], redo: [] });
  return logs.get(p.uid)!;
}
export function restoreWorkspace(w: Workspace) {
  logs.clear();
  update(w);
}
export function travel(w: Workspace, direction: "undo" | "redo") {
  const p = current(w),
    list = log(p),
    target = list[direction].pop();
  if (!target) return;
  list[direction === "undo" ? "redo" : "undo"].push(p);
  update({
    ...w,
    projects: w.projects.map((x) =>
      x === p ? { ...target, review: p.review, feedback: p.feedback } : x,
    ),
  });
}
export function canTravel(p: Project, dir: "undo" | "redo") {
  return !!logs.get(p.uid)?.[dir].length;
}
export function change(
  w: Workspace,
  patch: Partial<Project>,
  more: Partial<Workspace> = {},
) {
  const p = current(w);
  const list = log(p);
  if (Object.keys(patch).some((k) => k !== "review" && k !== "feedback")) {
    list.undo = [...list.undo.slice(-49), p];
    list.redo = [];
  }
  update({
    ...w,
    ...more,
    projects: w.projects.map((x) =>
      x === p
        ? {
            ...track(p, patch),
            blocks: uniqueAnchors(patch.blocks ?? p.blocks),
            updated: Date.now(),
          }
        : x,
    ),
  });
}
export function useWorkspace() {
  const w = useSyncExternalStore(subscribe, () => state, empty);
  const message = useSyncExternalStore(subscribe, () => status, empty);
  useEffect(() => {
    if (loading) return;
    loading = true;
    if (typeof BroadcastChannel !== "undefined") {
      channel = new BroadcastChannel(key);
      channel.onmessage = async () => {
        const before = state;
        const parsed = schema.safeParse(await get(key));
        if (before === state && parsed.success) {
          logs.clear();
          state = parsed.data;
          notify();
        }
      };
    }
    get(key)
      .then((data) => {
        if (data === undefined) update(initial());
        else {
          state = schema.parse(data);
          status = "Saved on device";
          notify();
        }
      })
      .catch(() => {
        status = "Unable to read workspace. Check browser storage permissions.";
        notify();
      });
  }, []);
  return { w, message };
}
export function ProjectPicker() {
  const { w } = useWorkspace();
  return (
    <div className="flex min-w-0 items-center gap-2 text-xs font-semibold">
      <Link href="/studio" className="text-primary">
        Studio
      </Link>
      {w && (
        <select
          aria-label="Active client project"
          className="max-w-[22vw] truncate rounded-lg border border-border bg-surface p-2 sm:max-w-48"
          value={current(w).uid}
          onChange={(e) => update({ ...w, active: e.target.value })}
        >
          {w.projects.map((p) => (
            <option key={p.uid} value={p.uid}>
              {p.name}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
