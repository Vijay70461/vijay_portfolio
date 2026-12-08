"use client";

import Link from "next/link";
import { Fragment, memo, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowUp, RotateCcw, Square, X } from "lucide-react";
import { profile, site } from "@/data/site";
import { MAX_MESSAGES, MAX_QUESTION_CHARS, MAX_REPLY_CHARS, MAX_TOTAL_CHARS } from "@/lib/chat/limits";

/** `error` marks fallback text we showed ourselves; it is never sent back to the model. */
type Msg = { role: "user" | "assistant"; content: string; error?: boolean };

const SUGGESTIONS = [
  `What's ${site.shortName}'s tech stack?`,
  ...(profile.openTo ? ["Is he open to new roles?"] : []),
  "Tell me about his backend work",
  "Which project is he proudest of?",
  "How can I contact him?",
];

const linkCls = "text-accent underline underline-offset-2";
const EMAIL = /^[\w.+-]+@[\w-]+\.[\w.]+$/;

/**
 * Turns site paths, URLs, emails and **bold** in a reply into rich text.
 * Only pages that exist become links, so a slug the model made up stays plain text.
 */
function renderRich(text: string, pages: ReadonlySet<string>): ReactNode[] {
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
      if (!pages.has(part)) return <Fragment key={i}>{part}</Fragment>;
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

/**
 * The recent turns to send, within the limits /api/chat checks (lib/chat/limits.ts):
 * real turns only (never our own error notes), long replies cut short, and the
 * oldest messages dropped first when there are too many or too much text.
 */
function toRequest(history: Msg[]) {
  const turns = history
    .filter((m) => !m.error && m.content.trim())
    .slice(-MAX_MESSAGES)
    .map(({ role, content }) => ({
      role,
      content: role === "assistant" ? content.slice(0, MAX_REPLY_CHARS) : content,
    }));
  while (turns.length > 1 && turns.reduce((n, t) => n + t.content.length, 0) > MAX_TOTAL_CHARS) turns.shift();
  return turns;
}

/** One message. Memoized so streaming into the last reply doesn't re-render the rest. */
const Bubble = memo(function Bubble({
  role,
  content,
  pages,
}: {
  role: Msg["role"];
  content: string;
  pages: ReadonlySet<string>;
}) {
  return (
    <div className={role === "user" ? "flex justify-end" : "flex justify-start"}>
      <div
        className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-sm leading-relaxed ${
          role === "user" ? "rounded-br-md bg-fg text-bg" : "rounded-bl-md bg-accent-soft text-fg"
        }`}
      >
        {content ? (
          role === "assistant" ? (
            renderRich(content, pages)
          ) : (
            content
          )
        ) : (
          <span className="inline-flex gap-1 py-1" role="img" aria-label="Typing">
            <span className="size-1.5 animate-bounce rounded-full bg-subtle [animation-delay:-0.3s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-subtle [animation-delay:-0.15s]" />
            <span className="size-1.5 animate-bounce rounded-full bg-subtle" />
          </span>
        )}
      </div>
    </div>
  );
});

export function ChatPanel({
  id,
  open,
  onClose,
  pages: pageList,
}: {
  id: string;
  open: boolean;
  onClose: () => void;
  /** Every page path on the site (e.g. "/projects/x"), so replies only link to real pages. */
  pages: string[];
}) {
  const pages = useMemo(() => new Set(pageList), [pageList]);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  // Screen readers hear each finished answer once, not every streamed chunk.
  const [announcement, setAnnouncement] = useState("");
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);
  // Follow new text only while the reader is at (or near) the bottom of the list.
  const stickRef = useRef(true);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (stickRef.current) listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [messages]);

  const onListScroll = () => {
    const el = listRef.current;
    if (el) stickRef.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
  };

  useEffect(() => () => abortRef.current?.abort(), []);

  const stop = () => abortRef.current?.abort();

  const reset = () => {
    // Detach the running request first so its late updates are ignored.
    const running = abortRef.current;
    abortRef.current = null;
    running?.abort();
    setLoading(false);
    stickRef.current = true;
    setMessages([]);
    setAnnouncement("");
    inputRef.current?.focus();
  };

  async function send(text: string) {
    const question = text.trim().slice(0, MAX_QUESTION_CHARS);
    if (!question || loading) return;

    const history: Msg[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setLoading(true);
    setAnnouncement("");
    stickRef.current = true;

    const controller = new AbortController();
    abortRef.current = controller;
    // False once "New chat" replaced this request; its updates are then dropped.
    const isCurrent = () => abortRef.current === controller;

    let reply = "";
    const updateReply = (patch: (last: Msg) => Msg) => {
      if (!isCurrent()) return;
      setMessages((m) => (m.length ? [...m.slice(0, -1), patch(m[m.length - 1])] : m));
    };
    const fail = (value: string) => {
      reply = value;
      updateReply((last) => ({ ...last, content: value, error: true }));
    };

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // Only real conversation turns go to the model, never our own error notes.
        body: JSON.stringify({ messages: toRequest(history) }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        const msg = await res.text().catch(() => "");
        fail(`${msg || "Something went wrong."} You can also email ${site.email}.`);
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        reply += chunk;
        updateReply((last) => ({ ...last, content: last.content + chunk }));
      }
      const tail = decoder.decode();
      if (tail) {
        reply += tail;
        updateReply((last) => ({ ...last, content: last.content + tail }));
      }
      if (!reply) fail(`Sorry, I couldn't answer that. You can email ${site.email}.`);
    } catch (err) {
      if ((err as Error).name === "AbortError") {
        // Keep whatever arrived before "Stop"; mark an empty reply so it isn't sent back.
        if (!reply) fail("Stopped.");
      } else {
        fail(`Connection problem. Please try again, or email ${site.email}.`);
      }
    } finally {
      if (isCurrent()) {
        setAnnouncement(reply);
        setLoading(false);
        abortRef.current = null;
      }
    }
  }

  return (
    // Not aria-modal and no focus trap on purpose: the page stays usable while the chat is open.
    <div
      id={id}
      role="dialog"
      aria-label={`Ask about ${site.shortName}`}
      hidden={!open}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClose();
      }}
      className="fixed inset-x-3 bottom-20 z-50 flex max-h-[min(600px,calc(100dvh-7rem))] flex-col overflow-hidden rounded-2xl border border-border bg-bg-elev shadow-[0_24px_64px_-16px_rgba(0,0,0,0.35)] sm:inset-x-auto sm:right-6 sm:w-[380px] [&[hidden]]:hidden"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold tracking-tight">Ask about {site.shortName}</p>
          <p className="text-xs text-subtle">AI assistant · answers from this site</p>
        </div>
        <div className="flex items-center gap-1">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={reset}
              aria-label="Start a new chat"
              title="New chat"
              className="grid size-8 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-fg"
            >
              <RotateCcw className="size-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close chat"
            className="grid size-8 place-items-center rounded-full text-muted hover:bg-accent-soft hover:text-fg"
          >
            <X className="size-4" />
          </button>
        </div>
      </div>

      <div ref={listRef} onScroll={onListScroll} className="scroll-thin flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? (
          <div>
            <p className="text-sm leading-relaxed text-muted">
              Hi! I can answer questions about {site.shortName}&apos;s experience, projects and skills. Try one of
              these:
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
          // Messages are only appended (or all cleared), so the index is a stable key.
          messages.map((m, i) => <Bubble key={i} role={m.role} content={m.content} pages={pages} />)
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
          maxLength={MAX_QUESTION_CHARS}
          placeholder="Ask a question…"
          aria-label="Your question"
          className="max-h-28 min-h-10 flex-1 resize-none rounded-xl border border-border bg-bg px-3 py-2.5 text-sm outline-none placeholder:text-subtle transition-[border-color,box-shadow] focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
        {loading ? (
          <button
            type="button"
            onClick={stop}
            aria-label="Stop the answer"
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-fg text-bg"
          >
            <Square className="size-3.5 fill-current" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send"
            className="grid size-10 shrink-0 place-items-center rounded-xl bg-fg text-bg transition-opacity disabled:opacity-40"
          >
            <ArrowUp className="size-4" />
          </button>
        )}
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
  );
}
