"use client";
import { useEffect, useState } from "react";
import { createZipBlob, type ZipFileEntry } from "@/lib/zip";
import { CopyButton } from "./copy-button";
import type { LibraryItemMetadata } from "@/types";

import { directionQuery, type DirectionName } from "@/studio/directions";
export function SourceFiles({
  item,
  direction,
}: {
  item: LibraryItemMetadata;
  direction?: DirectionName;
}) {
  const [bundle, setBundle] = useState<{
    files: ZipFileEntry[];
    dependencies: string[];
  }>();
  const [selected, select] = useState(
    direction
      ? "src/components/webcraft/" + item.id + "-example.tsx"
      : item.sourcePath,
  );
  const [failed, fail] = useState(false);
  const [attempt, retry] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    fetch(
      "/r/" + encodeURIComponent(item.id) + ".json" + directionQuery(direction),
      {
        signal: controller.signal,
      },
    )
      .then(async (response) => {
        if (!response.ok) throw Error();
        const data = await response.json();
        if (!data.files?.some((f: ZipFileEntry) => f.path === item.sourcePath))
          throw Error();
        if (!controller.signal.aborted) setBundle(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) fail(true);
      });
    return () => controller.abort();
  }, [item.id, item.sourcePath, attempt, direction]);
  if (failed)
    return (
      <button
        className="p-4 text-sm underline"
        onClick={() => {
          fail(false);
          retry(attempt + 1);
        }}
      >
        Source unavailable · Retry
      </button>
    );
  if (!bundle)
    return (
      <p role="status" className="p-4 text-sm">
        Loading files…
      </p>
    );
  const { files, dependencies } = bundle;
  const current = files.find((f) => f.path === selected) ?? files[0];
  const complete = files
    .map((f) => "// File: " + f.path + "\n" + f.content)
    .join("\n\n");
  function download() {
    const link = document.createElement("a");
    const notes =
      "Merge these files into a Next.js project with Tailwind and the @/ alias pointing to src/.\n\nnpm install " +
      dependencies.join(" ") +
      "\n\nFor automatic theme token setup use the registry install command.\n";
    link.href = URL.createObjectURL(
      createZipBlob([
        ...files,
        { path: "README.md", content: notes },
        { path: "registry.json", content: JSON.stringify(bundle, null, 2) },
      ]),
    );
    link.download = item.id + "-source.zip";
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
  return (
    <div className="min-w-0 space-y-3 p-4">
      <select
        aria-label="Source file"
        className="w-full rounded-lg border border-border bg-surface p-2 font-mono text-xs"
        value={current.path}
        onChange={(e) => select(e.target.value)}
      >
        {files.map((f) => (
          <option key={f.path}>{f.path}</option>
        ))}
      </select>
      <div className="flex flex-wrap items-center gap-3 text-xs">
        <CopyButton value={current.content} label="Copy file" />
        <CopyButton value={complete} label="Copy all files" />
        <button className="font-semibold text-primary" onClick={download}>
          Download source ZIP
        </button>
      </div>
      <p className="break-words text-xs text-muted-foreground">
        {files.length} files · {dependencies.join(", ")}
      </p>
      <pre className="max-h-96 overflow-auto rounded-lg border border-border bg-surface-elevated p-3 text-xs">
        <code>{current.content}</code>
      </pre>
    </div>
  );
}
