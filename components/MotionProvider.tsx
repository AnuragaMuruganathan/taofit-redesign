"use client";

import { LazyMotion, domAnimation } from "framer-motion";

/** Loads only the DOM animation features of Framer Motion (smaller bundle than the full motion component). */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}
