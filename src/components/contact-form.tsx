"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { sendContact, type ContactState } from "@/lib/actions/contact";
import { HONEYPOT_FIELD } from "@/lib/actions/honeypot";

const initial: ContactState = { status: "idle" };

const inputCls =
  // text-base on phones: iOS Safari zooms the page when a focused field is under 16px.
  "w-full rounded-md border border-border bg-bg-elev px-3 py-2.5 text-base outline-none sm:text-sm transition-[border-color,box-shadow] placeholder:text-subtle focus:border-accent focus:ring-2 focus:ring-accent/30 aria-[invalid=true]:border-red-600 dark:aria-[invalid=true]:border-red-400";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendContact, initial);
  const successRef = useRef<HTMLDivElement>(null);

  // The form disappears on success, so move focus to the confirmation; screen
  // readers then read it out and keyboard users don't land back at the page top.
  useEffect(() => {
    if (state.status === "success") successRef.current?.focus();
  }, [state.status]);

  // After a failed check, put the cursor in the first field that needs fixing.
  // `state` only changes when the form is submitted, so this never interrupts typing.
  useEffect(() => {
    if (state.status !== "error" || !state.errors) return;
    const first = (["name", "email", "message"] as const).find((k) => state.errors?.[k]);
    if (first) document.getElementById(first)?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-border bg-bg-elev p-8 outline-none"
      >
        <CheckCircle2 className="size-6 text-accent" />
        <p className="mt-3 text-lg font-medium">{state.message}</p>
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
          Leave this empty <input type="text" name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="one-time-code" />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" error={err.name} id="name">
          <input
            id="name"
            name="name"
            defaultValue={v?.name}
            autoComplete="name"
            required
            aria-invalid={!!err.name}
            aria-describedby={err.name ? "name-error" : undefined}
            className={inputCls}
            placeholder="Your name"
          />
        </Field>
        <Field label="Email" error={err.email} id="email">
          <input
            id="email"
            name="email"
            defaultValue={v?.email}
            type="email"
            autoComplete="email"
            required
            aria-invalid={!!err.email}
            aria-describedby={err.email ? "email-error" : undefined}
            className={inputCls}
            placeholder="you@company.com"
          />
        </Field>
      </div>
      <Field label="Message" error={err.message} id="message">
        <textarea
          id="message"
          name="message"
          defaultValue={v?.message}
          rows={6}
          required
          aria-invalid={!!err.message}
          aria-describedby={err.message ? "message-error" : undefined}
          className={inputCls}
          placeholder="Tell me about your project or role…"
        />
      </Field>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-fg px-6 text-sm font-medium text-bg transition hover:opacity-85 disabled:opacity-60"
      >
        {pending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs text-red-700 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
