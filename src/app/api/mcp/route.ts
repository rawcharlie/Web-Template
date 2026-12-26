import { MCP_TOOLS, executeMcpTool } from "@/lib/mcp-manifest";
import { REGISTRY_ITEMS } from "@/registry";

export async function GET(request: Request) {
  const origin = new URL(request.url).origin;
  return Response.json({
    name: "webcraft-ui-mcp",
    version: "1.0.0",
    protocolVersion: "2024-11-05",
    totalRegistryItems: REGISTRY_ITEMS.length,
    endpoint: `${origin}/api/mcp`,
    tools: MCP_TOOLS,
  });
}

export async function POST(request: Request) {
  const origin = new URL(request.url).origin;
  let body: {
    jsonrpc?: string;
    id?: string | number | null;
    method?: string;
    params?: {
      protocolVersion?: string;
      name?: string;
      arguments?: Record<string, unknown>;
    };
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      },
      { status: 400 },
    );
  }

  if (!body || body.jsonrpc !== "2.0" || typeof body.method !== "string") {
    return Response.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32600, message: "Invalid request" },
      },
      { status: 400 },
    );
  }
  if (body.id === undefined) return new Response(null, { status: 202 });
  const rpcId = body.id ?? null;
  if (body.method === "ping")
    return Response.json({ jsonrpc: "2.0", id: rpcId, result: {} });

  if (body.method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id: rpcId,
      result: {
        protocolVersion:
          ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"].find(
            (v) => v === body.params?.protocolVersion,
          ) ?? "2025-03-26",
        serverInfo: { name: "webcraft-ui-mcp", version: "1.0.0" },
        capabilities: { tools: {} },
      },
    });
  }

  if (body.method === "tools/list") {
    return Response.json({
      jsonrpc: "2.0",
      id: rpcId,
      result: { tools: MCP_TOOLS },
    });
  }

  if (body.method === "tools/call") {
    const toolName = body.params?.name ?? "";
    const toolArgs = body.params?.arguments ?? {};
    const tool = MCP_TOOLS.find((t) => t.name === toolName);
    if (
      !tool ||
      !toolArgs ||
      typeof toolArgs !== "object" ||
      Array.isArray(toolArgs) ||
      tool.inputSchema.required?.some(
        (key) => typeof toolArgs[key] !== "string",
      ) ||
      Object.values(toolArgs).some((v) => typeof v !== "string")
    ) {
      return Response.json({
        jsonrpc: "2.0",
        id: rpcId,
        error: { code: -32602, message: "Unknown tool or invalid arguments" },
      });
    }
    const payload = executeMcpTool(toolName, toolArgs, origin);
    return Response.json({
      jsonrpc: "2.0",
      id: rpcId,
      result: {
        content: [{ type: "text", text: JSON.stringify(payload, null, 2) }],
      },
    });
  }

  return Response.json(
    {
      jsonrpc: "2.0",
      id: rpcId,
      error: {
        code: -32601,
        message: `Method not found: ${body.method ?? ""}`,
      },
    },
    { status: 400 },
  );
}
