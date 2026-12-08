"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { PaletteEntry } from "./command-palette-dialog";

const loadDialog = () => import("./command-palette-dialog");

// The dialog's code downloads on first use (or when the search button is hovered).
const CommandPaletteDialog = dynamic(() => loadDialog().then((m) => m.CommandPaletteDialog), { ssr: false });

const OPEN_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function preloadCommandPalette() {
  void loadDialog();
}

function isEditable(el: EventTarget | null) {
  return (
    el instanceof HTMLElement &&
    (el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT")
  );
}

export function CommandPalette({ projects, posts }: { projects: PaletteEntry[]; posts: PaletteEntry[] }) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        // Leave Ctrl+K alone while typing elsewhere (chat, contact form); inside the palette it closes it.
        if (!open && isEditable(e.target)) return;
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, [open]);

  // Hide the toast after a moment; the cleanup also covers unmounting.
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  return (
    <>
      {/* Always mounted so screen readers notice when text appears in it. */}
      <div role="status" className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2">
        {toast && <div className="rounded-md bg-fg px-4 py-2 text-sm text-bg shadow-lg">{toast}</div>}
      </div>
      {open && (
        <CommandPaletteDialog projects={projects} posts={posts} onClose={() => setOpen(false)} onToast={setToast} />
      )}
    </>
  );
}
