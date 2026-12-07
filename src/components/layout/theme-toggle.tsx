"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { applyPreferredTheme, useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();

  // Backup for client-rendered paths (e.g. not-found) where the head script may not run.
  useEffect(() => applyPreferredTheme(), []);

  const next = theme === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      title={`Switch to ${next} theme`}
      className="grid size-9 place-items-center rounded-md text-muted transition-colors hover:bg-accent-soft hover:text-fg"
    >
      {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}
