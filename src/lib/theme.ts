"use client";

import { useSyncExternalStore } from "react";
import { palette } from "@/lib/palette";

export type Theme = "dark" | "light";

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, () => "dark" as Theme);
  return { theme, toggle: toggleTheme };
}

/** Makes the browser UI follow the site theme rather than the OS setting. */
function syncThemeColor(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
    m.content = palette[theme].bg;
  });
}

/** The stored choice, or the OS preference (dark when unknown). Mirrors theme-script.ts. */
export function applyPreferredTheme() {
  // The "js" class is left to the head script, so its no-JavaScript fallback isn't undone.
  const root = document.documentElement;
  let stored: string | null = null;
  try {
    stored = localStorage.getItem("theme");
  } catch {
    // Storage blocked (e.g. privacy mode): fall back to the OS preference.
  }
  const want = stored ?? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  root.classList.toggle("dark", want === "dark");
  syncThemeColor(want === "dark" ? "dark" : "light");
}

export function toggleTheme() {
  const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  syncThemeColor(next);
  try {
    localStorage.setItem("theme", next);
  } catch {}
}
