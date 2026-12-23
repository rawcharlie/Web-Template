"use client";
import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { pages, renderDesign, designBlock, type Design } from "./pages";
import { useWorkspace, update } from "./store";
import { create, type Block } from "./model";
import { CopyButton } from "@/components/showcase/copy-button";
import "./gallery.css";

const kinds = ["All", ...new Set(pages.map((d) => d.kind))];
export function Gallery({
  insert,
  query = "",
}: {
  insert?: (blocks: Block[]) => void;
  query?: string;
}) {
  const [kind, filter] = useState("All"),
    [search, setSearch] = useState(""),
    [selected, preview] = useState<Design>(),
    [mobile, resize] = useState(false),
    [limit, more] = useState(6);
  const { w } = useWorkspace();
  const top = useRef<HTMLElement>(null);
  function open(d: Design) {
    preview(d);
    resize(false);
    top.current?.scrollIntoView({ block: "start" });
  }
  const router = useRouter();
  const matches = pages.filter(
    (d) =>
      (kind === "All" || kind === d.kind) &&
      [
        d.kind,
        d.name,
        d.title,
        d.lead,
        d.section,
        d.body,
        d.hero,
        ...d.entries.flat(),
      ]
        .join(" ")
        .toLowerCase()
        .includes((insert ? query : search).trim().toLowerCase()),
  );
  function addDesign(d: Design) {
    const block = designBlock(d);
    if (insert) return insert([block]);
    if (!w) return;
    const p = {
      ...create(d.name, "Creative studio", "blank"),
      blocks: [block],
      email: "hello@example.com",
    };
    update({ ...w, projects: [p, ...w.projects], active: p.uid });
    router.push("/studio?block=" + block.uid);
  }
  const cta = insert ? "Add to project" : "Edit as new project";
  if (selected) {
    const { html, code } = renderDesign(selected);
    return (
      <section className="folios">
        <div className="folioTools">
          <button onClick={() => preview(undefined)}>← All designs</button>
          <strong>{selected.name}</strong>
          <button onClick={() => resize(!mobile)}>
            {mobile ? "Desktop" : "Mobile"}
          </button>
          <CopyButton
            label="Copy TSX"
            value={code.replace(
              'import { siteConfig } from "@/config/site"',
              "const siteConfig = " +
                JSON.stringify({
                  name: selected.name,
                  email: "hello@example.com",
                }),
            )}
          />
          <button
            className="go"
            disabled={!w}
            onClick={() => addDesign(selected)}
          >
            {cta}
          </button>
        </div>
        <iframe
          title={selected.name + " preview"}
          sandbox=""
          className="folioLive"
          style={{ maxWidth: mobile ? 390 : undefined }}
          srcDoc={html}
        />
        <p>
          Sample copy and figures. Set the client name and email in Brand before
          delivery.
        </p>
      </section>
    );
  }
  return (
    <section ref={top} className="folios">
      <div className="folioTools">
        <h2>Page designs · {matches.length}</h2>
        {!insert && (
          <input
            type="search"
            aria-label="Search page designs"
            placeholder="Search by industry or layout"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        )}
      </div>
      <div className="folioTools">
        {kinds.map((k) => (
          <button
            key={k}
            aria-pressed={k === kind}
            onClick={() => {
              filter(k);
              more(6);
            }}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="folioShelf">
        {matches.slice(0, limit).map((d) => (
          <div key={d.name} className="folioItem">
            <button
              className="printThumb"
              aria-label={"Preview " + d.name}
              onClick={() => open(d)}
            >
              <iframe
                title={d.name}
                tabIndex={-1}
                sandbox=""
                scrolling="no"
                srcDoc={renderDesign(d).html}
              />
            </button>
            <div className="folioTools">
              <strong>{d.name}</strong>
              <span>{d.kind}</span>
            </div>
            <div className="folioTools">
              <button onClick={() => open(d)}>Preview</button>
              <button className="go" disabled={!w} onClick={() => addDesign(d)}>
                {cta}
              </button>
            </div>
          </div>
        ))}
      </div>
      {!matches.length && (
        <p>No matching designs. Try another category or search.</p>
      )}
      {matches.length > limit && (
        <button onClick={() => more(limit + 6)}>
          Show more designs ({matches.length - limit} remaining)
        </button>
      )}
    </section>
  );
}
