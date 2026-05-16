"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";

const textLines = [
  "こんにちは。クリエイティブデベロッパーとして",
  "WebとデザインをEmerging technologyで掛け合わせています。",
  "ユーザー体験を重視したインタラクティブなWebサイトや",
  "アプリケーションの開発が専門です。",
  "新しい技術を学び、美しく機能的なプロダクトを",
  "作り上げることに情熱を持っています。",
];

export default function About() {
  return (
    <SectionWrapper id="about" className="noise-bg">
      <SectionHeading title="About" subtitle="自己紹介" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Avatar with rotating border */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="relative">
            {/* Rotating border */}
            <motion.div
              className="absolute -inset-2 rounded-full"
              style={{
                background:
                  "conic-gradient(from 0deg, var(--color-accent1), var(--color-accent2), var(--color-accent1))",
              }}
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            />
            {/* Avatar placeholder */}
            <div className="relative h-64 w-64 overflow-hidden rounded-full bg-[var(--color-highlight)] md:h-80 md:w-80">
              <div className="flex h-full w-full items-center justify-center text-6xl text-[var(--color-accent2)]">
                <svg
                  width="120"
                  height="120"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Text with clip-path reveal */}
        <div className="space-y-4">
          {textLines.map((line, i) => (
            <motion.p
              key={i}
              className="text-lg leading-relaxed text-[var(--color-text)]"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              whileInView={{ clipPath: "inset(0 0% 0 0)" }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: "easeOut",
              }}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
