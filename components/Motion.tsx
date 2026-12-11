"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Page-wide scroll motion. Every animation stays inside its own section:
 * - hero: heading lines rise, image settles from a slow zoom
 * - [data-r] elements fade/rise once when their section enters (<= 600ms)
 * - photos inside .tile scale gently while their section scrolls through (desktop, clipped by the tile)
 * Only transform and opacity are animated. The scroll stages (DepthStage, PathsDeck, Reviews) run their own triggers.
 */
export default function Motion() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    // Gentle photo zoom while a section scrolls by: desktop only (keeps phones' main thread free).
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("main > section:not(.hero) .tile > .pic").forEach((img) => {
        const sec = img.closest("section");
        gsap.fromTo(
          img,
          { scale: 1.1 },
          { scale: 1, ease: "none", scrollTrigger: { trigger: sec, start: "top bottom", end: "bottom top", scrub: 0.6 } }
        );
      });
    });
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(hero.querySelectorAll(".hero__line > span"), { yPercent: 110, duration: 0.9, stagger: 0.09 })
          .from(hero.querySelectorAll("[data-hero-fade]"), { y: 18, opacity: 0, duration: 0.6, stagger: 0.08 }, "-=0.5");
        gsap.fromTo(hero.querySelector(".hero__media img"), { scale: 1.12 }, { scale: 1, duration: 2.6, ease: "power2.out" });
        // Scrolling out, the hero photo recedes into a rounded card and the copy drifts up: depth into the next stage.
        const hdr = () => (document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 0;
        const out = { trigger: hero, start: () => `top ${hdr()}px`, end: "bottom top", scrub: true, invalidateOnRefresh: true };
        gsap.to(hero.querySelector(".hero__media"), { scale: 0.86, yPercent: 5, borderRadius: 28, ease: "none", scrollTrigger: out });
        gsap.to(hero.querySelector(".hero__copy"), { yPercent: -8, opacity: 0.15, ease: "none", scrollTrigger: { ...out } });
      }

      gsap.utils.toArray<HTMLElement>("main > section:not(.hero)").forEach((sec) => {
        const items = sec.querySelectorAll("[data-r]");
        if (items.length) {
          // opacity (not visibility) keeps the content in the accessibility tree before it is revealed
          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.55,
            stagger: { amount: 0.3 },
            ease: "power2.out",
            scrollTrigger: { trigger: sec, start: "top 78%", once: true },
          });
        }
        const tiles = sec.querySelectorAll(".tile");
        if (tiles.length) {
          gsap.from(tiles, {
            opacity: 0,
            duration: 0.55,
            stagger: { amount: 0.25 },
            ease: "power1.out",
            scrollTrigger: { trigger: sec, start: "top 80%", once: true },
          });
        }
      });
    });
    // Pointer depth on the hero: photo and copy move in opposite directions (desktop pointers only).
    mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const hero = document.querySelector<HTMLElement>(".hero");
      const img = hero?.querySelector<HTMLElement>(".hero__media img");
      const copy = hero?.querySelector<HTMLElement>(".hero__copy");
      if (!hero || !img || !copy) return;
      const q = { duration: 1.1, ease: "power3.out" };
      const ix = gsap.quickTo(img, "x", q);
      const iy = gsap.quickTo(img, "y", q);
      const cx = gsap.quickTo(copy, "x", q);
      const cy = gsap.quickTo(copy, "y", q);
      const move = (e: PointerEvent) => {
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        ix(-nx * 26);
        iy(-ny * 16);
        cx(nx * 12);
        cy(ny * 8);
      };
      const leave = () => [ix, iy, cx, cy].forEach((f) => f(0));
      hero.addEventListener("pointermove", move);
      hero.addEventListener("pointerleave", leave);
      return () => {
        hero.removeEventListener("pointermove", move);
        hero.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  // Recalculate trigger positions once fonts and images have settled.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  }, []);

  return null;
}
