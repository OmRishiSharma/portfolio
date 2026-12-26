import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { portfolioData as d } from "@/data/portfolio";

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

const title = `${d.fullName} — ${d.role} (MERN)`;
const description =
  "Om Rishi Sharma is a MERN stack developer from Jaipur building scalable full-stack web apps with React, Next.js, Node.js, Express, MongoDB and Socket.io.";

export const metadata: Metadata = {
  metadataBase: new URL(d.siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: d.fullName, url: d.contact.githubUrl }],
  keywords: ["Om Rishi Sharma", "MERN stack developer", "full stack developer", "React", "Next.js", "Node.js", "MongoDB", "Jaipur"],
  openGraph: { type: "website", url: "/", title, description, siteName: d.fullName, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0b0f1a",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: d.fullName,
  jobTitle: d.role,
  url: d.siteUrl,
  email: `mailto:${d.contact.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Jaipur", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: d.education[0].institution },
  sameAs: [d.contact.githubUrl, d.contact.linkedinUrl],
  knowsAbout: ["React", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs", "Socket.io"],
};

// Runs before first paint: decides whether the once-per-session preloader plays.
const preloadFlag = `try{if(!sessionStorage.getItem('or_pl')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.preload='1'}}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
