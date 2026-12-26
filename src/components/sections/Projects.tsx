"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { portfolioData as d, type ResumeProject } from "@/data/portfolio";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function Projects() {
  return (
    <section id="projects" className="bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="03" label="Selected work" title="Three full-stack builds." />
        <div className="space-y-32 md:space-y-48">
          {d.projects.map((p, i) => <Project key={p.slug} p={p} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  );
}

function Project({ p, flip }: { p: ResumeProject; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const num = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <article ref={ref} aria-labelledby={`p-${p.slug}`} className="relative grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
      <motion.span
        aria-hidden
        style={{ y: num }}
        className={`outline-text [--outline:rgb(232_238_242/0.18)] pointer-events-none absolute -top-16 select-none text-[clamp(8rem,22vw,20rem)] font-extrabold leading-none ${flip ? "right-0" : "left-0"} hidden lg:block`}
      >
        {p.index}
      </motion.span>

      <motion.div
        initial={{ opacity: 0, clipPath: "inset(12% 8% 12% 8%)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.1, ease: EASE_OUT_EXPO }}
        data-cursor="Preview"
        className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}
      >
        <motion.div style={{ y }}>
          <ProjectVisual project={p} />
        </motion.div>
      </motion.div>

      <div className={`relative lg:col-span-5 ${flip ? "lg:order-1" : ""} lg:pt-16`}>
        <Reveal>
          <p className="t-label text-teal">{p.category}</p>
          <h3 id={`p-${p.slug}`} className="t-h3 mt-4 !text-[clamp(2.2rem,4.4vw,3.8rem)]">{p.title}</h3>
          <p className="mt-2 text-xl text-dim">{p.subtitle}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="mt-8 space-y-6">
            <div><dt className="t-label text-amber">The problem</dt><dd className="mt-2 text-fg/90">{p.problem}</dd></div>
            <div><dt className="t-label text-amber">What I built</dt><dd className="mt-2 text-fg/90">{p.contribution}</dd></div>
            <div>
              <dt className="t-label text-amber">Key features</dt>
              <dd className="mt-2"><ul className="space-y-2 text-dim">{p.features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-teal" />{f}</li>)}</ul></dd>
            </div>
          </dl>
          <ul aria-label="Technologies" className="mt-8 flex flex-wrap gap-2">
            {p.stack.map((s) => <li key={s} className="t-label rounded-full border border-line px-3 py-1.5">{s}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink">
              GitHub <span aria-hidden>↗</span>
            </a>
            {p.liveUrl ? (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-ink">Live demo <span aria-hidden>↗</span></a>
            ) : (
              <span className="t-label text-dim">Live demo: not deployed yet</span>
            )}
          </div>
        </Reveal>
      </div>
    </article>
  );
}
