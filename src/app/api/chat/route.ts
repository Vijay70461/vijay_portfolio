import { z } from "zod";
import { isSameOrigin } from "@/lib/same-origin";
import { clientIp } from "@/lib/client-ip";
import { serverEnv } from "@/lib/env";
import { buildSystemPrompt } from "@/lib/chat/knowledge";
import { MAX_MESSAGES, MAX_QUESTION_CHARS, MAX_REPLY_CHARS, MAX_TOTAL_CHARS } from "@/lib/chat/limits";

/**
 * "Ask about Vijay" chat endpoint.
 * Talks to any OpenAI-compatible chat API (Groq by default) and streams the
 * reply back as plain text. Configure with environment variables
 * (validated in src/lib/env.ts):
 *   CHAT_API_KEY   required, e.g. a Groq API key
 *   CHAT_BASE_URL  optional, default https://api.groq.com/openai/v1
 *   CHAT_MODEL     optional, default openai/gpt-oss-20b
 */

// How long the provider has to start answering, and to finish the whole reply.
const FIRST_RESPONSE_TIMEOUT_MS = 20_000;
const TOTAL_TIMEOUT_MS = 60_000;

// Built once per server instance: the facts only change with a redeploy.
let systemPrompt: string | undefined;

const bodySchema = z.object({
  messages: z
    .array(
      z.discriminatedUnion("role", [
        z.object({ role: z.literal("user"), content: z.string().trim().min(1).max(MAX_QUESTION_CHARS) }),
        z.object({ role: z.literal("assistant"), content: z.string().trim().min(1).max(MAX_REPLY_CHARS) }),
      ]),
    )
    .min(1)
    .max(MAX_MESSAGES)
    .refine((m) => m.at(-1)?.role === "user", "Last message must be from the user.")
    .refine((m) => m.reduce((n, x) => n + x.content.length, 0) <= MAX_TOTAL_CHARS, "Conversation too long."),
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
  const { CHAT_API_KEY: apiKey, CHAT_BASE_URL, CHAT_MODEL } = serverEnv();
  if (!apiKey) return text("The assistant isn't set up yet.", 503);
  // Only this site's own pages may use the endpoint, so other sites can't spend the API quota.
  if (!isSameOrigin(req)) return text("Forbidden.", 403);

  if (rateLimited(clientIp(req.headers))) {
    return text("You've sent a lot of messages. Please try again in a few minutes.", 429);
  }

  let body: z.infer<typeof bodySchema>;
  try {
    body = bodySchema.parse(await req.json());
  } catch {
    return text("Invalid request.", 400);
  }

  systemPrompt ??= buildSystemPrompt();
  const request = async (extra: Record<string, unknown>) => {
    const firstResponse = new AbortController();
    const timer = setTimeout(() => firstResponse.abort(), FIRST_RESPONSE_TIMEOUT_MS);
    const res = await fetch(`${CHAT_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: CHAT_MODEL,
        stream: true,
        temperature: 0.3,
        max_completion_tokens: 700,
        messages: [{ role: "system", content: systemPrompt }, ...body.messages],
        ...extra,
      }),
      // Stop if the visitor leaves, if the provider is slow to start, or if the
      // whole reply takes too long. The first-response timer stops once headers arrive.
      signal: AbortSignal.any([req.signal, firstResponse.signal, AbortSignal.timeout(TOTAL_TIMEOUT_MS)]),
    }).catch(() => null);
    clearTimeout(timer);
    return res;
  };

  // Low reasoning effort keeps token use (and free-tier rate limits) down on
  // reasoning models. If the provider or model rejects the field, retry without it.
  let upstream = await request({ reasoning_effort: "low" });
  if (upstream?.status === 400) {
    const detail = await upstream.text().catch(() => "");
    if (!/reasoning/i.test(detail)) {
      console.error("[chat] upstream rejected the request", detail);
      return text("The assistant couldn't answer that. Please rephrase and try again.", 502);
    }
    upstream = await request({});
  }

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

  /** Text from one SSE line ("data: {...}"); keep-alives, [DONE] and bad lines give "". */
  const deltaFrom = (line: string) => {
    const data = line.trim();
    if (!data.startsWith("data:")) return "";
    const payload = data.slice(5).trim();
    if (payload === "[DONE]") return "";
    try {
      const delta = JSON.parse(payload)?.choices?.[0]?.delta?.content;
      return typeof delta === "string" ? delta : "";
    } catch {
      return "";
    }
  };

  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      // Keep reading until we have text to send (some SSE chunks carry none).
      for (;;) {
        let chunk: ReadableStreamReadResult<Uint8Array>;
        try {
          chunk = await reader.read();
        } catch {
          // Timed out or failed mid-stream. Say so, unless the visitor left.
          if (!req.signal.aborted) controller.enqueue(encoder.encode("\n\n(Reply cut short. Please try again.)"));
          controller.close();
          return;
        }
        const { value, done } = chunk;
        if (done) {
          // The last line may arrive without a trailing newline.
          const last = deltaFrom(buffer + decoder.decode());
          if (last) controller.enqueue(encoder.encode(last));
          controller.close();
          return;
        }
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        const out = lines.map(deltaFrom).join("");
        if (out) {
          controller.enqueue(encoder.encode(out));
          return;
        }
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
