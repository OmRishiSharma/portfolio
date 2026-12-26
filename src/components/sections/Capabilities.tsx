"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData as d } from "@/data/portfolio";
import { RevealText } from "@/components/ui/Reveal";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Accordion-style list: one capability open at a time, hover/focus previews it. */
export function Capabilities() {
  const [open, setOpen] = useState(0);
  return (
    <section aria-labelledby="cap-title" className="container-x py-24 md:py-36">
      <p className="t-label mb-8 flex items-center gap-3 text-teal"><span>05</span><span aria-hidden className="h-px w-10 bg-current opacity-60" /><span>Capabilities</span></p>
      <h2 id="cap-title" className="t-h2 mb-16 max-w-[14ch]"><RevealText text="What I can take off your plate." /></h2>

      <ul className="border-t border-line">
        {d.capabilities.map((c, i) => {
          const active = open === i;
          return (
            <li key={c.title} className="border-b border-line">
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`cap-${i}`}
                onClick={() => setOpen(i)}
                onMouseEnter={() => setOpen(i)}
                className="flex w-full items-baseline gap-6 py-6 text-left md:gap-10 md:py-8"
              >
                <span className="t-label w-8 shrink-0 text-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className={`t-h3 flex-1 transition-colors duration-300 ${active ? "text-teal-hi" : "text-fg"}`}>{c.title}</span>
                <span aria-hidden className={`text-3xl text-teal transition-transform duration-300 ${active ? "rotate-45" : ""}`}>+</span>
              </button>
              <AnimatePresence initial={false}>
                {active && (
                  <motion.div
                    id={`cap-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-6 pb-10 pl-14 md:grid-cols-12 md:pl-[4.5rem]">
                      <p className="max-w-[44ch] text-lg text-dim md:col-span-6">{c.detail}</p>
                      <ul className="flex flex-wrap content-start gap-2 md:col-span-6 md:justify-end">
                        {c.tags.map((t) => <li key={t} className="t-label rounded-full border border-line px-3.5 py-1.5 text-fg">{t}</li>)}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
