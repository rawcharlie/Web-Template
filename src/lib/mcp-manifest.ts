import { REGISTRY_ITEMS, filterAndRankItems } from "@/registry";
import { recommendComponents } from "@/lib/ai-discovery";
import { RADIUS_PRESETS, THEME_PRESETS } from "@/lib/theme-presets";

export interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, { type: string; description: string }>;
    required?: string[];
  };
}

export const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: "search_components",
    description:
      "Search WebCraft UI components, animations, sections, 3D blocks, and templates by keyword and optional category.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search keywords (e.g., pricing, spotlight, 3d)" },
        category: { type: "string", description: "Optional category ID or 'all'" },
      },
      required: ["query"],
    },
  },
  {
    name: "recommend_stack",
    description:
      "Recommend a cohesive bundle of WebCraft components, dependencies, and CLI install commands for a natural-language goal.",
    inputSchema: {
      type: "object",
      properties: {
        intent: { type: "string", description: "What the user wants to build" },
      },
      required: ["intent"],
    },
  },
  {
    name: "get_component_metadata",
    description:
      "Retrieve metadata, dependencies, source path, and JSX usage example for a specific WebCraft component ID.",
    inputSchema: {
      type: "object",
      properties: {
        id: { type: "string", description: "Registry component ID" },
      },
      required: ["id"],
    },
  },
  {
    name: "get_design_tokens",
    description:
      "List available WebCraft brand color presets and corner-radius token scales.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

export function executeMcpTool(
  name: string,
  args: Record<string, unknown> = {},
  origin = "",
) {
  switch (name) {
    case "search_components": {
      const query = typeof args.query === "string" ? args.query : "";
      const category = typeof args.category === "string" ? args.category : "all";
      const matches = filterAndRankItems(
        REGISTRY_ITEMS,
        query,
        category as Parameters<typeof filterAndRankItems>[2],
      ).slice(0, 12);
      return {
        count: matches.length,
        items: matches.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          description: item.description,
          sourcePath: item.sourcePath,
          dependencies: item.dependencies,
          installUrl: `${origin}/r/${item.id}.json`,
        })),
      };
    }
    case "recommend_stack": {
      const intent = typeof args.intent === "string" ? args.intent : "";
      const rec = recommendComponents(intent, 6, origin);
      return {
        intent,
        recommendations: rec.items.map((item) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          usageExample: item.usageExample,
        })),
        dependencies: rec.dependencies,
        installCommand: rec.installCommand,
        npmCommand: rec.npmCommand,
      };
    }
    case "get_component_metadata": {
      const id = typeof args.id === "string" ? args.id : "";
      const item = REGISTRY_ITEMS.find((entry) => entry.id === id);
      if (!item) {
        return { error: `Unknown component id: ${id}` };
      }
      return {
        ...item,
        installCommand: `npx shadcn@latest add ${origin}/r/${item.id}.json`,
      };
    }
    case "get_design_tokens": {
      return {
        themePresets: THEME_PRESETS,
        radiusPresets: RADIUS_PRESETS,
      };
    }
    default:
      return { error: `Unknown MCP tool: ${name}` };
  }
}
