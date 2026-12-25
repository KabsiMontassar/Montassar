"use client";

import { motion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

/** Pulls its content slightly towards a nearby mouse pointer. */
export default function Magnet({ children, padding = 40, strength = 12 }: { children: React.ReactNode; padding?: number; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 20 });
  const y = useSpring(0, { stiffness: 200, damping: 20 });

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: MouseEvent) => {
      const box = ref.current!.getBoundingClientRect();
      const dx = e.clientX - box.left - box.width / 2;
      const dy = e.clientY - box.top - box.height / 2;
      const near = Math.abs(dx) < box.width / 2 + padding && Math.abs(dy) < box.height / 2 + padding;
      x.set(near ? dx / strength : 0);
      y.set(near ? dy / strength : 0);
    };
    addEventListener("mousemove", move);
    return () => removeEventListener("mousemove", move);
  }, [padding, strength, x, y]);

  return (
    <span ref={ref} className="magnet">
      <motion.span className="magnet" style={{ x, y }}>
        {children}
      </motion.span>
    </span>
  );
}
