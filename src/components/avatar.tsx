import Image from "next/image";
import { site } from "@/data/site";

/**
 * The profile photo filling its (relatively positioned) parent, or the initials
 * when `site.photo` is null. Shared by the hero portrait and the About avatar.
 */
export function ProfileImage({
  sizes,
  preload = false,
  imageClassName = "object-cover",
  initialsClassName = "text-3xl",
}: {
  sizes: string;
  /** Set when this is the page's main image (largest contentful paint). */
  preload?: boolean;
  imageClassName?: string;
  initialsClassName?: string;
}) {
  return site.photo ? (
    <Image
      src={site.photo}
      alt={`Photo of ${site.name}`}
      fill
      sizes={sizes}
      preload={preload}
      className={imageClassName}
    />
  ) : (
    <div aria-hidden="true" className={`grid h-full place-items-center font-semibold text-accent ${initialsClassName}`}>
      {site.initials}
    </div>
  );
}

export function Avatar({ size, preload }: { size: number; preload?: boolean }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="relative shrink-0 overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-accent-soft to-bg-elev"
    >
      <ProfileImage sizes={`${size}px`} preload={preload} />
    </div>
  );
}
