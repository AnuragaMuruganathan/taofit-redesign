"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Pic from "./Pic";
import { Arrow } from "./Icons";
import { PATHS, wa } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STAGE = "(min-width: 1024px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)";

/**
 * The four retreat paths. On desktop the section is a scroll stage: each card rises onto the deck and the ones
 * below tilt back in depth. On phones and with reduced motion they are a plain grid.
 */
export default function PathsDeck() {
  const root = useRef<HTMLElement>(null);
  const jump = useRef<((k: number) => void) | null>(null);

  useGSAP(
    () => {
      const sec = root.current;
      if (!sec) return;
      const cards = Array.from(sec.querySelectorAll<HTMLElement>(".dcard"));
      const names = Array.from(sec.querySelectorAll<HTMLElement>(".deck-names li"));
      const mark = (k: number) => names.forEach((n, j) => n.classList.toggle("is-on", j === k));
      const mm = gsap.matchMedia();

      mm.add(STAGE, () => {
        const hdr = () => (document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 0;
        const steps = cards.length - 1;
        const HOLD = 0.35;
        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: sec,
            start: () => `top ${hdr()}px`,
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => mark(Math.min(steps, Math.round(self.progress * (steps + HOLD)))),
          },
        });
        gsap.set(cards.slice(1), { yPercent: 112 });
        for (let k = 1; k <= steps; k++) {
          tl.to(cards[k], { yPercent: 0, duration: 1 }, k - 1);
          for (let j = 0; j < k; j++) {
            const d = k - j;
            tl.to(cards[j], { scale: 1 - 0.055 * d, yPercent: -4.5 * d, rotationX: 7 * d, duration: 1 }, k - 1);
            tl.to(cards[j].querySelector(".dcard__shade"), { opacity: Math.min(0.2 * d, 0.6), duration: 1 }, k - 1);
          }
        }
        tl.to({}, { duration: HOLD });

        // Scroll position at which card k sits on top of the deck.
        const at = (k: number) => {
          const st = tl.scrollTrigger!;
          return Math.round(st.start + (k / (steps + HOLD)) * (st.end - st.start)) + 1;
        };
        jump.current = (k) => window.scrollTo({ top: at(k), behavior: "smooth" });
        // Keyboard users: focusing the button of a card still below the deck brings that card up.
        const handlers = cards.map((c, k) => {
          const h = () => window.scrollTo({ top: at(k) });
          c.addEventListener("focusin", h);
          return h;
        });
        return () => {
          jump.current = null;
          cards.forEach((c, k) => c.removeEventListener("focusin", handlers[k]));
        };
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} id="paths" className="sec deck-sec" aria-labelledby="paths-h">
      <div className="lat deck-pin">
        <div className="panel deck-head">
          <h2 id="paths-h" className="h2" data-r>
            Four retreat paths
          </h2>
          <p className="body" data-r>
            One method, different depths. Every retreat includes direct guidance, a private apartment, recovery access and therapeutic massage.
          </p>
          <ul className="deck-names" data-r>
            {PATHS.map((p, k) => (
              <li key={p.name} className={k === 0 ? "is-on" : undefined}>
                <button type="button" onClick={() => (jump.current ? jump.current(k) : root.current?.querySelectorAll(".dcard")[k]?.scrollIntoView({ behavior: "smooth", block: "start" }))}>
                  <span>{p.name}</span>
                  <span className="deck-names__price">
                    {p.price} <small>USD</small>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="deck-note" data-r>
            Already living in Bali? Ask about training-only places.
          </p>
        </div>
        <div className="deck">
          {PATHS.map((p) => (
            <article key={p.name} className="dcard">
              <div className="dcard__media">
                <Pic name={p.img} widths={[480, 760]} alt={p.alt} sizes="(min-width: 1024px) 30vw, (max-width: 640px) 100vw, 50vw" position="50% 30%" />
              </div>
              <div className="dcard__body">
                <h3 className="dcard__name">{p.name}</h3>
                <p className="dcard__text">{p.text}</p>
                <p className="dcard__price">
                  {p.price} <span>USD</span>
                  <span className="dcard__days">{p.days}</span>
                </p>
                <a href={wa(`Hello Lucas, I would like to book the ${p.name} (${p.days}).`)} target="_blank" rel="noopener" className="btn btn--pink">
                  Book this retreat <Arrow />
                </a>
              </div>
              <span className="dcard__shade" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
