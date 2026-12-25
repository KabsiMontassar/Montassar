"use client";

export default function Spotlight({ children }: { children: React.ReactNode }) {
  return (
    <li
      className="card"
      onMouseMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
      }}
    >
      {children}
    </li>
  );
}
