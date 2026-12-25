"use client";

import { motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity, wrap } from "motion/react";

/** Endless line of text that speeds up with the scroll. */
export default function Marquee({ children, direction = 1 }: { children: string; direction?: 1 | -1 }) {
  const still = useReducedMotion();
  const offset = useMotionValue(0);
  const x = useTransform(offset, (v) => `${wrap(-50, 0, v)}%`);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });

  useAnimationFrame((_, delta) => {
    if (!still) offset.set(offset.get() + (direction * (0.5 + velocity.get() / 400) * delta) / 1000);
  });

  // Two identical halves, so moving by 50% loops without a jump
  return (
    <motion.div className="marquee" style={{ x }}>
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} aria-hidden={i > 0}>{children}</span>
      ))}
    </motion.div>
  );
}
