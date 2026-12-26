"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  Bot,
  Package,
  Play,
  SlidersHorizontal,
  Sparkles,
  Terminal,
} from "lucide-react";
import { CopyButton } from "@/components/showcase/copy-button";
import { recommendComponents, getComponentHref } from "@/lib/ai-discovery";
import { directions, directionNames } from "@/studio/directions";
import { MCP_TOOLS } from "@/lib/mcp-manifest";
import { supportsPlayground } from "@/studio/playground";
import { REGISTRY_ITEMS } from "@/registry";

const QUICK_INTENTS = [
  "SaaS pricing & KPI dashboard",
  "3D WebGL portfolio with magnetic buttons",
  "Cursor spotlight & creative image gallery",
  "Motion landing page with sticky scroll",
];

const emptySubscribe = () => () => {};

export function AiKitWorkbench() {
  const [intent, setIntent] = useState("SaaS pricing & KPI dashboard");
  const [mcpTool, setMcpTool] = useState(MCP_TOOLS[1].name);
  const [mcpOutput, setMcpOutput] = useState<string>("");
  const [testingMcp, setTestingMcp] = useState(false);

  const origin = useSyncExternalStore(
    emptySubscribe,
    () => window.location.origin,
    () => "http://localhost:3000",
  );

  const [skill, setSkill] = useState<keyof typeof directions>("Minimal");
  const rec = recommendComponents(intent, 6, origin);
  const mcpConfigJson = JSON.stringify(
    {
      mcpServers: {
        "webcraft-ui": {
          url: `${origin}/api/mcp`,
          transport: "http",
        },
      },
    },
    null,
    2,
  );

  const dependencyCounts = REGISTRY_ITEMS.reduce<Record<string, number>>(
    (acc, item) => {
      for (const dep of item.dependencies) {
        acc[dep] = (acc[dep] ?? 0) + 1;
      }
      return acc;
    },
    {},
  );

  async function runMcpTest() {
    setTestingMcp(true);
    try {
      const args =
        mcpTool === "search_components"
          ? { query: intent }
          : mcpTool === "recommend_stack"
            ? { intent }
            : mcpTool === "get_component_metadata"
              ? { id: rec.items[0]?.id ?? "spotlight-card" }
              : {};
      const res = await fetch("/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "tools/call",
          params: { name: mcpTool, arguments: args },
        }),
      });
      const data = (await res.json()) as {
        result?: { content?: Array<{ text?: string }> };
      };
      setMcpOutput(
        data.result?.content?.[0]?.text ?? JSON.stringify(data, null, 2),
      );
    } catch (err) {
      setMcpOutput(String(err));
    } finally {
      setTestingMcp(false);
    }
  }

  return (
    <div className="space-y-8">
      <section className="rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="space-y-1">
            <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-foreground">
              <Sparkles className="size-4 text-primary" aria-hidden="true" />
              AI Component Discovery
            </h2>
            <p className="text-sm text-muted-foreground">
              Describe what you want to build and generate a matched component
              bundle, dependencies, and CLI commands.
            </p>
          </div>
          <span className="rounded-full border border-border bg-surface px-3 py-1 font-mono text-xs text-muted-foreground">
            {REGISTRY_ITEMS.length} indexed blocks
          </span>
        </div>

        <div className="space-y-3">
          <input
            type="search"
            aria-label="Describe what you want to build"
            value={intent}
            onChange={(e) => setIntent(e.target.value)}
            placeholder="e.g., 3D portfolio with magnetic buttons and shader hero..."
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          <div className="flex flex-wrap gap-2">
            {QUICK_INTENTS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => setIntent(chip)}
                className="rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted-foreground hover:border-primary hover:text-primary"
              >
                {chip}
              </button>
            ))}
          </div>
        </div>

        <details className="rounded-xl border border-border p-4">
          <summary className="cursor-pointer font-semibold">
            Design skills · prepare an agent brief
          </summary>
          <select
            className="my-3 rounded-lg border border-border bg-surface p-2"
            aria-label="Design skill"
            value={skill}
            onChange={(e) =>
              setSkill(e.target.value as keyof typeof directions)
            }
          >
            {directionNames.map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
          <p className="mb-3 text-sm">{directions[skill].brief}</p>
          <CopyButton
            label="Copy agent brief"
            value={[
              "Build: " + intent,
              "Direction: " + skill,
              directions[skill].brief,
              "Brand settings: " + JSON.stringify(directions[skill].settings),
              "Use get_component_metadata to inspect these WebCraft blocks: " +
                directions[skill].sections.join(", "),
              "Relevant components: " + rec.items.map((i) => i.id).join(", "),
              "Reuse existing components. Check keyboard navigation, contrast, reduced motion and mobile layout. Keep changes scoped to the request.",
            ].join("\n")}
          />
        </details>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {rec.items.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-border bg-surface p-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-foreground">
                    {item.name}
                  </span>
                  <span className="rounded-md bg-muted px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs leading-5 text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3 text-xs">
                <Link
                  href={getComponentHref(item)}
                  className="font-medium text-primary hover:underline"
                >
                  Inspect
                </Link>
                {supportsPlayground(item.id) && (
                  <Link
                    href={`/playground?item=${item.id}`}
                    className="inline-flex items-center gap-1 font-medium text-foreground hover:text-primary"
                  >
                    <SlidersHorizontal className="size-3" />
                    Playground
                  </Link>
                )}
                <Link
                  href={`/studio?item=${item.id}`}
                  className="ml-auto font-medium text-muted-foreground hover:text-foreground"
                >
                  + Studio
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-4 rounded-xl border border-border bg-surface p-4 lg:grid-cols-2">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <Terminal className="size-3.5 text-primary" />
                Registry Install Command
              </span>
              <CopyButton value={rec.installCommand} label="Copy CLI" />
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3 font-mono text-[11px] text-muted-foreground">
              <code>{rec.installCommand}</code>
            </pre>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <Package className="size-3.5 text-primary" />
                Bundle Dependencies ({rec.dependencies.length})
              </span>
              <CopyButton value={rec.npmCommand} label="Copy npm" />
            </div>
            <pre className="overflow-x-auto rounded-lg border border-border bg-surface-elevated p-3 font-mono text-[11px] text-muted-foreground">
              <code>{rec.npmCommand}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-2 text-lg font-semibold">
              <Bot className="size-4 text-primary" aria-hidden="true" />
              MCP Server Integration
            </h2>
            <CopyButton value={mcpConfigJson} label="Copy config" />
          </div>
          <p className="text-sm text-muted-foreground">
            Connect Cursor, Claude Desktop, or Antigravity directly to your live{" "}
            <code className="font-mono text-foreground">/api/mcp</code> endpoint
            for real-time registry search and token discovery.
          </p>
          <pre className="overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-xs leading-6 text-foreground">
            <code>{mcpConfigJson}</code>
          </pre>

          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Available MCP Tools ({MCP_TOOLS.length})
            </p>
            <ul className="space-y-2">
              {MCP_TOOLS.map((tool) => (
                <li
                  key={tool.name}
                  className="rounded-xl border border-border bg-surface p-3 text-xs"
                >
                  <code className="font-mono font-semibold text-primary">
                    {tool.name}
                  </code>
                  <p className="mt-1 text-muted-foreground">
                    {tool.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-border bg-surface-elevated p-6 shadow-sm">
          <h2 className="text-lg font-semibold">Live MCP Tool Tester</h2>
          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Select MCP tool"
              value={mcpTool}
              onChange={(e) => setMcpTool(e.target.value)}
              className="flex-1 rounded-lg border border-border bg-surface px-3 py-2 text-sm"
            >
              {MCP_TOOLS.map((t) => (
                <option key={t.name} value={t.name}>
                  {t.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={runMcpTest}
              disabled={testingMcp}
              className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-hover disabled:opacity-50"
            >
              <Play className="size-3.5" aria-hidden="true" />
              {testingMcp ? "Running..." : "Invoke"}
            </button>
          </div>
          <pre className="max-h-72 overflow-auto rounded-xl border border-border bg-surface p-4 font-mono text-[11px] leading-5 text-foreground">
            <code>
              {mcpOutput ||
                "// Click Invoke to test POST /api/mcp with the current query."}
            </code>
          </pre>

          <div className="border-t border-border pt-4">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Workspace Package Footprint
            </p>
            <div className="flex flex-wrap gap-2">
              {Object.entries(dependencyCounts)
                .sort((a, b) => b[1] - a[1])
                .map(([pkg, count]) => (
                  <span
                    key={pkg}
                    className="rounded-lg border border-border bg-surface px-2.5 py-1 font-mono text-xs text-foreground"
                  >
                    {pkg}{" "}
                    <span className="text-muted-foreground">({count})</span>
                  </span>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
