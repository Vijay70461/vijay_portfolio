"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Copy,
  FileDown,
  FileText,
  FolderGit2,
  Home,
  Mail,
  Palette,
  Search,
  User,
} from "lucide-react";
import { site } from "@/data/site";
import { toggleTheme } from "@/lib/theme";
import { LinkedinIcon } from "@/components/icons";

const OPEN_EVENT = "open-command-palette";

export function openCommandPalette() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

type Entry = { title: string; href: string };
type Item = {
  id: string;
  label: string;
  group: string;
  icon: ReactNode;
  run: () => void;
};

export function CommandPalette({ projects, posts }: { projects: Entry[]; posts: Entry[] }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = () => {
    setOpen(false);
    setQuery("");
    setActive(0);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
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
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const icon = (C: typeof Home) => <C className="size-4" />;
    return [
      { id: "home", label: "Home", group: "Pages", icon: icon(Home), run: go("/") },
      { id: "projects", label: "Projects", group: "Pages", icon: icon(FolderGit2), run: go("/projects") },
      { id: "blog", label: "Blog", group: "Pages", icon: icon(FileText), run: go("/blog") },
      { id: "about", label: "About", group: "Pages", icon: icon(User), run: go("/about") },
      { id: "contact", label: "Contact", group: "Pages", icon: icon(Mail), run: go("/contact") },
      ...projects.map((p) => ({
        id: p.href,
        label: p.title,
        group: "Projects",
        icon: icon(FolderGit2),
        run: go(p.href),
      })),
      ...posts.map((p) => ({
        id: p.href,
        label: p.title,
        group: "Posts",
        icon: icon(FileText),
        run: go(p.href),
      })),
      { id: "theme", label: "Toggle theme", group: "Actions", icon: icon(Palette), run: toggleTheme },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: icon(Copy),
        run: () => {
          navigator.clipboard?.writeText(site.email);
          setToast("Email copied");
          setTimeout(() => setToast(null), 1800);
        },
      },
      {
        id: "resume",
        label: "Download resume",
        group: "Actions",
        icon: icon(FileDown),
        run: () => window.open(site.resume, "_blank"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Actions",
        icon: <LinkedinIcon className="size-4" />,
        run: () => window.open(site.socials.linkedin, "_blank", "noreferrer"),
      },
    ];
  }, [projects, posts, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => i.label.toLowerCase().includes(q)) : items;
  }, [items, query]);

  const select = (item: Item | undefined) => {
    if (!item) return;
    item.run();
    close();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") close();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      select(filtered[active]);
    }
  };

  let lastGroup = "";

  return (
    <>
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-md bg-accent px-4 py-2 font-mono text-sm text-accent-fg shadow-lg"
        >
          {toast}
        </div>
      )}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
          onMouseDown={close}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-bg-elev shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
          >
            <div className="flex items-center gap-2 border-b border-border px-4">
              <Search className="size-4 text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                placeholder="Type a command or search…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="cmdk-list"
                aria-activedescendant={filtered[active] ? `cmdk-${active}` : undefined}
                className="h-12 w-full bg-transparent font-mono text-sm outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-border px-1.5 font-mono text-[10px] text-muted">
                esc
              </kbd>
            </div>
            <ul id="cmdk-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && (
                <li className="px-3 py-6 text-center font-mono text-sm text-muted">
                  command not found
                </li>
              )}
              {filtered.map((item, i) => {
                const header = item.group !== lastGroup ? item.group : null;
                lastGroup = item.group;
                return (
                  <li key={item.id} role="presentation">
                    {header && (
                      <p className="px-3 pb-1 pt-2 font-mono text-[11px] uppercase tracking-wider text-muted">
                        {header}
                      </p>
                    )}
                    <div
                      id={`cmdk-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseMove={() => setActive(i)}
                      onClick={() => select(item)}
                      className={`flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm ${
                        i === active ? "bg-accent-soft text-fg" : "text-muted"
                      }`}
                    >
                      {item.icon}
                      <span className="flex-1 truncate">{item.label}</span>
                      {i === active && <ArrowRight className="size-3.5 text-accent" />}
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
