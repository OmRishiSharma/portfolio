"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface Props {
  label: string;
  name: string;
  options: readonly string[];
  placeholder: string;
  value?: string;
  onChange?: (v: string) => void;
}

/** Accessible custom dropdown (button + listbox) styled to match the site. Submits its value through a hidden input. */
export function Select({ label, name, options, placeholder, value: controlled, onChange }: Props) {
  const [inner, setInner] = useState("");
  const value = controlled ?? inner;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const uid = useId();
  const listId = `${uid}-list`;
  const items = [placeholder, ...options];

  const choose = (i: number) => {
    const v = i === 0 ? "" : items[i];
    setInner(v);
    onChange?.(v);
    setOpen(false);
    root.current?.querySelector("button")?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    const cur = Math.max(0, items.indexOf(value || placeholder));
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); setActive(cur); setOpen(true); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); }
    else if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(items.length - 1, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(items.length - 1); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(active); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      const i = items.findIndex((o, k) => k > 0 && o.toLowerCase().startsWith(e.key.toLowerCase()));
      if (i > 0) setActive(i);
    }
  };

  return (
    <div ref={root} className="relative">
      <span id={`${uid}-label`} className="t-label text-fg/70">{label}</span>
      <input type="hidden" name={name} value={value} />
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={`${uid}-label ${uid}-btn`}
        id={`${uid}-btn`}
        aria-activedescendant={open ? `${uid}-o${active}` : undefined}
        onClick={() => { setActive(Math.max(0, items.indexOf(value || placeholder))); setOpen((o) => !o); }}
        onKeyDown={onKey}
        className={`flex w-full items-center justify-between gap-3 border-0 border-b py-3 text-left text-lg transition-colors ${open ? "border-teal-hi" : "border-fg/30 hover:border-fg/60"} ${value ? "text-fg" : "text-fg/40"}`}
      >
        <span className="truncate">{value || placeholder}</span>
        <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`shrink-0 text-teal-hi transition-transform duration-300 ${open ? "rotate-180" : ""}`}><path d="m3 5 4 4 4-4" /></svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            id={listId}
            role="listbox"
            aria-labelledby={`${uid}-label`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="absolute left-0 top-full z-30 mt-2 w-max min-w-full max-w-[min(24rem,calc(100vw-3rem))] rounded-[10px] border border-line bg-ink-2 p-1.5 shadow-lift"
          >
            {items.map((o, i) => {
              const selected = (value || placeholder) === o;
              return (
                <li
                  key={o}
                  id={`${uid}-o${i}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(i)}
                  className={`flex cursor-pointer items-center justify-between gap-4 rounded-[6px] px-3.5 py-2.5 text-base transition-colors ${i === 0 ? "text-fg/50" : "text-fg"} ${active === i ? "bg-teal/15 text-teal-hi" : ""}`}
                >
                  <span>{o}</span>
                  {selected && i !== 0 && <svg aria-hidden width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 text-teal-hi"><path d="m2.5 7.5 3 3 6-7" /></svg>}
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
