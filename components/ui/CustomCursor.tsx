"use client";

import { useEffect, useState, useCallback } from "react";
import { motion, useMotionValue } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [enabled, setEnabled] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const handleInteractiveEnter = useCallback(() => setIsHovering(true), []);
  const handleInteractiveLeave = useCallback(() => setIsHovering(false), []);

  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;

    setEnabled(true);

    const handleMouseMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isOnScreen) setIsOnScreen(true);
    };

    const handleMouseLeave = () => setIsOnScreen(false);
    const handleMouseEnter = () => setIsOnScreen(true);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    const attachListeners = (el: Element) => {
      el.addEventListener("mouseenter", handleInteractiveEnter);
      el.addEventListener("mouseleave", handleInteractiveLeave);
    };

    const selector = 'a, button, [role="button"], input, textarea, select';
    document.querySelectorAll(selector).forEach(attachListeners);

    const observer = new MutationObserver(() => {
      document.querySelectorAll(selector).forEach(attachListeners);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      observer.disconnect();
    };
  }, [cursorX, cursorY, isOnScreen, handleInteractiveEnter, handleInteractiveLeave]);

  if (!enabled) return null;

  return (
    <>
      {/* Main cursor dot — no spring, direct 1:1 tracking */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9999] rounded-full bg-[var(--color-accent2)] mix-blend-difference"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 48 : 12,
          height: isHovering ? 48 : 12,
          opacity: isOnScreen ? (isHovering ? 0.6 : 1) : 0,
        }}
        transition={{ duration: 0.15 }}
      />
      {/* Outer ring — also direct tracking */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] rounded-full border border-[var(--color-accent1)]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHovering ? 64 : 36,
          height: isHovering ? 64 : 36,
          opacity: isOnScreen ? (isHovering ? 0.4 : 0.5) : 0,
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
