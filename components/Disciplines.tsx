"use client";

import { useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import Pic from "./Pic";
import { Arrow } from "./Icons";
import { DISCIPLINES } from "@/lib/content";

const WIDTHS: Record<string, number[]> = { yiquan: [640, 1100], qigong: [800, 1400], kungfu: [800, 1600] };
// Width the photo is drawn at once object-fit: cover fills the tile (tile height × photo ratio, +10% for the zoom).
const SIZES: Record<string, string> = {
  yiquan: "(min-width: 1024px) 64vw, 110vw",
  qigong: "(min-width: 1024px) calc((100vh - 72px) * 1.3), 110vw",
  kungfu: "(min-width: 1024px) calc((100vh - 72px) * 1.96), 150vw",
};

export default function Disciplines() {
  const [i, setI] = useState(0);
  const d = DISCIPLINES[i];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") setI((v) => (v + 1) % DISCIPLINES.length);
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") setI((v) => (v - 1 + DISCIPLINES.length) % DISCIPLINES.length);
  };

  return (
    <div className="lat disc">
      <div className="panel disc__panel">
        <h2 className="h2" data-r>
          Three arts, one path
        </h2>
        <div className="disc__tabs" role="tablist" aria-label="Disciplines" onKeyDown={onKey} data-r>
          {DISCIPLINES.map((x, k) => (
            <button
              key={x.key}
              role="tab"
              id={`tab-${x.key}`}
              aria-selected={k === i}
              aria-controls="disc-panel"
              tabIndex={k === i ? 0 : -1}
              className={k === i ? "is-on" : undefined}
              onClick={() => setI(k)}
            >
              {x.name}
            </button>
          ))}
        </div>
        <div className="disc__body" id="disc-panel" role="tabpanel" aria-labelledby={`tab-${d.key}`} data-r>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={d.key}
              className="disc__content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="disc__head">
                <span className="disc__seal">
                  <Pic name={d.seal} alt={d.sealAlt} fit="contain" />
                </span>
                <p className="lead">{d.lead}</p>
              </div>
              <p className="body">{d.text}</p>
              <ul className="ticks">
                {d.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
        <a href="#retreat" className="btn btn--ink" data-r>
          Train with Lucas <Arrow />
        </a>
      </div>
      <figure className="tile disc__media">
        <AnimatePresence initial={false}>
          <motion.div
            key={d.key}
            className="disc__img"
            style={{ transformOrigin: "0% 50%" }}
            initial={{ opacity: 0, rotateY: -16, scale: 1.16 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Pic name={d.img} widths={WIDTHS[d.img]} alt={d.alt} sizes={SIZES[d.img]} position={d.pos} />
          </motion.div>
        </AnimatePresence>
      </figure>
    </div>
  );
}
