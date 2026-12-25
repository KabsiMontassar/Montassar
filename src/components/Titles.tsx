"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

/** Letters rise in one after the other. */
export function SplitTitle({ children, thin }: { children: string; thin?: string }) {
  const letters = (text: string, offset: number, className?: string) =>
    text.split(" ").map((word, w, words) => {
      const before = offset + words.slice(0, w).join(" ").length;
      return (
        <span key={w} className={className}>
          <span className="word">
            {[...word].map((letter, i) => (
              <motion.span
                key={i}
                className="letter"
                variants={{ hidden: { opacity: 0, y: 40 }, shown: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.6, delay: (before + i) * 0.05, ease: "easeOut" }}
              >
                {letter}
              </motion.span>
            ))}
          </span>{" "}
        </span>
      );
    });

  return (
    <motion.h2 className="title" initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.5 }}>
      <span className="sr-only">{thin ? `${thin} ${children}` : children}</span>
      <span aria-hidden>
        {thin && letters(thin, 0, "thin")}
        {letters(children, thin?.length ?? 0)}
      </span>
    </motion.h2>
  );
}

/** Two halves that slide together while scrolling into view. */
export function MergeTitle({ children: [bold, thin] }: { children: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });
  const left = useTransform(scrollYProgress, [0, 1], ["-14vw", "0vw"]);
  const right = useTransform(scrollYProgress, [0, 1], ["14vw", "0vw"]);

  return (
    <h2 ref={ref} className="title merge">
      <motion.span style={{ x: left }}>{bold}</motion.span>{" "}
      <motion.span style={{ x: right }} className="thin">{thin}</motion.span>
    </h2>
  );
}
