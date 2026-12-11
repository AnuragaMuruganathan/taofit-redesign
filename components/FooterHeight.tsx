"use client";

import { useEffect } from "react";

/** Writes the real header and footer heights into CSS variables so the frames fit exactly. */
export default function FooterHeight() {
  useEffect(() => {
    const root = document.documentElement;
    const footer = document.querySelector<HTMLElement>(".ftr");
    const header = document.querySelector<HTMLElement>(".hdr");
    if (!footer || !header) return;
    const set = () => {
      root.style.setProperty("--footer-h", `${footer.offsetHeight}px`);
      root.style.setProperty("--header-h", `${header.offsetHeight}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    ro.observe(header);
    return () => ro.disconnect();
  }, []);
  return null;
}
