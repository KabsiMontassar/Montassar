"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import type { Content, Lang } from "@/content";
import { email, github, linkedin, more } from "@/content";
import CopyEmail from "./CopyEmail";
import Experience from "./Experience";
import { glide } from "./glide";
import Portrait, { W, peel, pullOut } from "./portrait";
import css from "./below.module.css";

export default function Below({ t, lang }: { t: Content; lang: Lang }) {
  const root = useRef<HTMLDivElement>(null);
  const about = useRef<HTMLElement>(null);
  const contact = useRef<HTMLElement>(null);
  const mail = useRef<HTMLAnchorElement>(null);
  const ending = useRef<SVGPathElement>(null);

  // The line comes back from the top of the section and ends as the underline of the address
  useEffect(() => {
    const measure = () => {
      if (!contact.current) return; // Leaving for another page: the observer fires once more
      const o = contact.current.getBoundingClientRect(), r = mail.current!.getBoundingClientRect();
      const x = o.width * 0.86, l = r.left - o.left, right = r.right - o.left, b = r.bottom - o.top + 4;
      const c = Math.min(o.width - 12, Math.max(right, x) + 60);
      ending.current!.setAttribute("d", `M${x} 0C${x} ${b * 0.5} ${c} ${b} ${right} ${b}L${l} ${b}`);
    };
    measure();
    const watch = new ResizeObserver(measure);
    watch.observe(contact.current!);
    watch.observe(mail.current!); // Its width changes when the font arrives
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          linesClass: "line",
          mask: "lines",
          autoSplit: true,
          onSplit: (split) =>
            gsap.from(split.lines, {
              yPercent: 130, duration: 0.9, ease: "expo.out", stagger: 0.08,
              scrollTrigger: { trigger: el, start: "top 88%", once: true },
            }),
        });
      });

      gsap.fromTo("[data-word]", { opacity: 0.18 }, {
        opacity: 1, stagger: 0.1, ease: "none",
        scrollTrigger: { trigger: "[data-lit]", start: "top 78%", end: "bottom 45%", scrub: 0.4 },
      });

      gsap.from("[data-bar]", {
        scaleX: 0, transformOrigin: "left", duration: 0.9, ease: "expo.out", stagger: { each: 0.08, from: "end" },
        scrollTrigger: { trigger: "[data-bar]", start: "top 80%", once: true },
      });

      // The line draws the portrait again, and leaves the glasses for last
      const find = <T extends Element>(n: string) => about.current!.querySelector<T>(`[data-t="${n}"]`)!;
      const strokes = find<HTMLElement>("strokes"), glasses = find<SVGPathElement>("glasses"), pull = find<SVGPathElement>("pull"), outline = find<SVGPathElement>("outline");
      const st = { gone: 1, specs: 1 };
      const draw = () => {
        const [ax, ay, bx, by] = peel(strokes, st.gone);
        pullOut(outline, st.gone);
        glasses.style.strokeDashoffset = String(st.specs);
        glasses.style.visibility = st.specs >= 1 ? "hidden" : "visible";
        pull.style.visibility = st.gone > 0 && st.gone < 1 ? "visible" : "hidden";
        pull.setAttribute("d", `M${ax} ${ay}L${bx} ${by}C${bx + 80} ${by - 54} ${W - 80} ${by - 260} ${W + 80} ${by - 260}`);
      };
      draw();
      gsap.timeline({
        defaults: { ease: "none" }, onUpdate: draw,
        scrollTrigger: { trigger: strokes, start: "top 85%", end: "bottom bottom", scrub: 0.4 },
      })
        .to(st, { gone: 0, duration: 1 })
        .to(st, { specs: 0, duration: 0.35 });

      gsap.fromTo(ending.current, { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, ease: "none",
        scrollTrigger: { trigger: contact.current, start: "top 75%", end: "bottom bottom", scrub: 0.4 },
      });

      return () => {
        [strokes, glasses, pull, outline].forEach((n) => n.removeAttribute("style"));
        pull.removeAttribute("d");
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={root}>
      <section className={css.wrap} aria-labelledby="more">
        <h2 id="more" className="mono">{t.projects.more}</h2>
        <ul className={css.index}>
          <li>
            <Link className={css.row} href={t.projects.toolbox}>
              <span className={css.name}>Toolbox</span>
              <span>{t.projects.descriptions.Toolbox}</span>
              <span className={css.arrow} aria-hidden>→</span>
            </Link>
          </li>
          {more.map(({ name, link }) => {
            const row = (
              <>
                <span className={css.name}>{name}</span>
                <span>{t.projects.descriptions[name]}</span>
              </>
            );
            return (
              <li key={name}>
                {link ? (
                  <a className={css.row} href={link} target="_blank" rel="noreferrer">{row}<span className={css.arrow} aria-hidden>↗</span></a>
                ) : (
                  <div className={css.row}>{row}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section className={css.wrap} aria-labelledby="services">
        <h2 id="services" className={css.heading} data-rise>{t.services.title}</h2>
        <ul className={css.services}>
          {t.services.items.map(([title, text]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <Experience t={t.path} lang={lang} />

      <section id="about" ref={about} tabIndex={-1} className={css.about}>
        <div>
          <h2 className="mono">{t.about.title}</h2>
          <p data-lit className={css.lit}>
            {t.about.lit.split(" ").map((word, i) => <span key={i}><span data-word>{word}</span> </span>)}
          </p>
          <div className={css.small}>
            <p>{t.about.text}</p>
            <p>{t.about.beyond}</p>
          </div>
        </div>
        <Portrait alt="" className={css.portrait} />
      </section>

      <section id="contact" ref={contact} tabIndex={-1} className={css.contact}>
        <svg className={css.ending} aria-hidden><path ref={ending} pathLength={1} /></svg>
        <p className="mono" aria-hidden>200 OK</p>
        <p className={css.ask}>{t.contact.ask}</p>
        <h2 data-rise>{t.contact.title}</h2>
        <a ref={mail} className={css.mail} href={`mailto:${email}`}>{email}</a>
        <div className={css.links}>
          {/* The request of the first screen, for real this time */}
          <a className={css.send} href={`mailto:${email}?subject=${encodeURIComponent(t.contact.request[0])}&body=${encodeURIComponent(t.contact.request[1].replaceAll("\n", "\r\n"))}`}>{t.hero.send}</a>
          {/* Relative to the page, so that it works under any base path */}
          <a href={t.contact.cv[1]} download>{t.contact.cv[0]}</a>
          <CopyEmail label={t.contact.copy} copied={t.contact.copied} />
          <a href={github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <footer>
          <p>{t.contact.thanks}</p>
          <a href="#top" onClick={glide}>{t.contact.top}</a>
        </footer>
      </section>
    </div>
  );
}
