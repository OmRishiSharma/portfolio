/**
 * Single source of truth for the production URL and optional contact channels.
 *
 * Required for production:   NEXT_PUBLIC_SITE_URL=https://your-domain
 * Optional (shows a button): NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX  (digits only, with country code)
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");
  // Vercel injects the production domain automatically at build time.
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel}`;
  if (process.env.NODE_ENV === "production") {
    console.warn(
      "[site] NEXT_PUBLIC_SITE_URL is not set: canonical, sitemap and Open Graph URLs fall back to http://localhost:3000. Set it before deploying."
    );
  }
  return "http://localhost:3000";
}

export function getWhatsAppUrl(message = "Hi Om, I found your portfolio and would like to discuss a project."): string | null {
  const n = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
  if (n.length < 8) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(message)}`;
}
