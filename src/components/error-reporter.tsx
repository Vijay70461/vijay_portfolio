"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/report-error";

/** Reports uncaught errors and unhandled promise rejections from the browser. */
export function ErrorReporter() {
  useEffect(() => {
    // Mounted on every page: tells the head script the app bundle runs, so it keeps
    // the scroll-reveal styles on (see theme-script.ts).
    (window as Window & { __appReady?: boolean }).__appReady = true;
    const onError = (e: ErrorEvent) => {
      // Ignore errors from browser extensions and other origins (no useful details).
      if (e.filename && !e.filename.startsWith(window.location.origin)) return;
      // Opaque cross-origin script errors carry no file, line or stack.
      if (!e.filename && !e.error && e.message === "Script error.") return;
      reportError(e.error ?? e.message, "window.onerror");
    };
    const onRejection = (e: PromiseRejectionEvent) => reportError(e.reason, "unhandledrejection");
    window.addEventListener("error", onError);
    window.addEventListener("unhandledrejection", onRejection);
    return () => {
      window.removeEventListener("error", onError);
      window.removeEventListener("unhandledrejection", onRejection);
    };
  }, []);
  return null;
}
