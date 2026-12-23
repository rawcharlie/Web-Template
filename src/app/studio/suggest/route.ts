import { z } from "zod";
import { authorized, budget, error, jsonRequest, readJson } from "../guard";
const burst = budget(10, 60000);
const hourly = budget(60, 3600000);
const providerReply = z.object({
  choices: z.array(
    z.object({ message: z.object({ content: z.string().max(120000) }) }),
  ),
});
const input = z.object({
  image: z
    .string()
    .max(2700000)
    .regex(/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+=*$/)
    .optional(),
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
    !authorized(request, process.env.STUDIO_CHAT_ACCESS_KEY) ||
    (process.env.NODE_ENV === "production" &&
      process.env.STUDIO_ENABLE_CHAT !== "true")
  )
    return Response.json(
      { error: "Suggestions disabled or Studio access key invalid." },
      { status: 403 },
    );
  if (!jsonRequest(request)) return error("Expected JSON.", 415);
  const body = await readJson(request, 3200000);
  if (body instanceof Response) return body;
  const data = input.safeParse(body);
  if (!data.success)
    return Response.json(
      { error: "Check prompt and source length." },
      { status: 400 },
    );
  const limited = burst() ?? hourly();
  if (limited) return limited;
  const { image, ...prompt } = data.data;
  const text = JSON.stringify(prompt);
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
          {
            role: "user",
            content: image
              ? [
                  { type: "text", text },
                  { type: "image_url", image_url: { url: image } },
                ]
              : text,
          },
        ],
      }),
    });
    const content = providerReply.safeParse(await readJson(result, 1000000))
      .data?.choices[0]?.message.content;
    if (result.ok && typeof content === "string")
      return Response.json(
        {
          code: content.replace(/^\s*```\w*\s*|\s*```\s*$/g, ""),
        },
        { headers: { "Cache-Control": "no-store" } },
      );
  } catch {}
  return Response.json(
    { error: "The configured provider did not return a suggestion." },
    { status: 502 },
  );
}
