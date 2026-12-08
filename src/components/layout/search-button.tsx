"use client";

import { Search } from "lucide-react";
import { openCommandPalette, preloadCommandPalette } from "./command-palette";

/** Opens the command palette; hovering or focusing it starts loading the palette's code. */
export function SearchButton() {
  return (
    <button
      type="button"
      onClick={openCommandPalette}
      onPointerEnter={preloadCommandPalette}
      onFocus={preloadCommandPalette}
      aria-label="Search the site"
      aria-keyshortcuts="Control+K Meta+K"
      title="Search (Ctrl+K / ⌘K)"
      className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-accent-soft hover:text-fg"
    >
      <Search className="size-4" />
    </button>
  );
}
