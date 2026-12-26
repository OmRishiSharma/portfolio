"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projects, type Project } from "@/data/projects";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function Projects() {
  return (
    <section id="work" className="bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="03" label="Selected work" title="Projects I've built and helped launch." />
        <div className="space-y-32 md:space-y-48">
          {projects.map((p, i) => <ProjectBlock key={p.slug} p={p} flip={i % 2 === 1} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectBlock({ p, flip }: { p: Project; flip: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);
  const num = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);
  const features = p.caseStudy?.features.slice(0, 4);
  const concept = p.kind === "Concept project";

  return (
    <article ref={ref} aria-labelledby={`p-${p.slug}`} className="relative grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-16">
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
          <h3 id={`p-${p.slug}`} className="t-h3 mt-4 !text-[clamp(2.2rem,4.4vw,3.8rem)]">{p.name}</h3>
          <p className={`t-label mt-3 inline-block rounded-full border px-3 py-1.5 ${concept ? "border-amber text-amber" : "border-line text-dim"}`}>{p.kind}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="mt-8 space-y-6">
            <div><dt className="t-label text-amber">Overview</dt><dd className="mt-2 text-fg/90">{p.summary}</dd></div>
            <div><dt className="t-label text-amber">My contribution</dt><dd className="mt-2 text-fg/90">{p.contribution}</dd></div>
            {features && (
              <div>
                <dt className="t-label text-amber">Key features</dt>
                <dd className="mt-2"><ul className="space-y-2 text-dim">{features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-teal" />{f}</li>)}</ul></dd>
              </div>
            )}
          </dl>
          <ul aria-label="Technologies" className="mt-8 flex flex-wrap gap-2">
            {p.tech.map((s) => <li key={s} className="t-label rounded-full border border-line px-3 py-1.5">{s}</li>)}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-teal-hi">{p.liveLabel} <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            )}
            {p.repoUrl && (
              <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink">GitHub <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>
            )}
            {p.caseStudy && (
              <Link href={`/work/${p.slug}`} className="t-label inline-flex items-center gap-2 text-fg transition-colors hover:text-teal-hi">Read case study <span aria-hidden>→</span></Link>
            )}
          </div>
          {p.linkNote && <p className="mt-5 max-w-[46ch] text-sm text-dim">{p.linkNote}</p>}
        </Reveal>
      </div>
    </article>
  );
}
