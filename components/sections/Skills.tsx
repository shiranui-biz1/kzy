"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { SKILLS } from "@/lib/constants";

export default function Skills() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading title="Skills" subtitle="技術スタック" />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((skill, i) => (
          <motion.div
            key={skill.name}
            className="group relative overflow-hidden rounded-2xl bg-[var(--color-highlight)] p-6 shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{
              y: -8,
              rotateX: 5,
              rotateY: -5,
              boxShadow: "0 20px 60px rgba(179, 136, 103, 0.2)",
            }}
            style={{ transformStyle: "preserve-3d", perspective: "1000px" }}
          >
            {/* Glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-accent1)]/0 to-[var(--color-accent2)]/0 transition-all duration-300 group-hover:from-[var(--color-accent1)]/10 group-hover:to-[var(--color-accent2)]/10" />

            <div className="relative z-10">
              <p className="text-xs font-medium uppercase tracking-wider text-[var(--color-accent2)]">
                {skill.category}
              </p>
              <h3 className="mt-2 text-lg font-bold text-[var(--color-text)]">
                {skill.name}
              </h3>

              {/* Progress bar */}
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-[var(--color-base)]">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[var(--color-accent1)] to-[var(--color-accent2)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
                />
              </div>
              <p className="mt-1 text-right text-sm text-[var(--color-accent2)]">
                {skill.level}%
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
}
