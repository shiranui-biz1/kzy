"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROJECTS } from "@/lib/constants";

export default function Works() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <SectionWrapper id="works">
      <SectionHeading title="Works" subtitle="制作物" />

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            layoutId={project.id}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-[var(--color-highlight)] shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            whileHover={{ y: -8 }}
            onClick={() => setSelectedProject(project.id)}
          >
            {/* Project image placeholder */}
            <div className="relative aspect-video overflow-hidden bg-gradient-to-br from-[var(--color-accent1)]/20 to-[var(--color-accent2)]/20">
              <div className="flex h-full items-center justify-center">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  className="text-[var(--color-accent2)]/50"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21,15 16,10 5,21" />
                </svg>
              </div>

              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center bg-[var(--color-text)]/80 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                initial={false}
              >
                <span className="rounded-full border-2 border-white px-6 py-2 text-sm font-medium text-white">
                  View Details
                </span>
              </motion.div>
            </div>

            <div className="p-6">
              <h3 className="text-xl font-bold text-[var(--color-text)]">
                {project.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-text)]/70">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--color-base)] px-3 py-1 text-xs font-medium text-[var(--color-accent2)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-[var(--color-text)]/50 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal content */}
            {(() => {
              const project = PROJECTS.find((p) => p.id === selectedProject);
              if (!project) return null;
              return (
                <motion.div
                  layoutId={selectedProject}
                  className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl bg-[var(--color-highlight)] shadow-2xl"
                >
                  <div className="aspect-video bg-gradient-to-br from-[var(--color-accent1)]/20 to-[var(--color-accent2)]/20">
                    <div className="flex h-full items-center justify-center">
                      <svg
                        width="96"
                        height="96"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                        className="text-[var(--color-accent2)]/50"
                      >
                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <polyline points="21,15 16,10 5,21" />
                      </svg>
                    </div>
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-[var(--color-text)]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-[var(--color-text)]/70">
                      {project.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[var(--color-base)] px-3 py-1 text-xs font-medium text-[var(--color-accent2)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-gradient-to-r from-[var(--color-accent1)] to-[var(--color-accent2)] px-6 py-2 text-sm font-medium text-white transition hover:opacity-90"
                      >
                        Live Demo
                      </a>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full border-2 border-[var(--color-accent2)] px-6 py-2 text-sm font-medium text-[var(--color-accent2)] transition hover:bg-[var(--color-accent2)] hover:text-white"
                      >
                        GitHub
                      </a>
                    </div>
                  </div>

                  {/* Close button */}
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-base)] text-[var(--color-text)] transition hover:bg-[var(--color-accent1)]"
                    aria-label="Close modal"
                  >
                    &times;
                  </button>
                </motion.div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </SectionWrapper>
  );
}
