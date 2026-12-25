"use client";

import { motion, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const spring = { stiffness: 500, damping: 45 };

export default function Cursor() {
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);
  const [visible, setVisible] = useState(false);
  const [large, setLarge] = useState(false);

  useEffect(() => {
    // Touch screens have no pointer to follow
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      setLarge(e.target instanceof Element && !!e.target.closest("a, button, h1, h2, h3, p, img"));
    };
    addEventListener("pointermove", move);
    return () => removeEventListener("pointermove", move);
  }, [x, y]);

  if (!visible) return null;
  return <motion.div aria-hidden className="cursor" style={{ x, y }} animate={{ scale: large ? 4 : 1, opacity: large ? 0.5 : 1 }} />;
}
