"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { portfolioData as d } from "@/data/portfolio";
import { RevealText } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { SystemMap } from "@/components/ui/SystemMap";
import { DURATION, EASE_OUT_EXPO } from "@/lib/motion";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const mapY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  return (
    <section id="home" ref={ref} className="bg-grid relative flex min-h-[100svh] flex-col justify-center overflow-hidden pb-10 pt-24 md:pb-12">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[34rem] w-[34rem] rounded-full bg-blue opacity-50 blur-[140px]" />

      <div className="container-x relative">
        <motion.p
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: DURATION.base, ease: EASE_OUT_EXPO }}
          className="t-label mb-6 inline-flex items-center gap-3 rounded-full border border-line px-4 py-2 text-dim"
        >
          <span aria-hidden className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-teal-hi" />
          {d.availability}
        </motion.p>

        <div className="grid items-end gap-10 lg:grid-cols-12">
          <motion.h1 style={{ y: titleY }} className="lg:col-span-9">
            <span className="sr-only">{d.fullName}, {d.role}</span>
            <span aria-hidden className="block">
              <RevealText text="OM RISHI" className="t-mega block" immediate delay={0.1} />
              <RevealText text="SHARMA" className="t-mega block text-teal" immediate delay={0.25} />
            </span>
          </motion.h1>

          <motion.div style={{ y: mapY }} className="hidden justify-self-end lg:col-span-3 lg:block">
            <SystemMap />
          </motion.div>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-7 md:grid-cols-12">
          <motion.div
            className="md:col-span-6"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: DURATION.slow, ease: EASE_OUT_EXPO }}
          >
            <p className="t-h3 max-w-[22ch]">
              Turning ideas into <span className="font-normal italic text-teal-hi">digital experiences.</span>
            </p>
          </motion.div>

          <motion.div
            className="md:col-span-6 md:pl-10"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85, duration: DURATION.slow, ease: EASE_OUT_EXPO }}
          >
            <p className="t-label mb-4 text-teal-hi">{d.role}</p>
            <p className="max-w-[46ch] text-dim">I design and develop modern websites, web applications and custom software that help businesses grow and bring ideas to life.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a href="#contact" data-cursor="Start" className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-teal-hi">
                  Start a Project <span aria-hidden>→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#work" className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-3.5 font-semibold transition-colors hover:border-teal hover:text-teal">
                  Explore My Work
                </a>
              </Magnetic>
              <ul className="t-label ml-1 flex items-center gap-5 text-dim">
                <li><a className="transition-colors hover:text-teal-hi" href="#experience">Hiring?</a></li>
                <li><a className="transition-colors hover:text-teal-hi" href={d.contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a></li>
                <li><a className="transition-colors hover:text-teal-hi" href={d.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
