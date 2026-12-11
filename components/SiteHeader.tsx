"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { NAV, wa } from "@/lib/content";

export default function SiteHeader() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Highlight the menu item of the section in the middle of the screen.
  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
    let navOf: Record<string, string> = {};
    let current = "home";
    for (const s of sections) {
      if (ids.includes(s.id)) current = s.id;
      navOf[s.id] = current;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(navOf[e.target.id] ?? "home");
      },
      { rootMargin: "-50% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      navOf = {};
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    setOpen(false);
    // Wait one frame so the closed menu no longer locks scrolling, then land on the section.
    requestAnimationFrame(() => {
      const top = el.getBoundingClientRect().top + window.scrollY - ((document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 0);
      window.scrollTo({ top: Math.round(top), behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <header className="hdr">
      <div className="hdr__in">
        <a href="#home" className="brand" onClick={(e) => go(e, "home")} aria-label="Taofitcoaching home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/img/logo-96.webp" srcSet="/img/logo-96.webp 1x, /img/logo-192.webp 2x" width={48} height={48} alt="Taofitcoaching logo" className="brand__seal" />
          <span className="brand__name" translate="no">
            Taofitcoaching
          </span>
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)} className={active === n.id ? "is-active" : undefined} aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <a className="btn btn--pink hdr__cta" href={wa("Hello Lucas, I would like to book a retreat in Bali.")} target="_blank" rel="noopener">
          Book a retreat
        </a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          <span />
          <span />
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mnav"
            className="mnav"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {NAV.map((n, i) => (
              <motion.a
                key={n.id}
                href={`#${n.id}`}
                onClick={(e) => go(e, n.id)}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.03 * i, duration: 0.25 }}
              >
                {n.label}
              </motion.a>
            ))}
            <a className="btn btn--pink" href={wa("Hello Lucas, I would like to book a retreat in Bali.")} target="_blank" rel="noopener">
              Book a retreat
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
