import "server-only";
import { z } from "zod";

/**
 * Server-side environment variables, checked once when first used.
 * ("server-only" makes importing this from a Client Component a build error.)
 * All are optional (features switch off when their key is missing), but a value
 * that is set and malformed throws with a clear message instead of failing later.
 */
const schema = z.object({
  RESEND_API_KEY: z.string().min(1).optional(),
  CONTACT_FROM: z.string().min(3).optional(),
  CONTACT_TO: z.email().optional(),
  CHAT_API_KEY: z.string().min(1).optional(),
  CHAT_BASE_URL: z.url().default("https://api.groq.com/openai/v1"),
  CHAT_MODEL: z.string().min(1).default("openai/gpt-oss-20b"),
  GOOGLE_SITE_VERIFICATION: z.string().min(1).optional(),
});

export type ServerEnv = z.infer<typeof schema>;

let cached: ServerEnv | undefined;

export function serverEnv(): ServerEnv {
  if (cached) return cached;
  // Treat empty strings (e.g. "KEY=" in a .env file) as unset.
  const input = Object.fromEntries(Object.keys(schema.shape).map((k) => [k, process.env[k] || undefined]));
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const problems = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Invalid environment variables: ${problems}`);
  }
  cached = parsed.data;
  return cached;
}
