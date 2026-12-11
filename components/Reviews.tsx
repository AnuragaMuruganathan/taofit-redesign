"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Pic from "./Pic";
import { REVIEWS } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Desktop and laptop, motion allowed: the section becomes a scroll stage. Elsewhere the cards swipe natively. */
const STAGE = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

export default function Reviews() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const sec = root.current;
      if (!sec) return;
      const pin = sec.querySelector<HTMLElement>(".hs__pin")!;
      const title = sec.querySelector<HTMLElement>(".hs__title")!;
      const words = Array.from(sec.querySelectorAll<HTMLElement>(".hs__w"));
      const track = sec.querySelector<HTMLElement>(".hs__track")!;
      const bg = sec.querySelector<HTMLElement>(".hs__bg")!;
      const mm = gsap.matchMedia();

      mm.add(STAGE, () => {
        const hdr = () => (document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 0;
        // Spread positions (share of the frame) the words start from before they settle into the title.
        const spots = [
          [0.24, 0.36],
          [0.5, 0.5],
          [0.76, 0.64],
        ];
        const BIG = 2.5;
        const off = (w: HTMLElement, k: number, axis: 0 | 1) => {
          const c = axis === 0 ? title.offsetLeft + w.offsetLeft + w.offsetWidth / 2 : title.offsetTop + w.offsetTop + w.offsetHeight / 2;
          return spots[k][axis] * (axis === 0 ? pin.clientWidth : pin.clientHeight) - c;
        };
        const endX = () => pin.clientWidth - track.scrollWidth;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: sec, start: () => `top ${hdr()}px`, end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true },
        });
        words.forEach((w, k) => {
          tl.fromTo(
            w,
            { x: () => off(w, k, 0), y: () => off(w, k, 1), scale: BIG },
            { x: 0, y: 0, scale: 1, duration: 0.24, ease: "power2.inOut" },
            0
          );
        });
        tl.fromTo(track, { x: () => pin.clientWidth }, { x: endX, duration: 0.86 }, 0.14);
        tl.fromTo(bg, { scale: 1.12 }, { scale: 1, duration: 1 }, 0);
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="reviews" className="sec hs" aria-labelledby="reviews-h">
      <div className="hs__pin">
        <div className="hs__bg" aria-hidden="true">
          <Pic name="kungfu" widths={[800, 1600]} alt="" sizes="(min-width: 1024px) 112vw, 360vw" position="50% 40%" />
        </div>
        <h2 id="reviews-h" className="hs__title">
          <span className="hs__w">What</span> <span className="hs__w hs__w--em">students</span> <span className="hs__w">say</span>
        </h2>
        <ul className="hs__track">
          {REVIEWS.map((r) => (
            <li key={r.name} className="rcard">
              <div className="rcard__img">
                <Pic name={r.img} widths={[r.w[0], r.w[1] ?? r.w[0]]} alt={`Portrait of ${r.name}`} sizes={`(min-width: 1024px) ${Math.round(400 * Math.max(1, r.ratio * 0.95))}px, ${Math.round(85 * Math.max(1, r.ratio * 0.8))}vw`} position="50% 25%" />
              </div>
              <blockquote className="rcard__body">
                <p>“{r.quote}”</p>
                <footer>
                  <cite>{r.name}</cite>
                  <span>{r.role}</span>
                </footer>
              </blockquote>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
