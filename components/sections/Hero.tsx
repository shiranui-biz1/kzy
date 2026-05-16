"use client";

import { motion } from "framer-motion";
import AnimatedText from "@/components/ui/AnimatedText";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6"
    >
      <div className="relative z-10 text-center">
        <AnimatedText
          text="一代"
          as="h1"
          className="text-7xl font-bold tracking-tight text-[var(--color-text)] md:text-9xl"
          delay={0.5}
        />

        {/* Typewriter subtitle */}
        <motion.p
          className="mt-6 text-xl text-[var(--color-accent2)] md:text-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <TypewriterText text="Creative Developer & Designer" delay={1.8} />
        </motion.p>

        <motion.div
          className="mt-12 flex gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.6 }}
        >
          <a
            href="#works"
            className="rounded-full border-2 border-[var(--color-accent2)] px-8 py-3 font-medium text-[var(--color-text)] transition-all hover:bg-[var(--color-accent2)] hover:text-white"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#works")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View Works
          </a>
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-[var(--color-accent1)] to-[var(--color-accent2)] px-8 py-3 font-medium text-white transition-all hover:opacity-90"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Contact
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-[var(--color-accent2)]"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}

function TypewriterText({ text, delay }: { text: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
    >
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: delay + i * 0.05, duration: 0.01 }}
        >
          {char}
        </motion.span>
      ))}
      <motion.span
        className="inline-block w-[2px] h-[1em] bg-[var(--color-accent2)] ml-1 align-middle"
        animate={{ opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse", delay: delay + text.length * 0.05 }}
      />
    </motion.span>
  );
}
