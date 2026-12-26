import { portfolioData as d } from "@/data/portfolio";

export function Marquee() {
  const items = [...d.coreStackStrip, "Socket.io", "JWT", "REST APIs", "Mongoose"];
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((t) => (
        <li key={t + hidden} className="flex items-center whitespace-nowrap px-8 text-3xl font-bold tracking-tight md:text-5xl">
          {t}<span aria-hidden className="ml-16 text-teal">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Core technologies" className="marquee overflow-hidden border-y border-line py-6 md:py-8">
      <div className="marquee-track flex">{row(false)}{row(true)}</div>
    </section>
  );
}
