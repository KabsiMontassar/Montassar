import type { CSSProperties } from "react";
import type { Content } from "@/content";
import { END, certifications, credly, jobs, schools, toolkit } from "@/content";
import css from "./experience.module.css";

const years = Array.from({ length: Math.ceil(END / 12) }, (_, i) => 2023 + i);

// A career drawn the way a browser draws its requests: one bar per job on a shared time axis
export default function Experience({ t, lang }: { t: Content["path"]; lang: string }) {
  const month = (n: number) =>
    new Intl.DateTimeFormat(lang, { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(2023, n, 1)));
  return (
    <section className={css.experience} aria-labelledby="experience">
      <h2 id="experience" className={css.heading} data-rise>{t.title}</h2>
      <div className={css.chart}>
        <p className={`mono ${css.axis}`} aria-hidden>
          {years.map((y, i) => <span key={y} style={{ left: `${((i * 12) / END) * 100}%` }}>{y}</span>)}
        </p>
        <ol>
          {jobs.map(({ id, company, from, to, intern }) => {
            const [role, text] = t.jobs[id];
            return (
              <li key={id}>
                <div>
                  <h3>{company}</h3>
                  <p>{role}</p>
                  <p className="mono">{intern && `${t.intern}, `}{month(from)} – {to === END ? t.now : month(to - 1)}</p>
                </div>
                <div className={css.lane}>
                  <span
                    data-bar
                    className={to === END ? css.current : ""}
                    style={{ "--from": from / END, "--to": to / END } as CSSProperties}
                  />
                  {text && <p>{text}</p>}
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      <div className={css.awards}>
        <h3 className="mono">{t.hackathons}</h3>
        <ul>
          {t.awards.map(([result, name, text]) => (
            <li key={name}>
              <p className={css.result}>{result}</p>
              <div><strong>{name}</strong><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </div>
      <div className={css.facts}>
        <div>
          <h3 className="mono">{t.certifications}</h3>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}><strong>{c.name}</strong><span>{c.from}{c.course && ` (${t.course.toLowerCase()})`}</span></li>
            ))}
          </ul>
          <a href={credly} target="_blank" rel="noreferrer">{t.allBadges}</a>
        </div>
        <div>
          <h3 className="mono">{t.education}</h3>
          <ul>
            {schools.map((school, i) => <li key={school}><strong>{t.degrees[i]}</strong><span>{school}</span></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mono">{t.languages}</h3>
          <ul>
            {t.spoken.map(([language, level]) => <li key={language}><strong>{language}</strong><span>{level}</span></li>)}
          </ul>
        </div>
      </div>
      <p className={css.toolkit}><span className="mono">{t.toolkit}</span> {toolkit}.</p>
    </section>
  );
}
