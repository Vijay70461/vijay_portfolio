"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Copy, FileDown, FileText, FolderGit2, Home, Mail, Palette, Search, User } from "lucide-react";
import { pages, site, type PageHref } from "@/data/site";
import { toggleTheme } from "@/lib/theme";
import { useModalFocus } from "@/lib/use-modal-focus";
import { linkProps } from "@/lib/link-props";
import { LinkedinIcon } from "@/components/icons";

export type PaletteEntry = { title: string; href: string };

/** Icons for the site's pages. Keyed by `pages` in data/site.ts, so a new page without an icon fails the typecheck. */
const PAGE_ICONS: Record<PageHref, typeof Home> = {
  "/": Home,
  "/projects": FolderGit2,
  "/blog": FileText,
  "/about": User,
  "/contact": Mail,
};

type Item = {
  id: string;
  label: string;
  group: string;
  keywords?: string;
  icon: ReactNode;
  run: () => void;
};

export function CommandPaletteDialog({
  projects,
  posts,
  onClose,
  onToast,
}: {
  projects: PaletteEntry[];
  posts: PaletteEntry[];
  onClose: () => void;
  onToast: (message: string) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  // Rendered only in the browser (loaded with ssr: false), so navigator is safe here.
  const [isMac] = useState(() => {
    const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
    return /Mac|iPhone|iPad|macOS|iOS/.test(nav.userAgentData?.platform || nav.userAgent);
  });

  useModalFocus(dialogRef);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => router.push(href);
    const icon = (C: typeof Home) => <C className="size-4" />;
    return [
      ...pages.map((p) => ({
        id: p.href,
        label: p.label,
        keywords: p.keywords,
        group: "Pages",
        icon: icon(PAGE_ICONS[p.href]),
        run: go(p.href),
      })),
      ...projects.map((p) => ({
        id: p.href,
        label: p.title,
        group: "Projects",
        icon: icon(FolderGit2),
        run: go(p.href),
      })),
      ...posts.map((p) => ({ id: p.href, label: p.title, group: "Posts", icon: icon(FileText), run: go(p.href) })),
      { id: "theme", label: "Toggle theme", group: "Actions", icon: icon(Palette), run: toggleTheme },
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: icon(Copy),
        run: () => {
          if (!navigator.clipboard) {
            onToast(`Couldn't copy. The address is ${site.email}`);
            return;
          }
          navigator.clipboard.writeText(site.email).then(
            () => onToast("Email copied"),
            () => onToast(`Couldn't copy. The address is ${site.email}`),
          );
        },
      },
      {
        id: "resume",
        label: "Download resume",
        group: "Actions",
        icon: icon(FileDown),
        run: () => {
          const a = document.createElement("a");
          for (const [name, value] of Object.entries(linkProps(site.resume))) {
            if (value !== undefined) a.setAttribute(name, value);
          }
          document.body.append(a);
          a.click();
          a.remove();
        },
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Actions",
        icon: <LinkedinIcon className="size-4" />,
        run: () => window.open(site.socials.linkedin, "_blank", "noopener,noreferrer"),
      },
    ];
  }, [projects, posts, router, onToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? items.filter((i) => `${i.label} ${i.keywords ?? ""}`.toLowerCase().includes(q)) : items;
  }, [items, query]);

  // Group consecutive items for display, keeping each item's position in `filtered`.
  const groups = useMemo(() => {
    const out: { name: string; items: { item: Item; index: number }[] }[] = [];
    filtered.forEach((item, index) => {
      const last = out[out.length - 1];
      if (last?.name === item.group) last.items.push({ item, index });
      else out.push({ name: item.group, items: [{ item, index }] });
    });
    return out;
  }, [filtered]);

  // Keep the highlighted item visible while moving through the list with the arrow keys.
  // The first item scrolls fully to the top so its group heading shows too.
  useEffect(() => {
    if (active === 0) document.getElementById("cmdk-list")?.scrollTo({ top: 0 });
    else document.getElementById(`cmdk-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const select = (item: Item | undefined) => {
    if (!item) return;
    item.run();
    onClose();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.max(0, Math.min(a + 1, filtered.length - 1)));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      select(filtered[active]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[14vh] backdrop-blur-[2px]"
      onMouseDown={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-bg-elev shadow-[0_24px_64px_-16px_rgba(0,0,0,0.35)]"
        onMouseDown={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="size-[18px] shrink-0 text-subtle" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
            }}
            placeholder="Search pages, projects, posts…"
            aria-label="Search commands"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmdk-list"
            aria-activedescendant={filtered[active] ? `cmdk-${active}` : undefined}
            className="h-14 w-full bg-transparent text-base outline-none sm:text-[15px] placeholder:text-subtle focus-visible:outline-none"
          />
          <kbd className="shrink-0 rounded-md border border-border px-1.5 py-0.5 font-mono text-[10px] text-subtle">
            esc
          </kbd>
        </div>
        <div
          id="cmdk-list"
          role="listbox"
          aria-label="Results"
          className="scroll-thin max-h-[min(360px,55vh)] overflow-y-auto p-2"
        >
          {filtered.length === 0 && <p className="px-3 py-6 text-center text-sm text-muted">No results</p>}
          {groups.map((g) => (
            <div key={g.name} role="presentation">
              <p
                id={`cmdk-group-${g.name}`}
                aria-hidden="true"
                className="px-3 pb-1.5 pt-3 text-[11px] font-medium uppercase tracking-wider text-subtle"
              >
                {g.name}
              </p>
              <div role="group" aria-labelledby={`cmdk-group-${g.name}`}>
                {g.items.map(({ item, index }) => (
                  <div
                    key={item.id}
                    id={`cmdk-${index}`}
                    role="option"
                    aria-selected={index === active}
                    onMouseMove={() => setActive(index)}
                    onClick={() => select(item)}
                    className={`flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors ${
                      index === active ? "bg-accent-soft text-fg" : "text-muted"
                    }`}
                  >
                    {item.icon}
                    <span className="flex-1 truncate">{item.label}</span>
                    {index === active && <ArrowRight className="size-3.5 text-accent" />}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 text-[11px] text-subtle">
          <span className="flex items-center gap-1.5">
            <Kbd>↑</Kbd>
            <Kbd>↓</Kbd> to navigate
          </span>
          <span className="flex items-center gap-1.5">
            <Kbd>↵</Kbd> to open
          </span>
          <span className="ml-auto flex items-center gap-1.5">
            <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>
            <Kbd>K</Kbd> to toggle
          </span>
        </div>
      </div>
    </div>
  );
}

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-grid min-w-5 place-items-center rounded border border-border bg-bg px-1 font-mono text-[10px]">
      {children}
    </kbd>
  );
}
