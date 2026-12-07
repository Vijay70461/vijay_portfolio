import { z } from "zod";
import { buildSystemPrompt } from "@/lib/chat/knowledge";

/**
 * "Ask about Vijay" chat endpoint.
 * Talks to any OpenAI-compatible chat API (Groq by default) and streams the
 * reply back as plain text. Configure with environment variables:
 *   CHAT_API_KEY   required, e.g. a Groq API key
 *   CHAT_BASE_URL  optional, default https://api.groq.com/openai/v1
 *   CHAT_MODEL     optional, default openai/gpt-oss-20b
 */

const BASE_URL = process.env.CHAT_BASE_URL ?? "https://api.groq.com/openai/v1";
const MODEL = process.env.CHAT_MODEL ?? "openai/gpt-oss-20b";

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

const text = (msg: string, status: number) =>
  new Response(msg, { status, headers: { "Content-Type": "text/plain; charset=utf-8" } });

export async function POST(req: Request) {
  const apiKey = process.env.CHAT_API_KEY;
  if (!apiKey) return text("The assistant isn't set up yet.", 503);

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
    fetch(`${BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: MODEL,
        stream: true,
        temperature: 0.3,
        max_completion_tokens: 700,
        messages: [{ role: "system", content: buildSystemPrompt() }, ...body.messages],
        ...extra,
      }),
      signal: req.signal,
    }).catch(() => null);

  // Low reasoning effort keeps token use (and free-tier rate limits) down on
  // reasoning models. If the provider or model rejects the field, retry without it.
  let upstream = await request({ reasoning_effort: "low" });
  if (upstream?.status === 400) upstream = await request({});

  if (!upstream || !upstream.ok || !upstream.body) {
    const busy = upstream?.status === 429;
    console.error("[chat] upstream error", upstream?.status, await upstream?.text().catch(() => ""));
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
        const { value, done } = await reader.read();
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
