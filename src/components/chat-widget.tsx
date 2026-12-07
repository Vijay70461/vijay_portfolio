"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUp, MessageCircle, X } from "lucide-react";
import { site } from "@/data/site";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What's Vijay's tech stack?",
  "Is he open to new roles?",
  "Tell me about his backend work",
  "Which project is he proudest of?",
  "How can I contact him?",
];

const linkCls = "text-accent underline underline-offset-2";
const EMAIL = /^[\w.+-]+@[\w-]+\.[\w.]+$/;

/** Turns site paths, URLs, emails and **bold** in a reply into rich text. */
function renderRich(text: string): ReactNode[] {
  const pattern =
    /(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+|\/(?:projects|blog)\/[a-z0-9-]+|\/(?:projects|blog|about|contact)\b|\/resume\.pdf)/g;
  return text.split(pattern).map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (/^https?:\/\//.test(part) || EMAIL.test(part)) {
      // The pattern can swallow sentence punctuation; keep it outside the link.
      const value = part.replace(/[.,]+$/, "");
      const trailing = part.slice(value.length);
      const isUrl = value.startsWith("http");
      return (
        <Fragment key={i}>
          {isUrl ? (
            <a href={value} target="_blank" rel="noreferrer" className={linkCls}>
              {value}
            </a>
          ) : (
            <a href={`mailto:${value}`} className={linkCls}>
              {value}
            </a>
          )}
          {trailing}
        </Fragment>
      );
    }
    if (part.startsWith("/")) {
      return part.endsWith(".pdf") ? (
        <a key={i} href={part} className={linkCls}>
          {part}
        </a>
      ) : (
        <Link key={i} href={part} className={linkCls}>
          {part}
        </Link>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  // Screen readers hear each finished answer once, not every streamed chunk.
  const [announcement, setAnnouncement] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function send(text: string) {
    const question = text.trim().slice(0, 600);
    if (!question || loading) return;

    const history: Msg[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    setAnnouncement("");

    const controller = new AbortController();
    abortRef.current = controller;

    let reply = "";
    const setReply = (fn: (prev: string) => string) =>
      setMessages((m) => {
        const copy = [...m];
        const last = copy[copy.length - 1];
        copy[copy.length - 1] = { ...last, content: fn(last.content) };
        return copy;
      });
    const replaceReply = (value: string) => {
      reply = value;
      setReply(() => value);
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history.slice(-12) }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const msg = await res.text().catch(() => "");
        replaceReply(`${msg || "Something went wrong."} You can also email ${site.email}.`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        reply += chunk;
        setReply((prev) => prev + chunk);
      }
      if (!reply) replaceReply(`Sorry, I couldn't answer that. You can email ${site.email}.`);
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        replaceReply(`Connection problem. Please try again, or email ${site.email}.`);
      }
    } finally {
      setAnnouncement(reply);
      setLoading(false);
      abortRef.current = null;
    }
  }

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={`Ask about ${site.shortName}`}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
          }}
          className="fixed inset-x-3 bottom-20 z-50 flex max-h-[min(600px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border border-border bg-bg-elev shadow-[0_24px_64px_-16px_rgba(0,0,0,0.35)] sm:inset-x-auto sm:right-6 sm:w-[380px]"
        >
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <div>
              <p className="text-sm font-semibold tracking-tight">Ask about {site.shortName}</p>
              <p className="text-xs text-subtle">AI assistant · answers from this site</p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="grid size-8 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-fg"
            >
              <X className="size-4" />
            </button>
          </div>

          <div ref={listRef} className="scroll-thin flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.length === 0 ? (
              <div>
                <p className="text-sm leading-relaxed text-muted">
                  Hi! I can answer questions about {site.shortName}&apos;s experience, projects and skills.
                  Try one of these:
                </p>
                <div className="mt-4 flex flex-col items-start gap-2">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-border px-3 py-1.5 text-left text-sm text-fg transition-colors hover:border-fg/30 hover:bg-accent-soft"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              // Messages are only ever appended, so the index is a stable key.
              messages.map((m, i) => (
                <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
                  <div
                    className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
                      m.role === "user" ? "rounded-br-md bg-fg text-bg" : "rounded-bl-md bg-accent-soft text-fg"
                    }`}
                  >
                    {m.content ? (
                      m.role === "assistant" ? renderRich(m.content) : m.content
                    ) : (
                      <span className="inline-flex gap-1 py-1" role="img" aria-label="Typing">
                        <span className="size-1.5 animate-bounce rounded-full bg-subtle [animation-delay:-0.3s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-subtle [animation-delay:-0.15s]" />
                        <span className="size-1.5 animate-bounce rounded-full bg-subtle" />
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-end gap-2 border-t border-border p-3"
          >
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              rows={1}
              maxLength={600}
              placeholder="Ask a question…"
              aria-label="Your question"
              className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border border-border bg-bg px-3 py-2.5 text-sm outline-none placeholder:text-subtle focus:border-fg/40"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send"
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-fg text-bg transition-opacity disabled:opacity-40"
            >
              <ArrowUp className="size-4" />
            </button>
          </form>
          <p className="sr-only" role="status" aria-live="polite">
            {announcement}
          </p>
          <p className="px-4 pb-2.5 text-center text-[11px] text-subtle">
            AI can make mistakes. For anything important, email{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-2">
              {site.shortName}
            </a>
            .
          </p>
        </div>
      )}

      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : `Ask about ${site.shortName}`}
        aria-expanded={open}
        className="fixed bottom-5 right-5 z-50 flex h-12 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] transition hover:opacity-90 sm:right-6"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="hidden sm:inline">{open ? "Close" : `Ask about ${site.shortName}`}</span>
      </button>
    </>
  );
}
