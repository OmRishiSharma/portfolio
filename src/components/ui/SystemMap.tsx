"use client";

import { useEffect, useRef } from "react";
import { loadAnime, prefersReducedMotion } from "@/lib/anime";

const NODES = [
  { id: "ui", x: 28, y: 40, label: "React / Next.js", sub: "client" },
  { id: "api", x: 232, y: 110, label: "Express API", sub: "REST + JWT" },
  { id: "db", x: 232, y: 300, label: "MongoDB", sub: "mongoose" },
  { id: "io", x: 28, y: 230, label: "Socket.io", sub: "real-time" },
] as const;

const PATHS = [
  "M 168 66 C 210 66, 210 128, 232 136", // ui → api
  "M 300 162 C 300 210, 300 250, 300 300", // api → db
  "M 232 148 C 150 170, 110 190, 96 230", // api → io
  "M 96 230 C 80 190, 80 130, 96 92", // io → ui
] as const;

/** Decorative architecture diagram: Anime.js draws the paths, then data packets loop along them. */
export function SystemMap() {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let cancelled = false;
    let scope: { revert: () => unknown } | null = null;
    loadAnime().then(({ animate, stagger, svg, createScope }) => {
      if (cancelled) return;
      scope = createScope({ root: el }).add(() => {
      const paths = Array.from(el.querySelectorAll<SVGPathElement>("[data-path]"));
      const drawables = svg.createDrawable(paths);
      animate(drawables, { draw: ["0 0", "0 1"], duration: 1400, delay: stagger(260), ease: "inOutQuart" });
      animate(el.querySelectorAll("[data-node]"), { opacity: [0, 1], y: [14, 0], duration: 800, delay: stagger(180, { start: 300 }), ease: "outExpo" });
      paths.forEach((p, i) => {
        const packet = el.querySelector(`[data-packet="${i}"]`)!;
        animate(packet, { opacity: [0, 1], duration: 300, delay: 1800 + i * 450 });
        animate(packet, {
          ...svg.createMotionPath(p),
          duration: 2600 + i * 350,
          delay: 1800 + i * 450,
          loop: true,
          ease: "linear",
        });
      });
    });
    });
    return () => { cancelled = true; scope?.revert(); };
  }, []);

  return (
    <svg ref={ref} viewBox="0 0 400 400" role="img" aria-label="Diagram: a React client talks to an Express API, which reads MongoDB and pushes real-time events over Socket.io." className="h-auto w-full max-w-[26rem] overflow-visible">
      <g fill="none" stroke="var(--color-teal)" strokeWidth="1.5" strokeLinecap="round">
        {PATHS.map((d, i) => <path key={i} data-path d={d} />)}
      </g>
      {PATHS.map((_, i) => (
        <circle key={i} data-packet={i} r="4.5" fill="var(--color-amber)" style={{ opacity: 0 }} />
      ))}
      {NODES.map((n) => (
        <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
          <g data-node style={{ opacity: 0 }}>
          <rect width="140" height="52" rx="8" fill="var(--color-ink-2)" stroke="var(--color-line)" />
          <text x="14" y="23" fill="var(--color-fg)" fontSize="13.5" fontWeight="700" fontFamily="var(--font-sans)">{n.label}</text>
          <text x="14" y="40" fill="var(--color-dim)" fontSize="9.5" letterSpacing="1.4" fontFamily="var(--font-mono)">{n.sub.toUpperCase()}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}
