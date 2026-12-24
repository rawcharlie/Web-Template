"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export interface KanbanTask {
  id: string;
  title: string;
  tag: string;
  status: "backlog" | "progress" | "done";
}

export interface KanbanBoardProps {
  className?: string;
}

const INITIAL_TASKS: KanbanTask[] = [
  { id: "1", title: "Audit token contrast ratios", tag: "Tokens", status: "backlog" },
  { id: "2", title: "Wire WebGL shader stage", tag: "3D", status: "progress" },
  { id: "3", title: "Publish interactive cards", tag: "UI", status: "done" },
];

const COLUMNS: Array<{ key: KanbanTask["status"]; label: string }> = [
  { key: "backlog", label: "Backlog" },
  { key: "progress", label: "In Progress" },
  { key: "done", label: "Shipped" },
];

export function KanbanBoard({ className = "" }: KanbanBoardProps) {
  const [tasks, setTasks] = useState<KanbanTask[]>(INITIAL_TASKS);

  function advanceTask(id: string) {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;
        const next =
          task.status === "backlog"
            ? "progress"
            : task.status === "progress"
              ? "done"
              : "backlog";
        return { ...task, status: next };
      }),
    );
  }

  return (
    <div className={`grid w-full gap-3 md:grid-cols-3 ${className}`}>
      {COLUMNS.map((col) => {
        const items = tasks.filter((t) => t.status === col.key);
        return (
          <div
            key={col.key}
            className="flex flex-col gap-2.5 rounded-xl border border-border bg-surface p-3"
          >
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-semibold text-foreground">
                {col.label}
              </span>
              <span className="rounded-md bg-surface-elevated px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                {items.length}
              </span>
            </div>
            <div className="space-y-2">
              {items.map((task) => (
                <div
                  key={task.id}
                  className="rounded-lg border border-border bg-surface-elevated p-3 shadow-xs"
                >
                  <span className="rounded bg-primary-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-primary">
                    {task.tag}
                  </span>
                  <p className="mt-1.5 text-xs font-medium text-foreground">
                    {task.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => advanceTask(task.id)}
                    className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-primary hover:underline"
                  >
                    Move stage
                    <ArrowRight className="size-3" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
