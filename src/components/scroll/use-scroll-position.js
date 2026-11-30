"use client";

import { useEffect, useState } from "react";

/**
 * Page scroll position, sampled on an animation frame rather than on every
 * scroll event, so a trackpad cannot flood the main thread.
 */
export function useScrollPosition() {
  const [state, setState] = useState({ progress: 0, moved: false });

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const y = window.scrollY;
      setState({
        progress: max > 0 ? Math.min(1, Math.max(0, y / max)) : 0,
        moved: y > 24,
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return state;
}

/** Scrolls an element into view, honouring a reduced-motion preference. */
export function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia?.(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
