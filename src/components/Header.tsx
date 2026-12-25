"use client";

import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import type { Lang } from "@/content";
import Magnet from "./Magnet";

export default function Header({ lang }: { lang: Lang }) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  // Hidden while reading down so it never covers a title, back on the way up
  useMotionValueEvent(scrollY, "change", (y) => setHidden(y > 120 && y > (scrollY.getPrevious() ?? 0)));

  return (
    <motion.header className="header" animate={{ y: hidden ? "-100%" : 0 }} transition={{ duration: 0.3 }} onFocus={() => setHidden(false)}>
      <Magnet>
        <a href="#top" className="header-name">Kebsi Montassar</a>
      </Magnet>
      <nav aria-label={lang === "en" ? "Language" : "Langue"}>
        <Link href="/" hrefLang="en" lang="en" aria-label="English" aria-current={lang === "en" ? "page" : undefined}>EN</Link>
        <Link href="/fr" hrefLang="fr" lang="fr" aria-label="Français" aria-current={lang === "fr" ? "page" : undefined}>FR</Link>
      </nav>
    </motion.header>
  );
}
