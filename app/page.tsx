"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import Lenis from "lenis";
import Navbar from "@/components/ui/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Works from "@/components/sections/Works";
import Blog from "@/components/sections/Blog";
import Contact from "@/components/sections/Contact";

// Dynamically import Three.js scene to avoid SSR issues
const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 -z-10 bg-[var(--color-base)]" />
  ),
});

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <Navbar />
      <Scene />
      <main>
        <Hero />
        <About />
        <Skills />
        <Works />
        <Blog />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--color-accent1)]/20 py-8 text-center text-sm text-[var(--color-text)]/60">
        <p>&copy; {new Date().getFullYear()} 一代. All rights reserved.</p>
      </footer>
    </>
  );
}
