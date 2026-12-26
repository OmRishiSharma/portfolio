import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string; email?: string; service?: string; budget?: string; timeline?: string;
  message?: string; website?: string; startedAt?: number;
}

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const fail = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });

// Best-effort in-memory limiter (per server instance): 5 requests / 10 min / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > 5;
}

const isConfigured = () => Boolean(process.env.RESEND_API_KEY || process.env.CONTACT_WEBHOOK_URL);

/** Lets the UI know whether delivery is configured, so it never pretends a dead form works. */
export async function GET() {
  return NextResponse.json({ configured: isConfigured() });
}

export async function POST(request: NextRequest) {
  if (!isConfigured()) return fail("Contact delivery is not configured yet. Please email me directly.", 503);

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return fail("Too many messages. Please try again later or email me directly.", 429);

  let body: ContactPayload;
  try { body = (await request.json()) as ContactPayload; } catch { return fail("Invalid request.", 400); }

  if (str(body.website, 50)) return fail("Submission rejected.", 400);
  if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 1200) return fail("Please review your message before submitting.", 400);

  const name = str(body.name, 100);
  const email = str(body.email, 200);
  const service = str(body.service, 100);
  const budget = str(body.budget, 60);
  const timeline = str(body.timeline, 60);
  const message = str(body.message, 4000);

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) return fail("Please fill in your name, a valid email and a short message.", 400);

  const subject = `Project inquiry${service ? `: ${service}` : ""} — ${name}`;
  const text = `Name: ${name}\nEmail: ${email}\nService: ${service || "-"}\nBudget: ${budget || "-"}\nTimeline: ${timeline || "-"}\n\n${message}`;
  const ok = NextResponse.json({ ok: true, message: "Thank you. Your inquiry has been sent and I'll reply by email." });

  const key = process.env.RESEND_API_KEY;
  if (key) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
          to: [process.env.CONTACT_TO_EMAIL || "omrishisharma2@gmail.com"],
          reply_to: email, subject, text,
        }),
      });
      return res.ok ? ok : fail("The email service rejected the request. Please email me directly.", 502);
    } catch { return fail("Couldn't reach the email service. Please email me directly.", 502); }
  }

  try {
    const res = await fetch(process.env.CONTACT_WEBHOOK_URL!, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, service, budget, timeline, message }),
    });
    return res.ok ? ok : fail("Delivery failed. Please email me directly.", 502);
  } catch { return fail("Delivery failed. Please email me directly.", 502); }
}
