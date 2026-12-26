"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData as d } from "@/data/portfolio";
import { RevealText, Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

const field = "w-full border-0 border-b border-fg/30 bg-transparent px-0 py-3 text-lg text-fg placeholder:text-fg/40 focus:border-teal-hi focus:outline-none focus:ring-0";

export function Contact() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    fetch("/api/contact").then((r) => r.json()).then((j) => setConfigured(Boolean(j.configured))).catch(() => setConfigured(false));
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (configured === false) {
      // No delivery service is wired up: be honest and hand off to the visitor's mail app.
      const body = `${data.message}\n\n— ${data.name} (${data.email})`;
      window.location.href = `mailto:${d.contact.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "ok", msg: "Opening your email app with the message prefilled." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, startedAt: startedAt.current }) });
      const j = await res.json();
      if (res.ok && j.ok) { setStatus({ kind: "ok", msg: j.message }); form.reset(); }
      else setStatus({ kind: "error", msg: j.message ?? "Something went wrong." });
    } catch {
      setStatus({ kind: "error", msg: `Network error. Please email ${d.contact.email} directly.` });
    }
  }

  return (
    <section id="contact" className="bg-blue py-24 md:py-36">
      <div className="container-x">
        <p className="t-label mb-8 flex items-center gap-3 text-teal-hi"><span>07</span><span aria-hidden className="h-px w-10 bg-current opacity-60" /><span>Contact</span></p>
        <h2 className="t-mega !text-[clamp(3.2rem,11vw,10.5rem)]"><RevealText text="Let's build" /> <RevealText text="something solid." className="font-normal italic text-teal-hi" delay={0.15} /></h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="max-w-[34ch] text-xl text-fg/85">I&apos;m looking for full-stack and software engineering roles. Tell me about the problem; I&apos;ll reply with how I&apos;d approach it.</p>
            <div className="mt-10">
              <Magnetic strength={0.15}>
                <a href={`mailto:${d.contact.email}`} data-cursor="Email" className="break-all text-2xl font-bold tracking-tight underline decoration-teal-hi decoration-2 underline-offset-8 transition-colors hover:text-teal-hi md:text-3xl">
                  {d.contact.email}
                </a>
              </Magnetic>
            </div>
            <ul className="mt-12 space-y-3 border-t border-fg/20 pt-6">
              <li className="flex justify-between gap-4"><span className="t-label text-fg/60">GitHub</span><a className="hover:text-teal-hi" href={d.contact.githubUrl} target="_blank" rel="noopener noreferrer">{d.contact.githubLabel} ↗</a></li>
              <li className="flex justify-between gap-4"><span className="t-label text-fg/60">LinkedIn</span><a className="hover:text-teal-hi" href={d.contact.linkedinUrl} target="_blank" rel="noopener noreferrer">{d.contact.linkedinLabel} ↗</a></li>
              <li className="flex justify-between gap-4"><span className="t-label text-fg/60">Based in</span><span>{d.contact.location}</span></li>
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={onSubmit} noValidate={false} className="space-y-6" aria-describedby="form-note">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block"><span className="t-label text-fg/70">Name</span><input className={field} name="name" required minLength={2} autoComplete="name" placeholder="Your name" /></label>
                <label className="block"><span className="t-label text-fg/70">Email</span><input className={field} name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
              </div>
              <label className="block"><span className="t-label text-fg/70">Subject</span><input className={field} name="subject" required minLength={3} placeholder="What's it about?" /></label>
              <label className="block"><span className="t-label text-fg/70">Message</span><textarea className={`${field} resize-none`} name="message" required minLength={10} rows={4} placeholder="A few lines is plenty." /></label>
              {/* honeypot */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

              <div className="flex flex-wrap items-center gap-5">
                <button type="submit" disabled={status.kind === "sending"} className="inline-flex items-center gap-2 rounded-full bg-fg px-8 py-4 font-semibold text-ink transition-colors hover:bg-teal-hi disabled:opacity-60">
                  {status.kind === "sending" ? "Sending…" : configured === false ? "Compose in email app" : "Send message"} <span aria-hidden>→</span>
                </button>
                <p id="form-note" role="status" aria-live="polite" className={`text-sm ${status.kind === "error" ? "text-amber" : "text-fg/70"}`}>
                  {status.msg ?? (configured === false ? "Direct sending isn't enabled on this site yet, so this opens your email app with your message prefilled." : "")}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
