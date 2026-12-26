import Image from "next/image";
import type { Project } from "@/data/projects";

/** Browser-framed preview using the project's real screenshot. The address bar shows the real host, or "concept" labels. */
export function ProjectVisual({ project, shot }: { project: Project; shot?: Project["cover"] }) {
  const s = shot ?? project.cover;
  const host = project.liveUrl ? new URL(project.liveUrl).host.replace(/^www\./, "") : project.name;
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-ink-2 shadow-lift">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" /><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" /><span aria-hidden className="h-2.5 w-2.5 rounded-full bg-line" />
        <span className="t-label ml-3 flex-1 truncate rounded bg-ink px-3 py-1 text-[0.65rem] text-dim">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={s.src} alt={s.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-top" />
      </div>
    </div>
  );
}
