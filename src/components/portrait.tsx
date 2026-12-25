import type { ReactNode } from "react";
import drawing from "@/images/portrait.svg";
import rows from "./rows.json";
import css from "./portrait.module.css";

export const W = 900;
export const H = 960;
// The strokes climb at 34 degrees
export const ALONG = [Math.cos(0.5934), -Math.sin(0.5934)];
const ACROSS = [Math.sin(0.5934), Math.cos(0.5934)];
/** Where the glasses begin: the right temple */
export const TEMPLE = [602, 330];
// One unbroken stroke, so the glasses can be pulled off like the rest of the drawing
const GLASSES =
  "M602 330C598 328 583 318 574 314C564 309 554 306 546 304C537 302 531 303 522 302C514 301 508 298 496 298C484 299 465 301 452 304C439 307 426 313 418 318C409 322 403 325 401 331C398 337 401 345 403 354C405 362 409 375 414 384C420 393 428 403 436 409C444 415 453 418 464 418C475 419 490 419 500 414C510 409 520 399 526 389C533 379 536 365 538 354C539 342 539 329 536 320C533 311 529 306 522 302C516 299 508 298 496 298C484 299 465 301 452 304C439 307 426 313 418 318C409 322 407 330 401 331C394 333 386 326 379 326C372 327 367 334 358 334C348 333 336 327 324 326C312 324 296 325 284 326C272 328 262 331 254 335C245 339 235 342 232 350C229 359 233 374 237 386C240 397 245 411 253 420C261 429 273 437 284 439C295 442 306 440 316 435C326 431 337 421 343 411C350 401 353 389 355 376C358 363 363 342 358 334C352 325 336 327 324 326C312 324 296 325 284 326C272 328 262 331 254 335C245 339 238 347 232 350C226 353 218 352 215 353";

// Follows the head and shoulders at a small distance, from the left edge of the frame to OUT on the right
const OUTLINE =
  "M0 702C7 699 29 688 44 683C59 678 75 674 90 671C105 667 119 664 134 660C148 657 161 655 176 651C190 647 205 642 220 637C235 632 257 629 266 622C275 615 274 607 272 593C269 580 257 559 251 542C246 524 242 506 238 488C234 471 231 451 229 438C227 424 226 416 223 407C221 399 219 392 216 386C213 380 208 379 205 372C202 365 199 355 199 343C198 330 202 311 202 296C201 280 195 264 195 248C195 233 197 215 201 202C204 188 210 179 215 168C220 158 225 150 232 141C240 132 247 122 258 112C269 102 282 91 297 82C311 73 327 64 343 58C359 52 376 49 394 47C412 45 431 45 449 47C467 48 486 53 502 58C519 64 535 72 550 80C564 89 576 98 587 108C599 117 608 127 617 139C625 150 632 162 638 176C643 189 647 206 650 221C653 236 654 252 654 268C654 284 648 303 650 317C651 331 661 340 665 352C669 364 673 374 674 388C674 401 673 418 669 432C666 447 661 464 653 475C646 486 631 488 625 498C619 508 619 522 618 533C617 545 617 557 619 568C621 578 622 589 628 596C635 603 645 605 655 611C666 617 677 625 691 633C704 641 721 651 736 659C751 667 765 675 780 683C794 691 808 699 823 708C838 716 854 727 867 736C880 744 896 754 902 758";
export const OUT = [902, 758];

/** Pulls a path (pathLength 1) out by its far end: `gone` is the share that has left */
export function pullOut(path: SVGPathElement, gone: number) {
  path.style.strokeDashoffset = String(2 - gone);
  path.style.visibility = gone >= 1 ? "hidden" : "visible";
}

/** Hides the first part of the drawing, row by row from the jacket up to the hair. Returns the row at the edge. */
export function peel(strokes: HTMLElement, gone: number) {
  const [ax, ay, bx, by] = rows[Math.max(0, Math.min(rows.length - 1, Math.floor(gone * rows.length)))];
  const at = (x: number, y: number) => `${(x / W) * 100}% ${(y / H) * 100}%`;
  if (gone <= 0) strokes.style.clipPath = "none";
  else if (gone >= 1) strokes.style.clipPath = "inset(100%)";
  else {
    const a = [ax - ALONG[0] * 2000, ay - ALONG[1] * 2000], b = [ax + ALONG[0] * 2000, ay + ALONG[1] * 2000];
    strokes.style.clipPath = `polygon(${at(a[0], a[1])},${at(b[0], b[1])},${at(b[0] - ACROSS[0] * 3000, b[1] - ACROSS[1] * 3000)},${at(a[0] - ACROSS[0] * 3000, a[1] - ACROSS[1] * 3000)})`;
  }
  return [ax, ay, bx, by];
}

export default function Portrait({ alt, className = "", children }: { alt: string; className?: string; children?: ReactNode }) {
  return (
    <div className={`${css.portrait} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element -- an SVG in a static export: nothing for next/image to do */}
      <img data-t="strokes" src={drawing.src} width={W} height={H} alt={alt} />
      <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
        {children}
        <path data-t="outline" d={OUTLINE} pathLength={1} />
        <path data-t="pull" />
        <path data-t="glasses" d={GLASSES} pathLength={1} />
      </svg>
    </div>
  );
}
