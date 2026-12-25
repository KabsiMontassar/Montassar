import type { CSSProperties, ReactNode } from "react";
import css from "./keywords.module.css";

// The journey of a request, in the units of the portrait. The line underlines the first four words, then goes round the head.
export const LEAD =
  "M-200 112H80C140 112 170 250 120 250H-62C-90 250-90 385-62 385H112C168 385 178 520 122 520H-62C-100 520-105 752 0 702";
/** The share of the whole journey, lead and outline together, that the lead takes */
export const SHARE = 0.42;

// `at`: when the line has gone past the word, from 0 to 1
// `leave`: when it fades on scroll, if it has to go sooner
const words: [at: number, drawing: ReactNode, leave?: number][] = [
  [0.08, (
    <>
      <text className={css.wide} x="-200" y="96" textLength="286">GET /montassar</text>
      <text className={css.narrow} x="-16" y="96" textLength="102">GET /</text>
    </>
  )],
  [0.17, <text key="api" className={css.big} x="-62" y="230" textLength="182">{"{ API }"}</text>],
  [0.26, (
    <>
      <path d="M-56 338H-22V370H-56ZM-50 338V328A11 11 0 0 1-28 328V338" />
      <text x="-6" y="369" textLength="72">JWT</text>
      <path className={css.signal} d="M80 356L90 367L110 342" />
    </>
  )],
  [0.36, <text key="sql" x="-62" y="502" textLength="184">SELECT *</text>],
  [0.82, (
    <>
      <path d="M692 112H872V152H692ZM722 112V72H812V112M767 72V112M752 112V152M812 112V152" />
      <text className={css.small} x="690" y="190" textLength="190">docker push</text>
    </>
  )],
  [0.92, <text key="ok" className={`${css.big} ${css.ok}`} x="696" y="438" textLength="182">200 OK</text>, 0.4], // Before the loose thread crosses it
];

export default function Keywords() {
  return (
    <g data-t="words" className={css.words}>
      <path data-t="lead" d={LEAD} pathLength={1} />
      {words.map(([at, drawing, leave = at]) => (
        <g key={at} data-word={leave} style={{ "--at": at } as CSSProperties}>{drawing}</g>
      ))}
    </g>
  );
}
