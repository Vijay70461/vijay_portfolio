import { z } from "zod";
import { isSameOrigin } from "@/lib/same-origin";

/**
 * Receives browser errors from src/lib/report-error.ts and writes them to the
 * server log, so client-side crashes show up in Vercel's logs.
 */
const MAX_BYTES = 8_000;

const reportSchema = z.object({
  source: z.string().max(40),
  message: z.string().max(500),
  stack: z.string().max(2000).optional(),
  digest: z.string().max(100).optional(),
  url: z.string().max(300),
});

/** The body as text, or null as soon as it passes `max` bytes (the rest is never read). */
async function readLimited(req: Request, max: number): Promise<string | null> {
  if (!req.body) return "";
  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > max) {
      reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    bytes.set(c, offset);
    offset += c.byteLength;
  }
  return new TextDecoder().decode(bytes);
}

export async function POST(req: Request) {
  if (!isSameOrigin(req)) return new Response(null, { status: 403 });
  // Reject big bodies before reading them; without a length header, stop reading at the limit.
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BYTES) return new Response(null, { status: 413 });
  const raw = await readLimited(req, MAX_BYTES);
  if (raw === null) return new Response(null, { status: 413 });

  let report: z.infer<typeof reportSchema>;
  try {
    report = reportSchema.parse(JSON.parse(raw));
  } catch {
    return new Response(null, { status: 400 });
  }

  console.error("[client-error]", JSON.stringify({ ...report, ua: req.headers.get("user-agent")?.slice(0, 200) }));
  return new Response(null, { status: 204 });
}
