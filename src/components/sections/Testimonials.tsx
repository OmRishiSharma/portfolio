import { testimonials } from "@/data/portfolio";
import { SectionHead } from "@/components/ui/SectionHead";

/** Renders nothing until genuine, permitted testimonials are added to `testimonials` in src/data/portfolio.ts. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="testimonials" className="bg-ink-2 py-24 md:py-36">
      <div className="container-x">
        <SectionHead index="07" label="Kind words" title="What clients say." />
        <ul className="grid gap-12 md:grid-cols-2">
          {testimonials.map((t) => (
            <li key={t.name}>
              <blockquote className="t-h3">&ldquo;{t.quote}&rdquo;</blockquote>
              <p className="t-label mt-5 text-dim">{t.name}, {t.role}{t.project ? ` · ${t.project}` : ""}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
