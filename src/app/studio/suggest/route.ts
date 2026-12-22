import { z } from "zod";
const input = z.object({
  instruction: z.string().min(1).max(3000),
  source: z.string().max(60000),
  context: z.string().max(2000),
});
export async function POST(request: Request) {
  const endpoint = process.env.STUDIO_CHAT_URL,
    model = process.env.STUDIO_CHAT_MODEL;
  if (!endpoint || !model)
    return Response.json(
      {
        error:
          "Set STUDIO_CHAT_URL and STUDIO_CHAT_MODEL in .env.local to enable suggestions.",
      },
      { status: 503 },
    );
  if (
    request.headers.get("origin") !== new URL(request.url).origin ||
    (process.env.NODE_ENV === "production" &&
      process.env.STUDIO_ENABLE_CHAT !== "true")
  )
    return Response.json(
      { error: "Chat is disabled for this origin." },
      { status: 403 },
    );
  const data = input.safeParse(await request.json().catch(() => null));
  if (!data.success)
    return Response.json(
      { error: "Check prompt and source length." },
      { status: 400 },
    );
  try {
    const result = await fetch(endpoint, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(60000),
      headers: {
        "Content-Type": "application/json",
        ...(process.env.STUDIO_CHAT_KEY
          ? { Authorization: "Bearer " + process.env.STUDIO_CHAT_KEY }
          : {}),
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content:
              "Return just the modified TSX file. Preserve exports, dependencies and import paths. No Markdown fences.",
          },
          { role: "user", content: JSON.stringify(data.data) },
        ],
      }),
    });
    const content = (await result.json()).choices?.[0]?.message?.content;
    if (result.ok && typeof content === "string")
      return Response.json({
        code: content.replace(/^\s*```\w*\s*|\s*```\s*$/g, ""),
      });
  } catch {}
  return Response.json(
    { error: "The configured provider did not return a suggestion." },
    { status: 502 },
  );
}
