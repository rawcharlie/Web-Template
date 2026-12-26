import { useState } from "react";
import { blankPage, sitePages, openPage } from "./pages";
import type { Project, SitePage } from "./model";
export function PageManager({
  p,
  select,
  link,
}: {
  p: Project;
  select: (patch: Partial<Project>) => void;
  link?: (page: SitePage) => void;
}) {
  const list = sitePages(p);
  const [name, setName] = useState("");
  const [remove, confirm] = useState("");
  const page = blankPage(name);
  const { slug } = page;
  const taken = slug === "api" || list.some((x) => x.slug === slug);
  function add() {
    if (!slug || taken) return;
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
              {x.language ? ` [${x.language}]` : ""}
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
      <label>
        Page name
        <input
          maxLength={60}
          placeholder="About"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <p aria-live="polite">
        {!name.trim()
          ? "Start with a blank page and add blocks in Studio."
          : !slug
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
