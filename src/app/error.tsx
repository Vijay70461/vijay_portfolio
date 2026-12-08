"use client";

import Link from "next/link";
import { useEffect } from "react";
import { reportError } from "@/lib/report-error";

// Named ErrorPage, not Error, so the global Error class isn't shadowed.
export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
    reportError(error, "error-boundary");
  }, [error]);

  const digest = error instanceof Error && "digest" in error ? String(error.digest) : null;

  return (
    <section className="py-28 sm:py-36">
      <p className="text-sm text-subtle">Error</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Something went wrong.</h1>
      <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
        This page hit an unexpected problem. Try again, or head back to the home page.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => retry()}
          className="inline-flex h-11 items-center rounded-full bg-fg px-5 text-sm font-medium text-bg transition hover:opacity-85"
        >
          Try again
        </button>
        <Link
          href="/"
          className="inline-flex h-11 items-center rounded-full border border-border px-5 text-sm font-medium transition hover:bg-accent-soft"
        >
          Go home
        </Link>
      </div>
      {digest && <p className="mt-8 font-mono text-xs text-subtle">Reference: {digest}</p>}
    </section>
  );
}
