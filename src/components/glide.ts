import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import type { MouseEvent } from "react";

/** Rides the page to an anchor. Without JavaScript or with reduced motion the link simply works as a link. */
export function glide(e: MouseEvent<HTMLAnchorElement>, duration = 1.4) {
  const id = e.currentTarget.hash.slice(1);
  const target = document.getElementById(id);
  if (!target || e.metaKey || e.ctrlKey || e.shiftKey || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  e.preventDefault();
  gsap.registerPlugin(ScrollToPlugin);
  const ride = gsap.to(window, { scrollTo: { y: target, autoKill: false }, duration, ease: "power2.inOut", overwrite: true });
  // GSAP's own autoKill also stops when the layout is measured again while the page loads
  for (const type of ["wheel", "touchstart", "keydown"]) addEventListener(type, () => ride.kill(), { once: true, passive: true });
  // In the trace the anchor is only a marker, the readable part is the panel with the same name
  (document.querySelector<HTMLElement>(`[data-panel="${id}"]`) ?? target).focus({ preventScroll: true });
}
