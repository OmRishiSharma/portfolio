import type { ReactNode } from "react";
import { RevealText } from "./Reveal";

export function SectionHead({ index, label, title, tone = "dark" }: { index: string; label: string; title: string; tone?: "dark" | "paper"; children?: ReactNode }) {
  return (
    <header className="mb-14 md:mb-20">
      <p className={`t-label mb-6 flex items-center gap-3 ${tone === "paper" ? "text-blue" : "text-teal"}`}>
        <span>{index}</span>
        <span aria-hidden className="h-px w-10 bg-current opacity-60" />
        <span>{label}</span>
      </p>
      <RevealText as="h2" text={title} className="t-h2 block max-w-[16ch]" />
    </header>
  );
}
