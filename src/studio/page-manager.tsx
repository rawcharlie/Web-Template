import { useState } from "react";
import {
  templates,
  renderDesign,
  templateBlocks,
  sitePages,
  openPage,
} from "./pages";
import type { Project, SitePage } from "./model";
export function PageManager({
  p,
  initial,
  select,
  link,
}: {
  p: Project;
  initial: string;
  select: (patch: Partial<Project>) => void;
  link?: (page: SitePage) => void;
}) {
  const list = sitePages(p);
  const [design, setDesign] = useState(
    templates.find((d) => String(d.index) === initial) ?? templates[0],
  );
  const [name, setName] = useState(design.kind);
  const [remove, confirm] = useState("");
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  const taken = slug === "api" || list.some((x) => x.slug === slug);
  function add() {
    const page: SitePage = {
      slug,
      title: name.trim(),
      blocks: templateBlocks(design),
    };
    if (link) link(page);
    else select(openPage([...list, page], slug));
  }
  return (
    <>
      <h2>{link ? "Create and link a page" : "Pages in " + p.name}</h2>
      {!link &&
        list.map((x) => (
          <div className="wc-row" key={x.slug}>
            <button
              className="grow"
              aria-current={
                x.slug === (p.activePage?.slug ?? "") ? "page" : undefined
              }
              onClick={() => select(openPage(list, x.slug))}
            >
              {x.title} · /{x.slug}
            </button>
            {x.slug &&
              (remove === x.slug ? (
                <>
                  <button
                    onClick={() =>
                      select(
                        openPage(
                          list.filter((y) => y !== x),
                          p.activePage?.slug === x.slug
                            ? ""
                            : (p.activePage?.slug ?? ""),
                        ),
                      )
                    }
                  >
                    Confirm removal
                  </button>
                  <button onClick={() => confirm("")}>Cancel</button>
                </>
              ) : (
                <button
                  aria-label={"Remove " + x.title}
                  onClick={() => confirm(x.slug)}
                >
                  Remove
                </button>
              ))}
          </div>
        ))}
      {!link && <h3>Add a page</h3>}
      <div className="wc-grid">
        <label>
          Page template
          <select
            value={design.index}
            onChange={(e) => {
              const next = templates.find(
                (d) => d.index === Number(e.target.value),
              )!;
              setDesign(next);
              setName(next.kind);
            }}
          >
            {templates.map((d) => (
              <option key={d.index} value={d.index}>
                {d.kind} · {d.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Page name
          <input
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
      </div>
      <iframe
        sandbox=""
        title="Template preview"
        style={{ width: "100%", height: 260, border: 0, borderRadius: 12 }}
        srcDoc={renderDesign(design).html}
      />
      <p>
        {!slug
          ? "Use letters or numbers in the page name."
          : taken
            ? "Choose a different name. /" + slug + " is already in use."
            : "New route · /" + slug}
      </p>
      <button className="solid" disabled={!slug || taken} onClick={add}>
        {link ? "Create and link" : "Add page"}
      </button>
    </>
  );
}
