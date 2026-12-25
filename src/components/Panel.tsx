"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** The black sheet that widens to full width as it slides over the hero. */
export function Panel({ children }: { children: React.ReactNode }) {
  const { scrollY } = useScroll();
  const marginInline = useTransform(scrollY, [0, 100], ["5%", "0%"]);
  return <motion.div className="panel" style={{ marginInline }}>{children}</motion.div>;
}

/** Black curtains that open on the contact section. */
export function Curtains({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] });
  const scaleX = useTransform(scrollYProgress, [0, 1], [0.8, 0]);
  return (
    <div ref={ref} className="curtains">
      {children}
      <motion.div aria-hidden className="curtain left" style={{ scaleX }} />
      <motion.div aria-hidden className="curtain right" style={{ scaleX }} />
    </div>
  );
}
