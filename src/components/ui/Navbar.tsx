"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useKonamiCode } from "@/hooks/useKonamiCode";

const navLinks = [
  { label: "Story", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Experiments", href: "/experiments" },
  { label: "Skills", href: "/skills" },
  { label: "Journey", href: "/journey" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  useKonamiCode();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled || pathname !== "/"
            ? "bg-[#F7F4EF]/95 border-b border-[#DEDAD0]"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className="editorial-container h-18 flex items-center justify-between"
        >
          {/* Masthead Wordmark */}
          <Link
            href="/"
            className="font-serif text-xl md:text-2xl tracking-[-0.02em] text-[#141413] hover:text-[#D9533F] transition-colors"
          >
            Sarathy<span className="text-[#D9533F]">.</span>me
          </Link>

          {/* Desktop Index */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-1 text-sm transition-colors ${
                    active
                      ? "text-[#141413] font-medium"
                      : "text-[#57554E] hover:text-[#141413]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.25,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#D9533F]"
                    />
                  )}
                </Link>
              );
            })}
            <a
              href="/documents/sarathy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.12em] text-[#141413] border-b border-[#141413] pb-0.5 hover:text-[#D9533F] hover:border-[#D9533F] transition-colors"
            >
              Resume <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 -mr-2 text-[#141413] hover:text-[#D9533F] transition-colors"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-18 z-40 bg-[#F7F4EF] border-b border-[#DEDAD0] md:hidden"
          >
            <div className="editorial-container py-4 flex flex-col divide-y divide-[#DEDAD0]">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`py-3.5 text-base flex items-center justify-between transition-colors ${
                      active
                        ? "text-[#D9533F] font-medium"
                        : "text-[#141413] hover:text-[#D9533F]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active && (
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                        Current
                      </span>
                    )}
                  </Link>
                );
              })}
              <a
                href="/documents/sarathy.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="py-4 inline-flex items-center justify-between font-mono text-xs uppercase tracking-[0.12em] text-[#D9533F]"
              >
                <span>Resume (PDF)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
