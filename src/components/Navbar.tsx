"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { portfolioData as d } from "@/data/portfolio";
import { Magnetic } from "@/components/ui/Magnetic";
import { EASE_OUT_EXPO } from "@/lib/motion";

export const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export function Navbar() {
  const [active, setActive] = useState<string>("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Active-section detection: the section crossing the vertical middle of the viewport wins.
  useEffect(() => {
    const els = NAV.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Mobile menu: Escape closes + restores focus; page doesn't scroll behind it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${scrolled || open ? "border-b border-line bg-ink/80 backdrop-blur-md" : "border-b border-transparent"}`}>
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-[4.5rem]">
          <a href="#home" className="flex items-center gap-2.5 font-bold tracking-tight" onClick={() => setOpen(false)}>
            <span className="grid h-8 w-8 place-items-center rounded-[6px] border border-teal text-[0.7rem] font-extrabold text-teal">OR</span>
            <span className="hidden text-sm uppercase tracking-[0.2em] xs:inline">{d.brand}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {NAV.slice(1).map((n) => (
              <li key={n.id} className="relative">
                <a
                  href={`#${n.id}`}
                  aria-current={active === n.id ? "location" : undefined}
                  className={`relative block px-3.5 py-2 text-sm transition-colors hover:text-fg ${active === n.id ? "text-fg" : "text-dim"}`}
                >
                  {n.label}
                  {active === n.id && (
                    <motion.span layoutId="nav-ind" className="absolute inset-x-3.5 -bottom-0.5 h-px bg-teal" transition={{ duration: 0.5, ease: EASE_OUT_EXPO }} />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <Magnetic strength={0.2}>
                <a href="/Om-Rishi-Sharma-Resume.pdf" target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink">
                  Resume <span aria-hidden>↗</span>
                </a>
              </Magnetic>
            </div>
            <button
              ref={toggleRef}
              type="button"
              className="relative grid h-11 w-11 place-items-center md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className={`absolute h-px w-6 bg-fg transition-transform duration-300 ${open ? "rotate-45" : "-translate-y-1.5"}`} />
              <span className={`absolute h-px w-6 bg-fg transition-transform duration-300 ${open ? "-rotate-45" : "translate-y-1.5"}`} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-[var(--gutter)] pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
          >
            <ul className="space-y-1">
              {NAV.map((n, i) => (
                <motion.li key={n.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: EASE_OUT_EXPO }}>
                  <a href={`#${n.id}`} onClick={() => setOpen(false)} className={`flex items-baseline gap-4 py-1.5 text-5xl font-bold tracking-tight ${active === n.id ? "text-teal" : ""}`}>
                    <span className="t-label text-dim">0{i + 1}</span>{n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href="/Om-Rishi-Sharma-Resume.pdf" target="_blank" rel="noopener" className="inline-flex w-fit items-center gap-2 rounded-full border border-teal px-6 py-3 text-teal">
              Download resume <span aria-hidden>↗</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
