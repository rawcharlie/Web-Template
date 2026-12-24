import type { Metadata } from "next";
import { AiKitWorkbench } from "@/components/showcase/ai-kit-workbench";

export const metadata: Metadata = {
  title: "AI Agent Kit & MCP",
  description:
    "AI-powered component discovery, MCP server integration, CLI install commands, and dependency management.",
};

export default function AiKitPage() {
  return (
    <div className="w-full min-w-0 space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">
          AI Agent Kit &amp; MCP
        </h1>
        <p className="text-sm text-muted-foreground">
          Discover component stacks by intent, manage dependencies, and connect
          external AI agents via WebCraft&apos;s local MCP endpoint.
        </p>
      </div>
      <AiKitWorkbench />
    </div>
  );
}
