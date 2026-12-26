"use client";

import { motion } from "motion/react";
import type { ElementType, ReactNode } from "react";
import { DURATION, EASE_OUT_EXPO, VIEW_ONCE } from "@/lib/motion";

/** Fade + rise on scroll. Reduced motion is handled globally by <MotionConfig reducedMotion="user">. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEW_ONCE}
      transition={{ duration: DURATION.base + 0.2, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Headline reveal: each word slides up out of a clipping mask. Text stays one accessible string. */
export function RevealText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  immediate = false,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** animate on mount instead of on scroll (hero) */
  immediate?: boolean;
}) {
  const words = text.split(" ");
  const trigger = immediate
    ? { animate: { y: "0%" } }
    : { whileInView: { y: "0%" }, viewport: VIEW_ONCE };
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="-mx-[0.05em] inline-block overflow-hidden px-[0.05em] pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            {...trigger}
            transition={{ duration: DURATION.slow, ease: EASE_OUT_EXPO, delay: delay + i * 0.06 }}
          >
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
