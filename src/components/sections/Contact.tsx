"use client";

import { useEffect, useRef, useState } from "react";
import { portfolioData as d } from "@/data/portfolio";
import { RevealText, Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { Select } from "@/components/ui/Select";
import { getWhatsAppUrl } from "@/lib/site";

const SERVICES = [...d.services.map((s) => s.title), "Something else"];
const BUDGETS = ["Not sure yet", "Under ₹25,000", "₹25,000 – ₹75,000", "₹75,000 – ₹2,00,000", "₹2,00,000+"];
const TIMELINES = ["Flexible", "Within a month", "1–3 months", "3+ months"];

type Status = { kind: "idle" | "sending" | "ok" | "error"; msg?: string };

const field = "w-full border-0 border-b border-fg/30 bg-transparent px-0 py-3 text-lg text-fg placeholder:text-fg/40 focus:border-teal-hi focus:outline-none focus:ring-0";

export function Contact() {
  const [configured, setConfigured] = useState<boolean | null>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [service, setService] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const whatsapp = getWhatsAppUrl();
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
    fetch("/api/contact").then((r) => r.json()).then((j) => setConfigured(Boolean(j.configured))).catch(() => setConfigured(false));
    const onPrefill = (e: Event) => setService((e as CustomEvent<string>).detail);
    window.addEventListener("prefill-service", onPrefill);
    return () => window.removeEventListener("prefill-service", onPrefill);
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (configured === false) {
      // No delivery service is wired up: be honest and hand off to the visitor's mail app.
      const body = `Name: ${data.name}\nEmail: ${data.email}\nService: ${data.service || "-"}\nBudget: ${data.budget || "-"}\nTimeline: ${data.timeline || "-"}\n\n${data.message}`;
      window.location.href = `mailto:${d.contact.email}?subject=${encodeURIComponent("Project inquiry from " + data.name)}&body=${encodeURIComponent(body)}`;
      setStatus({ kind: "ok", msg: "Your email app should open with the message ready to send. Nothing has been sent until you press send there." });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, startedAt: startedAt.current }) });
      const j = await res.json();
      if (res.ok && j.ok) { setStatus({ kind: "ok", msg: j.message }); form.reset(); setService(""); setResetKey((k) => k + 1); }
      else setStatus({ kind: "error", msg: j.message ?? "Something went wrong." });
    } catch {
      setStatus({ kind: "error", msg: `Network error. Please email ${d.contact.email} directly.` });
    }
  }

  return (
    <section id="contact" className="bg-blue py-24 md:py-36">
      <div className="container-x">
        <p className="t-label mb-8 flex items-center gap-3 text-teal-hi"><span>07</span><span aria-hidden className="h-px w-10 bg-current opacity-60" /><span>Contact</span></p>
        <h2 className="t-mega !text-[clamp(2.8rem,8.6vw,8.5rem)]"><RevealText text="Have an idea?" className="block" /> <RevealText text="Let's build" /> <RevealText text="something meaningful." className="font-normal italic text-teal-hi" delay={0.15} /></h2>

        <div className="mt-20 grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="t-label text-teal-hi">Start a project</p>
            <p className="mt-3 max-w-[34ch] text-xl text-fg/85">Tell me what you&apos;re planning. A few lines are enough, and I&apos;ll reply with questions or next steps.</p>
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
              {whatsapp && <li className="flex justify-between gap-4"><span className="t-label text-fg/60">WhatsApp</span><a className="hover:text-teal-hi" href={whatsapp} target="_blank" rel="noopener noreferrer">Message me ↗</a></li>}
              <li className="flex justify-between gap-4"><span className="t-label text-fg/60">Based in</span><span>{d.contact.location}</span></li>
            </ul>
            <div className="mt-10 border-t border-fg/20 pt-6">
              <p className="t-label text-fg/60">Discuss a career opportunity</p>
              <p className="mt-3 max-w-[34ch] text-fg/80">Hiring for a developer role? Use this route so it doesn&apos;t get lost among project inquiries.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <a className="rounded-full border border-fg/40 px-5 py-2 text-sm transition-colors hover:border-teal-hi hover:text-teal-hi" href={`mailto:${d.contact.email}?subject=${encodeURIComponent("Career opportunity")}`}>Email about a role</a>
                <a className="rounded-full border border-fg/40 px-5 py-2 text-sm transition-colors hover:border-teal-hi hover:text-teal-hi" href={d.resumeUrl} target="_blank" rel="noopener noreferrer">View résumé<span className="sr-only"> (opens in a new tab)</span></a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <form onSubmit={onSubmit} noValidate={false} className="space-y-6" aria-describedby="form-note">
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block"><span className="t-label text-fg/70">Name</span><input className={field} name="name" required minLength={2} autoComplete="name" placeholder="Your name" /></label>
                <label className="block"><span className="t-label text-fg/70">Email</span><input className={field} name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
              </div>
              <div className="grid gap-6 sm:grid-cols-[1.6fr_1fr_1fr]">
                <Select label="I need" name="service" options={SERVICES} placeholder="Choose a service" value={service} onChange={setService} />
                <Select key={`b${resetKey}`} label="Budget" name="budget" options={BUDGETS} placeholder="Optional" />
                <Select key={`t${resetKey}`} label="Timeline" name="timeline" options={TIMELINES} placeholder="Optional" />
              </div>
              <label className="block"><span className="t-label text-fg/70">About the project</span><textarea className={`${field} resize-none`} name="message" required minLength={10} rows={4} placeholder="What are you building, and who is it for?" /></label>
              {/* honeypot */}
              <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

              <div className="flex flex-wrap items-center gap-5">
                <button type="submit" disabled={status.kind === "sending"} className="inline-flex items-center gap-2 rounded-full bg-fg px-8 py-4 font-semibold text-ink transition-colors hover:bg-teal-hi disabled:opacity-60">
                  {status.kind === "sending" ? "Sending…" : configured === false ? "Compose in email app" : "Send inquiry"} <span aria-hidden>→</span>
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
