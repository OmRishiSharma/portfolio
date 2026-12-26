"use client";

import { portfolioData as d } from "@/data/portfolio";
import { Reveal, RevealText } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="container-x py-24 md:py-36">
      <p className="t-label mb-8 flex items-center gap-3 text-teal"><span>01</span><span aria-hidden className="h-px w-10 bg-current opacity-60" /><span>About</span></p>

      <h2 className="t-h2 max-w-[19ch]">
        <RevealText text="Secure APIs, quick queries, interfaces that never make you wait." />
      </h2>

      <div className="mt-20 grid gap-16 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="text-xl leading-relaxed text-fg md:text-2xl">
            I&apos;m a MERN stack developer based in {d.contact.location.split(",")[0]}, finishing a B.Tech at {d.education[0].institution}.
          </p>
          <p className="mt-6 text-dim">{d.summary}</p>
          <p className="mt-6 text-dim">
            Underneath the frameworks I lean on data structures, algorithms and OOP, which is why I reach for the right schema and the right query before the next library.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <dl className="divide-y divide-line border-y border-line">
            {d.metrics.map((m) => (
              <div key={m.eyebrow} className="grid grid-cols-[auto_1fr] items-baseline gap-x-8 gap-y-1 py-7">
                  <dt className="col-span-2 t-label text-dim">{m.eyebrow}</dt>
                  <dd className="text-6xl font-extrabold tracking-tighter text-teal-hi md:text-7xl">{m.value}</dd>
                  <dd className="max-w-[34ch] text-dim">{m.description}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <div className="mt-24 grid gap-12 md:grid-cols-12">
        <h3 className="t-label text-dim md:col-span-3">Education &amp; learning</h3>
        <ul className="space-y-8 md:col-span-9 md:grid md:grid-cols-2 md:gap-10 md:space-y-0">
          {d.education.map((e) => (
            <li key={e.institution}>
              <p className="t-label text-teal">{e.period}</p>
              <p className="mt-2 text-xl font-semibold">{e.institution}</p>
              <p className="text-dim">{e.degree} · {e.location}</p>
            </li>
          ))}
          {d.certifications.map((c) => (
            <li key={c.title}>
              <p className="t-label text-amber">Certification</p>
              <p className="mt-2 text-xl font-semibold">{c.title}</p>
              <p className="text-dim">{c.issuer}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
