import type { Content } from "@/content";
import { lead } from "@/content";
import css from "./card.module.css";
import Drawing from "./Drawing";

export default function Card({ t, index }: { t: Content["projects"]; index: number }) {
  const { name, link } = lead[index];
  return (
    <div className={css.card} data-card={index}>
      <p className="mono">{t.count} {index + 1} {t.of} {lead.length}</p>
      <Drawing name={name} />
      <h3 {...(index ? {} : { "data-stop": "work" })}>{name}</h3>
      <p className={css.text}>{t.descriptions[name]}</p>
      <a href={link} target="_blank" rel="noreferrer" aria-label={`${t.view}: ${name}`}>{t.view} <span aria-hidden>↗</span></a>
    </div>
  );
}
