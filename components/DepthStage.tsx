"use client";

import { useId, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Pic from "./Pic";
import DIMS from "@/lib/img-dims.json";
import type { Shot } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const dims = DIMS as unknown as Record<string, [number, number]>;

type Props = {
  tone: "yang" | "yin";
  /** Three lines of the statement: left, centre (accent), right. */
  lines: [string, string, string];
  shots: Shot[];
};

/**
 * A scroll-driven depth tunnel: the statement holds the centre while photos travel from the vanishing point
 * towards the viewer and out of frame. The stage is a tall section with a sticky, one-screen frame; all motion is
 * clipped by that frame. Scroll progress is written once per frame to --p on the frame and CSS turns it into each photo's depth,
 * so the server-rendered page already shows the opening composition.
 */
export default function DepthStage({ tone, lines, shots }: Props) {
  const root = useRef<HTMLElement>(null);
  const hid = useId();

  useGSAP(
    () => {
      const sec = root.current;
      const scene = sec?.querySelector<HTMLElement>(".dstage__scene");
      const pin = sec?.querySelector<HTMLElement>(".dstage__pin");
      if (!sec || !scene || !pin) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const hdr = () => (document.querySelector(".hdr") as HTMLElement | null)?.offsetHeight ?? 0;
        const state = { p: 0 };
        gsap.to(state, {
          p: 1,
          ease: "none",
          onUpdate: () => pin.style.setProperty("--p", state.p.toFixed(4)),
          scrollTrigger: { trigger: sec, start: () => `top ${hdr()}px`, end: "bottom bottom", scrub: 0.7, invalidateOnRefresh: true },
        });
      });

      // The scene leans gently towards the pointer (desktop pointers only).
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const rx = gsap.quickTo(scene, "rotationX", { duration: 0.9, ease: "power3.out" });
        const ry = gsap.quickTo(scene, "rotationY", { duration: 0.9, ease: "power3.out" });
        const move = (e: PointerEvent) => {
          const r = pin.getBoundingClientRect();
          ry(((e.clientX - r.left) / r.width - 0.5) * 8);
          rx(-((e.clientY - r.top) / r.height - 0.5) * 6);
        };
        const leave = () => {
          rx(0);
          ry(0);
        };
        pin.addEventListener("pointermove", move);
        pin.addEventListener("pointerleave", leave);
        return () => {
          pin.removeEventListener("pointermove", move);
          pin.removeEventListener("pointerleave", leave);
        };
      });

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section ref={root} className={`sec dstage dstage--${tone}`} aria-labelledby={hid}>
      <div className="dstage__pin">
        <svg className="dstage__rings" viewBox="-500 -500 1000 1000" aria-hidden="true">
          {Array.from({ length: 9 }, (_, k) => (
            <circle key={k} r={60 + k * 52} strokeDasharray={k % 3 === 1 ? "2 10" : undefined} />
          ))}
        </svg>
        <div className="dstage__scene">
          <div className="dstage__shots" aria-hidden="true">
            {shots.map((s, k) => {
              const [w, h] = dims[`${s.name}-${s.w}`] ?? [4, 5];
              return (
                <div
                  key={s.name}
                  className="dstage__shot"
                  style={
                    {
                      "--x": s.x,
                      "--y": s.y,
                      "--s": s.s,
                      "--z0": -200 - k * 400,
                      aspectRatio: `${w} / ${h}`,
                    } as React.CSSProperties
                  }
                >
                  <Pic name={s.name} widths={[s.w]} alt="" sizes={`${Math.round(s.s * 2.2)}vmin`} position="50% 35%" />
                </div>
              );
            })}
          </div>
        </div>
        <h2 id={hid} className="dstage__words">
          <span className="dstage__w dstage__w--a">{lines[0]}</span>{" "}
          <span className="dstage__w dstage__w--b">{lines[1]}</span>{" "}
          <span className="dstage__w dstage__w--c">{lines[2]}</span>
        </h2>
      </div>
    </section>
  );
}
