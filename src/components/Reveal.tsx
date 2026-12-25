"use client";

import { motion } from "motion/react";

/** Slides its content in from one side the first time it is seen. */
export default function Reveal({ children, from = -50, className }: { children: React.ReactNode; from?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, x: from }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.8, ease: "easeOut" }}>
      {children}
    </motion.div>
  );
}
