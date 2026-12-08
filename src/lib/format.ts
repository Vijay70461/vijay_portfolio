/** A YYYY-MM-DD date as midnight UTC, so it reads the same on every server and browser. */
export function parseIsoDate(date: string) {
  return new Date(`${date}T00:00:00Z`);
}

/** "Mar 4, 2026" */
export function formatDate(date: string) {
  return parseIsoDate(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** "February 2023" (long) or "Feb 2023" (short). */
export function monthYear(date: string, month: "long" | "short") {
  return new Intl.DateTimeFormat("en-US", { month, year: "numeric", timeZone: "UTC" }).format(parseIsoDate(date));
}
