"use client";

import { useId, useState } from "react";
import { AnimatePresence, m as motion } from "framer-motion";
import { Plus } from "./Icons";
import { FAQ } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <ul className="faq__list" data-r>
      {FAQ.map((f, k) => {
        const on = open === k;
        return (
          <li key={f.q} className={on ? "is-on" : undefined}>
            <h3>
              <button aria-expanded={on} aria-controls={`${id}-${k}`} id={`${id}-q${k}`} onClick={() => setOpen(on ? -1 : k)}>
                <span>{f.q}</span>
                <Plus className="faq__icon" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`${id}-${k}`}
                  role="region"
                  aria-labelledby={`${id}-q${k}`}
                  className="faq__a"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
