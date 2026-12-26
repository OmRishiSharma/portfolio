"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { portfolioData as d } from "@/data/portfolio";
import { SectionHead } from "@/components/ui/SectionHead";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const ref = useRef<HTMLUListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section id="experience" className="container-x py-24 md:py-36">
      <SectionHead index="06" label="Experience" title="Where I've shipped." />
      <ul ref={ref} className="relative space-y-24 pl-8 md:pl-16">
        <span aria-hidden className="absolute bottom-0 left-0 top-0 w-px bg-line" />
        <motion.span aria-hidden className="absolute bottom-0 left-0 top-0 w-px origin-top bg-teal" style={{ scaleY }} />
        {d.experience.map((x) => (
          <li key={x.company} className="relative grid gap-10 md:grid-cols-12">
            <span aria-hidden className="absolute -left-8 top-3 h-3 w-3 -translate-x-1/2 rounded-full bg-teal ring-8 ring-ink md:-left-16" />
            <Reveal className="md:col-span-5">
              <p className="t-label text-teal">{x.period}</p>
              <h3 className="t-h3 mt-4">{x.role}</h3>
              <p className="mt-2 text-xl text-dim">{x.company} · {x.location}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {["MongoDB", "Express.js", "React", "Node.js", "REST APIs"].map((t) => (
                  <li key={t} className="t-label rounded-full border border-line px-3 py-1.5">{t}</li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-7">
              <ul className="space-y-5">
                {x.bullets.map((b) => (
                  <li key={b} className="flex gap-4 text-lg leading-relaxed">
                    <span aria-hidden className="mt-3 h-px w-6 shrink-0 bg-teal" />{b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>

      <div className="mt-24 grid gap-8 border-t border-line pt-10 md:grid-cols-12">
        <p className="t-label text-dim md:col-span-3">For recruiters</p>
        <div className="md:col-span-9">
          <p className="max-w-[52ch] text-lg text-dim">Education and certifications are listed under <a href="#about" className="text-fg underline decoration-teal underline-offset-4 hover:text-teal-hi">About</a>. Here are my résumé and profiles.</p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {[{ l: "Résumé (PDF)", h: d.resumeUrl }, { l: "GitHub", h: d.contact.githubUrl }, { l: "LinkedIn", h: d.contact.linkedinUrl }].map((x) => (
              <li key={x.l}><a href={x.h} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink">{x.l} <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
