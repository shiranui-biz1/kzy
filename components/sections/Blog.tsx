"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/ui/SectionHeading";
import { BLOG_POSTS } from "@/lib/constants";

export default function Blog() {
  const allTags = Array.from(new Set(BLOG_POSTS.flatMap((post) => post.tags)));
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const filteredPosts = activeTag
    ? BLOG_POSTS.filter((post) => (post.tags as readonly string[]).includes(activeTag))
    : BLOG_POSTS;

  return (
    <SectionWrapper id="blog" className="noise-bg">
      <SectionHeading title="Blog" subtitle="ブログ" />

      {/* Tag filter */}
      <div className="mx-auto mb-12 flex max-w-4xl flex-wrap justify-center gap-3">
        <motion.button
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            activeTag === null
              ? "bg-[var(--color-accent2)] text-white"
              : "bg-[var(--color-highlight)] text-[var(--color-text)] hover:bg-[var(--color-accent1)]/20"
          }`}
          onClick={() => setActiveTag(null)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          All
        </motion.button>
        {allTags.map((tag) => (
          <motion.button
            key={tag}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              activeTag === tag
                ? "bg-[var(--color-accent2)] text-white"
                : "bg-[var(--color-highlight)] text-[var(--color-text)] hover:bg-[var(--color-accent1)]/20"
            }`}
            onClick={() => setActiveTag(tag)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {tag}
          </motion.button>
        ))}
      </div>

      {/* Blog posts grid */}
      <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredPosts.map((post) => (
            <motion.article
              key={post.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group overflow-hidden rounded-2xl bg-[var(--color-highlight)] p-6 shadow-lg transition-shadow hover:shadow-xl"
            >
              <time className="text-xs text-[var(--color-accent2)]">
                {new Date(post.date).toLocaleDateString("ja-JP", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h3 className="mt-2 text-lg font-bold text-[var(--color-text)] transition-colors group-hover:text-[var(--color-accent2)]">
                {post.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-text)]/70">
                {post.excerpt}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[var(--color-base)] px-2 py-1 text-xs text-[var(--color-accent2)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </SectionWrapper>
  );
}
