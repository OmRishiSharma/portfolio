/**
 * Anime.js v5 (installed: 5.1.0) is loaded lazily so it never sits in the critical JS bundle.
 * Anime owns: preloader, SVG path drawing, motion-path packets, the process progress line.
 * Motion owns: reveals, hover, layout, scroll, navigation.
 */
export const loadAnime = () => import("animejs");

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
