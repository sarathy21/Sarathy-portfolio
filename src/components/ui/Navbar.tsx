"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useKonamiCode } from "@/hooks/useKonamiCode";
import { REQUEST_CHAPTERS, getChapterIndexForPath } from "@/lib/chapters";

export function Navbar() {
  useKonamiCode();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const activeChapterIndex = getChapterIndexForPath(pathname);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-3 md:top-4 left-0 right-0 z-50 px-4 pointer-events-none">
      <div className="max-w-5xl mx-auto">
        {/* Floating Centered Pill Navigation */}
        <nav
          aria-label="Primary"
          className="pointer-events-auto flex items-center justify-between gap-3 rounded-full bg-[#FFFFFF]/95 backdrop-blur-sm border border-[#DCDFEC] px-4 py-2 md:px-5 md:py-2.5 shadow-[0_8px_28px_rgba(14,19,48,0.06)]"
        >
          {/* Brand */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="inline-flex items-center gap-2 font-display text-base md:text-lg font-semibold tracking-[-0.02em] text-[#0E1330] hover:text-[#3B3BFF] transition-colors shrink-0 pl-1"
          >
            <span
              aria-hidden="true"
              className="w-2 h-2 rounded-full bg-[#12A064]"
            />
            <span>sarathy.me</span>
          </Link>

          {/* Desktop Six Chapters */}
          <div className="hidden md:flex items-center gap-1">
            {REQUEST_CHAPTERS.map((chapter, index) => {
              const active = index === activeChapterIndex;
              return (
                <Link
                  key={chapter.href}
                  href={chapter.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-3 py-1.5 rounded-full text-sm transition-colors ${
                    active
                      ? "text-[#3B3BFF] font-medium"
                      : "text-[#55597A] hover:text-[#0E1330]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="request-nav-pill"
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute inset-0 rounded-full bg-[#3B3BFF]/10 border border-[#3B3BFF]/20"
                    />
                  )}
                  <span className="relative z-10">{chapter.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Actions: Electric-Indigo Resume Pill + Mobile Menu Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/documents/sarathy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#3B3BFF] text-[#FFFFFF] hover:bg-[#0E1330] transition-colors px-3.5 py-1.5 md:px-4 text-xs font-mono uppercase tracking-[0.08em]"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DCDFEC] text-[#0E1330] hover:border-[#3B3BFF] hover:text-[#3B3BFF] transition-colors"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-chapter-drawer"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Compact Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-chapter-drawer"
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
              className="pointer-events-auto mt-2 rounded-2xl bg-[#FFFFFF] border border-[#DCDFEC] shadow-[0_14px_36px_rgba(14,19,48,0.1)] p-3 md:hidden"
            >
              <div className="flex flex-col divide-y divide-[#DCDFEC]">
                {REQUEST_CHAPTERS.map((chapter, index) => {
                  const active = index === activeChapterIndex;
                  return (
                    <Link
                      key={chapter.href}
                      href={chapter.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center justify-between px-3 py-3 text-sm rounded-lg transition-colors ${
                        active
                          ? "text-[#3B3BFF] font-medium bg-[#3B3BFF]/5"
                          : "text-[#0E1330] hover:text-[#3B3BFF]"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono text-xs ${
                            active ? "text-[#3B3BFF]" : "text-[#55597A]"
                          }`}
                        >
                          {chapter.number}
                        </span>
                        <span>{chapter.label}</span>
                      </span>
                      {active ? (
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#0B7A4B]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#12A064]" />
                          Active
                        </span>
                      ) : (
                        <span className="font-mono text-[11px] text-[#55597A]">
                          {chapter.description}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
