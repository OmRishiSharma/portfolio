"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData as d } from "@/data/portfolio";
import { RevealText } from "@/components/ui/Reveal";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Accordion-style list: one service open at a time, hover/focus previews it. */
export function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" aria-labelledby="svc-title" className="container-x py-24 md:py-36">
      <p className="t-label mb-8 flex items-center gap-3 text-teal"><span>02</span><span aria-hidden className="h-px w-10 bg-current opacity-60" /><span>Services</span></p>
      <h2 id="svc-title" className="t-h2 mb-16 max-w-[14ch]"><RevealText text="What I can build for you." /></h2>

      <ul className="border-t border-line">
        {d.services.map((c, i) => {
          const active = open === i;
          return (
            <li key={c.title} className="border-b border-line">
              <button
                type="button"
                aria-expanded={active}
                aria-controls={`svc-${i}`}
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
                    id={`svc-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-8 pb-10 pl-14 md:grid-cols-12 md:pl-[4.5rem]">
                      <div className="md:col-span-6">
                        <p className="max-w-[44ch] text-lg text-fg/90">{c.tagline}</p>
                        <dl className="mt-6 space-y-5 text-dim">
                          <div><dt className="t-label text-amber">The problem it solves</dt><dd className="mt-2">{c.solves}</dd></div>
                          <div><dt className="t-label text-amber">Who it&apos;s for</dt><dd className="mt-2">{c.bestFor}</dd></div>
                        </dl>
                      </div>
                      <div className="md:col-span-6 md:pl-6">
                        <p className="t-label text-amber">What&apos;s included</p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {c.includes.map((t) => <li key={t} className="t-label rounded-full border border-line px-3.5 py-1.5 normal-case tracking-normal text-fg">{t}</li>)}
                        </ul>
                        <a
                          href="#contact"
                          onClick={() => window.dispatchEvent(new CustomEvent("prefill-service", { detail: c.title }))}
                          className="mt-8 inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink"
                        >
                          Enquire about this <span aria-hidden>→</span>
                        </a>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
      <p className="mt-8 text-sm text-dim">Also available alongside the above: {d.alsoOffered.join(" and ")}.</p>
    </section>
  );
}
