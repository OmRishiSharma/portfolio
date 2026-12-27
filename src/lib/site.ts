/**
 * Single source of truth for the production URL and optional contact channels.
 *
 * Optional override:         NEXT_PUBLIC_SITE_URL=https://your-domain  (defaults to PRODUCTION_URL below)
 * Optional (shows a button): NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX  (digits only, with country code)
 */
/** Live production address. Change this (or set NEXT_PUBLIC_SITE_URL) when a custom domain is connected. */
const PRODUCTION_URL = "https://omrishi.vercel.app";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  // Deliberately not VERCEL_PROJECT_PRODUCTION_URL: it points at an auto-generated project address, not the live site.
  return process.env.NODE_ENV === "production" ? PRODUCTION_URL : "http://localhost:3000";
}

export function getWhatsAppUrl(message = "Hi Om, I found your portfolio and would like to discuss a project."): string | null {
  const n = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (n.length < 8) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}
