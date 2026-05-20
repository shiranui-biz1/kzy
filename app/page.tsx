"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";
import MagneticButton from "@/components/ui/MagneticButton";
import CustomCursor from "@/components/ui/CustomCursor";

const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
  loading: () => (
    <div className="fixed inset-0 -z-10 bg-[var(--color-base)]" />
  ),
});

const navItems = [
  { label: "About", href: "/about" },
  { label: "Works", href: "/works" },
  { label: "Blog", href: "/blog" },
];

export default function Home() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <CustomCursor />
      <Scene />

      {/* Content overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        {/* Title */}
        <AnimatedText
          text="一代"
          className="text-7xl font-bold text-[var(--color-text)] md:text-9xl"
          as="h1"
          delay={0.2}
        />

        {/* Subtitle */}
        <motion.p
          className="mt-4 text-lg tracking-widest text-[var(--color-text)]/70 md:text-xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          style={{ fontFamily: "var(--font-heading)" }}
        >
          Creative Developer &amp; Designer
        </motion.p>

        {/* Nav links */}
        <motion.nav
          className="mt-12 flex flex-wrap items-center justify-center gap-6 md:gap-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          {navItems.map((item) => (
            <MagneticButton key={item.href} wrapOnly strength={0.4}>
              <Link
                href={item.href}
                className="group relative px-6 py-3 text-lg font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-accent2)] md:text-xl"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[var(--color-accent1)] to-[var(--color-accent2)] transition-all duration-300 group-hover:w-full" />
              </Link>
            </MagneticButton>
          ))}
        </motion.nav>
      </div>
    </div>
  );
}
