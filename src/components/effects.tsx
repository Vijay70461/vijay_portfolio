"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Fades children in when they scroll into view. Anything already above the
 * viewport (scroll restored on Back, a jump link, a fast scroll) is shown at
 * once, so content is never left invisible.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.classList.add("is-visible");
    if (el.getBoundingClientRect().top < window.innerHeight) {
      show();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) done();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    // A jump can move the element from below the viewport to above it in one
    // frame, which the observer never reports, so also check on scroll.
    const onScroll = () => {
      if (el.getBoundingClientRect().top < 0) done();
    };
    function done() {
      show();
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    }
    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
