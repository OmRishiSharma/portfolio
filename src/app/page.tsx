"use client";

import { MotionConfig } from "motion/react";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Cursor } from "@/components/ui/Cursor";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import dynamic from "next/dynamic";

// Below-the-fold sections are still server-rendered (SEO/anchors work) but hydrate from separate chunks.
const Projects = dynamic(() => import("@/components/sections/Projects").then((m) => m.Projects));
const Experience = dynamic(() => import("@/components/sections/Experience").then((m) => m.Experience));
const Services = dynamic(() => import("@/components/sections/Services").then((m) => m.Services));
const Process = dynamic(() => import("@/components/sections/Process").then((m) => m.Process));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials").then((m) => m.Testimonials));
const Contact = dynamic(() => import("@/components/sections/Contact").then((m) => m.Contact));

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[110] rounded bg-teal px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4">Skip to content</a>
      <Navbar />
      <ScrollProgress />
      <Cursor />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Projects />
        <Skills />
        <Process />
        <Experience />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <Preloader />
    </MotionConfig>
  );
}
