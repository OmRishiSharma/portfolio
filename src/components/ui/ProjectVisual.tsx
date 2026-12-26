import Image from "next/image";
import type { ResumeProject } from "@/data/portfolio";

/** Browser-framed preview. Uses the real screenshot when `project.screenshot` is set; otherwise a labelled wireframe placeholder. */
export function ProjectVisual({ project }: { project: ResumeProject }) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-ink-2 shadow-lift">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" /><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" /><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="t-label ml-3 flex-1 truncate rounded bg-ink px-3 py-1 text-[0.65rem] text-dim">{project.slug}.app</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {project.screenshot ? (
          <Image src={project.screenshot} alt={`${project.title} — ${project.subtitle}`} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
        ) : (
          <>
            <Wireframe slug={project.slug} />
            <p className="absolute bottom-2 left-2 right-2 truncate rounded bg-ink/90 px-3 py-1.5 font-mono text-[0.58rem] uppercase tracking-wider text-amber sm:left-auto sm:right-3 sm:bottom-3 sm:text-[0.62rem]">
              Placeholder · add /public/projects/{project.slug}.jpg
            </p>
          </>
        )}
      </div>
    </div>
  );
}

const bar = "rounded bg-fg/10";

function Wireframe({ slug }: { slug: string }) {
  if (slug === "senior-junior-connect") {
    return (
      <div aria-hidden className="grid h-full grid-cols-[28%_1fr] bg-gradient-to-br from-ink-2 to-blue/40">
        <div className="space-y-3 border-r border-line p-5">
          {[0, 1, 2, 3, 4].map((i) => <div key={i} className={`h-8 ${bar} ${i === 1 ? "!bg-teal/40" : ""}`} />)}
        </div>
        <div className="flex flex-col justify-end gap-3 p-6">
          <div className={`h-9 w-2/5 ${bar}`} /><div className="ml-auto h-9 w-1/2 rounded bg-teal/40" /><div className={`h-9 w-1/3 ${bar}`} /><div className="ml-auto h-9 w-2/5 rounded bg-teal/40" />
          <div className="mt-2 h-10 rounded border border-line" />
        </div>
      </div>
    );
  }
  if (slug === "wanderlust") {
    return (
      <div aria-hidden className="grid h-full grid-cols-3 gap-4 bg-gradient-to-br from-ink-2 to-blue/40 p-6">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="space-y-2">
            <div className={`aspect-[4/3] ${bar} ${i % 4 === 0 ? "!bg-teal/35" : ""}`} /><div className={`h-3 w-4/5 ${bar}`} /><div className={`h-3 w-1/3 ${bar}`} />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div aria-hidden className="grid h-full grid-cols-4 gap-4 bg-gradient-to-br from-ink-2 to-blue/40 p-6">
      <div className="col-span-4 h-1/4 rounded bg-teal/25" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div key={i} className="space-y-2"><div className={`aspect-square ${bar}`} /><div className={`h-2.5 w-3/4 ${bar}`} /></div>
      ))}
    </div>
  );
}
