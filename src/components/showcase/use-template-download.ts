"use client";
import { useState } from "react";
import type { ZipFileEntry } from "@/lib/zip";
export function useTemplateDownload(id: string) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function download(save: (files: ZipFileEntry[]) => void) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      if (id === "blank-starter") {
        save([]);
        return;
      }
      const response = await fetch("/api/template/" + encodeURIComponent(id));
      if (!response.ok) throw Error();
      const files = await response.json();
      if (!Array.isArray(files) || !files.length) throw Error();
      save(files);
    } catch {
      setError("Could not prepare ZIP. Retry download.");
    } finally {
      setBusy(false);
    }
  }
  return { download, busy, error };
}
