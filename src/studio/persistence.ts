import type { Workspace, Project } from "./model";

export class Conflict extends Error {}

// Run inside the same IndexedDB transaction as the write.
export function commitWorkspace(
  existing: Workspace | undefined,
  expected: string | null | undefined,
  next: Workspace,
) {
  // null denotes an empty database. Legacy workspaces have no revision.
  if ((existing === undefined ? null : existing.revision) !== expected)
    throw new Conflict();
  return next;
}

export function mergeReview(
  w: Workspace,
  original: Project,
  patch: Pick<Project, "review" | "feedback">,
) {
  const target = w.projects.find((p) => p.uid === original.uid);
  if (!target || target.review?.key !== original.review?.key)
    throw Error("The project or review changed. Refresh the review.");
  const seen = new Set(target.feedback?.map((n) => n.uid));
  const changes = patch.feedback
    ? {
        feedback: [
          ...(target.feedback ?? []),
          ...patch.feedback.filter((n) => {
            if (seen.has(n.uid)) return false;
            seen.add(n.uid);
            return true;
          }),
        ],
      }
    : { review: patch.review };
  return {
    ...w,
    projects: w.projects.map((p) =>
      p === target ? { ...p, ...changes, updated: Date.now() } : p,
    ),
  };
}
