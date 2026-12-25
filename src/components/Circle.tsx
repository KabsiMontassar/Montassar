"use client";

/** Text on a spinning circle, faster under the mouse. */
export default function Circle({ children }: { children: string }) {
  const letters = [...children];
  const speed = (rate: number) => (e: React.MouseEvent) => e.currentTarget.getAnimations()[0]?.updatePlaybackRate(rate);
  return (
    <div className="circle" aria-hidden onMouseEnter={speed(4)} onMouseLeave={speed(1)}>
      {letters.map((letter, i) => (
        <span key={i} className={letter === "*" ? "accent" : undefined} style={{ rotate: `${(360 / letters.length) * i}deg` }}>
          {letter}
        </span>
      ))}
    </div>
  );
}
