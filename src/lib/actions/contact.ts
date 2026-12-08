"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { site } from "@/data/site";
import { serverEnv } from "@/lib/env";
import { escapeHtml } from "@/lib/escape-html";
import { clientIp } from "@/lib/client-ip";
import { HONEYPOT_FIELD } from "./honeypot";

export type ContactState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<"name" | "email" | "message", string>>;
  /** Echoed back on error so the visitor doesn't lose what they typed. */
  values?: { name: string; email: string; message: string };
};

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().pipe(z.email("Please enter a valid email address.")),
  message: z.string().trim().min(10, "A few more words, please (10+ characters).").max(5000),
});

// Simple in-memory rate limit: 3 messages per IP per 10 minutes.
// (Resets when the server restarts; enough to stop casual spam.)
const WINDOW_MS = 10 * 60 * 1000;
const LIMIT = 3;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot: real users never see or fill this field. Logged so false positives show up.
  if (formData.get(HONEYPOT_FIELD)) {
    console.warn("[contact] honeypot filled; message dropped");
    return { status: "success", message: "Thanks! Message sent." };
  }

  const values = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
  const parsed = schema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["errors"]>;
      errors[key] ??= issue.message;
    }
    return { status: "error", message: "Please fix the highlighted fields.", errors, values };
  }

  if (rateLimited(clientIp(await headers()))) {
    return { status: "error", message: "Too many messages. Please try again in a few minutes.", values };
  }

  const { name, email, message } = parsed.data;
  const { RESEND_API_KEY: apiKey, CONTACT_FROM, CONTACT_TO } = serverEnv();

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contact] RESEND_API_KEY not set; message not emailed:", { name, email, message });
      return { status: "success", message: "Thanks! (Dev mode: message logged, not emailed.)" };
    }
    return {
      status: "error",
      message: `The form isn't set up yet. Please email ${site.email} directly.`,
      values,
    };
  }

  // Newlines in a subject line can break email headers.
  const subjectName = name.replace(/[\r\n]+/g, " ");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM ?? "Portfolio <onboarding@resend.dev>",
      to: [CONTACT_TO ?? site.email],
      reply_to: email,
      subject: `Portfolio message from ${subjectName}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
    }),
    signal: AbortSignal.timeout(15_000),
  }).catch((err: unknown) => {
    console.error("[contact] Resend request failed", err);
    return null;
  });

  if (!res?.ok) {
    console.error("[contact] Resend error", res?.status, await res?.text().catch(() => ""));
    return {
      status: "error",
      message: `Something went wrong sending your message. Please email ${site.email} directly.`,
      values,
    };
  }

  return { status: "success", message: "Thanks! Your message is on its way. I'll reply soon." };
}
