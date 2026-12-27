import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSiteUrl } from "@/lib/site";
import { caseStudyProjects, getProject } from "@/data/projects";
import { MotionRoot } from "@/components/MotionRoot";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Reveal, RevealText } from "@/components/ui/Reveal";
import { ProjectVisual } from "@/components/ui/ProjectVisual";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudyProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.caseStudy) return {};
  const title = `${p.name} case study: ${p.category}`;
  return {
    title,
    description: p.caseStudy.overview,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title, description: p.caseStudy.overview, url: `/work/${p.slug}`, type: "article", images: [{ url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt }] },
    twitter: { card: "summary_large_image", title, description: p.caseStudy.overview },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid grid-cols-1 gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-10">
      <h2 className="t-label text-amber md:col-span-3">{label}</h2>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p || !p.caseStudy) notFound();
  const c = p.caseStudy;
  const next = caseStudyProjects[(caseStudyProjects.findIndex((x) => x.slug === p.slug) + 1) % caseStudyProjects.length];
  const concept = p.kind === "Concept project";
  const base = getSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Work", item: `${base}/#work` },
          { "@type": "ListItem", position: 3, name: p.name, item: `${base}/work/${p.slug}` },
        ],
      },
      {
        "@type": "Article",
        headline: `${p.name} case study: ${p.category}`,
        description: c.overview,
        url: `${base}/work/${p.slug}`,
        image: `${base}${p.cover.src}`,
        author: { "@type": "Person", name: "Om Rishi Sharma", url: base },
        inLanguage: "en-IN",
      },
    ],
  };

  return (
    <MotionRoot>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <a href="#main" className="sr-only z-[110] rounded bg-teal px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Navbar />
      <ScrollProgress />
      <Cursor />
      <main id="main">
        <header className="bg-grid relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-44">
          <div aria-hidden className="pointer-events-none absolute -right-40 top-20 h-[30rem] w-[30rem] rounded-full bg-blue opacity-50 blur-[140px]" />
          <div className="container-x relative">
            <Link href="/#work" className="t-label text-dim transition-colors hover:text-teal-hi">← All work</Link>
            <p className="t-label mt-10 text-teal">{p.index} · {p.category}</p>
            <h1 className="t-mega mt-4 !text-[clamp(3rem,10vw,9rem)]"><RevealText text={p.name} immediate /></h1>
            <p className={`t-label mt-6 inline-block rounded-full border px-3 py-1.5 ${concept ? "border-amber text-amber" : "border-line text-dim"}`}>{p.kind}</p>
            <p className="mt-8 max-w-[56ch] text-xl text-fg/90">{c.overview}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
              {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-teal-hi">{p.liveLabel} <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
              {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink">GitHub <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
            </div>
            {p.linkNote && <p className="mt-4 max-w-[56ch] text-sm text-dim">{p.linkNote}</p>}
          </div>
        </header>

        <div className="bg-ink-2 py-16 md:py-24">
          <div className="container-x">
            <ProjectVisual project={p} />
            <div className="mt-20">
              <Block label="The problem"><p className="text-xl text-fg/90">{c.problem}</p></Block>
              <Block label="Objectives"><ul className="space-y-3 text-dim">{c.objectives.map((o) => <li key={o} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-teal" />{o}</li>)}</ul></Block>
              <Block label="The solution"><p className="text-xl text-fg/90">{c.solution}</p></Block>
              <Block label="My contribution"><p className="text-xl text-fg/90">{c.contribution}</p></Block>
              <Block label="Key features"><ul className="grid grid-cols-1 gap-x-10 gap-y-3 text-dim sm:grid-cols-2">{c.features.map((f) => <li key={f} className="flex gap-3"><span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-teal" />{f}</li>)}</ul></Block>
              <Block label="Technology"><ul aria-label="Technologies" className="flex flex-wrap gap-2">{p.tech.map((s) => <li key={s} className="t-label rounded-full border border-line px-3 py-1.5">{s}</li>)}</ul></Block>
            </div>

            {p.gallery.length > 0 && (
              <section aria-label="Screenshots" className="my-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                {p.gallery.map((g) => (
                  <Reveal key={g.src} className={g.height > g.width ? "mx-auto w-full max-w-xs md:mx-0" : "md:col-span-2"}>
                    <ProjectVisual project={p} shot={g} />
                  </Reveal>
                ))}
              </section>
            )}

            <Block label="Challenges & decisions">
              <ul className="space-y-8">{c.challenges.map((x) => <li key={x.title}><h3 className="t-h3 !text-[clamp(1.4rem,2.4vw,2rem)]">{x.title}</h3><p className="mt-2 text-dim">{x.text}</p></li>)}</ul>
            </Block>
            <Block label="Links">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
                {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-teal px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-teal-hi">{p.liveLabel} <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
                {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-teal px-5 py-2.5 text-sm font-medium text-teal transition-colors hover:bg-teal hover:text-ink">GitHub <span aria-hidden>↗</span><span className="sr-only"> (opens in a new tab)</span></a>}
              </div>
            </Block>
            {c.note && <p className="border-t border-line pt-6 text-sm text-dim">{c.note}</p>}
          </div>
        </div>

        <section className="py-20 md:py-28">
          <div className="container-x flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="t-label text-dim">Next case study</p>
              <Link href={`/work/${next.slug}`} className="t-h2 mt-3 inline-block transition-colors hover:text-teal-hi">{next.name} →</Link>
            </div>
            <Link href="/#contact" className="inline-flex w-fit items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-teal-hi">Start a Project <span aria-hidden>→</span></Link>
          </div>
        </section>
      </main>
      <Footer />
    </MotionRoot>
  );
}
