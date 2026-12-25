"use client";

import gsap from "gsap";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Content, Lang } from "@/content";
import { glide } from "./glide";

export default function Header({ lang, t }: { lang: Lang; t: Content["nav"] }) {
  const el = useRef<HTMLElement>(null);

  // Out of the way while reading down, back on the way up. The name waits until the big one has left.
  useEffect(() => {
    const story = document.querySelector("main > section")!, contact = document.getElementById("contact")!;
    let last = scrollY;
    const update = () => {
      const y = scrollY;
      if (y !== last && Math.abs(y - last) < 6) return;
      el.current?.classList.toggle("hidden", y > 120 && y > last);
      el.current?.classList.toggle("named", y > innerHeight);
      // Past the story, or when it scrolls like a normal page, there is text under the bar: it needs a ground of its own
      el.current?.classList.toggle("solid", story.getBoundingClientRect().bottom < 1 || (y > 0 && !story.hasAttribute("data-live")));
      el.current?.classList.toggle("dark", contact.getBoundingClientRect().top < 40);
      last = y;
    };
    update();
    addEventListener("scroll", update, { passive: true });
    return () => {
      removeEventListener("scroll", update);
      gsap.killTweensOf(window); // A ride still going would scroll the next page
    };
  }, []);

  const other = lang === "en" ? "fr" : "en";
  return (
    <header ref={el} className="header" onFocus={() => el.current?.classList.remove("hidden")}>
      <a href="#top" className="name" onClick={glide}>Kebsi Montassar</a>
      <nav aria-label={t.label}>
        <a href="#work" onClick={glide}>{t.work}</a>
        <a href="#about" onClick={glide}>{t.about}</a>
        <a href="#contact" onClick={glide}>{t.contact}</a>
      </nav>
      <Link href={other === "fr" ? "/fr" : "/"} hrefLang={other} lang={other} aria-label={other === "fr" ? "Français" : "English"}>
        {other.toUpperCase()}
      </Link>
    </header>
  );
}
