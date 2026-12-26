"use client";

import { motion } from "motion/react";
import { portfolioData as d } from "@/data/portfolio";
import { SectionHead } from "@/components/ui/SectionHead";
import { EASE_OUT_EXPO, VIEW_ONCE } from "@/lib/motion";

/** Editorial index on a paper-coloured stage; no invented proficiency scores. */
export function Skills() {
  return (
    <section id="skills" className="paper bg-paper py-28 text-ink md:py-44">
      <div className="container-x">
        <SectionHead index="02" label="Skills" title="The toolbox, by category." tone="paper" />
        <ul className="border-t border-ink/25">
          {d.skills.map((group, i) => (
            <motion.li
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEW_ONCE}
              transition={{ duration: 0.8, ease: EASE_OUT_EXPO, delay: i * 0.04 }}
              className="group relative grid gap-x-10 gap-y-3 overflow-hidden border-b border-ink/25 py-7 transition-colors duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] hover:text-paper focus-within:text-paper md:grid-cols-12 md:px-4"
            >
              {/* fill panel: wipes up from the bottom edge on hover */}
              <span aria-hidden className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-ink transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-y-100 group-focus-within:scale-y-100" />
              <p className="t-label relative text-blue transition-colors group-hover:text-teal-hi md:col-span-3 md:pt-3">
                {String(i + 1).padStart(2, "0")} — {group.category}
              </p>
              <ul className="relative flex flex-wrap gap-x-5 gap-y-1 md:col-span-9">
                {group.items.map((s, k) => (
                  <li key={s} className="text-3xl font-bold tracking-tight transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:translate-x-1 md:text-5xl">
                    {s}{k < group.items.length - 1 && <span aria-hidden className="ml-5 text-teal opacity-70">/</span>}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
