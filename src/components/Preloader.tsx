"use client";

import { useEffect, useRef, useState } from "react";
import { loadAnime, prefersReducedMotion } from "@/lib/anime";

const COLS = 5;
const CELLS = COLS * COLS;
const SIZE = 22;
const GAP = 8;

/**
 * Once-per-session intro (~2.3s): blocks pop in as a grid → regroup into a ring →
 * blast outward and the page underneath (already rendered) is revealed.
 * The overlay is shown by CSS only when <html data-preload="1"> (set pre-paint in layout),
 * and a CSS animation hides it after 4.2s even if JS fails entirely.
 */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const finish = () => {
      try { sessionStorage.setItem("or_pl", "1"); } catch {}
      delete html.dataset.preload;
      setDone(true);
    };

    if (html.dataset.preload !== "1" || prefersReducedMotion() || !root.current) {
      finish();
      return;
    }

    const el = root.current;
    const cells = Array.from(el.querySelectorAll<HTMLElement>("[data-cell]"));
    const bg = el.querySelector<HTMLElement>("[data-bg]")!;
    const mark = el.querySelector<HTMLElement>("[data-mark]")!;
    const grid = (i: number) => ({
      x: ((i % COLS) - (COLS - 1) / 2) * (SIZE + GAP),
      y: (Math.floor(i / COLS) - (COLS - 1) / 2) * (SIZE + GAP),
    });
    const ang = (i: number) => (i / CELLS) * Math.PI * 2;
    const far = Math.max(window.innerWidth, window.innerHeight);

    let tl: { revert: () => unknown } | null = null;
    let cancelled = false;
    // Safety net in case the timeline stalls (tab hidden, chunk fails to load, error): never block the site.
    const failsafe = window.setTimeout(finish, 3600);

    loadAnime().then(({ createTimeline, stagger }) => {
      if (cancelled) return;
      const t = createTimeline({ defaults: { ease: "outExpo" }, onComplete: () => { window.clearTimeout(failsafe); finish(); } });
      tl = t;
      t.add(cells, {
        x: (_t?: unknown, i = 0) => grid(i).x,
        y: (_t?: unknown, i = 0) => grid(i).y,
        scale: [0, 1],
        opacity: [0, 1],
        duration: 520,
        delay: stagger(28, { grid: [COLS, COLS], from: "center" }),
      }, 0)
        .add(cells, {
          x: (_t?: unknown, i = 0) => Math.cos(ang(i)) * 96,
          y: (_t?: unknown, i = 0) => Math.sin(ang(i)) * 96,
          rotate: 180,
          scale: 0.55,
          duration: 640,
          ease: "inOutQuint",
          delay: stagger(8),
        }, 780)
        .add(mark, { opacity: [0, 1], scale: [0.85, 1], duration: 420 }, 1150)
        .add(cells, {
          x: (_t?: unknown, i = 0) => Math.cos(ang(i)) * far,
          y: (_t?: unknown, i = 0) => Math.sin(ang(i)) * far,
          scale: 4,
          opacity: 0,
          duration: 620,
          ease: "inQuint",
          delay: stagger(6),
        }, 1650)
        .add(mark, { opacity: 0, scale: 1.4, duration: 300, ease: "inQuad" }, 1650)
        .add(bg, { opacity: 0, duration: 520, ease: "outQuad" }, 1780);
    }).catch(finish);

    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
      tl?.revert();
    };
  }, []);

  if (done) return null;

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div data-bg className="absolute inset-0 bg-ink" />
      <div className="absolute left-1/2 top-1/2">
        {Array.from({ length: CELLS }, (_, i) => (
          <span
            key={i}
            data-cell
            className="absolute rounded-[3px] bg-teal opacity-0"
            style={{ width: SIZE, height: SIZE, left: -SIZE / 2, top: -SIZE / 2, background: i % 4 === 0 ? "var(--color-fg)" : i % 7 === 0 ? "var(--color-blue)" : undefined }}
          />
        ))}
        <span data-mark className="t-label absolute -translate-x-1/2 -translate-y-1/2 text-fg opacity-0">OR</span>
      </div>
    </div>
  );
}
