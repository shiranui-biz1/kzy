"use client";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--color-accent1)]/20 py-8 text-center text-sm text-[var(--color-text)]/60">
      <p>&copy; {new Date().getFullYear()} 一代. All rights reserved.</p>
    </footer>
  );
}
