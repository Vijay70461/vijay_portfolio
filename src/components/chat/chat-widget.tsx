"use client";

import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { site } from "@/data/site";

// The panel (and its streaming and formatting code) only downloads when the
// visitor shows interest: hovering, focusing or clicking the launcher.
const ChatPanel = dynamic(() => import("./chat-panel").then((m) => m.ChatPanel), { ssr: false });

const PANEL_ID = "chat-panel";

/** `pages`: every page path on the site, so the assistant only links to pages that exist. */
export function ChatWidget({ pages }: { pages: string[] }) {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const launcherRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };
  const load = () => setLoaded(true);

  return (
    <>
      {/* Stays mounted after the first open, so the conversation survives closing. */}
      {loaded && <ChatPanel id={PANEL_ID} open={open} onClose={close} pages={pages} />}
      <button
        ref={launcherRef}
        type="button"
        onPointerEnter={load}
        onFocus={load}
        onClick={() => {
          load();
          setOpen((o) => !o);
        }}
        aria-label={open ? "Close chat" : `Ask about ${site.shortName}`}
        aria-expanded={open}
        aria-controls={loaded ? PANEL_ID : undefined}
        className="fixed bottom-5 right-5 z-50 flex h-12 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg shadow-[0_12px_32px_-12px_rgba(0,0,0,0.45)] transition hover:opacity-90 sm:right-6"
      >
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="hidden sm:inline">{open ? "Close" : `Ask about ${site.shortName}`}</span>
      </button>
    </>
  );
}
