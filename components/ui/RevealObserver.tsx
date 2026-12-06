"use client";

import { useEffect } from "react";

const SELECTOR = ":is([data-reveal], [data-blinds], [data-draw]):not([data-inview])";

/**
 * One observer for the whole site: any element marked with `data-reveal` or
 * `data-blinds` gets `data-inview` once it scrolls into view. Server components
 * opt in with an attribute instead of becoming client components.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-inview", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    const scan = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    scan();

    // Pick up content rendered after navigation.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
