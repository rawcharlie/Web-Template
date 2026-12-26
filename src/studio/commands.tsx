import { useEffect, useRef, useState } from "react";
import {
  ClipboardList,
  MessageSquare,
  Activity,
  Plug,
  FileCode2,
  FolderGit2,
  GitBranch,
  Search,
  Sparkles,
} from "lucide-react";

const commands = [
  {
    id: "brief",
    group: "Client",
    label: "Client brief",
    icon: ClipboardList,
    tags: "details notes",
  },
  {
    id: "review",
    group: "Client",
    label: "Client review",
    icon: MessageSquare,
    tags: "feedback comments share",
  },
  {
    id: "health",
    group: "Project",
    label: "Project health",
    icon: Activity,
    tags: "website checks audit",
  },
  {
    id: "connections",
    group: "Project",
    label: "Integrations",
    icon: Plug,
    tags: "providers",
  },
  {
    id: "import",
    group: "Development",
    label: "Import TSX",
    icon: FileCode2,
    tags: "react component",
  },
  {
    id: "connect",
    group: "Development",
    label: "Connect a local project",
    icon: FolderGit2,
    tags: "git folder",
  },
  {
    id: "workflow",
    group: "Client",
    label: "Client workflow & localization",
    icon: GitBranch,
    tags: "copy handoff staging branch translate language",
  },
  {
    id: "skills",
    group: "Development",
    label: "AI design skills",
    icon: Sparkles,
    tags: "ai direction prompt suggestions design system",
  },
];

export function Commands({ open }: { open: (id: string) => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const list = useRef<HTMLDivElement>(null);
  const term = query.trim().toLowerCase();
  const matches = commands.filter(({ label, group, tags }) =>
    [label, group, tags].join(" ").toLowerCase().includes(term),
  );
  const active = matches[index]?.id;
  useEffect(() => {
    list.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active, query]);

  return (
    <>
      <div className="wc-command-search">
        <Search aria-hidden="true" />
        <input
          role="combobox"
          aria-label="Find a command"
          aria-expanded="true"
          aria-autocomplete="list"
          aria-controls="wc-commands"
          aria-activedescendant={active ? "cmd-" + active : undefined}
          placeholder="Search commands"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            if (
              e.nativeEvent.isComposing ||
              e.altKey ||
              e.metaKey ||
              e.ctrlKey ||
              !matches.length
            )
              return;
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setIndex(
                (index + (e.key === "ArrowDown" ? 1 : -1) + matches.length) %
                  matches.length,
              );
            } else if (e.key === "Enter" && active) {
              e.preventDefault();
              open(active);
            } else if (!term && /^[1-8]$/.test(e.key)) {
              e.preventDefault();
              open(commands[Number(e.key) - 1].id);
            }
          }}
        />
      </div>
      <div
        ref={list}
        className="wc-command-list"
        id="wc-commands"
        role="listbox"
        aria-label="Studio tools"
      >
        {matches.map(({ id, label, group, icon: Icon }, i) => (
          <div key={id} role="presentation">
            {matches[i - 1]?.group !== group && (
              <div className="wc-command-group">{group}</div>
            )}
            <button
              type="button"
              role="option"
              id={"cmd-" + id}
              aria-selected={id === active}
              tabIndex={-1}
              onClick={() => open(id)}
            >
              <Icon aria-hidden="true" />
              {label}
              {!term && <kbd aria-hidden="true">{i + 1}</kbd>}
            </button>
          </div>
        ))}
      </div>
      {!matches.length && <p role="status">No matching commands.</p>}
      <div className="wc-command-help">
        <span>↑ ↓ Navigate</span>
        <span>↵ Open</span>
        <span>Esc Close</span>
      </div>
    </>
  );
}
