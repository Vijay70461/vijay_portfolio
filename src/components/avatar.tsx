import Image from "next/image";
import { site } from "@/data/site";

/** Square profile photo (or initials when `site.photo` is null). */
export function Avatar({
  size = 112,
  rounded = "full",
  preload = false,
}: {
  size?: number;
  rounded?: "full" | "xl";
  /** Set when the avatar is the page's main image (largest contentful paint). */
  preload?: boolean;
}) {
  const shape = rounded === "full" ? "rounded-full" : "rounded-2xl";
  return site.photo ? (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden ${shape} border border-border bg-gradient-to-b from-accent-soft to-bg-elev`}
    >
      <Image
        src={site.photo}
        alt={`Photo of ${site.name}`}
        fill
        sizes={`${size}px`}
        preload={preload}
        className="object-cover"
      />
    </div>
  ) : (
    <div
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={`grid shrink-0 place-items-center ${shape} border border-border bg-bg-elev text-3xl font-semibold text-accent`}
    >
      {site.initials}
    </div>
  );
}
