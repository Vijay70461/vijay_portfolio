"use client";

import { useEffect } from "react";

/**
 * Tells the head script (theme-script.ts) that the app bundle runs, so it keeps
 * the scroll-reveal styles on. Without this signal it removes them after 4s so no
 * content stays hidden. Mounted once, in the root layout.
 */
export function AppReady() {
  useEffect(() => {
    (window as Window & { __appReady?: boolean }).__appReady = true;
  }, []);
  return null;
}
