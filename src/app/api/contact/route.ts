import { NextRequest, NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string;
  startedAt?: number;
}

function sanitize(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

/** Lets the UI know whether a delivery provider is configured, so it never pretends a dead form works. */
export async function GET() {
  const configured = Boolean(process.env.RESEND_API_KEY || process.env.CONTACT_WEBHOOK_URL);
  return NextResponse.json({ configured });
}

export async function POST(request: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (sanitize(body.website).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Submission rejected." },
      { status: 400 }
    );
  }

  if (
    typeof body.startedAt === "number" &&
    Date.now() - body.startedAt < 1200
  ) {
    return NextResponse.json(
      { ok: false, message: "Please review your message before submitting." },
      { status: 400 }
    );
  }

  const name = sanitize(body.name);
  const email = sanitize(body.email);
  const subject = sanitize(body.subject);
  const message = sanitize(body.message);

  if (
    name.length < 2 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    subject.length < 3 ||
    message.length < 10
  ) {
    return NextResponse.json(
      { ok: false, message: "Please fill out all fields accurately." },
      { status: 400 }
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const contactToEmail =
    process.env.CONTACT_TO_EMAIL || "omrishisharma2@gmail.com";
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

  if (resendApiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev",
          to: [contactToEmail],
          reply_to: email,
          subject: `[OM RISHI Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
        }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { ok: false, message: "Email service rejected the request." },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        message: "Thank you! Your inquiry has been delivered.",
      });
    } catch {
      return NextResponse.json(
        { ok: false, message: "Failed to reach email delivery service." },
        { status: 502 }
      );
    }
  }

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      if (!res.ok) {
        return NextResponse.json(
          { ok: false, message: "Contact webhook returned an error." },
          { status: 502 }
        );
      }
      return NextResponse.json({
        ok: true,
        message: "Thank you! Your inquiry has been delivered.",
      });
    } catch {
      return NextResponse.json(
        { ok: false, message: "Failed to connect to contact webhook." },
        { status: 502 }
      );
    }
  }

  return NextResponse.json(
    {
      ok: false,
      message:
        "Contact delivery is not configured yet (set RESEND_API_KEY or CONTACT_WEBHOOK_URL). Please email omrishisharma2@gmail.com directly.",
    },
    { status: 503 }
  );
}
