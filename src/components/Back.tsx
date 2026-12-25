"use client";

import Link from "next/link";

// In the tab's storage, because changing the language on the way loads a new page
const LEFT = "left", BACK = "back";

/** Remembers how far down the home page the visitor was when they left it. */
export function leave() {
  try {
    sessionStorage.setItem(LEFT, String(scrollY));
  } catch {} // Storage refused: the link leads to the top, as any link
}

/** The place to return to, once, for a visitor who comes from the link below. */
export function placeLeft() {
  try {
    const left = sessionStorage.getItem(BACK) && sessionStorage.getItem(LEFT);
    sessionStorage.removeItem(BACK);
    return left ? Number(left) : undefined;
  } catch {}
}

export default function Back({ href, children }: { href: string; children: React.ReactNode }) {
  const mark = (e: React.MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return; // Opens elsewhere
    try {
      sessionStorage.setItem(BACK, "1");
    } catch {}
  };
  return <Link href={href} onClick={mark}>← {children}</Link>;
}
