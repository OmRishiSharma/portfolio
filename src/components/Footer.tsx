import { portfolioData as d } from "@/data/portfolio";
import { NAV } from "@/components/Navbar";

export function Footer() {
  return (
    <footer className="border-t border-line bg-ink py-14">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="text-3xl font-extrabold tracking-tight">{d.fullName}</p>
          <p className="mt-2 text-dim">{d.role} · {d.tagline}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
            {NAV.map((n) => <li key={n.id}><a className="text-dim transition-colors hover:text-teal-hi" href={`#${n.id}`}>{n.label}</a></li>)}
            <li><a className="text-dim transition-colors hover:text-teal-hi" href="/Om-Rishi-Sharma-Resume.pdf" target="_blank" rel="noopener">Resume</a></li>
          </ul>
        </nav>
        <ul className="space-y-2 md:col-span-3 md:text-right">
          <li><a className="transition-colors hover:text-teal-hi" href={d.contact.githubUrl} target="_blank" rel="noopener noreferrer">GitHub ↗</a></li>
          <li><a className="transition-colors hover:text-teal-hi" href={d.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a></li>
          <li><a className="transition-colors hover:text-teal-hi" href={`mailto:${d.contact.email}`}>Email ↗</a></li>
        </ul>
      </div>
      <div className="container-x mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
        <p className="t-label text-dim">© {new Date().getFullYear()} {d.fullName}. All rights reserved.</p>
        <a href="#home" className="t-label inline-flex items-center gap-2 text-fg transition-colors hover:text-teal-hi">Back to top <span aria-hidden>↑</span></a>
      </div>
    </footer>
  );
}
