import Link from "next/link";
import type { Content, Lang } from "@/content";
import { lead } from "@/content";
import css from "./card.module.css";
import Drawing from "./Drawing";

export default function Card({ t, lang, index }: { t: Content["projects"]; lang: Lang; index: number }) {
  const { name, link, slug } = lead[index];
  return (
    <div className={css.card} data-card={index}>
      <p className="mono">{t.count} {index + 1} {t.of} {lead.length}</p>
      <Drawing name={name} />
      <h3 {...(index ? {} : { "data-stop": "work" })}>{name}</h3>
      <p className={css.text}>{t.descriptions[name]}</p>
      {slug ? (
        <Link href={`${lang === "fr" ? "/fr" : ""}/projects/${slug}`} aria-label={`${t.view} ${name}`}>{t.view} <span aria-hidden>→</span></Link>
      ) : (
        <a href={link} target="_blank" rel="noreferrer" aria-label={`${t.view} ${name}`}>{t.view} <span aria-hidden>↗</span></a>
      )}
    </div>
  );
}
