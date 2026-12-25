import Image from "next/image";
import Link from "next/link";
import type { Content, Lang } from "@/content";
import { lead } from "@/content";
import { projects, slugs, type Slug } from "@/projects";
import Back from "./Back";
import Drawing from "./Drawing";
import css from "./project.module.css";
import sub from "./toolbox.module.css";

export default function Project({ t, lang, slug }: { t: Content; lang: Lang; slug: Slug }) {
  const { name, intro, date, stack, problem, stops, decision, shots, result, next } = projects[lang][slug];
  const { page, code } = t.projects;
  const other = lang === "en" ? "fr" : "en";
  const root = (l: Lang) => (l === "fr" ? "/fr" : "");
  const following = slugs[(slugs.indexOf(slug) + 1) % slugs.length];
  return (
    <main className={sub.page}>
      <nav>
        <Back href={root(lang) || "/"}>{t.toolbox.home}</Back>
        <Link href={`${root(other)}/projects/${slug}`} hrefLang={other} lang={other} aria-label={other === "fr" ? "Français" : "English"}>
          {other.toUpperCase()}
        </Link>
      </nav>
      <h1>{name}</h1>
      <div className={css.top}>
        <div>
          <p className={sub.intro}>{intro}</p>
          <dl>
            <div><dt>{page.role}</dt><dd>{page.solo}</dd></div>
            <div><dt>{page.date}</dt><dd>{date}</dd></div>
            <div><dt>{page.stack}</dt><dd>{stack}</dd></div>
          </dl>
          <a className={css.code} href={lead.find((p) => p.slug === slug)!.link} target="_blank" rel="noreferrer">{code} <span aria-hidden>↗</span></a>
        </div>
        <div className={css.picture}><Drawing name={name} /></div>
      </div>

      <section className={css.problem} aria-labelledby="problem">
        <h2 id="problem">{page.problem}</h2>
        <p>{problem}</p>
      </section>

      <section className={`${css.panel} ${sub.dark}`} aria-labelledby="path">
        <h2 id="path">{page.path}</h2>
        {/* The line passes through each stop; what a stop uses hangs from it */}
        <ol className={css.path}>
          {stops.map((stop) => (
            <li key={stop.name}>
              <h3>{stop.name}</h3>
              <p>{stop.text}</p>
              {stop.uses && (
                <ul>
                  {stop.uses.map(([tool, text]) => <li key={tool}><strong>{tool}</strong><span>{text}</span></li>)}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className={`${css.panel} ${css.decision} ${sub.sand}`} aria-labelledby="decision">
        <h2 id="decision" className="mono">{page.decision}</h2>
        <p className={css.title}>{decision[0]}</p>
        <p>{decision[1]}</p>
      </section>

      <section className={css.shots} aria-labelledby="shots">
        <h2 id="shots">{page.shots}</h2>
        {shots.map(({ src, text }, i) => (
          <figure key={src.src}>
            <a href={src.src} data-shot aria-labelledby={`shot-${i}`}><Image src={src} alt="" /></a>
            <figcaption id={`shot-${i}`}>{text}</figcaption>
          </figure>
        ))}
      </section>

      <section className={css.result} aria-labelledby="result">
        <h2 id="result">{page.result}</h2>
        <div>
          <ul>{result.map((line) => <li key={line}>{line}</li>)}</ul>
          <h3>{page.next}</h3>
          <p>{next}</p>
        </div>
      </section>

      <Link className={css.following} href={`${root(lang)}/projects/${following}`}>
        <span className="mono">{page.other}</span>
        <strong>{projects[lang][following].name} <span aria-hidden>→</span></strong>
      </Link>
    </main>
  );
}
