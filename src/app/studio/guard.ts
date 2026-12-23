import { createHash, timingSafeEqual } from "node:crypto";

export function error(message: string, status: number) {
  return Response.json(
    { error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

export function digest(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function trustedOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  const url = new URL(origin);
  if (!["https:", "http:"].includes(url.protocol) || url.origin !== origin)
    return false;
  const host = request.headers.get("host") ?? new URL(request.url).host;
  if (url.host !== host.toLowerCase()) return false;
  const configured = process.env.STUDIO_ORIGIN;
  return configured
    ? origin === configured
    : url.protocol === new URL(request.url).protocol;
}

export function authorized(request: Request, secret?: string) {
  const origin = request.headers.get("origin");
  if (!trustedOrigin(request) || !origin) return false;
  if (!secret)
    return (
      process.env.NODE_ENV === "development" &&
      ["localhost", "127.0.0.1", "[::1]"].includes(new URL(origin).hostname)
    );
  return timingSafeEqual(
    Buffer.from(digest(request.headers.get("authorization") ?? "")),
    Buffer.from(digest("Bearer " + secret)),
  );
}

// Count actual bytes, including requests without a Content-Length header.
export async function readJson(message: Request | Response, limit: number) {
  const large = () => error("Payload too large.", 413);
  if (Number(message.headers.get("content-length")) > limit) {
    await message.body?.cancel().catch(() => {});
    return large();
  }
  const reader = message.body?.getReader();
  if (!reader) return error("Missing body.", 400);
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0,
    text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) {
        await reader.cancel().catch(() => {});
        return large();
      }
      text += decoder.decode(value, { stream: true });
    }
    const data = JSON.parse(text + decoder.decode());
    if (data && typeof data === "object" && !Array.isArray(data))
      return data as Record<string, unknown>;
  } catch {
    await reader.cancel().catch(() => {});
  } finally {
    reader.releaseLock();
  }
  return error("Invalid JSON object.", 400);
}
export function jsonRequest(req: Request) {
  return (
    req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() ===
    "application/json"
  );
}

// One rolling budget per server process, independent of forwarded client headers.
export function budget(limit: number, period: number) {
  const times: number[] = [];
  return () => {
    const now = Date.now();
    while (times.length && times[0] <= now - period) times.shift();
    if (times.length >= limit) {
      const seconds = Math.ceil((times[0] + period - now) / 1000);
      return Response.json(
        { error: "Usage limit reached. Try again in " + seconds + " seconds." },
        {
          status: 429,
          headers: {
            "Retry-After": String(seconds),
            "Cache-Control": "no-store",
          },
        },
      );
    }
    times.push(now);
  };
}
