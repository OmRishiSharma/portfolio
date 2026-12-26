"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { portfolioData as d } from "@/data/portfolio";
import { RevealText } from "@/components/ui/Reveal";
import { loadAnime, prefersReducedMotion } from "@/lib/anime";
import { EASE_OUT_EXPO } from "@/lib/motion";

/** Interactive 5-step working process. Motion swaps the detail; Anime.js drives the progress line. */
export function Process() {
  const [i, setI] = useState(0);
  const fill = useRef<HTMLSpanElement>(null);
  const n = d.process.length;
  const step = d.process[i];

  useEffect(() => {
    const el = fill.current;
    if (!el) return;
    const target = i / (n - 1);
    if (prefersReducedMotion()) { el.style.transform = `scaleX(${target})`; return; }
    let cancelled = false;
    let a: { revert: () => unknown } | null = null;
    loadAnime().then(({ animate }) => {
      if (!cancelled) a = animate(el, { scaleX: target, duration: 700, ease: "outExpo" });
    });
    return () => { cancelled = true; a?.revert(); el.style.transform = `scaleX(${target})`; };
  }, [i, n]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { setI((v) => Math.min(n - 1, v + 1)); e.preventDefault(); }
    if (e.key === "ArrowLeft") { setI((v) => Math.max(0, v - 1)); e.preventDefault(); }
  };

  return (
    <section aria-labelledby="proc-title" className="bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <p className="t-label mb-8 flex items-center gap-3 text-teal"><span>05</span><span aria-hidden className="h-px w-10 bg-current opacity-60" /><span>Working process</span></p>
        <h2 id="proc-title" className="t-h2 mb-20 max-w-[20ch]"><RevealText text="Five steps from first conversation to launch." /></h2>

        <div className="relative">
          <div aria-hidden className="absolute left-0 right-0 top-[0.65rem] h-px bg-line" />
          <span ref={fill} aria-hidden className="absolute left-0 right-0 top-[0.65rem] h-px origin-left bg-teal" style={{ transform: "scaleX(0)" }} />
          <div role="tablist" aria-label="Development workflow" onKeyDown={onKey} className="relative grid"  style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
            {d.process.map((s, k) => (
              <button
                key={s.step}
                role="tab"
                id={`tab-${k}`}
                aria-selected={k === i}
                aria-controls="proc-panel"
                tabIndex={k === i ? 0 : -1}
                onClick={() => setI(k)}
                className="group flex flex-col items-start gap-4 text-left"
              >
                <span className={`h-[1.3rem] w-[1.3rem] rounded-full border-2 transition-colors duration-300 ${k <= i ? "border-teal bg-teal" : "border-line bg-ink-2 group-hover:border-teal"} ${k === i ? "ring-4 ring-teal/30" : ""}`} />
                <span className={`t-label hidden transition-colors md:block ${k === i ? "text-teal-hi" : "text-dim group-hover:text-fg"}`}>{s.title}</span>
                <span className={`t-label md:hidden ${k === i ? "text-teal-hi" : "text-dim"}`}>{s.step}</span>
              </button>
            ))}
          </div>
        </div>

        <div id="proc-panel" role="tabpanel" aria-labelledby={`tab-${i}`} className="mt-16 grid min-h-56 items-end gap-8 md:grid-cols-12">
          <AnimatePresence mode="wait">
            <motion.div key={step.step} className="contents" initial="h" animate="v" exit="x">
              <motion.p variants={{ h: { opacity: 0, y: 40 }, v: { opacity: 1, y: 0 }, x: { opacity: 0, y: -40 } }} transition={{ duration: 0.5, ease: EASE_OUT_EXPO }} className="outline-text text-[clamp(6rem,18vw,15rem)] font-extrabold leading-[0.8] md:col-span-5">
                {step.step}
              </motion.p>
              <motion.div variants={{ h: { opacity: 0, x: 30 }, v: { opacity: 1, x: 0 }, x: { opacity: 0, x: -30 } }} transition={{ duration: 0.5, ease: EASE_OUT_EXPO, delay: 0.05 }} className="md:col-span-7">
                <h3 className="t-h3">{step.title}</h3>
                <p className="mt-4 max-w-[40ch] text-xl text-dim">{step.detail}</p>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
