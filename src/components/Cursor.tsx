"use client";

import { useEffect, useRef } from "react";
import type { Lang } from "@/content";
import css from "./cursor.module.css";

// What a click does, from the link itself. The first match wins
const words: [selector: string, en: string, fr: string][] = [
  ["[download]", "Download", "Télécharger"],
  ["[data-shot]", "Enlarge", "Agrandir"],
  ["[hreflang]", "Switch", "Changer"],
  ["[href^='mailto:']", "Write", "Écrire"],
  ["[target='_blank']", "Visit", "Visiter"],
  ["[href='#client']", "Send", "Envoyer"],
  ["[href^='#']", "Go", "Aller"],
  ["[href*='/projects/'], [href*='/toolbox']", "Open", "Ouvrir"],
  ["[data-copy]", "Copy", "Copier"],
  ["a", "Back", "Retour"],
];

/** The mouse, as a blue dot that says what a click does. Without a mouse, or without JavaScript, nothing changes. */
export default function Cursor({ lang }: { lang: Lang }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const word = el.lastElementChild as HTMLElement;
    const html = document.documentElement;
    // Forced colours: these visitors have chosen how their pointer looks
    if (!matchMedia("(hover: hover) and (pointer: fine) and (forced-colors: none)").matches) return;

    const show = (on: boolean) => html.classList.toggle("pointing", on);
    const move = (e: PointerEvent) => {
      show(e.pointerType === "mouse");
      el.style.translate = `${e.clientX}px ${e.clientY}px`;
      el.toggleAttribute("data-left", e.clientX > innerWidth - 150);
      el.toggleAttribute("data-up", e.clientY > innerHeight - 60);
      const target = e.target instanceof Element ? e.target.closest("a, button") : null;
      const found = target && words.find(([selector]) => target.matches(selector));
      el.toggleAttribute("data-on", !!found);
      if (found) word.textContent = found[lang === "fr" ? 2 : 1];
    };
    const press = (e: PointerEvent) => el.toggleAttribute("data-down", e.type === "pointerdown");
    const leave = () => show(false);

    const all = new AbortController();
    const { signal } = all;
    for (const type of ["pointermove", "pointerover"] as const) addEventListener(type, move, { signal });
    for (const type of ["pointerdown", "pointerup", "pointercancel"] as const) addEventListener(type, press, { signal });
    html.addEventListener("pointerleave", leave, { signal });
    return () => {
      all.abort();
      leave();
    };
  }, [lang]);

  return (
    <div ref={root} className={css.cursor} aria-hidden>
      <i />
      <span />
    </div>
  );
}
