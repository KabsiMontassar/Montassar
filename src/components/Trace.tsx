"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Content, Lang } from "@/content";
import { lead } from "@/content";
import { leave, placeLeft } from "./Back";
import Card from "./Card";
import { glide } from "./glide";
import Keywords, { SHARE } from "./Keywords";
import Portrait, { ALONG, OUT, TEMPLE, W, peel, pullOut } from "./portrait";
import css from "./trace.module.css";

const scenes = ["client", "api", "data", "cloud"] as const;
const WIDE = "(min-width: 768px)";
// Screens too short for a scene, and high zoom, get the normal page too. The heights in trace.module.css follow the same rule.
const STILL = "(prefers-reduced-motion: reduce), (max-height: 499px), (min-width: 768px) and (max-height: 599px)";
const clamp = gsap.utils.clamp(0, 1);

export default function Trace({ t, lang }: { t: Content; lang: Lang }) {
  const root = useRef<HTMLElement>(null);
  const time = useRef<HTMLParagraphElement>(null);
  const cards = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    if (nav?.responseEnd && time.current)
      time.current.textContent = `${t.hero.time[0]} ${Math.round(nav.responseEnd)} ${t.hero.time[1]}`;
  }, [t]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const one = <T extends Element = HTMLElement>(name: string) => el.querySelector<T>(`[data-t="${name}"]`)!;
    const [stage, front, world, strokes, slot, title, track, ticks] =
      ["stage", "front", "world", "strokes", "slot", "title", "track", "ticks"].map((n) => one(n));
    const [line, thread, glasses, lead, outline] = ["line", "thread", "glasses", "lead", "outline"].map((n) => one<SVGPathElement>(n));
    const words = [...el.querySelectorAll<SVGGElement>("[data-word]")];
    const stops = [...el.querySelectorAll<HTMLElement>("[data-stop]")];
    const panels = [...el.querySelectorAll<HTMLElement>("[data-panel]")];
    const markers = [...el.querySelectorAll<HTMLElement>("[data-marker]")];
    const deck = [...el.querySelectorAll<HTMLElement>("[data-card]")];
    const last = (scene: string) => stops.map((s) => s.dataset.stop).lastIndexOf(scene);
    const first = (scene: string) => stops.findIndex((s) => s.dataset.stop === scene);
    // An anchor in the address counts on arrival only, not after a reload or a change of layout
    const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
    let hash = nav?.type === "navigate" ? location.hash.slice(1) : "";
    let left = placeLeft();
    const goneTo = (e: MouseEvent) => {
      if ((e.target as Element).closest("a[href*='/projects/'], a[href*='/toolbox']")) leave();
    };
    addEventListener("click", goneTo, true);
    const mm = gsap.matchMedia();

    // The story changes height with the layout. Remember what is being read below it, so turning a phone keeps the place.
    const below = [...el.nextElementSibling!.children] as HTMLElement[];
    let layout = "", place: { section: HTMLElement; share: number } | undefined;
    const layoutNow = () => `${matchMedia(WIDE).matches} ${matchMedia(STILL).matches}`;
    const remember = () => {
      if (layoutNow() !== layout) return; // The browser has already moved the page for the new layout
      const section = below.findLast((s) => s.getBoundingClientRect().top <= innerHeight / 2);
      place = section && { section, share: section.getBoundingClientRect().top / section.offsetHeight };
    };
    const restore = () => {
      if (place) window.scrollBy(0, place.section.getBoundingClientRect().top - place.share * place.section.offsetHeight);
    };
    const settle = gsap.delayedCall(0.35, () => {
      restore();
      layout = layoutNow();
    }).pause();
    addEventListener("scroll", remember, { passive: true });

    mm.add(
      {
        wide: WIDE,
        narrow: "(max-width: 767px)",
        still: STILL,
      },
      (context) => {
        const { wide, still } = context.conditions as Record<string, boolean>;
        el.classList.toggle(css.live, !still);
        el.toggleAttribute("data-live", !still);
        const changed = layout !== "";
        layout = layoutNow();
        if (changed) {
          // Again after ScrollTrigger's own refresh, which comes 0.2 s after a resize and puts the old position back
          layout = "changing";
          restore();
          settle.restart(true);
        }

        const st = { sent: 0, unravel: 0, specs: 0, slack: 0, cam: 0, tip: 0, clip: 0, row: 0 };
        let vw = 0, vh = 0, total = 0, travel = 0;
        let starts: number[] = [], ends: number[] = [], lefts: number[] = [];
        let face = { x: 0, y: 0, k: 1 };
        let exit = [0, 0];
        let hole = [0, 0, 0, 0];

        // One path, built from where the words really are, so it survives resizes and font changes
        const measure = () => {
          vw = stage.clientWidth;
          vh = stage.clientHeight;
          const o = world.getBoundingClientRect();
          const p = strokes.getBoundingClientRect();
          face = { x: p.left - o.left, y: p.top - o.top, k: p.width / W };
          // Where the outline leaves the screen, the line of the first scene begins
          exit = wide ? [vw, face.y + OUT[1] * face.k] : [vw * 0.86, vh];
          let d = `M${exit[0]} ${exit[1]}`, x = exit[0], y = exit[1], dir = 1;
          starts = [];
          ends = [];
          stops.forEach((s, i) => {
            const r = s.getBoundingClientRect();
            const l = r.left - o.left, b = r.bottom - o.top + 6;
            const right = l + r.width;
            if (still) {
              d += `M${l} ${b}L${right} ${b}`;
              return;
            }
            const k = wide ? Math.min(70, vw * 0.045) : 18;
            let from = l, to = right;
            if (!i && !wide) {
              [from, to, dir] = [right, l, -1];
              d += `C${x} ${(y + b) / 2} ${right + 60} ${b} ${right} ${b}`;
            } else if (dir > 0 && l > x - 20) {
              const c = Math.max(40, (l - x) / 2);
              // On a phone, bend early so the line stays left of the small label above the word
              d += `C${x + (wide ? c : 8)} ${y} ${l - c} ${b} ${l} ${b}`;
            } else {
              // Turn round outside both words, like the strokes of the portrait
              dir = -dir;
              if (dir < 0) [from, to] = [right, l];
              const c = dir < 0 ? Math.max(x, from) + k : Math.min(x, from) - k;
              d += `C${c} ${y} ${c} ${b} ${from} ${b}`;
            }
            line.setAttribute("d", d);
            starts.push(line.getTotalLength());
            d += `L${to} ${b}`;
            line.setAttribute("d", d);
            ends.push(line.getTotalLength());
            x = to;
            y = b;
          });
          if (still) {
            line.setAttribute("d", d);
            return;
          }
          total = ends[ends.length - 1];
          line.style.strokeDasharray = `${total} ${total}`;
          const c = slot.getBoundingClientRect(), f = stage.getBoundingClientRect(), row = track.getBoundingClientRect();
          // The row may already have moved: measure as if it had not
          const slid = row.left - f.left - track.offsetLeft;
          hole = [c.top - f.top, f.right - c.right + slid, f.bottom - c.bottom, c.left - f.left - slid];
          travel = track.scrollWidth - track.clientWidth;
          lefts = deck.map((card, i) => (i ? card.parentElement!.getBoundingClientRect().left - row.left : 0));
        };

        const draw = () => {
          line.style.strokeDashoffset = String(total - st.tip);
          line.style.visibility = st.tip > 0 ? "visible" : "hidden";
          stops.forEach((s, i) => s.classList.toggle(css.on, st.tip >= starts[i] + 1));
          world.style.transform = wide ? `translate3d(${-st.cam * vw}px,0,0)` : `translate3d(0,${-st.cam * vh}px,0)`;

          // The full screen shrinks into the first card, then the whole row slides
          const slide = `translate3d(${-st.row * travel}px,0,0)`;
          front.style.clipPath = st.clip ? `inset(${hole.map((n) => `${Math.round(n * st.clip)}px`).join(" ")} round ${28 * st.clip}px)` : "none";
          front.style.transform = track.style.transform = slide;
          // Only once the shrinking card has cleared it
          title.style.opacity = String(clamp((st.clip - 0.85) / 0.15));
          deck.forEach((card, i) =>
            card.style.setProperty("--p", String(i ? clamp((vw * 0.85 - (lefts[i] - st.row * travel)) / (vw * 0.55)) : clamp((st.tip - starts[first("work")]) / (total - starts[first("work")])))),
          );
          ticks.style.opacity = st.cam > 0.6 && st.cam < 4.4 ? "1" : "0";
          ticks.style.visibility = ticks.style.opacity === "1" ? "visible" : "hidden";
          [...ticks.children].forEach((a, i) => a.classList.toggle(css.on, Math.round(st.cam) === i + 1));

          // The request leaves: past the words, round the head and out
          pullOut(lead, clamp(st.sent / SHARE));
          pullOut(outline, clamp((st.sent - SHARE) / (1 - SHARE)));
          words.forEach((w) => (w.style.opacity = String(1 - clamp((st.sent - Number(w.dataset.word)) / 0.06))));

          // Take the drawing away row by row, from the jacket up to the hair
          const [ax, ay, bx, by] = peel(strokes, st.unravel);
          glasses.style.strokeDashoffset = String(st.specs);
          glasses.style.visibility = st.specs >= 1 ? "hidden" : "visible";

          // The loose thread: the row being pulled out, then off towards the first scene
          const left = 1 - st.slack;
          const px = (x: number) => face.x + x * face.k, py = (y: number) => face.y + y * face.k;
          const gone = st.unravel <= 0 || st.slack >= 1;
          thread.style.visibility = gone ? "hidden" : "visible";
          if (gone) return;
          const e = st.unravel < 1 ? [px(bx), py(by)] : [px(TEMPLE[0]), py(TEMPLE[1])];
          const sx = exit[0] + (e[0] - exit[0]) * left, sy = exit[1] + (e[1] - exit[1]) * left;
          const pull = Math.max(30, Math.abs(exit[0] - sx) * 0.6);
          const end = wide ? `${exit[0] - pull} ${exit[1]}` : `${exit[0]} ${exit[1] - pull}`;
          const row = st.unravel < 1 ? `M${px(ax)} ${py(ay)}L${sx} ${sy}` : `M${sx} ${sy}`;
          // As thick as the drawing it comes from, then as thick as the line it becomes
          thread.style.strokeWidth = String(4 + (6 * face.k - 4) * left);
          thread.setAttribute("d", `${row}C${sx + ALONG[0] * pull * 0.6} ${sy + ALONG[1] * pull * 0.6} ${end} ${exit[0]} ${exit[1]}`);
        };

        measure();
        if (still) {
          hash = "";
          if (left !== undefined) window.scrollTo(0, left);
          left = undefined;
          window.addEventListener("resize", measure);
          document.fonts.ready.then(measure);
          return () => window.removeEventListener("resize", measure);
        }

        const go = "power2.inOut";
        const tl = gsap.timeline({ defaults: { ease: "none" }, onUpdate: draw });
        tl.to(st, { sent: 1, duration: 0.8 }, 0.02)
          .to(st, { unravel: 1, duration: 0.9 }, 0.02)
          .to(st, { specs: 1, duration: 0.28 }, 0.92)
          .to(st, { slack: 1, duration: 0.35 }, 1.2);
        let at = 0.98;
        scenes.forEach((scene, i) => {
          tl.to(st, { cam: i + 1, duration: 0.8, ease: go }, at)
            .to(st, { tip: () => starts[first(scene)], duration: 0.6 }, at - 0.04)
            .to(st, { tip: () => ends[last(scene)], duration: 0.85 }, at + 0.57)
            .addLabel(scene, at + 1.44);
          at += 1.5;
        });
        tl.to(st, { cam: 5, duration: 0.8, ease: go }, at)
          .to(st, { tip: () => starts[first("work")], duration: 0.6 }, at - 0.04)
          .to(st, { tip: () => total, duration: 0.35 }, at + 0.57)
          .to(st, { clip: 1, duration: 0.7, ease: go }, at + 0.92)
          .addLabel("work", at + 1.65)
          .to(st, { row: 1, duration: 2.4 }, at + 1.8)
          .to({}, { duration: 0.2 });

        const spot = (label: string) => (tl.labels[label] / tl.duration()) * (el.offsetHeight - innerHeight);
        const trigger = ScrollTrigger.create({
          animation: tl,
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.4,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
          onRefresh: () => {
            markers.forEach((m) => (m.style.top = `${spot(m.dataset.marker!)}px`));
            draw();
          },
        });
        // While pinned, the links must lead to a scroll position, not to a panel that is off screen
        panels.forEach((p) => p.removeAttribute("id"));
        markers.forEach((m) => (m.id = m.dataset.marker!));
        draw();

        // Keyboard: bring whatever takes the focus onto the stage
        const follow = (e: FocusEvent) => {
          const target = e.target as HTMLElement;
          if (!target.matches("a:focus-visible") || ticks.contains(target)) return;
          const card = target.closest<HTMLElement>("[data-card]");
          if (!card) {
            if (st.cam > 0) window.scrollTo(0, trigger.start);
            return;
          }
          const share = travel ? clamp(lefts[Number(card.dataset.card)] / travel) : 0;
          const from = tl.labels.work + (share ? 0.15 : 0);
          window.scrollTo(0, trigger.start + ((from + share * 2.4) / tl.duration()) * (trigger.end - trigger.start));
        };
        el.addEventListener("focusin", follow);
        // Straight to the place the visitor left, without playing the story up to there
        const comeBack = () => {
          if (left === undefined) return;
          window.scrollTo(0, left);
          ScrollTrigger.update();
          trigger.getTween()?.progress(1);
        };
        comeBack();
        let alive = true;
        document.fonts.ready.then(() => {
          if (!alive) return;
          ScrollTrigger.refresh();
          if (hash) document.getElementById(hash)?.scrollIntoView();
          hash = "";
          comeBack();
          left = undefined;
        });

        return () => {
          alive = false;
          el.removeEventListener("focusin", follow);
          el.classList.remove(css.live);
          el.removeAttribute("data-live");
          markers.forEach((m) => m.removeAttribute("id"));
          panels.forEach((p) => (p.id = p.dataset.panel!));
          deck.forEach((card) => card.style.removeProperty("--p"));
          words.forEach((w) => (w.style.opacity = ""));
          [world, front, strokes, line, thread, glasses, lead, outline, track, title, ticks].forEach((n) => n.removeAttribute("style"));
          thread.removeAttribute("d");
        };
      },
    );
    return () => {
      removeEventListener("scroll", remember);
      removeEventListener("click", goneTo, true);
      settle.kill();
      mm.revert();
    };
  }, []);

  const { hero, trace, projects } = t;
  const panel = (id: string) => ({ id, "data-panel": id, tabIndex: -1 });
  return (
    <section ref={root} className={css.trace} aria-label={trace.label}>
      {[...scenes, "work"].map((id) => <span key={id} data-marker={id} className={css.marker} />)}
      <button type="button" className={css.skip} onClick={() => cards.current?.querySelector("a")?.focus()}>{t.nav.skip}</button>
      <div data-t="stage" className={css.stage}>
        <div data-t="front" className={css.front}>
          <div data-t="world" className={css.world}>
            <div className={css.hero}>
              <h1>
                <span><span>Kebsi</span></span> <span><span>Montassar</span></span>
              </h1>
              <Portrait alt={hero.portrait} className={css.portrait}><Keywords /></Portrait>
              <div className={css.intro}>
                <p className={css.role}>{hero.role}</p>
                <p>{hero.intro}</p>
                <a href="#client" onClick={(e) => glide(e, 3.2)}>{hero.send}</a>
                <p ref={time} className={`mono ${css.time}`} />
              </div>
            </div>

            <article {...panel("client")} className={css.scene}>
              <div>
                <p className="mono">1. {trace.layers[0]}</p>
                <h2 data-stop="client">{trace.client}</h2>
              </div>
              <div className={css.browser}>
                <p data-stop="client" className="mono">GET /montassar</p>
                <ul>
                  {["React", "TypeScript", "Next.js", "Angular"].map((s) => <li key={s} data-stop="client">{s}</li>)}
                </ul>
              </div>
            </article>

            <article {...panel("api")} className={css.scene}>
              <div>
                <p className="mono">2. {trace.layers[1]}</p>
                <h2 data-stop="api">{trace.api}</h2>
              </div>
              <ol className={css.steps}>
                {["NestJS", "Spring Boot", "Node.js"].map((s, i) => (
                  <li key={s}>
                    <span className="mono">{trace.questions[i]}</span>
                    <strong data-stop="api">{s}</strong>
                  </li>
                ))}
              </ol>
            </article>

            <article {...panel("data")} className={`${css.scene} ${css.dark}`}>
              <div>
                <p className="mono">3. {trace.layers[2]}</p>
                <h2 data-stop="data">{trace.data}</h2>
              </div>
              <ul className={css.table}>
                {["PostgreSQL", "MongoDB", "MySQL", "Redis", "Firebase"].map((s) => <li key={s} data-stop="data">{s}</li>)}
              </ul>
            </article>

            <article {...panel("cloud")} className={`${css.scene} ${css.sand}`}>
              <div>
                <p className="mono">4. {trace.layers[3]}</p>
                <h2 data-stop="cloud">{trace.cloud}</h2>
              </div>
              <ul className={css.cloud}>
                {[["Docker", "Kubernetes"], ["Ansible", "Azure"], ["GitLab", "Jenkins"], ["PyTorch", "TensorFlow"], ["Hugging Face"]].map((row) => (
                  <li key={row[0]} data-stop="cloud">{row.map((s) => <span key={s}>{s}</span>)}</li>
                ))}
              </ul>
            </article>

            <article {...panel("work")} className={`${css.project} ${css.dark}`}>
              <h2 className="sr-only">{projects.title}</h2>
              <div ref={cards} className={css.inner}><Card t={projects} lang={lang} index={0} /></div>
            </article>

            <svg className={css.lines} aria-hidden>
              <path data-t="thread" />
              <path data-t="line" />
            </svg>
          </div>
        </div>
        <div className={css.behind}>
          <p data-t="title" className={css.title} aria-hidden>{projects.title}</p>
          <div data-t="track" className={css.track}>
            <div data-t="slot" className={css.slot} />
            {lead.slice(1).map((p, i) => (
              <article key={p.name} className={css.slot}><Card t={projects} lang={lang} index={i + 1} /></article>
            ))}
          </div>
        </div>
        <nav data-t="ticks" className={`mono ${css.ticks}`} aria-label={trace.label}>
          {scenes.map((id, i) => <a key={id} href={`#${id}`} onClick={glide}>{trace.layers[i]}</a>)}
        </nav>
      </div>
    </section>
  );
}
