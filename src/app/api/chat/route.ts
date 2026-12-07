import { z } from "zod";
import { site } from "@/data/site";
import { serverEnv } from "@/lib/env";
import { buildSystemPrompt } from "@/lib/chat/knowledge";

/**
 * "Ask about Vijay" chat endpoint.
 * Talks to any OpenAI-compatible chat API (Groq by default) and streams the
 * reply back as plain text. Configure with environment variables
 * (validated in src/lib/env.ts):
 *   CHAT_API_KEY   required, e.g. a Groq API key
 *   CHAT_BASE_URL  optional, default https://api.groq.com/openai/v1
 *   CHAT_MODEL     optional, default openai/gpt-oss-20b
 */

const UPSTREAM_TIMEOUT_MS = 20_000;

const bodySchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(600),
      }),
    )
    .min(1)
    .max(12)
    .refine((m) => m[m.length - 1].role === "user", "Last message must be from the user."),
});

// In-memory rate limit: 20 messages per IP per 10 minutes.
// Resets on cold start; enough to stop casual abuse of the free API quota.
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 20;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

/**
 * Browsers always send Origin on cross-site POSTs. Only this site's own pages
 * may use the endpoint, so other sites can't spend the API quota.
 */
function allowedOrigin(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin) return req.headers.get("sec-fetch-site") !== "cross-site";
  return origin === new URL(req.url).origin || origin === site.url;
}

const text = (msg: string, status: number) =>
  new Response(msg, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(req: Request) {
  const { CHAT_API_KEY: apiKey, CHAT_BASE_URL, CHAT_MODEL } = serverEnv();
  if (!apiKey) return text("The assistant isn't set up yet.", 503);
  if (!allowedOrigin(req)) return text("Forbidden.", 403);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) {
    return text("You've sent a lot of messages. Please try again in a few minutes.", 429);
  }

  let body: z.infer<typeof bodySchema>;
  try {
    body = bodySchema.parse(await req.json());
  } catch {
    return text("Invalid request.", 400);
  }

  const request = (extra: Record<string, unknown>) =>
    fetch(`${CHAT_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: CHAT_MODEL,
        stream: true,
        temperature: 0.3,
        max_completion_tokens: 700,
        messages: [{ role: "system", content: buildSystemPrompt() }, ...body.messages],
        ...extra,
      }),
      // Stop if the visitor leaves, or if the provider takes too long to respond.
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(UPSTREAM_TIMEOUT_MS)]),
    }).catch(() => null);

  // Low reasoning effort keeps token use (and free-tier rate limits) down on
  // reasoning models. If the provider or model rejects the field, retry without it.
  let upstream = await request({ reasoning_effort: "low" });
  if (upstream?.status === 400) upstream = await request({});

  if (!upstream || !upstream.ok || !upstream.body) {
    const busy = upstream?.status === 429;
    console.error("[chat] upstream error", upstream?.status ?? "no response", await upstream?.text().catch(() => ""));
    return text(
      busy
        ? "The assistant is busy right now. Please try again in a minute."
        : "The assistant is unavailable right now.",
      busy ? 429 : 502,
    );
  }

  // Convert the OpenAI-style SSE stream ("data: {...}") into plain text chunks.
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  const reader = upstream.body.getReader();
  let buffer = "";

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      // Keep reading until we have text to send (some SSE chunks carry none).
      for (;;) {
        let chunk: ReadableStreamReadResult<Uint8Array>;
        try {
          chunk = await reader.read();
        } catch {
          // Timed out or aborted mid-stream: end what we've sent so far.
          controller.close();
          return;
        }
        const { value, done } = chunk;
        if (done) {
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        let sent = false;
        for (const line of lines) {
          const data = line.trim();
          if (!data.startsWith("data:")) continue;
          const payload = data.slice(5).trim();
          if (payload === "[DONE]") continue;
          try {
            const delta = JSON.parse(payload)?.choices?.[0]?.delta?.content;
            if (typeof delta === "string" && delta) {
              controller.enqueue(encoder.encode(delta));
              sent = true;
            }
          } catch {
            // Ignore keep-alive or partial lines.
          }
        }
        if (sent) return;
      }
    },
    cancel() {
      reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
