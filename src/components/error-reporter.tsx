"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/report-error";

export function ErrorReporter() {
  useEffect(() => {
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
