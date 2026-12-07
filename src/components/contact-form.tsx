"use client";

import { useActionState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { sendContact, type ContactState } from "@/lib/actions/contact";

const initial: ContactState = { status: "idle" };

const inputCls =
  "w-full rounded-md border border-border bg-bg-elev px-3 py-2.5 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent aria-[invalid=true]:border-red-500";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);

  if (state.status === "success") {
    return (
      <div role="status" className="rounded-xl border border-accent/50 bg-accent-soft p-8">
        <CheckCircle2 className="size-6 text-accent" />
        <p className="mt-3 text-lg font-medium">{state.message}</p>
        <p className="mt-1 font-mono text-sm text-muted">exit 0</p>
      </div>
    );
  }

  const err = state.errors ?? {};
  const v = state.values;

  return (
    <form action={action} noValidate className="space-y-5">
      {/* Honeypot field, hidden from people and screen readers */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Company <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={err.name} id="name">
          <input id="name" name="name" defaultValue={v?.name} autoComplete="name" required aria-invalid={!!err.name} aria-describedby={err.name ? "name-error" : undefined} className={inputCls} placeholder="Your name" />
        </Field>
        <Field label="Email" error={err.email} id="email">
          <input id="email" name="email" defaultValue={v?.email} type="email" autoComplete="email" required aria-invalid={!!err.email} aria-describedby={err.email ? "email-error" : undefined} className={inputCls} placeholder="you@company.com" />
        </Field>
      </div>
      <Field label="Message" error={err.message} id="message">
        <textarea id="message" name="message" defaultValue={v?.message} rows={6} required aria-invalid={!!err.message} aria-describedby={err.message ? "message-error" : undefined} className={inputCls} placeholder="Tell me about your project or role…" />
      </Field>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-500">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 items-center gap-2 rounded-md bg-accent px-5 font-mono text-sm font-medium text-accent-fg transition hover:opacity-90 disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {pending ? "sending…" : "send message"}
      </button>
    </form>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block font-mono text-xs uppercase tracking-wider text-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}
