import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { portfolioData as d } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";

// Self-hosted variable fonts (Fontsource files) served through next/font: preloaded, font-display: swap,
// with an automatically size-adjusted fallback so the swap causes no layout shift.
const bricolage = localFont({
  src: "../../node_modules/@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2",
  weight: "200 800",
  variable: "--font-bricolage",
  display: "swap",
  adjustFontFallback: "Arial",
});
const jetbrains = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  weight: "100 800",
  variable: "--font-jetbrains",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
});

const siteUrl = getSiteUrl();
const title = `${d.fullName} | ${d.role}`;
const description =
  "Om Rishi Sharma builds modern websites, e-commerce stores, web applications and custom business software. Based in Jaipur and available for remote projects.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s | ${d.fullName}` },
  description,
  alternates: { canonical: "/" },
  authors: [{ name: d.fullName, url: d.contact.githubUrl }],
  keywords: ["Om Rishi Sharma", "web developer Jaipur", "website development", "web application developer", "Shopify developer", "MERN stack", "custom software"],
  openGraph: { type: "website", url: "/", title, description, siteName: d.fullName, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b0f1a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: d.fullName,
      jobTitle: d.role,
      url: siteUrl,
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
      alumniOf: { "@type": "CollegeOrUniversity", name: d.education[0].institution },
      sameAs: [d.contact.githubUrl, d.contact.linkedinUrl],
      knowsAbout: ["Web development", "React", "Next.js", "Node.js", "MongoDB", "Shopify", "Technical SEO"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteUrl}/#service`,
      name: `${d.fullName} — Web & Software Development`,
      url: siteUrl,
      founder: { "@id": `${siteUrl}/#person` },
      address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
      makesOffer: d.services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.tagline } })),
    },
  ],
};

// Runs before first paint: decides whether the once-per-session preloader plays.
const preloadFlag = `try{if(!sessionStorage.getItem('or_pl')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.preload='1'}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
