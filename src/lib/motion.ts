/** Shared motion language: one easing curve + one set of durations across the site. */
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.83, 0, 0.17, 1] as const;

export const DURATION = { fast: 0.25, base: 0.6, slow: 1.1 } as const;

/** Viewport options for scroll-triggered reveals (fire once, a bit before fully visible). */
export const VIEW_ONCE = { once: true, margin: "0px 0px -12% 0px" } as const;
