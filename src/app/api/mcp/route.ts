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
    params?: { name?: string; arguments?: Record<string, unknown> };
  };

  try {
    body = (await request.json()) as typeof body;
  } catch {
    return Response.json(
      { jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } },
      { status: 400 },
    );
  }

  const rpcId = body.id ?? null;

  if (body.method === "initialize") {
    return Response.json({
      jsonrpc: "2.0",
      id: rpcId,
      result: {
        protocolVersion: "2024-11-05",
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
      error: { code: -32601, message: `Method not found: ${body.method ?? ""}` },
    },
    { status: 400 },
  );
}
