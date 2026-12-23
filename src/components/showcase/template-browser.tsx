"use client";

import { useState } from "react";
import { filterAndRankItems } from "@/registry";
import type { LibraryItemMetadata } from "@/types";
import type { ZipFileEntry } from "@/lib/zip";
import { SearchBar } from "./search-bar";
import { TemplateCard } from "./template-card";

interface TemplateBrowserProps {
  items: LibraryItemMetadata[];
  sourceMap: Record<string, string>;
  manifestMap: Record<string, string[]>;
  bundleMap: Record<string, ZipFileEntry[]>;
}

export function TemplateBrowser({
  items,
  sourceMap,
  manifestMap,
  bundleMap,
}: TemplateBrowserProps) {
  const [query, setQuery] = useState("");
  const kits = filterAndRankItems(items, query);

  return (
    <div className="space-y-4">
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder="Search website kits"
        ariaLabel="Search website kits"
      />
      <p className="text-xs text-muted-foreground">
        Demo forms and checkouts do not submit data or process payments.
      </p>
      {kits.length === 0 && (
        <p role="status">No matching kits. Try another keyword.</p>
      )}
      {kits.map((item) => (
        <TemplateCard
          key={item.id}
          item={item}
          sourceCode={
            sourceMap[item.id] ?? `// Unable to read ${item.sourcePath}`
          }
          copyManifest={manifestMap[item.id] ?? [item.sourcePath]}
          bundleFiles={bundleMap[item.id] ?? []}
        />
      ))}
    </div>
  );
}
