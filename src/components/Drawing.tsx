import type { ReactNode } from "react";
import css from "./card.module.css";

const files = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => 24 + i * 39);
const ticks = [18, 34, 12, 26, 44, 20, 30, 14, 38, 22, 48, 16, 28, 36, 12, 24, 42, 18, 32, 20];
const spans = [[20, 300], [70, 120], [190, 110], [220, 250], [330, 60], [470, 110]];
// Length of each pair of veins, from the stem to the tip
const veins = [0.75, 1, 0.95, 0.75, 0.45];

// Each drawing pictures the project's own one-line description. The blue part is drawn as the card arrives.
const drawings: Record<string, ReactNode> = {
  // Many files, one pipeline
  FileFlow: (
    <>
      {files.map((y) => (
        <g key={y}>
          <path d={`M8 ${y - 12}h15l7 7v17h-22z`} />
          <path d={`M44 ${y}C230 ${y} 210 180 390 180`} />
        </g>
      ))}
      <path className={css.signal} pathLength={1} d="M390 180H592" />
    </>
  ),
  // Logs, metrics and traces, together
  InsightFlow: (
    <>
      {ticks.map((h, i) => <path key={i} d={`M${20 + i * 29.500} 86v${-h}`} />)}
      {spans.map(([x, w], i) => <path key={i} d={`M${x} ${262 + i * 17}h${w}`} />)}
      <path className={css.signal} pathLength={1} d="M20 200C60 200 70 150 110 150S160 212 200 212S250 128 300 128S350 190 390 190S440 140 480 140S540 176 580 160" />
    </>
  ),
  // Gates that only open in one place
  SecureFlow: (
    <>
      {[34, 72, 110, 148].map((r, i) => (
        <path key={r} d={`M${400 - r * Math.cos(0.32 - i * 0.05)} ${180 - r * Math.sin(0.32 - i * 0.05)}A${r} ${r} 0 1 1 ${400 - r * Math.cos(0.32 - i * 0.05)} ${180 + r * Math.sin(0.32 - i * 0.05)}`} />
      ))}
      <circle cx="400" cy="180" r="9" />
      <path className={css.signal} pathLength={1} d="M8 180H400" />
    </>
  ),
  // A leaf under a scan line
  PhytoScan: (
    <>
      <path d="M150 316C120 170 230 60 450 44C462 220 330 330 150 316Z" />
      <path d="M118 346C190 262 300 160 450 44" />
      {veins.map((k, i) => {
        const x = 196 + i * 46, y = 275 - i * 42;
        return <path key={i} d={`M${x} ${y}Q${x} ${y - 46 * k} ${x + 26 * k} ${y - 84 * k}M${x} ${y}Q${x + 50 * k} ${y + 4} ${x + 90 * k} ${y - 16 * k}`} />;
      })}
      <path d="M100 60V24H136M464 24H500V60M500 324V360H464" />
      <path className={css.signal} pathLength={1} d="M70 196H530" />
    </>
  ),
};

export default function Drawing({ name }: { name: string }) {
  return (
    <svg className={css.drawing} viewBox="0 0 600 370" aria-hidden>
      {drawings[name]}
    </svg>
  );
}
