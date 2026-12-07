"use client";

import { useSyncExternalStore } from "react";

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

/** The stored choice, or the OS preference (dark when unknown). Mirrors theme-script.ts. */
export function applyPreferredTheme() {
  const root = document.documentElement;
  root.classList.add("js");
  try {
    const stored = localStorage.getItem("theme");
    const want = stored ?? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    root.classList.toggle("dark", want === "dark");
  } catch {
    root.classList.add("dark");
  }
}

export function toggleTheme() {
  const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
  document.documentElement.classList.toggle("dark", next === "dark");
  try {
    localStorage.setItem("theme", next);
  } catch {}
}
